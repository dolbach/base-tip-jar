import { Attribution } from "ox/erc8021";

// Public identifier from Base Dashboard > Settings > Project Settings > Builder Code.
export const BUILDER_CODE =
  (import.meta.env.VITE_BUILDER_CODE ?? "").trim() || "bc_ku6i1i11";

export const DATA_SUFFIX = Attribution.toDataSuffix({
  codes: [BUILDER_CODE],
});
