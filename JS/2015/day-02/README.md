# Advent of Code 2015 - Day 2 I Was Told There Would Be No Math

## Requirements

Node.js 24 or newer, plus npm for the tests. The [JavaScript Nix shell](../../shell.nix)
provides Node.js 24.

## Run

Run from this directory with the path to your puzzle input file.

```sh
node main.js "/path/to/input.txt"
```

Use one set of dimensions per line. Blank lines are ignored.

You can also pass a single input string.

```sh
node main.js '2x3x4'
```

## Test

Run from [`JS/`](../../README.md).

```sh
npm ci
npm test -- 2015/day-02
```
