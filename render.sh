#!/usr/bin/env bash
set -e
echo "============================================================"
echo " THE \$8.4 MILLION GAMBLE: How PSL Is Raiding the IPL"
echo " Remotion v4 Local Renderer (1920x1080 @ 60fps)"
echo "============================================================"
echo "[1] Full 1080p60 Broadcast Render"
echo "[2] Fast 720p30 Draft Check Render"
echo "[3] Open Live Remotion Studio Preview"
read -rp "Choose an option (1/2/3): " choice
case "$choice" in
  1) npm run render ;;
  2) npm run render:draft ;;
  *) npm run dev ;;
esac
