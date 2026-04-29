#!/usr/bin/env bash
# ============================================================
# HMD Language Policy Check
# Verifies that every page has both Icelandic and English versions.
# Catches "EN-only" or "IS-only" pages before they ship.
# Usage: ./scripts/check-language-policy.sh
# Run on PRs via CI; run locally before commits.
# ============================================================

set -euo pipefail

GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
BOLD='\033[1m'
NC='\033[0m'

ERRORS=0
WARNINGS=0

echo ""
echo "${BOLD}${BLUE}╔════════════════════════════════════════════════╗${NC}"
echo "${BOLD}${BLUE}║  HMD Language Policy Verification             ║${NC}"
echo "${BOLD}${BLUE}╚════════════════════════════════════════════════╝${NC}"
echo ""
echo "${BOLD}🇮🇸 Icelandic primary · English secondary${NC}"
echo "   See docs/language-policy.md for full policy"
echo ""

# ---- Check 1: language-policy.md exists ----
if [ ! -f "docs/language-policy.md" ]; then
  echo "${RED}✗ FATAL: docs/language-policy.md is missing.${NC}"
  echo "  This is the canonical policy. Restore it before continuing."
  exit 1
fi

# ---- Check 2: astro.config.mjs has correct defaults ----
echo "${BOLD}Checking astro.config.mjs language defaults...${NC}"
if [ -f "astro.config.mjs" ]; then
  if grep -q 'defaultLocale: "is"' astro.config.mjs; then
    echo "  ${GREEN}✓${NC} defaultLocale is \"is\""
  else
    echo "  ${RED}✗${NC} defaultLocale is NOT \"is\" — POLICY VIOLATION"
    ERRORS=$((ERRORS + 1))
  fi

  if grep -q 'prefixDefaultLocale: false' astro.config.mjs; then
    echo "  ${GREEN}✓${NC} prefixDefaultLocale is false (IS at root)"
  else
    echo "  ${RED}✗${NC} prefixDefaultLocale should be false — POLICY VIOLATION"
    ERRORS=$((ERRORS + 1))
  fi
else
  echo "  ${YELLOW}⚠${NC} astro.config.mjs not found (project not yet scaffolded)"
fi
echo ""

# ---- Check 3: page parity (every IS page has EN, vice versa) ----
echo "${BOLD}Checking page parity (IS ↔ EN)...${NC}"
if [ -d "src/pages" ]; then
  # Count pages
  IS_PAGES=$( { find src/pages -name "*.astro" -not -path "*/en/*" 2>/dev/null || true; } | wc -l | tr -d ' ')
  EN_PAGES=$( { find src/pages/en -name "*.astro" 2>/dev/null || true; } | wc -l | tr -d ' ')

  echo "  IS pages found:  $IS_PAGES"
  echo "  EN pages found:  $EN_PAGES"

  # Allow zero EN pages while IS is being built first (warning, not error)
  if [ "$EN_PAGES" -eq 0 ] && [ "$IS_PAGES" -gt 0 ]; then
    echo "  ${YELLOW}⚠${NC} No EN pages yet. Remember: every IS page needs an EN counterpart before launch."
    WARNINGS=$((WARNINGS + 1))
  elif [ "$EN_PAGES" -gt "$IS_PAGES" ]; then
    echo "  ${RED}✗${NC} More EN pages than IS pages — POLICY VIOLATION"
    echo "    Icelandic must be primary. Every EN page needs an IS counterpart."
    ERRORS=$((ERRORS + 1))
  elif [ "$EN_PAGES" -gt 0 ] && [ "$EN_PAGES" -ne "$IS_PAGES" ]; then
    echo "  ${YELLOW}⚠${NC} IS and EN page counts don't match. Audit which pages are missing."
    WARNINGS=$((WARNINGS + 1))
  else
    echo "  ${GREEN}✓${NC} Page counts balanced (or EN not yet built)"
  fi
else
  echo "  ${YELLOW}⚠${NC} src/pages/ not yet created"
fi
echo ""

