#!/bin/bash
# usage: mx.sh domain...  -> prints domain OK/NOMX/NULLMX
for d in "$@"; do
  j=$(curl -s "https://dns.google/resolve?name=$d&type=MX")
  n=$(echo "$j" | grep -o '"type":15,' | wc -l)
  if [ "$n" -eq 0 ]; then echo "$d NOMX"; continue; fi
  if echo "$j" | grep -qE '"data":"0 \.?"'; then echo "$d NULLMX"; else echo "$d OK"; fi
done
