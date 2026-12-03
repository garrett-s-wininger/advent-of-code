# Advent of Code 2022 - Day 2 Rock Paper Scissors

## Requirements

CMake 3.13 or newer and Make for the commands below. The root project uses C
and Fortran compilers, a C++20 compiler, and a GNU-compatible assembler and
linker on x86-64 Linux.

## Run

Run from the repository root with the path to your puzzle input file.

```sh
build_dir="$(mktemp -d)"
cmake -S . -B "$build_dir"
cmake --build "$build_dir" --target day_2
"$build_dir/x86_64/2022/day_2" "/path/to/input.txt"
```

Use LF line endings for the strategy guide. Run the executable in a terminal
to see its output.
