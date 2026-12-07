# Advent of Code 2015 - Day 1 Not Quite Lisp

## Requirements

Node.js 24 or newer, plus npm for the tests. The [JavaScript Nix shell](../../shell.nix)
provides Node.js 24.

## Run

Run from this directory with the path to your puzzle input file.

```sh
node main.js "/path/to/input.txt"
```

You can also pass a single input string.

```sh
node main.js '(()'
```

## Test

Run from [`JS/`](../../README.md).

```sh
npm ci
npm test -- 2015/day-01
```
