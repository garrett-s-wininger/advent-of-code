#!/bin/sh
set -eu

language=$1
shift

find_project() {
    file=$1
    directory=${file%/*}
    case "$language:$file" in
        dotnet:*.sln)
            printf '%s\n' "$file"
            return
            ;;
        elixir:Elixir/*/apps/*)
            year=${file#Elixir/}
            directory=Elixir/${year%%/*}
            # Mix checks all child apps from the umbrella root.
            if [ ! -f "$directory/mix.exs" ]; then directory=${file%/*}; fi
            ;;
    esac

    while [ "$directory" != "." ]; do
        case "$language" in
            elixir) set -- "$directory"/mix.exs ;;
            go) set -- "$directory"/go.mod ;;
            dotnet) set -- "$directory"/*.csproj "$directory"/*.fsproj "$directory"/*.vbproj ;;
        esac
        for manifest do
            if [ -f "$manifest" ]; then
                printf '%s\n' "$directory"
                return
            fi
        done
        directory=$(dirname "$directory")
    done

    printf 'No %s project found for %s\n' "$language" "$file" >&2
    return 1
}

check_project() {
    project=$1
    shift
    case "$language:$project" in
        elixir:*)
            # Check new scripts even before they are listed in a formatter glob.
            check_all=false
            remaining=$#
            while [ "$remaining" -gt 0 ]; do
                source=$1
                shift
                remaining=$((remaining - 1))
                if [ "$(find_project "$source")" != "$project" ]; then continue; fi
                case "$source" in
                    */.formatter.exs|*/mix.lock) check_all=true ;;
                esac
                case "$source" in
                    *.ex|*.exs) set -- "$@" "${source#"$project"/}" ;;
                esac
            done
            (
                cd "$project"
                if [ "$check_all" = true ] && [ "$#" -gt 0 ]; then
                    mix format --check-formatted
                fi
                mix format --check-formatted "$@"
            )
            ;;
        go:*) (
            cd "$project"
            unformatted=$(gofmt -l .)
            if [ -n "$unformatted" ]; then
                printf 'Run gofmt on these files in %s:\n%s\n' "$project" "$unformatted" >&2
                return 1
            fi
            go vet ./...
            ) ;;
        dotnet:*.sln) dotnet build "$project" -m:1 -p:TreatWarningsAsErrors=true ;;
        dotnet:*)
            for manifest in "$project"/*.csproj "$project"/*.fsproj "$project"/*.vbproj; do
                if [ -f "$manifest" ]; then
                    dotnet build "$manifest" -m:1 -p:TreatWarningsAsErrors=true
                fi
            done
            ;;
    esac
}

newline='
'
checked=$newline
for file do
    project=$(find_project "$file")
    case "$checked" in
        *"$newline$project$newline"*) continue ;;
    esac
    check_project "$project" "$@"
    checked="$checked$project$newline"
done
