#!/bin/sh
set -eu

case "$1" in
    C) flags=CMAKE_C_FLAGS ;;
    CPP) flags=CMAKE_CXX_FLAGS ;;
    *) printf 'Usage: %s C|CPP\n' "$0" >&2; exit 2 ;;
esac

build_dir=$(mktemp -d)
trap 'rm -rf -- "$build_dir"' EXIT
cmake -S "$1" -B "$build_dir" "-D$flags=-Wall -Wextra -Werror"
cmake --build "$build_dir"
