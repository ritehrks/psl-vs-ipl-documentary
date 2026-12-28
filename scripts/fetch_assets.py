#!/usr/bin/env python3
"""
Automated Media & Audio Fetcher for:
THE $8.4 MILLION GAMBLE: How PSL Is Raiding the IPL (Remotion v4)

1. Downloads verified archival photos from assets/manifest.json into public/media/
2. Downloads & trims 4 archival YouTube B-roll clips via yt-dlp + FFmpeg into public/media/
3. Synthesizes ambient_bed.mp3 + 3 documentary SFX WAVs into public/audio/ if missing
4. Checks for public/audio/voiceover.mp3 (locked Hindi Puck hi-IN narration)
"""
import json
import math
import os
import shutil
import subprocess
import sys
import urllib.request
import wave

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MANIFEST_PATH = os.path.join(ROOT, "assets", "manifest.json")
MEDIA_DIR = os.path.join(ROOT, "public", "media")
AUDIO_DIR = os.path.join(ROOT, "public", "audio")
os.makedirs(MEDIA_DIR, exist_ok=True)
os.makedirs(AUDIO_DIR, exist_ok=True)

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
}


def download_photo(url: str, dest: str) -> bool:
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=25) as resp:
        data = resp.read()
        if len(data) < 2048:
            raise ValueError("Downloaded image too small")
        with open(dest, "wb") as f:
            f.write(data)
    return True


def fetch_photos(photos):
    print("\n=== [1/3] Fetching Verified Archival Photographs ===")
    for item in photos:
        dest = os.path.join(MEDIA_DIR, item["filename"])
        if os.path.exists(dest) and os.path.getsize(dest) > 4096:
            print(f"  [OK] {item['filename']} (already exists)")
            continue
        urls = [item["url"]] + ([item["fallbackUrl"]] if item.get("fallbackUrl") else [])
        ok = False
        for u in urls:
            try:
                download_photo(u, dest)
                print(f"  [OK] {item['filename']} <- {u}")
                ok = True
                break
            except Exception as e:
                print(f"  [WARN] Failed {u}: {e}")
        if not ok:
            print(f"  [MISSING] {item['filename']} — Remotion will render a clean editorial fallback card.")


def fetch_videos(videos):
    print("\n=== [2/3] Fetching & Trimming Archival Video B-Roll (yt-dlp) ===")
    ytdlp = shutil.which("yt-dlp")
    if not ytdlp:
        print("  [WARN] yt-dlp not found in PATH. Install via: pip install yt-dlp")
        print("         Remotion ArchivalVideoFrame will render clean editorial placeholders until clips are fetched.")
        return

    for item in videos:
        dest = os.path.join(MEDIA_DIR, item["filename"])
        if os.path.exists(dest) and os.path.getsize(dest) > 20000:
            print(f"  [OK] {item['filename']} (already exists)")
            continue
        section = f"*{item['start']}-{item['end']}"
        cmd = [
            ytdlp,
            "--no-playlist",
            "--download-sections", section,
            "--force-keyframes-at-cuts",
            "-f", "bv*[height<=1080][ext=mp4]/b[height<=1080][ext=mp4]/b",
            "--merge-output-format", "mp4",
            "-o", dest,
            item["url"],
        ]
        print(f"  [FETCH] {item['filename']} ({section}) <- {item['url']}")
        res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
        if res.returncode == 0 and os.path.exists(dest):
            print(f"  [OK] {item['filename']}")
        else:
            print(f"  [WARN] Could not trim {item['filename']}: {res.stderr.splitlines()[-1] if res.stderr else 'unknown error'}")
            print("         You can drop any local MP4 with this filename into public/media/.")


