#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

echo "=== [1/4] Scanning for Forbidden Dropped Files & Directories ==="
FORBIDDEN_DIRS=(".vscode" ".idea")
for dir in "${FORBIDDEN_DIRS[@]}"; do
  if [ -d "$dir" ]; then
    echo "[FAIL] Forbidden directory detected: $dir"
    exit 1
  fi
done

FORBIDDEN_FILES=$(find . -path ./node_modules -prune -o -path ./.next -prune -o -path ./.git -prune -o \
  \( -iname "*.bat" -o -iname "*.cmd" -o -iname "*.ps1" -o -iname "*.vbs" -o -iname "*.exe" \
     -o -iname "*.dll" -o -iname "*.scr" -o -iname "*.msi" -o -iname "*.com" -o -iname "*.pif" \) -print)

if [ -n "$FORBIDDEN_FILES" ]; then
  echo "[FAIL] Forbidden executable/script files detected:"
  echo "$FORBIDDEN_FILES"
  exit 1
fi

UNAUTHORIZED_SH=$(find . -path ./node_modules -prune -o -path ./.next -prune -o -path ./.git -prune -o -path ./scripts -prune -o -iname "*.sh" -print)
if [ -n "$UNAUTHORIZED_SH" ]; then
  echo "[FAIL] Unauthorized .sh scripts detected outside scripts/:"
  echo "$UNAUTHORIZED_SH"
  exit 1
fi
echo "[PASS] Zero forbidden dropped files or directories."

echo "=== [2/4] Scanning for Remote Code Injection & Arbitrary Execution ==="
INJECTION_HITS=$(grep -rnE --exclude-dir={node_modules,.next,.git,scripts} --exclude="pnpm-lock.yaml" \
  '(\beval\s*\(|new\s+Function\s*\(|child_process|\bexecSync\b|\bspawnSync\b|setTimeout\s*\(\s*["'\''`]|setInterval\s*\(\s*["'\''`]|curl\s+.*\|\s*(ba)?sh|wget\s+.*\|\s*(ba)?sh|dangerouslySetInnerHTML)' \
  app/ components/ hooks/ lib/ 2>/dev/null || true)

if [ -n "$INJECTION_HITS" ]; then
  echo "[FAIL] Remote code injection or unsafe execution pattern detected:"
  echo "$INJECTION_HITS"
  exit 1
fi
echo "[PASS] Zero remote code injection or arbitrary execution patterns."

echo "=== [3/4] Scanning for Obfuscated or Malformed Code ==="
OBFUSCATION_HITS=$(grep -rnE --exclude-dir={node_modules,.next,.git,scripts} --exclude="pnpm-lock.yaml" \
  '((\\x[0-9a-fA-F]{2}){8,}|(\\u00[0-9a-fA-F]{2}){8,}|atob\s*\(.*eval|Buffer\.from\s*\(.*base64.*eval)' \
  app/ components/ hooks/ lib/ 2>/dev/null || true)

if [ -n "$OBFUSCATION_HITS" ]; then
  echo "[FAIL] Obfuscated escape chain or base64 execution detected:"
  echo "$OBFUSCATION_HITS"
  exit 1
fi

# Check for Trojan Source bidirectional Unicode characters
BIDI_HITS=$(grep -rnP --exclude-dir={node_modules,.next,.git,scripts} --exclude="pnpm-lock.yaml" \
  '[\x{202A}-\x{202E}\x{2066}-\x{2069}]' app/ components/ hooks/ lib/ 2>/dev/null || true)
if [ -n "$BIDI_HITS" ]; then
  echo "[FAIL] Trojan-Source bidirectional Unicode characters detected:"
  echo "$BIDI_HITS"
  exit 1
fi

# Check for single-line obfuscated blobs (>4,000 chars) in source code
LONG_LINES=$(find app components hooks lib -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.mjs" \) \
  -exec awk 'length($0) > 4000 { print FILENAME ":" FNR " (length " length($0) ")" }' {} +)
if [ -n "$LONG_LINES" ]; then
  echo "[FAIL] Single-line obfuscated blob (>4000 chars) detected:"
  echo "$LONG_LINES"
  exit 1
fi
echo "[PASS] Zero obfuscated or malformed code."

echo "=== [4/4] Scanning for Supply-Chain Hooks & Hardcoded Secrets ==="
LIFECYCLE_HOOKS=$(grep -E '"(preinstall|install|postinstall)"\s*:' package.json || true)
if [ -n "$LIFECYCLE_HOOKS" ]; then
  echo "[FAIL] Unauthorized lifecycle hooks detected in package.json:"
  echo "$LIFECYCLE_HOOKS"
  exit 1
fi

if [ -f "pnpm-lock.yaml" ]; then
  BAD_LOCK_URLS=$(grep -nE 'tarball:\s*http://|git\+http://|git://' pnpm-lock.yaml || true)
  if [ -n "$BAD_LOCK_URLS" ]; then
    echo "[FAIL] Non-HTTPS/untrusted tarball URLs detected in pnpm-lock.yaml:"
    echo "$BAD_LOCK_URLS"
    exit 1
  fi
fi

SECRET_HITS=$(grep -rnE --exclude-dir={node_modules,.next,.git,scripts} --exclude="pnpm-lock.yaml" --exclude="mandatory.md" \
  '(sk_live_[0-9a-zA-Z]{10,}|SUPABASE_SERVICE_ROLE_KEY\s*=\s*["'\'']?eyJ|ghp_[0-9a-zA-Z]{20,}|AIza[0-9A-Za-z\-_]{35}|-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----)' \
  . 2>/dev/null || true)

if [ -n "$SECRET_HITS" ]; then
  echo "[FAIL] Hardcoded secret prefix detected:"
  echo "$SECRET_HITS"
  exit 1
fi
echo "[PASS] Zero supply-chain hooks or hardcoded secrets."
echo "=== ALL ANTI-MALWARE & SECURITY GATES PASSED ==="
