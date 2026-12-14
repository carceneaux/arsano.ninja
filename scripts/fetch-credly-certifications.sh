#!/usr/bin/env bash

set -euo pipefail

readonly profile_url="${CREDLY_PROFILE_URL:-https://www.credly.com/users/chris-arceneaux}"
readonly output_dir="data"
readonly output_file="${output_dir}/credly_certifications.json"
readonly temporary_file="$(mktemp)"

trap 'rm -f "$temporary_file"' EXIT

mkdir -p "$output_dir"
curl --fail --silent --show-error "${profile_url%/}/badges.json" \
    --output "$temporary_file"

jq --exit-status '
    .metadata and
    (.data | type == "array") and
    ([.data[] | select(.public and .state == "accepted")] | length > 0)
' "$temporary_file" >/dev/null

mv "$temporary_file" "$output_file"
