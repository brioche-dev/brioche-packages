# SocialMediaScraper MCP for Brioche

[Website](https://socialmediascraper.org/) · [Provider documentation](https://socialmediascraper.org/docs/) · [Original MIT Node adapter](https://github.com/aistudio12/socialmediascraper-mcp-node) · [Twenty dated scenario guides](https://github.com/aistudio12/socialmediascraper-mcp/blob/724ae6103d7f12b5212e3e60ad5399f2b64fd36e/docs/skills/index.md)

This recipe packages the existing Node stdio adapter with Brioche's Node22 runtime. It preserves the original source, locked dependencies and licences. It is not a new SDK or a hosted scraping service. The dependency-complete packaging archive is 0.1.1, serverInfo reports 0.1.0, and the catalogue contains 197 dated operation snapshots. No npm registry publication is implied. This is an affiliated contribution prepared with Codex assistance.

## Build and use the source recipe

Use the Brioche version supported by this package workspace (its CI currently uses nightly). The supplied archive's launcher supports Linux x86-64 only. From the repository root:

```sh
brioche build ./packages/socialmediascraper_mcp -o ./sms-output
brioche build ./packages/socialmediascraper_mcp^test -o ./sms-test-output
brioche install ./packages/socialmediascraper_mcp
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
