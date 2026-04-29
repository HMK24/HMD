#!/usr/bin/env bash
# ============================================================
# HMD Lighthouse Check
# Runs Lighthouse against the local preview server and validates
# scores meet the 95+ requirement on every category.
# Usage: ./scripts/lighthouse-check.sh [url]
# ============================================================

set -euo pipefail

GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BOLD='\033[1m'
NC='\033[0m'

URL="${1:-http://localhost:4322}"
THRESHOLD=95
REPORT_DIR=".lighthouseci"

mkdir -p "$REPORT_DIR"

echo ""
echo "${BOLD}Running Lighthouse against $URL...${NC}"
echo ""

# Check if lighthouse CLI is available
if ! command -v lighthouse &> /dev/null; then
  echo "${YELLOW}Lighthouse CLI not found. Install with:${NC}"
  echo "  npm install -g lighthouse"
  echo ""
  echo "Or run via npx:"
  echo "  npx lighthouse $URL --view"
  exit 1
fi

# Run Lighthouse
TIMESTAMP=$(date +%Y%m%d-%H%M%S)
REPORT_PATH="$REPORT_DIR/lighthouse-$TIMESTAMP.json"

lighthouse "$URL" \
  --output=json \
  --output=html \
  --output-path="$REPORT_DIR/lighthouse-$TIMESTAMP" \
  --quiet \
  --chrome-flags="--headless --no-sandbox"

# Parse scores from JSON
PERF=$(jq '.categories.performance.score * 100 | floor' "$REPORT_PATH")
A11Y=$(jq '.categories.accessibility.score * 100 | floor' "$REPORT_PATH")
BP=$(jq '.categories["best-practices"].score * 100 | floor' "$REPORT_PATH")
SEO=$(jq '.categories.seo.score * 100 | floor' "$REPORT_PATH")

echo ""
echo "${BOLD}Lighthouse scores:${NC}"
echo ""

print_score() {
  local label="$1"
  local score="$2"
  if [ "$score" -ge "$THRESHOLD" ]; then
    echo "  ${GREEN}✓${NC} $label: ${GREEN}$score${NC} / 100"
  else
    echo "  ${RED}✗${NC} $label: ${RED}$score${NC} / 100 (below $THRESHOLD)"
  fi
}

print_score "Performance     " "$PERF"
print_score "Accessibility   " "$A11Y"
print_score "Best Practices  " "$BP"
print_score "SEO             " "$SEO"

echo ""
echo "Full HTML report: $REPORT_DIR/lighthouse-$TIMESTAMP.report.html"
echo ""

# Pass/fail
if [ "$PERF" -lt "$THRESHOLD" ] || [ "$A11Y" -lt "$THRESHOLD" ] || [ "$BP" -lt "$THRESHOLD" ] || [ "$SEO" -lt "$THRESHOLD" ]; then
  echo "${RED}${BOLD}FAILED.${NC} One or more categories below $THRESHOLD threshold."
  echo "Performance budget violation. Do not deploy."
  exit 1
else
  echo "${GREEN}${BOLD}PASSED.${NC} All categories ≥ $THRESHOLD."
  exit 0
fi
