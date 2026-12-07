# Advent of Code

This repository contains the source code as written for my attempts of the
[Advent of Code](https://adventofcode.com) challenge which is held annually.
The source directory structure is split into a few levels. First, we have the
various programming languages in which I have attempted solutions. Second, we
have the particular years that the solutions were attempted. Finally, we have
the actual solution folders for individual day attempts. The structure was
chosen in an attempt to make it easiest to look at languages of interest, rather
than solutions for specific years.

Day folders use `<Language>/<Year>/day-<DD>/`, with two digits for the day.

Elixir umbrella projects use `Elixir/<Year>/apps/day_<N>/` because Mix
requires each app directory to match its application name.

## CMake builds

Build all four CMake projects from the repository root.

```sh
build_dir="$(mktemp -d)"
cmake -S . -B "$build_dir"
cmake --build "$build_dir"
```

To build a single language, pass `C`, `CPP`, `Fortran`, or `x86_64` to
`-S` and use a fresh build directory. The run guides below list the
requirements and commands for each solution.

## .NET builds

Use a .NET SDK with .NET 6.0 targeting support to build the C#, F#, and VB.NET
projects together from the repository root.

```sh
dotnet build AdventOfCode.sln
```

See the individual run guides in the solution index for puzzle input commands.

## Linting

Install [prek](https://prek.j178.dev/installation/) and run these commands from
the repository root to enable the Git hook and check all tracked files.

```sh
prek install
prek run --all-files
```

The hook fixes trailing whitespace and final newlines, checks YAML, JSON, TOML,
and XML syntax, guards against large added files, and runs Ruff on Python code.

Language-specific hooks run when matching source or project files change.
Install the relevant toolchain before running a language's check.

| Language | Check | Setup |
| --- | --- | --- |
| JavaScript | ESLint across all years | Node.js 24 or newer and `npm ci` in [JS/](JS/) |
| TypeScript | Strict type checking with `tsc` across all years | Node.js 24 or newer and `npm ci` in [JS/](JS/) |
| Elixir | `mix format --check-formatted` | Elixir and Erlang/OTP |
| Go | `gofmt` and `go vet` | Go |
| Rust | rustfmt and Clippy across the workspace | rustup and the [Rust workspace](Rust/) |
| C and C++ | Standalone CMake builds with compiler warnings as errors | CMake, Make, and a GCC- or Clang-compatible toolchain |
| C#, F#, and VB.NET | Project and solution builds with compiler warnings as errors | .NET SDK with .NET 6.0 targeting support |

Elixir, Go, and .NET checks locate the project for each changed file. Add new
native targets to the language's CMake project so the build check sees them.

Run `prek run <hook-id> --all-files` to check a single language.

## Solution index

| Year | Day | Language | Parts |
| --- | --- | --- | --- |
| 2015 | 01 | [Elixir](Elixir/2015/apps/day_1/) | 1 |
| 2015 | 01 | [JavaScript](JS/2015/day-01/) | 1, 2 |
| 2015 | 02 | [JavaScript](JS/2015/day-02/) | 1 |
| 2022 | 01 | [Ada](Ada/2022/day-01/) | 2 |
| 2022 | 01 | [C](C/2022/day-01/) | 1 |
| 2022 | 02 | [Awk](Awk/2022/day-02/) | 2 |
| 2022 | 02 | [x86-64 Assembly](x86_64/2022/day-02/) | 1 |
| 2022 | 03 | [F#](FSharp/2022/day-03/) | 1 |
| 2022 | 03 | [Java](Java/2022/day-03/) | 2 |
| 2022 | 04 | [Erlang](Erlang/2022/day-04/) | 1 |
| 2022 | 04 | [Octave](Octave/2022/day-04/) | 2 |
| 2022 | 05 | [C++](CPP/2022/day-05/) | 1 |
| 2022 | 05 | [Go](Golang/2022/day-05/) | 2 |
| 2022 | 06 | [Fortran](Fortran/2022/day-06/) | 1 |
| 2022 | 07 | [PHP](PHP/2022/day-07/) | 1 |
| 2022 | 08 | [Haskell](Haskell/2022/day-08/) | 1 |
| 2022 | 09 | [VB.NET](VB.Net/2022/day-09/) | 1 |
| 2022 | 10 | [C#](CSharp/2022/day-10/) | 1 |
| 2022 | 11 | [Python](Python/2022/day-11/) | 1 |
| 2022 | 12 | [Perl](Perl/2022/day-12/) | 1 |
| 2022 | 13 | [Ruby](Ruby/2022/day-13/) | 1 |
| 2023 | 01 | [Rakudo](Rakudo/2023/day-01/) | 1 |
| 2024 | 01 | [Elixir](Elixir/2024/apps/day_1/) | 1, 2 |
| 2024 | 02 | [Elixir](Elixir/2024/apps/day_2/) | 1, 2 |
| 2024 | 03 | [Elixir](Elixir/2024/apps/day_3/) | 1, 2 |
