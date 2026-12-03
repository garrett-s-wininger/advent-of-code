# Advent of Code 2015 - Day 2 I Was Told There Would Be No Math

## Requirements

Node.js, plus npm for the tests. The [year's Nix shell](../shell.nix) provides
Node.js 20.

## Run

Run from this directory with the path to your puzzle input file.

```sh
node main.js "/path/to/input.txt"
```

Use one set of dimensions per line and omit the final newline. An empty line produces `NaN`.

You can also pass a single input string.

```sh
node main.js '2x3x4'
```

## Test

Run from this directory.

```sh
npm ci
npm test
```