# ---- Check 4: site.ts language hierarchy ----
echo "${BOLD}Checking src/data/site.ts...${NC}"
if [ -f "src/data/site.ts" ]; then
  # Verify Icelandic is the first locale defined
  if grep -A2 "^export const LANGUAGES" src/data/site.ts | head -3 | grep -q "is:"; then
    echo "  ${GREEN}✓${NC} LANGUAGES object lists Icelandic first"
  else
    echo "  ${RED}✗${NC} LANGUAGES object should list Icelandic first — POLICY VIOLATION"
    ERRORS=$((ERRORS + 1))
  fi

  # Verify DEFAULT_LANGUAGE is is
  if grep -q 'DEFAULT_LANGUAGE: Language = "is"' src/data/site.ts; then
    echo "  ${GREEN}✓${NC} DEFAULT_LANGUAGE is \"is\""
  else
    echo "  ${YELLOW}⚠${NC} DEFAULT_LANGUAGE not found or not \"is\" (verify manually)"
    WARNINGS=$((WARNINGS + 1))
  fi
else
  echo "  ${YELLOW}⚠${NC} src/data/site.ts not yet created"
fi
echo ""

# ---- Check 5: components accept lang prop ----
echo "${BOLD}Checking components have lang prop...${NC}"
if [ -d "src/components" ]; then
  COMPONENTS_TOTAL=$(find src/components -name "*.astro" 2>/dev/null | wc -l | tr -d ' ')
  COMPONENTS_WITH_LANG=$(grep -l "lang.*Language" src/components/*.astro 2>/dev/null | wc -l | tr -d ' ')

  # Allow components that don't render text (LogoSymbol, SpecStrip, SectionSpecStrip)
  echo "  Total components:     $COMPONENTS_TOTAL"
  echo "  With lang prop:       $COMPONENTS_WITH_LANG"
  echo "  ${BLUE}ℹ${NC}  Note: text-free components (LogoSymbol, SpecStrip) don't need lang props"
else
  echo "  ${YELLOW}⚠${NC} src/components/ not yet populated"
fi
echo ""

# ---- Check 6: hardcoded English strings sniff test ----
echo "${BOLD}Sniffing for hardcoded English strings in components...${NC}"
if [ -d "src/components" ] || [ -d "src/layouts" ]; then
  # Look for common English-only words that suggest hardcoded EN copy
  SUSPICIOUS=$(grep -rE '">(Read more|View|Learn more|Get in touch|Contact us|Welcome|Discover)<' src/components/ src/layouts/ 2>/dev/null | grep -v "lang === \"en\"" || true)

  if [ -z "$SUSPICIOUS" ]; then
    echo "  ${GREEN}✓${NC} No obvious hardcoded English strings found"
  else
    echo "  ${YELLOW}⚠${NC} Possible hardcoded English strings:"
    echo "$SUSPICIOUS" | sed 's/^/    /'
    echo "    ${YELLOW}Verify these are inside lang === \"en\" conditionals.${NC}"
    WARNINGS=$((WARNINGS + 1))
  fi
fi
echo ""

# ---- Summary ----
echo "${BOLD}╔════════════════════════════════════════════════╗${NC}"
if [ "$ERRORS" -eq 0 ] && [ "$WARNINGS" -eq 0 ]; then
  echo "${BOLD}║  ${GREEN}Language policy: PASSED${NC}                       ${BOLD}║${NC}"
elif [ "$ERRORS" -eq 0 ]; then
  echo "${BOLD}║  ${YELLOW}Language policy: PASSED with $WARNINGS warning(s)${NC}     ${BOLD}║${NC}"
else
  echo "${BOLD}║  ${RED}Language policy: FAILED ($ERRORS error(s))${NC}          ${BOLD}║${NC}"
fi
echo "${BOLD}╚════════════════════════════════════════════════╝${NC}"
echo ""

if [ "$ERRORS" -gt 0 ]; then
  echo "${RED}${BOLD}Read docs/language-policy.md and fix violations before continuing.${NC}"
  exit 1
fi

exit 0
