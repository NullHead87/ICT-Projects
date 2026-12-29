#!/usr/bin/env bash
# Adapted from shell-3, task 4. Count visible directory entries.
set -u
if (( $# == 0 )); then echo 'Usage: count-entries.sh DIRECTORY ...' >&2; exit 1; fi
shopt -s nullglob
result=0
for dir in "$@"; do
  if [[ ! -d "$dir" || ! -r "$dir" || ! -x "$dir" ]]; then
    printf 'Cannot list %s\n' "$dir" >&2
    result=1
    continue
  fi
  entries=("$dir"/*)
  printf '%s: %d\n' "$dir" "${#entries[@]}"
done
exit "$result"
