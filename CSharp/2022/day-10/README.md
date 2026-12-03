# Advent of Code 2022 - Day 10 Cathode-Ray Tube

This folder contains the attempted solution to the tenth of the Advent of Code
2022 challenges. In this, we want to simulate a CPU containing noop and addx
instructions wich take varying cycles to complete. At certain points, we'll
take the value of the underlying register and multiply by the cycle count
to determine signal strength.

## Requirements

.NET SDK with .NET 6.0 targeting and runtime support.

## Run

Run from this directory with the path to your puzzle input file.

```sh
dotnet run -- "/path/to/input.txt"
```
