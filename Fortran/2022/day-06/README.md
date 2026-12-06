# Advent of Code 2022 - Day 6 Tuning Trouble

## Requirements

CMake 3.13 or newer, Make, and a Fortran 2008 toolchain.

## Run

Run from the repository root with the path to your puzzle input file.

```sh
build_dir="$(mktemp -d)"
cmake -S Fortran -B "$build_dir"
cmake --build "$build_dir" --target day_6
"$build_dir/2022/day_6" "/path/to/input.txt"
```
