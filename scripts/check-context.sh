#!/usr/bin/env bash
# ============================================================
# HMD Context Verification
# Run at the start of every Claude Code session.
# Verifies that all critical context files exist and are readable.
# Exits non-zero if context is incomplete.
# Usage: ./scripts/check-context.sh
# ============================================================

set -euo pipefail

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
BOLD='\033[1m'
NC='\033[0m' # No Color

# Counters
ERRORS=0
WARNINGS=0

echo ""
echo "${BOLD}${BLUE}╔════════════════════════════════════════════════╗${NC}"
echo "${BOLD}${BLUE}║  HMD Context Verification                      ║${NC}"
echo "${BOLD}${BLUE}╚════════════════════════════════════════════════╝${NC}"
echo ""

# ---- Required context files ----
REQUIRED_FILES=(
  "CLAUDE.md"
  "docs/language-policy.md"
  "docs/design-system.md"
  "docs/component-patterns.md"
  "docs/copy-voice.md"
  "docs/decision-log.md"
  "docs/seo-keyword-map.md"
  "src/styles/tokens.css"
  ".claude/settings.json"
)

echo "${BOLD}Checking required context files...${NC}"
for file in "${REQUIRED_FILES[@]}"; do
  if [ -f "$file" ]; then
    echo "  ${GREEN}✓${NC} $file"
  else
    echo "  ${RED}✗${NC} $file ${RED}(MISSING)${NC}"
    ERRORS=$((ERRORS + 1))
  fi
done
echo ""

# ---- File freshness check ----
echo "${BOLD}Checking file freshness...${NC}"
THIRTY_DAYS_AGO=$(date -d "30 days ago" +%s 2>/dev/null || date -v-30d +%s)

for file in "CLAUDE.md" "docs/decision-log.md"; do
  if [ -f "$file" ]; then
    FILE_MOD=$(stat -c %Y "$file" 2>/dev/null || stat -f %m "$file")
    if [ "$FILE_MOD" -lt "$THIRTY_DAYS_AGO" ]; then
      echo "  ${YELLOW}⚠${NC} $file ${YELLOW}(not updated in 30+ days)${NC}"
      WARNINGS=$((WARNINGS + 1))
    else
      echo "  ${GREEN}✓${NC} $file (recent)"
    fi
  fi
done
echo ""

# ---- Locked files protection ----
echo "${BOLD}Checking locked files are present...${NC}"
if [ -d "docs/locked/prototypes" ]; then
  PROTOTYPE_COUNT=$(find docs/locked/prototypes -name "*.html" -type f | wc -l)
  if [ "$PROTOTYPE_COUNT" -ge 1 ]; then
    echo "  ${GREEN}✓${NC} docs/locked/prototypes/ contains $PROTOTYPE_COUNT HTML prototypes"
  else
    echo "  ${YELLOW}⚠${NC} docs/locked/prototypes/ exists but is empty"
    WARNINGS=$((WARNINGS + 1))
  fi
else
  echo "  ${YELLOW}⚠${NC} docs/locked/prototypes/ not found (expected for new project)"
  WARNINGS=$((WARNINGS + 1))
fi
echo ""

# ---- Git status sanity ----
echo "${BOLD}Git status...${NC}"
if [ -d ".git" ]; then
  BRANCH=$(git branch --show-current 2>/dev/null || echo "unknown")
  LAST_COMMIT=$(git log -1 --oneline 2>/dev/null || echo "no commits yet")
  CHANGES=$(git status --porcelain | wc -l | tr -d ' ')

  echo "  Branch:       ${BLUE}$BRANCH${NC}"
  echo "  Last commit:  $LAST_COMMIT"
  echo "  Uncommitted:  ${CHANGES} file(s)"

  if [ "$BRANCH" = "main" ] || [ "$BRANCH" = "master" ]; then
    echo "  ${YELLOW}⚠${NC} You're on the main branch. Create a feature branch before changes."
    WARNINGS=$((WARNINGS + 1))
  fi
else
  echo "  ${YELLOW}⚠${NC} No git repository initialized."
  WARNINGS=$((WARNINGS + 1))
fi
echo ""

# ---- Summary ----
echo "${BOLD}╔════════════════════════════════════════════════╗${NC}"
if [ "$ERRORS" -eq 0 ] && [ "$WARNINGS" -eq 0 ]; then
  echo "${BOLD}║  ${GREEN}Context complete. Ready to work.${NC}              ${BOLD}║${NC}"
elif [ "$ERRORS" -eq 0 ]; then
  echo "${BOLD}║  ${YELLOW}Context complete with $WARNINGS warning(s).${NC}            ${BOLD}║${NC}"
else
  echo "${BOLD}║  ${RED}MISSING $ERRORS critical file(s). FIX BEFORE WORK.${NC} ${BOLD}║${NC}"
fi
echo "${BOLD}╚════════════════════════════════════════════════╝${NC}"
echo ""

# ---- Reminder ----
echo "${BOLD}Reminders before starting work:${NC}"
echo "  1. Read CLAUDE.md if you haven't this session"
echo "  ${BOLD}2. 🇮🇸 ICELANDIC is the primary language. EN is secondary.${NC}"
echo "     ${YELLOW}Always write IS first. See docs/language-policy.md${NC}"
echo "  3. Check docs/decision-log.md for recent decisions"
echo "  4. For design work: docs/design-system.md + docs/component-patterns.md"
echo "  5. For copy work: docs/copy-voice.md + relevant docs/copy/*"
echo "  6. For SEO work: docs/seo-keyword-map.md"
echo ""

# ---- Exit code ----
if [ "$ERRORS" -gt 0 ]; then
  exit 1
fi
exit 0
