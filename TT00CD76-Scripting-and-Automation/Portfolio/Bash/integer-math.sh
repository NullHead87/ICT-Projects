#!/usr/bin/env bash
# Adapted from shell-1, task 1. Limit operands to nine digits.
if [[ $# != 2 || ! $1 =~ ^-?(0|[1-9][0-9]{0,8})$ || ! $2 =~ ^-?(0|[1-9][0-9]{0,8})$ ]]; then
  echo 'Supply two decimal integers without leading zeros (up to nine digits).' >&2
  exit 1
fi
printf 'Sum: %d\nDifference: %d\nProduct: %d\n' "$(($1 + $2))" "$(($1 - $2))" "$(($1 * $2))"
