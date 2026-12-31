// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

interface IERC20 {
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
}

/// @title TipJar
/// @notice Sends ETH and USDC tips directly to the deployer and records a public message.
contract TipJar {
    uint256 public constant MAX_MESSAGE_BYTES = 140;

    struct Tip {
        address from;
        address token; // address(0) means ETH
        uint256 amount;
        string message;
        uint64 timestamp;
    }

    address public immutable owner;
    address public immutable usdc;

    Tip[] private tips;
    bool private locked;

    event TipSent(
        uint256 indexed tipId,
        address indexed from,
        address indexed token,
        uint256 amount,
        string message,
        uint64 timestamp
    );

    error InvalidUsdc();
    error ZeroAmount();
    error MessageTooLong();
    error ReentrantCall();
    error EthTransferFailed();
    error UsdcTransferFailed();

    constructor(address usdc_) {
        if (usdc_.code.length == 0) revert InvalidUsdc();
        owner = msg.sender;
        usdc = usdc_;
    }

    modifier nonReentrant() {
        if (locked) revert ReentrantCall();
        locked = true;
        _;
        locked = false;
    }

    function tipETH(string calldata message) external payable nonReentrant {
        if (msg.value == 0) revert ZeroAmount();

        uint256 id = _record(address(0), msg.value, message);

        (bool ok,) = owner.call{value: msg.value}("");
        if (!ok) revert EthTransferFailed();

        emit TipSent(id, msg.sender, address(0), msg.value, message, uint64(block.timestamp));
    }

    function tipUSDC(uint256 amount, string calldata message) external nonReentrant {
        if (amount == 0) revert ZeroAmount();

        uint256 id = _record(usdc, amount, message);

        if (!IERC20(usdc).transferFrom(msg.sender, owner, amount)) revert UsdcTransferFailed();

        emit TipSent(id, msg.sender, usdc, amount, message, uint64(block.timestamp));
    }

    function getTipCount() external view returns (uint256) {
        return tips.length;
    }

    /// @notice Returns up to n of the latest tips, newest first.
    function getRecentTips(uint256 n) external view returns (Tip[] memory) {
        uint256 length = tips.length;
        uint256 count = n < length ? n : length;
        Tip[] memory result = new Tip[](count);
        for (uint256 i = 0; i < count; i++) {
            result[i] = tips[length - 1 - i];
        }
        return result;
    }

    function _record(address token, uint256 amount, string calldata message) private returns (uint256 id) {
        if (bytes(message).length > MAX_MESSAGE_BYTES) revert MessageTooLong();
        id = tips.length;
        tips.push(
            Tip({from: msg.sender, token: token, amount: amount, message: message, timestamp: uint64(block.timestamp)})
        );
    }
}
