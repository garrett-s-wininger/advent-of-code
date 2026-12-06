# Advent of Code 2022 - Day 2 Rock Paper Scissors

## Requirements

CMake 3.13 or newer, Make, and an x86-64 Linux toolchain with a compiler driver
such as GCC that can assemble the source and link it against libc.

## Run

Run from the repository root with the path to your puzzle input file.

```sh
build_dir="$(mktemp -d)"
cmake -S x86_64 -B "$build_dir"
cmake --build "$build_dir" --target day_2
"$build_dir/2022/day_2" "/path/to/input.txt"
```

Use LF line endings for the strategy guide. Run the executable in a terminal
to see its output.
