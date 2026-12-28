# Offline budget binding

This optional Cargo example builds a standalone cdylib. It shares the native
`budget_lab::estimate_json` parser and engine. The MIT license and existing
[dependency inventory](../DEPENDENCIES.md) apply. No additional crates, npm
packages, wasm-bindgen, wasm-pack or generated glue. Cargo.lock pins the graph,
including serde 1.0.230 and serde_json 1.0.157.

## Reproduce from the repository root

Provision Rust/Cargo 1.101.0, the locked Cargo cache and the
`wasm32-unknown-unknown` target before going offline. The stable default
uses the prebuilt target. To provision it in advance, run
`rustup target add --toolchain 1.101.0 wasm32-unknown-unknown`.
Both JS runtimes need JSON source context and
`JSON.rawJSON` to preserve integral floats such as `1.0` in the decoded fixtures.

```sh
set -eu
export RUSTUP_AUTO_INSTALL=0 CARGO_NET_OFFLINE=true
python3 -m unittest discover -s tests -v
sh rust/wasm/build.test.sh
(
  cd rust
  cargo fmt --check
  cargo test --locked --offline
  cargo clippy --locked --offline --all-targets -- -D warnings
  cargo build --release --locked --offline
  sh wasm/build.sh
)
python3 tests/test_cli_conformance.py --corpus-version 2
python3 tests/test_cli_conformance.py --corpus-version 2 --rust-cli rust/target/release/budget-lab
corpus=$(mktemp)
trap 'rm -f "$corpus"' EXIT
python3 tests/test_cli_conformance.py --corpus-version 2 --export-corpus > "$corpus"
node rust/wasm/corpus.test.mjs < "$corpus"
node rust/wasm/parity.mjs < "$corpus"
node rust/wasm/boundaries.mjs
```

**macOS fallback used here.** The prebuilt target was absent. Replace
`sh wasm/build.sh` with `BUILD_STD=1 sh wasm/build.sh` in the block above.
This opt-in path requires matching rust-src and its vendor directory. It
combines those sources with the locked offline cache in a temporary directory
and scopes `RUSTC_BOOTSTRAP=1` to Cargo's unstable
`-Z build-std=std,panic_abort` invocation. Both paths build with
`--release --locked --offline --target wasm32-unknown-unknown --example budget_wasm`.
Independent reproduction of this fallback remains open.

## Chrome replay

With the same shell, module and corpus, set `CHROME` to an installed executable.
The following commands use the macOS application.

```sh
export CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$CHROME" --version
node rust/wasm/chrome.test.mjs < "$corpus"
```

[The runner](chrome.test.mjs) starts a temporary profile and an ephemeral
HTTP server bound to `127.0.0.1`. It serves only the page, three JS modules,
the two fixtures and the WASM module. [The page](browser.html) computes the
module SHA-256 in Chrome, runs the [shared replay](replay.mjs) and sends the
report back to the same origin. The runner verifies the hash against the
served bytes. A private pipe closes the child browser after the report arrives.

The runner disables external name resolution and checks Chrome NetLog before
printing success. It requires the eight expected local HTTP requests, checks
TCP destinations and socket writes, and rejects UDP sends. Chrome 159 logged
four background jobs that failed at name resolution and one UDP connect event.
NetLog recorded zero external HTTP sends and zero UDP sends. This observation
covers this Chrome run only. It does not measure host-wide traffic or the
build. The temporary profile and raw NetLog are removed after the test.

## Results by revision

**Contributor run on macOS 27.3.1 arm64** at source commit
`01333a54f8c507bbf43df20862f895d91b479b7ab241a17475ce9c59ff9baf73`.
Git 2.55.0, Python 3.15.2, Rust/Cargo 1.101.0, Rustup 1.29.1, Node 26.8.1
and headless Google Chrome 159.0.8154.113.

| Check | Result |
| --- | --- |
| Python discovery | 33 passed |
| Native Rust | 28 passed, formatting and Clippy clean |
| Python and Rust CLIs, raw v2 | 188 each, 169 accepted and 19 rejected |
| [Node](evidence/macos-arm64-parity.txt) and [Chrome](evidence/macos-arm64-chrome-hardened-parity.txt), decoded | 24 each, 8 accepted and 16 rejected |
| Node and Chrome, raw v2 | 188 each, 169 accepted and 19 rejected |
| [ABI and repeated calls](evidence/macos-arm64-boundaries.txt) | 15 passed |
| [Corpus validation](evidence/macos-arm64-corpus-validation.txt) | 12 passed |
| [Build checks](evidence/macos-arm64-build-validation.txt) | Missing toolchain and missing target rejected |

