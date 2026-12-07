# Advent of Code in Rust

Use [rustup](https://rustup.rs/) and run Cargo commands from this directory.
The workspace selects stable Rust with rustfmt and Clippy.

```sh
cargo run --locked -p aoc-2026-day-01
cargo test --workspace --locked
cargo fmt --all -- --check
cargo clippy --workspace --all-targets --all-features --locked -- -D warnings
```

Add a binary crate under `<year>/day-<DD>/` and name it
`aoc-<year>-day-<DD>`. Copy the Day 1 manifest's workspace settings so the
new crate inherits the edition and lints. Cargo discovers matching day
crates and shares this workspace's lockfile and build directory.

The workspace denies Clippy's `all`, `pedantic`, `nursery`, and `cargo` lint
groups, along with selected restrictions such as `unwrap_used` and
`indexing_slicing`. It forbids unsafe code and requires reasons for explicit
lint allowances. The stable rustfmt configuration applies to every crate.
