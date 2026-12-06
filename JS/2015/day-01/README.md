# Advent of Code 2015 - Day 1 Not Quite Lisp

## Requirements

Node.js, plus npm for the tests. The [year's Nix shell](../shell.nix) provides
Node.js 20.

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

Run from [`JS/2015`](../README.md).

```sh
npm ci
npm test -- day-01
```
