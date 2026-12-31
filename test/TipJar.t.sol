// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {TipJar} from "../contracts/TipJar.sol";

// Minimal cheatcode interface keeps the test suite free of external dependencies.
interface Vm {
    function prank(address sender) external;
    function deal(address who, uint256 newBalance) external;
    function warp(uint256 timestamp) external;
    function expectRevert(bytes calldata revertData) external;
    function expectEmit(bool checkTopic1, bool checkTopic2, bool checkTopic3, bool checkTopic4) external;
}

contract MockUSDC {
    uint8 public constant decimals = 6;
    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;
    bool public returnFalse;

    event Transfer(address indexed from, address indexed to, uint256 amount);
    event Approval(address indexed owner, address indexed spender, uint256 amount);

    function mint(address to, uint256 amount) external {
        balanceOf[to] += amount;
        emit Transfer(address(0), to, amount);
    }

    function setReturnFalse(bool value) external {
        returnFalse = value;
    }

    function approve(address spender, uint256 amount) external returns (bool) {
        allowance[msg.sender][spender] = amount;
        emit Approval(msg.sender, spender, amount);
        return true;
    }

    function transfer(address to, uint256 amount) external returns (bool) {
        return _move(msg.sender, to, amount);
    }

    function transferFrom(address from, address to, uint256 amount) external returns (bool) {
        require(allowance[from][msg.sender] >= amount, "insufficient allowance");
        allowance[from][msg.sender] -= amount;
        if (returnFalse) return false;
        return _move(from, to, amount);
    }

    function _move(address from, address to, uint256 amount) private returns (bool) {
        require(balanceOf[from] >= amount, "insufficient balance");
        balanceOf[from] -= amount;
        balanceOf[to] += amount;
        emit Transfer(from, to, amount);
        return true;
    }
}

contract Deployer {
    TipJar public jar;
    bool public reject;
    bool public attack;
    uint256 public blockedReentries;

    constructor(MockUSDC usdc) {
        jar = new TipJar(address(usdc));
    }

    function configure(bool reject_, bool attack_) external {
        reject = reject_;
        attack = attack_;
    }

    receive() external payable {
        require(!reject, "rejected");
        if (attack) {
            _checkEth();
            _checkUsdc();
        }
    }

    function _checkEth() private {
        try jar.tipETH{value: 1}("reentry") {
            revert("unexpected success");
        } catch (bytes memory reason) {
            _expectBlocked(reason);
        }
    }

    function _checkUsdc() private {
        try jar.tipUSDC(1, "reentry") {
            revert("unexpected success");
        } catch (bytes memory reason) {
            _expectBlocked(reason);
        }
    }

    function _expectBlocked(bytes memory reason) private {
        require(
            keccak256(reason) == keccak256(abi.encodeWithSelector(TipJar.ReentrantCall.selector)), "reentry not blocked"
        );
        blockedReentries++;
    }
}

