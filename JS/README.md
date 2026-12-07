# Advent of Code in JavaScript

## Requirements

Node.js 24 or newer and npm. The [Nix shell](shell.nix) provides Node.js 24.

## Test

From this directory, install the locked dependencies and run the tests across
all years.

```sh
npm ci
npm test
```

For individual run and test commands, see [2015 Day 1](2015/day-01/) and
[2015 Day 2](2015/day-02/).

## Lint

Run `npm run lint` from this directory after `npm ci`. New year and day folders
under `JS/` share this setup.
