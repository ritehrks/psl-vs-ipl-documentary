@echo off
echo ============================================================
echo  THE $8.4 MILLION GAMBLE: How PSL Is Raiding the IPL
echo  Remotion v4 Local Renderer (1920x1080 @ 60fps)
echo ============================================================
echo.
echo [1] Full 1080p60 Broadcast Render (out/psl-vs-ipl-documentary.mp4)
echo [2] Fast 720p30 Draft Check Render (out/draft-720p30.mp4)
echo [3] Open Live Remotion Studio Preview
set /p choice="Choose an option (1/2/3): "
if "%choice%"=="1" (
  npm run render
) else if "%choice%"=="2" (
  npm run render:draft
) else (
  npm run dev
)
pause