Two clean worktrees at this source commit produced [identical hashes](evidence/macos-arm64-hashes.txt).
Run the following in each fresh worktree and compare the two files with `cmp`.

```sh
cd rust
BUILD_STD=1 sh wasm/build.sh
shasum -a 256 target/wasm32-unknown-unknown/release/examples/budget_wasm.wasm
```

The byte comparison passed. The macOS module SHA-256 was
`2b2a210752f19ff83cb02101833f0da97a9e500dfc4750fe75db35cefe2f16ce`.

**Earlier independent Linux run.** The [maintainer's review](https://github.com/suvorovpravda/Forge-3967-Labs/pull/19#pullrequestreview-6533291324)
covers only `2b971f23882b258a201658e27f1b8038c64b8056fc9fc86d95e1598d5cb370f3`.
On Debian 13 x86_64, direct Cargo 1.101.0 with the prebuilt target produced
two byte-identical modules with SHA-256
`5890387a6fe453b111f17e6233d5f6986b9d87dd95516359388da9d35a68f5d6`.
Node 24.24.0 passed 212 parity and 15 boundary cases. That run did not
exercise Rustup, Chrome or this revision's validation changes. Independent
review of the new source and Windows reproduction remain open.

## Corpus and build checks

Both runtimes validate seed 3967, the ordered IDs and durations, canonical
base64, lengths and individual byte hashes before replay. They pass raw bytes
directly to WASM and compare each classification and complete decoded result.
The unchanged Python exporter supplies the reference data. SHA-256 is computed
over UTF-8 for each of the following inputs.

| Pinned input | SHA-256 |
| --- | --- |
| 160 seeded lines of `id:raw_sha256\n` | `c07d934c361274c19618c76cc4e5fb1668f110ce6c17de19988e7e12a6803b1d` |
| All 188 lines in export order | `8f84a004248d5b6fa3161de5745168c9609c3fbcb93bf826aa0bb97369c3c676` |
| Ordered expected results | `f6af3bbed1a322dd949348c02d186720dd217c9baf56c3757442bb9f64d784c0` |

The expected results are a compact JSON array of objects containing `id`,
`years`, `expected` and `expected_output`, with object keys sorted recursively.
Tests substitute fixed and seeded bytes with matching lengths and hashes,
change classifications and outputs, and remove an output.

Both shell scripts disable Rustup automatic installation and check for the
exact installed host toolchain before querying its targets. The regression
test starts with an empty Rustup home and verifies it stays empty. It skips
the target check explicitly if the toolchain is missing or the target is
already installed. To test a missing pinned toolchain separately, use a
temporary Rustup home.

```sh
empty=$(mktemp -d)
RUSTUP_HOME="$empty" sh rust/wasm/build.test.sh
rmdir "$empty"
```

## Interface

`const estimate = await bind(wasmBytes)` from [bridge.mjs](bridge.mjs)
takes local bytes of the trusted module. Call `estimate(rawUint8Array, years)`
synchronously with UTF-8 JSON rows and a numeric 1 or 3. The result is the
native budget object or null for rejected input. A JS number cannot distinguish
1.0 from 1 once decoded. Preserve tokens before calling for strict JSON
duration checks, as the runner does. Type misuse, traps and invalid module
output propagate as errors. No imports, fetch, telemetry or runtime file access
are needed by the binding.

One instance owns a reusable 256 KiB input and a separate result buffer.
The wrapper signals oversize without copying and reads the result before
the next call. Use the wrapper for bounds and type checks. Shared memory,
concurrent calls and direct untrusted access to module memory are unsupported.
The largest allowed total is at most 36 trillion minor units per currency,
within JavaScript's safe integer range.

## WASM boundary checks

Run the dedicated boundary suite from the repository root:

```sh
node rust/wasm/boundaries.mjs
```

All 15 boundary checks passed locally on macOS arm64, including malformed
JSON, invalid UTF-8, exact and oversized byte lengths, invalid durations,
direct ABI length rejection, and recovery after rejected input.

The repeated-call checks exercise 10,000 accepted and 10,000 rejected
calls per workload. The direct ABI memory-stability workload retained
1,441,792 bytes of linear memory before and after the loop.
This is workload-specific evidence, not a universal memory ceiling
or proof of the absence of all memory leaks.
