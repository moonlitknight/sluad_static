#!/bin/bash

SCREENSHOT_DIR="/shared/gitlab/screenshots-i18n"
mkdir -p "$SCREENSHOT_DIR"

BASE_URL="http://192.168.1.243:8341"

# Test pages and locales
LOCALES=("ca" "en" "es" "fr")
PAGES=("" "about" "indexlisa" "blog")
VIEWPORTS=("--viewport-size=375,812" "--viewport-size=768,1024" "--viewport-size=1440,900")
VIEWPORT_NAMES=("mobile" "tablet" "desktop")

echo "Starting i18n layout tests..."
echo "Testing ${#LOCALES[@]} locales × ${#PAGES[@]} pages × ${#VIEWPORTS[@]} viewports"

for locale in "${LOCALES[@]}"; do
  for page in "${PAGES[@]}"; do
    for i in "${!VIEWPORTS[@]}"; do
      viewport="${VIEWPORTS[$i]}"
      viewport_name="${VIEWPORT_NAMES[$i]}"
      
      if [ "$locale" = "ca" ]; then
        if [ -z "$page" ]; then
          url="$BASE_URL/"
          page_name="homepage"
        else
          url="$BASE_URL/$page"
          page_name="$page"
        fi
      else
        if [ -z "$page" ]; then
          url="$BASE_URL/$locale/"
          page_name="homepage"
        else
          url="$BASE_URL/$locale/$page"
          page_name="$page"
        fi
      fi
      
      output_file="$SCREENSHOT_DIR/${page_name}-${locale}-${viewport_name}.png"
      
      echo "Testing: $locale - $page_name - $viewport_name"
      npx playwright screenshot --full-page $viewport "$url" "$output_file" 2>&1 | grep -v "Navigating\|Capturing"
    done
  done
done

echo ""
echo "Screenshots saved to: $SCREENSHOT_DIR/"
ls -lh "$SCREENSHOT_DIR/" | wc -l
