#!/bin/bash
NAMESPACE="${1:-codebase_b1612_app}"
docker build -t "$NAMESPACE" .