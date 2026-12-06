# SocialMediaScraper MCP for Brioche

[Website](https://socialmediascraper.org/) · [Provider documentation](https://socialmediascraper.org/docs/) · [Original MIT Node adapter](https://github.com/aistudio12/socialmediascraper-mcp-node) · [Twenty dated scenario guides](https://github.com/aistudio12/socialmediascraper-mcp/blob/724ae6103d7f12b5212e3e60ad5399f2b64fd36e/docs/skills/index.md)

This recipe packages the existing Node stdio adapter with Brioche's Node22 runtime. It preserves the original source, locked dependencies and licences. It is not a new SDK or a hosted scraping service. The dependency-complete packaging archive is 0.1.1, serverInfo reports 0.1.0, and the catalogue contains 197 dated operation snapshots. No npm registry publication is implied. This is an affiliated contribution prepared with Codex assistance.

## Build and use the source recipe

Use the Brioche version supported by this package workspace (its CI currently uses nightly). This recipe supports native Linux x86-64 and ARM64 using the immutable SDK's declared Node bin. Its extra historical proto launcher is retained unchanged and x64-only; the recipe does not invoke that wrapper. From the repository root:

```sh
brioche build ./packages/socialmediascraper_mcp -o ./sms-output --locked
brioche build ./packages/socialmediascraper_mcp^test -o ./sms-test-output --locked
brioche install ./packages/socialmediascraper_mcp --locked
```

These source-path commands are not a claim that an official registry short name is already published. Add only the installation directory shown by Brioche to the current shell's PATH when needed. There is no provider key to enter for local search, inspection or preview. Configure a stdio MCP client with the installed executable's absolute path and an empty args array. It waits for MCP initialization; `--help` and `--version` are not readiness tests.

The actual tools are `search_operations`, `inspect_operation`, `preview_request`, and default-disabled `execute_request`. After MCP initialization, a synthetic preview tools/call payload is:

```json
{"name":"preview_request","arguments":{"operation_id":"tiktok_profile","parameters":{"handle":"synthetic_brioche"},"idempotency_key":"brioche-local-preview"}}
```

The result is a local request plan with `request_sent:false`, dated price metadata and `budget_is_enforced:false`; it is not scraped data. Unknown operations and extra parameters are errors. Preserve these errors, and do not treat a local estimate/process budget as an account-wide billing cap.

The MIT adapter and its local planning tools are free software. The separate data service is paid: real execution requires the operator's own account/key, prepaid access, explicit opt-in and price/process-budget controls. No key, credits or paid data are included, and no provider/model/paid call is part of the tests. GUI/OAuth clients and the live provider contract are outside the validation scope.

`test()` runs the unchanged 18-assertion stdio consumer plus source/lock/component-notice integrity checks. Its historical `HOMEBREW_MCP_PREVIEW_OK` output label belongs to that reused consumer; Brioche tests do not run Homebrew, and repetitions do not create additional unique feature cases. Native pass/failure evidence is recorded separately; this README alone is not a test result.

Brioche's installed outputs and cache are different. Use the current Brioche-documented removal method for installed files; do not erase a shared cache or unrelated packages to remove this command. The isolated cloud lifecycle test records precisely which paths it removes. `liveUpdate()` checks the packaging repository's development releases. A later version must have its source SHA-256 independently updated and reviewed; a stale hash fails the download rather than accepting changed bytes.


## Actual native x64 and ARM64 validation

[Public run47641594920](https://github.com/shisan12323/gh-socialmediascraper/actions/runs/47641594920), QA source `e195a6e917eb3c2a88bc6acb7f813e7a262361fd`, passed separately on native Ubuntu24.04 x86-64 and ARM64 using Brioche nightly reporting0.1.8 and its bundled Node22.23.4. The official installer action is pinned to `9b82d4ee697500f7d81f6397a943935ffa3d887b` and verifies its downloaded installer signature. Each architecture ran native check/format/build, the actual recipe test, actual `brioche install --locked`, installed execution with empty PATH, source/lock/component-notice integrity, live-update resolution to0.1.1 and scoped manual cleanup preserving unrelated synthetic content. Native kernel and bundled Node architecture identities matched; no emulation was configured.

The bundled Node LICENSE was145485bytes, SHA256 `c738ae413cf561f174e34f6961f8ca458aae2369a73640dda6234c629b98bcc4`, matching the complete upstream Node22.23.4 notice. Both outputs also ran the same18 stdio cases,17-file integrity and eight dependency/license checks in native-architecture Alpine3.23 and `nixos/nix` containers. Container digests/architectures were recorded; these ran UID1001, empty PATH, no network, read-only filesystems, all capabilities dropped and no new privileges. This is container portability evidence, not a full NixOS workstation/VM, GUI host, other CPU or live-provider test. The18 original cases were repeated across environments, not new unique features.

Both CPUs produced byte-identical formatted recipe/lock/integrity/smoke files. This README's evidence text was updated afterward; it is the only documentation difference from the tested package snapshot. The original SDK archive,13 source files plus extra integrity files, immutable locks, eight dependency notices, version0.1.1/serverInfo0.1.0 and dated197-operation catalog remain unchanged. The recipe now calls `src/cli.js`, the fixed package.json bin, rather than the extra x64-only proto guard. Paid execution still uses the SDK's own default-off/budget-zero settings and separate explicit operator prerequisites; no provider/model/paid call was made.

The tested Brioche0.1.8 CLI has no native uninstall command. Verification removed only newly installed test-owned paths and preserved its sentinel; the build cache remained. Review and remove only your own installation files, leaving unrelated packages and shared caches intact. This remains the same pending package proposal, not an official registry release, maintainer approval or a new SDK.
