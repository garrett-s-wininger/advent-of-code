# Advent of Code 2022 - Day 5 Supply Stacks

## Requirements

CMake 3.13 or newer, Make, and a C++20 toolchain.

## Run

Run from the repository root with the path to your puzzle input file.

```sh
build_dir="$(mktemp -d)"
cmake -S CPP -B "$build_dir"
cmake --build "$build_dir" --target day_5
"$build_dir/2022/day_5" "/path/to/input.txt"
```