contract TipJarTest {
    Vm constant vm = Vm(address(uint160(uint256(keccak256("hevm cheat code")))));

    address owner = address(0xA11CE);
    address alice = address(0xB0B);
    address bob = address(0xCAFE);
    MockUSDC usdc;
    TipJar jar;

    event TipSent(
        uint256 indexed tipId,
        address indexed from,
        address indexed token,
        uint256 amount,
        string message,
        uint64 timestamp
    );

    function setUp() public {
        usdc = new MockUSDC();
        vm.prank(owner);
        jar = new TipJar(address(usdc));
        vm.deal(owner, 0);
        vm.deal(alice, 10 ether);
        vm.deal(bob, 10 ether);
        usdc.mint(alice, 100e6);
    }

    function testConstructor() public view {
        assertEq(jar.owner(), owner);
        assertEq(jar.usdc(), address(usdc));
        assertEq(jar.getTipCount(), 0);
        assertEq(jar.getRecentTips(10).length, 0);
    }

    function testRejectsInvalidUsdc() public {
        vm.expectRevert(abi.encodeWithSelector(TipJar.InvalidUsdc.selector));
        new TipJar(address(0));
        vm.expectRevert(abi.encodeWithSelector(TipJar.InvalidUsdc.selector));
        new TipJar(alice);
    }

    function testEthTip() public {
        vm.warp(1_800_000_000);
        vm.expectEmit(true, true, true, true);
        emit TipSent(0, alice, address(0), 0.01 ether, "Thanks for explaining!", 1_800_000_000);

        vm.prank(alice);
        jar.tipETH{value: 0.01 ether}("Thanks for explaining!");

        assertEq(owner.balance, 0.01 ether);
        assertEq(alice.balance, 10 ether - 0.01 ether);
        assertEq(address(jar).balance, 0);
        assertEq(jar.getTipCount(), 1);
        TipJar.Tip[] memory tips = jar.getRecentTips(1);
        assertEq(tips[0].from, alice);
        assertEq(tips[0].token, address(0));
        assertEq(tips[0].amount, 0.01 ether);
        _eq(tips[0].message, "Thanks for explaining!");
        assertEq(uint256(tips[0].timestamp), 1_800_000_000);
    }

    function testEthZeroReverts() public {
        vm.expectRevert(abi.encodeWithSelector(TipJar.ZeroAmount.selector));
        jar.tipETH{value: 0}("zero");
        assertEq(jar.getTipCount(), 0);
    }

    function _approve(uint256 amount) internal {
        vm.prank(alice);
        usdc.approve(address(jar), amount);
    }

    function testUsdcTip() public {
        vm.warp(1_800_000_001);
        _approve(5e6);
        vm.expectEmit(true, true, true, true);
        emit TipSent(0, alice, address(usdc), 5e6, "Great thread", 1_800_000_001);

        vm.prank(alice);
        jar.tipUSDC(5e6, "Great thread");

        assertEq(usdc.balanceOf(owner), 5e6);
        assertEq(usdc.balanceOf(alice), 95e6);
        assertEq(usdc.balanceOf(address(jar)), 0);
        assertEq(usdc.allowance(alice, address(jar)), 0);
        assertEq(jar.getTipCount(), 1);
        TipJar.Tip[] memory tips = jar.getRecentTips(1);
        assertEq(tips[0].from, alice);
        assertEq(tips[0].token, address(usdc));
        assertEq(tips[0].amount, 5e6);
        _eq(tips[0].message, "Great thread");
        assertEq(uint256(tips[0].timestamp), 1_800_000_001);
    }

    function testUsdcZeroReverts() public {
        vm.expectRevert(abi.encodeWithSelector(TipJar.ZeroAmount.selector));
        jar.tipUSDC(0, "zero");
        assertEq(jar.getTipCount(), 0);
    }

    function testUsdcRequiresApproval() public {
        vm.prank(alice);
        vm.expectRevert(abi.encodeWithSelector(bytes4(keccak256("Error(string)")), "insufficient allowance"));
        jar.tipUSDC(1e6, "no approval");
        assertEq(jar.getTipCount(), 0);
        assertEq(usdc.balanceOf(owner), 0);
    }

    function testUsdcInsufficientBalanceReverts() public {
        _approve(101e6);
        vm.prank(alice);
        vm.expectRevert(abi.encodeWithSelector(bytes4(keccak256("Error(string)")), "insufficient balance"));
        jar.tipUSDC(101e6, "too much");
        assertEq(jar.getTipCount(), 0);
        assertEq(usdc.allowance(alice, address(jar)), 101e6);
    }

    function testUsdcFalseReturnReverts() public {
        _approve(1e6);
        usdc.setReturnFalse(true);
        vm.prank(alice);
        vm.expectRevert(abi.encodeWithSelector(TipJar.UsdcTransferFailed.selector));
        jar.tipUSDC(1e6, "false return");
        assertEq(jar.getTipCount(), 0);

        // The lock is released after a revert, so a later tip succeeds.
        usdc.setReturnFalse(false);
        vm.prank(alice);
        jar.tipUSDC(1e6, "retry");
        assertEq(jar.getTipCount(), 1);
    }

    function _bytes(uint256 n) internal pure returns (string memory) {
        bytes memory b = new bytes(n);
        for (uint256 i; i < n; i++) b[i] = "a";
        return string(b);
    }

    function testMessageLengthBoundaries() public {
        _approve(2e6);
        string memory maxMessage = _bytes(140);

        vm.prank(alice);
        jar.tipETH{value: 1}(maxMessage);
        vm.prank(alice);
        jar.tipUSDC(1e6, maxMessage);
        vm.prank(alice);
        jar.tipETH{value: 1}("");

        TipJar.Tip[] memory tips = jar.getRecentTips(3);
        _eq(tips[0].message, "");
        _eq(tips[1].message, maxMessage);
        _eq(tips[2].message, maxMessage);

        vm.prank(alice);
        vm.expectRevert(abi.encodeWithSelector(TipJar.MessageTooLong.selector));
        jar.tipETH{value: 1}(_bytes(141));

        vm.prank(alice);
        vm.expectRevert(abi.encodeWithSelector(TipJar.MessageTooLong.selector));
        jar.tipUSDC(1e6, _bytes(141));

        assertEq(jar.getTipCount(), 3);
        assertEq(owner.balance, 2);
        assertEq(usdc.balanceOf(owner), 1e6);
        assertEq(usdc.allowance(alice, address(jar)), 1e6);
    }

    function testMessageLimitCountsBytes() public {
        // 36 four-byte emoji are 144 bytes despite being only 36 characters.
        string memory message = "";
        for (uint256 i; i < 35; i++) message = string.concat(message, unicode"🚀");
        vm.prank(alice);
        jar.tipETH{value: 1}(message);

        vm.prank(alice);
        vm.expectRevert(abi.encodeWithSelector(TipJar.MessageTooLong.selector));
        jar.tipETH{value: 1}(string.concat(message, unicode"🚀"));
    }

    function testRecentTipsNewestFirst() public {
        _approve(2e6);
        vm.prank(alice);
        jar.tipETH{value: 1}("first");
        vm.prank(alice);
        jar.tipUSDC(2e6, "second");
        vm.prank(bob);
        jar.tipETH{value: 3}("third");

        assertEq(jar.getTipCount(), 3);
        assertEq(jar.getRecentTips(0).length, 0);

        TipJar.Tip[] memory two = jar.getRecentTips(2);
        assertEq(two.length, 2);
        _eq(two[0].message, "third");
        assertEq(two[0].from, bob);
        _eq(two[1].message, "second");

        TipJar.Tip[] memory all = jar.getRecentTips(type(uint256).max);
        assertEq(all.length, 3);
        _eq(all[0].message, "third");
        _eq(all[1].message, "second");
        _eq(all[2].message, "first");
    }

    function testEthTransferFailureRollsBack() public {
        Deployer receiver = new Deployer(usdc);
        receiver.configure(true, false);
        TipJar receiverJar = receiver.jar();
        vm.prank(alice);
        vm.expectRevert(abi.encodeWithSelector(TipJar.EthTransferFailed.selector));
        receiverJar.tipETH{value: 1 ether}("fail");
        assertEq(receiver.jar().getTipCount(), 0);
        assertEq(alice.balance, 10 ether);
        assertEq(address(receiver.jar()).balance, 0);

        receiver.configure(false, false);
        vm.prank(alice);
        receiverJar.tipETH{value: 1 ether}("retry");
        assertEq(receiver.jar().getTipCount(), 1);
    }

    function testBlocksReentrancy() public {
        Deployer receiver = new Deployer(usdc);
        receiver.configure(false, true);
        TipJar receiverJar = receiver.jar();
        vm.prank(alice);
        receiverJar.tipETH{value: 1 ether}("outer");
        assertEq(receiver.blockedReentries(), 2);
        assertEq(receiver.jar().getTipCount(), 1);
        assertEq(address(receiver).balance, 1 ether);
    }

    function assertEq(uint256 a, uint256 b) internal pure {
        require(a == b, string.concat("uint mismatch: ", _dec(a), " != ", _dec(b)));
    }

    function assertEq(address a, address b) internal pure {
        require(a == b, "address mismatch");
    }

    function assertEq(bytes32 a, bytes32 b) internal pure {
        require(a == b, "bytes32 mismatch");
    }

    function _dec(uint256 value) internal pure returns (string memory) {
        if (value == 0) return "0";
        uint256 n = value;
        uint256 length;
        while (n != 0) {
            length++;
            n /= 10;
        }
        bytes memory result = new bytes(length);
        while (value != 0) {
            result[--length] = bytes1(uint8(48 + value % 10));
            value /= 10;
        }
        return string(result);
    }

    function _eq(string memory a, string memory b) internal pure {
        assertEq(keccak256(bytes(a)), keccak256(bytes(b)));
    }
}
