#!/usr/bin/env bash
# run-fr.sh — Generic runner cho 1 FR.
#
# Usage:
#   npm run fr -- fr-ii-04                     # chạy full FR
#   npm run fr -- fr-ii-04 "TC-03"             # chạy 1 TC (grep)
#   HEADED=1 npm run fr -- fr-ii-04            # chạy headed
#   APP_URL=http://staging:3000 npm run fr -- fr-ii-04
#
# Steps:
#   1. Validate FR project tồn tại trong playwright.config.ts
#   2. Clear .auth/ cache (force re-login)
#   3. Clear test artifacts cũ (test-results/, playwright-report/)
#   4. Health check APP_URL + MAILHOG_URL
#   5. Clear MailHog inbox
#   6. Chạy Playwright cho project này
#   7. In summary + path tới HTML report

set -euo pipefail

FR="${1:-}"
GREP_ARG="${2:-}"

if [[ -z "$FR" ]]; then
  echo "Usage: npm run fr -- <fr-id> [tc-pattern]"
  echo "Example: npm run fr -- fr-ii-04"
  echo "         npm run fr -- fr-ii-04 TC-03"
  exit 1
fi

APP_URL="${APP_URL:-http://103.172.236.130:3000}"
MAILHOG_URL="${MAILHOG_URL:-http://103.172.236.130:8025}"
HEADED="${HEADED:-0}"

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Running FR: $FR"
echo "  APP_URL:    $APP_URL"
echo "  MAILHOG:    $MAILHOG_URL"
echo "  HEADED:     $HEADED"
[[ -n "$GREP_ARG" ]] && echo "  GREP:       $GREP_ARG"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# 1. Validate FR exists
if ! grep -q "name: '$FR'" playwright.config.ts; then
  echo "✗ FR '$FR' không tồn tại trong playwright.config.ts"
  echo "  FR hiện có:"
  grep -oE "name: '[a-z0-9-]+'" playwright.config.ts | sort -u | sed "s/name: '/    - /" | sed "s/'$//"
  exit 1
fi
echo "✓ FR '$FR' tồn tại"

# 2. Clear caches
echo "→ Clear .auth/, test-results/, playwright-report/, test-results.json"
rm -rf .auth test-results playwright-report test-results.json

# 3. Health check app
echo -n "→ Health check APP_URL... "
if curl -fsS --max-time 10 "$APP_URL/login" > /dev/null 2>&1; then
  echo "ok"
else
  echo "FAIL (app không với tới được)"
  exit 1
fi

# 4. Health check MailHog
echo -n "→ Health check MAILHOG_URL... "
if curl -fsS --max-time 10 "$MAILHOG_URL/api/v2/messages" > /dev/null 2>&1; then
  echo "ok"
else
  echo "FAIL (MailHog không với tới được)"
  exit 1
fi

# 5. Clear MailHog
echo -n "→ Clear MailHog inbox... "
curl -fsS -X DELETE "$MAILHOG_URL/api/v1/messages" > /dev/null 2>&1 && echo "ok" || echo "skipped"

# 6. Run tests
echo "→ Running Playwright..."
CMD=(npx playwright test --project="$FR")
[[ "$HEADED" == "1" ]] && CMD+=(--headed)
[[ -n "$GREP_ARG" ]] && CMD+=(-g "$GREP_ARG")

set +e
APP_URL="$APP_URL" MAILHOG_URL="$MAILHOG_URL" "${CMD[@]}"
EXIT_CODE=$?
set -e

# 7. Summary
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
if [[ $EXIT_CODE -eq 0 ]]; then
  echo "  ✅ DONE — all tests passed"
else
  echo "  ⚠️  DONE — some tests failed (exit=$EXIT_CODE)"
fi
echo "  HTML Report: playwright-report/index.html"
echo "  Open: npm run report"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

exit $EXIT_CODE
