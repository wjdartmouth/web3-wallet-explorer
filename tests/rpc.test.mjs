import test from "node:test";
import assert from "node:assert/strict";
import { resolveRpcUrl } from "../src/lib/rpc.mjs";
test("unset or blank uses default", () => { for (const v of [undefined, null, "", "  "]) assert.equal(resolveRpcUrl(v, "Base"), undefined); });
test("accepts HTTPS", () => assert.equal(resolveRpcUrl(" https://rpc.example.org/path ", "Base"), "https://rpc.example.org/path"));
test("accepts local HTTP", () => { for (const host of ["localhost", "127.0.0.1", "[::1]"]) assert.equal(resolveRpcUrl(`http://${host}:8545`, "Base"), `http://${host}:8545/`); });
test("rejects invalid and insecure URLs", () => { for (const v of ["bad", "http://rpc.example.org", "ftp://localhost", "http://localhost.evil.org", "https://user:secret@example.org", "https://example.org/#secret"]) assert.throws(() => resolveRpcUrl(v, "Base"), /^Error: Invalid RPC URL for Base$/); });
