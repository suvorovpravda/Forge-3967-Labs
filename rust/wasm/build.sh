#!/bin/sh
# Run from rust/ with cached dependencies.
set -eu
export RUSTUP_AUTO_INSTALL=0
toolchain=1.101.0
target=wasm32-unknown-unknown
set -- --release --locked --offline --target "$target" --example budget_wasm

# Resolve the configured host without provisioning a toolchain.
host="$(rustup show home >/dev/null && rustup show | sed -n 's/^Default host: //p')"
test -n "$host" || {
    echo "Unable to determine Rustup default host" >&2
    exit 1
}

toolchain="$toolchain-$host"

if ! rustup toolchain list | awk '{print $1}' | grep -Fxq "$toolchain"; then
    echo "Missing pinned Rust toolchain: $toolchain" >&2
    echo "Provision it explicitly before running this offline build." >&2
    exit 1
fi

installed_targets="$(rustup "+$toolchain" target list --installed)"

if printf '%s\n' "$installed_targets" | grep -qx "$target"; then
    exec cargo "+$toolchain" build "$@"
fi

# Opt in explicitly because building std from rust-src uses unstable Cargo.
if [ "${BUILD_STD:-0}" != 1 ]; then
    echo "Missing target. Provision with rustup target add --toolchain $toolchain $target" >&2
    exit 1
fi
sources="$(rustc "+$toolchain" --print sysroot)/lib/rustlib/src/rust/library/vendor"
test -d "$sources" || { echo "Missing matching rust-src vendor directory" >&2; exit 1; }
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
cargo "+$toolchain" vendor --locked --offline --versioned-dirs "$tmp/vendor" > "$tmp/config.toml"
for dep in "$sources"/*; do
    if [ ! -e "$tmp/vendor/${dep##*/}" ]; then
        ln -s "$dep" "$tmp/vendor/"
    fi
done
RUSTFLAGS="--remap-path-prefix=$tmp/vendor=/vendor" RUSTC_BOOTSTRAP=1 cargo "+$toolchain" -Z build-std=std,panic_abort \
    --config "$tmp/config.toml" build "$@"
