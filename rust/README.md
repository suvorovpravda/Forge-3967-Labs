# Native Rust budget lab

[Français](README.fr.md) · English · [Русский](README.ru.md)

An independent native Rust implementation of the repository's synthetic budget reference, following the public JSON contract and shared test vectors.

The Python reference remains unchanged.

## Requirements

- Rust 1.101.0, pinned in `rust-toolchain.toml`
- Cargo
- Rustfmt and Clippy for development checks

## Build

Run the following commands from the `rust/` directory:

```sh
rustup show
cargo fetch --locked
cargo build --release --locked --offline
```

## Usage

```sh
cargo run --locked --offline -- ../examples/synthetic.json
cargo run --locked --offline -- ../examples/synthetic.json --years 3
```

The default duration is one year. Supported durations are one and three years.

Successful execution writes JSON to standard output. Invalid fixtures and unsupported arguments produce an error on standard error and exit with status 2.

## Input contract

The implementation follows the schemas and parser requirements documented in `../schemas/README.md`.

- Maximum fixture size: 262,144 bytes.
- Maximum number of rows: 1,000.
- Supported currencies: EUR and CHF.
- Supported cost kinds: `one_time` and `monthly`.
- Amounts: integer minor units between 0 and 1,000,000,000, or null.
- Duplicate fields, missing fields, unsupported fields, invalid UTF-8 and non-integer numeric tokens are rejected.
- Zero represents a known amount; null represents an unknown amount.

## Implementation

- `src/model.rs`: typed input and output structures.
- `src/parser.rs`: strict JSON parsing and validation.
- `src/engine.rs`: checked integer arithmetic and currency-separated aggregation.
- `src/lib.rs`: reusable native library interface.
- `src/main.rs`: command-line interface with bounded file reading.

Currency buckets are ordered deterministically. No floating-point arithmetic, currency conversion or runtime network access is used.

## Tests

```sh
cargo fmt --check
cargo check --locked --offline
cargo test --locked --offline
cargo clippy --locked --offline --all-targets -- -D warnings
cargo build --release --locked --offline
```

The integration tests consume all 24 existing shared vectors directly from the repository's common fixture. Additional tests cover malformed inputs, numeric boundaries, deterministic ordering and CLI behavior.

The Python regression suite can be run from the repository root:

```sh
python3 -m unittest discover -s tests -v
```

## Qualification and limitations

Local qualification has been performed on macOS with Apple Silicon using Rust 1.101.0.

The one-year and three-year synthetic example outputs have been compared byte-for-byte with the Python reference.

Independent Linux x86_64 qualification of PR #10 at head `9350f2a7` passed Rust 1.101.0, fmt, Clippy, the release build, 28 test functions including 24 shared vectors, and 28 independently generated raw CLI parity controls. The same tests and parity controls passed after merge. The build used verified official crate archives, an isolated workspace, and denied network socket creation. Windows reproduction and independent macOS repetition remain pending. Full equivalence with Python's argument parser is not claimed.

WASM bindings and graphical interfaces are outside the scope of this native implementation.

All data are synthetic. This lab is not a production financial service.

## License

MIT, as specified in the repository's root `LICENSE` file.

See `DEPENDENCIES.md` for external dependency versions, provenance and declared licenses.
