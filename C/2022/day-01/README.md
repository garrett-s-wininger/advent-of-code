# Advent of Code 2022 - Day 1 Calorie Counting

## Requirements

CMake 3.13 or newer, Make, and a C toolchain with POSIX `getline`.

## Run

Run from the repository root with the path to your puzzle input file.

```sh
build_dir="$(mktemp -d)"
cmake -S C -B "$build_dir"
cmake --build "$build_dir" --target day_1
"$build_dir/2022/day_1" "/path/to/input.txt"
```

Use a blank line between groups.
