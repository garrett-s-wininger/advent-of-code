# Advent of Code in JavaScript and TypeScript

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

## TypeScript

Run `npm run typecheck` after `npm ci`. The shared `tsconfig.json` checks
TypeScript files across all years. Node.js runs the source directly and
strips erasable types at runtime. Use `.mts` for ES modules and include the
file extension in local imports.

Name TypeScript Jest tests `*.test.mts` and import test functions from
`@jest/globals` for editor completion and type checking. Run them together
with the JavaScript suites using `npm test`.

```sh
node 2026/day-02/main.mts "/path/to/input.txt"
```
