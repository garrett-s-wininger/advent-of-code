# Advent of Code 2022 - Day 1 Calorie Counting

## Requirements

CMake 3.13 or newer and Make for the commands below. The root project uses C
and Fortran compilers, a C++20 compiler, and a GNU-compatible assembler and
linker on x86-64 Linux.

## Run

Run from the repository root with the path to your puzzle input file.

```sh
build_dir="$(mktemp -d)"
cmake -S . -B "$build_dir"
cmake --build "$build_dir" --target day_1
"$build_dir/C/2022/day_1" "/path/to/input.txt"
```

Include a blank line after the final group so it is counted.