def ensure_audio():
    print("\n=== [3/3] Checking Narration, Ambient Bed & SFX ===")
    vo = os.path.join(AUDIO_DIR, "voiceover.mp3")
    if os.path.exists(vo):
        print(f"  [OK] voiceover.mp3 ({os.path.getsize(vo)/1e6:.2f} MB)")
    else:
        print("  [ACTION NEEDED] Place voiceover.mp3 in public/audio/voiceover.mp3 before rendering.")

    # Generate ambient_bed.mp3 and SFX WAVs cleanly if missing
    needed = ["whoosh.wav", "highlighter_tick.wav", "chapter_hit.wav", "ambient_bed.mp3"]
    if all(os.path.exists(os.path.join(AUDIO_DIR, n)) for n in needed):
        print("  [OK] ambient_bed.mp3 and all 3 SFX WAVs already present.")
        return

    try:
        import numpy as np
    except ImportError:
        print("  [WARN] numpy not installed (pip install numpy) — skipping local SFX/bed generation.")
        return

    SR = 44100

    def save_wav(path, samples):
        arr = np.clip(samples, -1.0, 1.0)
        pcm = (arr * 32767.0).astype(np.int16)
        with wave.open(path, "wb") as wf:
            wf.setnchannels(2 if arr.ndim == 2 else 1)
            wf.setsampwidth(2)
            wf.setframerate(SR)
            wf.writeframes(pcm.tobytes())

    rng = np.random.default_rng(42)

    whoosh_p = os.path.join(AUDIO_DIR, "whoosh.wav")
    if not os.path.exists(whoosh_p):
        n = int(0.45 * SR)
        t = np.linspace(0, 0.45, n)
        smooth_n = np.convolve(rng.normal(0, 1, n), np.ones(18) / 18.0, mode="same")
        env = np.sin(np.pi * (t / 0.45)) ** 1.6
        save_wav(whoosh_p, smooth_n * env * 0.45 + np.sin(2 * np.pi * (140 + 180 * (t / 0.45)) * t) * env * 0.08)
        print("  [OK] Generated whoosh.wav")

    tick_p = os.path.join(AUDIO_DIR, "highlighter_tick.wav")
    if not os.path.exists(tick_p):
        n = int(0.18 * SR)
        t = np.linspace(0, 0.18, n)
        tick = (np.sin(2 * np.pi * 1150 * t) * np.exp(-t * 42) * 0.35 +
                np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 65) * 0.18 +
                rng.normal(0, 0.06, n) * np.exp(-t * 25))
        save_wav(tick_p, tick)
        print("  [OK] Generated highlighter_tick.wav")

    hit_p = os.path.join(AUDIO_DIR, "chapter_hit.wav")
    if not os.path.exists(hit_p):
        n = int(1.4 * SR)
        t = np.linspace(0, 1.4, n)
        sub = np.sin(2 * np.pi * (68 * np.exp(-t * 0.8) + 38) * t) * np.exp(-t * 2.4) * 0.65
        shimmer = (np.sin(2 * np.pi * 220 * t) + 0.5 * np.sin(2 * np.pi * 330 * t)) * np.exp(-t * 3.1) * 0.12
        save_wav(hit_p, sub + shimmer)
        print("  [OK] Generated chapter_hit.wav")

    bed_mp3 = os.path.join(AUDIO_DIR, "ambient_bed.mp3")
    if not os.path.exists(bed_mp3):
        total_sec = 520
        t = np.linspace(0, total_sec, total_sec * SR, endpoint=False)
        lfo1 = 0.5 + 0.5 * np.sin(2 * np.pi * 0.07 * t)
        lfo2 = 0.5 + 0.5 * np.sin(2 * np.pi * 0.11 * t + 1.3)
        pulse = (0.5 + 0.5 * np.sin(2 * np.pi * 1.0 * t)) ** 4
        left = (0.22 * np.sin(2 * np.pi * 73.42 * t) +
                0.14 * np.sin(2 * np.pi * 110.0 * t + 0.2) * (0.7 + 0.3 * lfo1) +
                0.09 * np.sin(2 * np.pi * 174.61 * t) * (0.5 + 0.5 * lfo2) +
                0.06 * np.sin(2 * np.pi * 220.0 * t) * pulse * 0.45)
        right = (0.22 * np.sin(2 * np.pi * 73.42 * t + 0.15) +
                 0.14 * np.sin(2 * np.pi * 110.25 * t) * (0.7 + 0.3 * lfo2) +
                 0.09 * np.sin(2 * np.pi * 174.9 * t + 0.4) * (0.5 + 0.5 * lfo1) +
                 0.06 * np.sin(2 * np.pi * 261.63 * t) * pulse * 0.35)
        fade_in = np.linspace(0, 1, 2 * SR)
        fade_out = np.linspace(1, 0, 3 * SR)
        left[:2 * SR] *= fade_in
        right[:2 * SR] *= fade_in
        left[-3 * SR:] *= fade_out
        right[-3 * SR:] *= fade_out
        bed_wav = os.path.join(AUDIO_DIR, "_tmp_ambient.wav")
        save_wav(bed_wav, np.stack([left, right], axis=1) * 0.38)
        ffmpeg = shutil.which("ffmpeg")
        if ffmpeg:
            subprocess.run([ffmpeg, "-y", "-i", bed_wav, "-c:a", "libmp3lame", "-b:a", "128k", bed_mp3],
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            os.remove(bed_wav)
            print("  [OK] Generated ambient_bed.mp3")
        else:
            print("  [WARN] ffmpeg not found; kept _tmp_ambient.wav")


if __name__ == "__main__":
    with open(MANIFEST_PATH, "r", encoding="utf-8") as f:
        manifest = json.load(f)
    fetch_photos(manifest["photos"])
    fetch_videos(manifest["videos"])
    ensure_audio()
    print("\nDone! Next: npm install && npm run dev (or npm run render)")
