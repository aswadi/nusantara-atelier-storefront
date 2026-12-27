"""Deterministic asset generator for Nusantara Atelier (TSK-CG3MFSPF).

Generates 100% original, MIT-licensed redistributable assets:
1. storefront/data/store-config-fallback.js (auto-synced mirror of store-config.json for file:// offline double-click)
2. storefront/assets/icon.svg & og-banner.svg
3. 24 bespoke multi-angle studio product SVG illustrations (3 views x 8 products)
4. 6 original procedurally synthesized ambient music .wav tracks (3 Day + 3 Night)
"""

from __future__ import annotations

import html
import json
import math
from pathlib import Path
import wave
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
STORE = ROOT / "storefront"
CONFIG_PATH = STORE / "data" / "store-config.json"


def write_fallback_js(cfg: dict) -> None:
    out = STORE / "data" / "store-config-fallback.js"
    payload = json.dumps(cfg, ensure_ascii=False, indent=2)
    out.write_text(
        "// Auto-generated from data/store-config.json so index.html also works via file:// double-click.\n"
        "// When served over HTTP/HTTPS, app.js always fetches data/store-config.json first.\n"
        f"window.__STORE_CONFIG_FALLBACK__ = {payload};\n",
        encoding="utf-8",
    )


def generate_brand_svgs() -> None:
    assets_dir = STORE / "assets"
    assets_dir.mkdir(parents=True, exist_ok=True)

    icon_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img" aria-label="Nusantara Atelier Crest">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#2B1D16"/>
      <stop offset="100%" stop-color="#15100D"/>
    </linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#E6B980"/>
      <stop offset="100%" stop-color="#B87A44"/>
    </linearGradient>
  </defs>
  <rect width="128" height="128" rx="28" fill="url(#bg)"/>
  <circle cx="64" cy="64" r="48" fill="none" stroke="url(#gold)" stroke-width="2.5" stroke-opacity="0.55"/>
  <path d="M36 78 C36 56, 52 44, 64 32 C76 44, 92 56, 92 78 C92 92, 79 98, 64 98 C49 98, 36 92, 36 78 Z" fill="none" stroke="url(#gold)" stroke-width="4"/>
  <path d="M64 36 C64 58, 54 70, 64 94" fill="none" stroke="url(#gold)" stroke-width="3" stroke-linecap="round"/>
  <circle cx="64" cy="24" r="3.5" fill="#E6B980"/>
</svg>"""
    (assets_dir / "icon.svg").write_text(icon_svg, encoding="utf-8")

    og_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" role="img" aria-label="Nusantara Atelier Open Graph Banner">
  <defs>
    <linearGradient id="ogbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1B130F"/>
      <stop offset="55%" stop-color="#2D1E16"/>
      <stop offset="100%" stop-color="#172420"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#ogbg)"/>
  <circle cx="960" cy="315" r="240" fill="#C86D3B" fill-opacity="0.14"/>
  <circle cx="960" cy="315" r="165" fill="none" stroke="#E6B980" stroke-opacity="0.35" stroke-width="2"/>
  <text x="96" y="210" fill="#E6B980" font-family="system-ui, sans-serif" font-size="24" letter-spacing="6" font-weight="600">NUSANTARA ATELIER · BANDUNG</text>
  <text x="96" y="305" fill="#FAF5EF" font-family="Georgia, serif" font-size="64" font-weight="700">Origin-to-Cup Craft Goods</text>
  <text x="96" y="375" fill="#D5C7B8" font-family="system-ui, sans-serif" font-size="28">Small-Batch Specialty Coffee · Hand-Thrown Ceramics · Botanical Teas</text>
  <rect x="96" y="435" width="320" height="58" rx="29" fill="#C86D3B"/>
  <text x="256" y="472" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="22" font-weight="600">Order Direct via WhatsApp</text>
</svg>"""
    (assets_dir / "og-banner.svg").write_text(og_svg, encoding="utf-8")


def _vessel_artwork(cat: str, pid: str, primary: str, dark: str, light: str) -> str:
    if cat == "coffee":
        return f"""
        <!-- Stand-up specialty coffee valve pouch -->
        <ellipse cx="300" cy="495" rx="135" ry="20" fill="{dark}" fill-opacity="0.18"/>
        <path d="M188 140 L412 140 L432 475 C432 490 418 498 402 498 L198 498 C182 498 168 490 168 475 Z" fill="{dark}"/>
        <path d="M188 140 L412 140 L405 178 L195 178 Z" fill="{primary}" fill-opacity="0.9"/>
        <rect x="184" y="124" width="232" height="18" rx="5" fill="{dark}"/>
        <!-- Degassing aroma valve -->
        <circle cx="300" cy="208" r="13" fill="#2A211D" stroke="{light}" stroke-opacity="0.45" stroke-width="2"/>
        <circle cx="300" cy="208" r="3" fill="{light}" fill-opacity="0.65"/>
        <!-- Origin label card -->
        <rect x="206" y="242" width="188" height="196" rx="14" fill="{light}"/>
        <path d="M206 382 Q255 352 300 374 T394 364 L394 424 C394 432 388 438 380 438 L220 438 C212 438 206 432 206 424 Z" fill="{primary}" fill-opacity="0.25"/>
        <circle cx="300" cy="292" r="24" fill="{primary}"/>
        <path d="M292 292 C296 280 304 280 308 292 C304 304 296 304 292 292 Z" fill="{light}"/>
        <rect x="234" y="334" width="132" height="10" rx="5" fill="{dark}" fill-opacity="0.82"/>
        <rect x="252" y="354" width="96" height="7" rx="3.5" fill="{primary}"/>
        <rect x="244" y="402" width="112" height="8" rx="4" fill="{dark}" fill-opacity="0.55"/>
        """
    if cat == "ceramics" and "dripper" in pid:
        return f"""
        <!-- Hand-thrown 60-degree ribbed ceramic cone dripper -->
        <ellipse cx="300" cy="482" rx="148" ry="22" fill="{dark}" fill-opacity="0.18"/>
        <ellipse cx="300" cy="458" rx="124" ry="22" fill="{primary}"/>
        <ellipse cx="300" cy="452" rx="116" ry="17" fill="{light}" fill-opacity="0.4"/>
        <!-- Cone body with spiral ribs -->
        <path d="M158 195 L442 195 L356 446 L244 446 Z" fill="{primary}"/>
        <path d="M188 198 L262 444 M232 198 L282 444 M278 198 L300 444 M324 198 L318 444 M370 198 L338 444 M410 198 L350 444" stroke="{light}" stroke-opacity="0.38" stroke-width="5" stroke-linecap="round"/>
        <!-- Side ring handle -->
        <path d="M416 250 C474 250 472 355 392 365" fill="none" stroke="{primary}" stroke-width="22" stroke-linecap="round"/>
        <ellipse cx="300" cy="195" rx="142" ry="28" fill="{dark}"/>
        <ellipse cx="300" cy="195" rx="128" ry="21" fill="{light}" fill-opacity="0.85"/>
        """
    if cat == "ceramics":
        return f"""
        <!-- Matched pair of flared aroma tasting cups -->
        <ellipse cx="300" cy="482" rx="175" ry="22" fill="{dark}" fill-opacity="0.16"/>
        <!-- Left cup -->
        <path d="M128 248 Q144 375 168 438 L256 438 Q280 375 296 248 Z" fill="{primary}"/>
        <rect x="176" y="436" width="72" height="18" rx="5" fill="{dark}"/>
        <ellipse cx="212" cy="248" rx="84" ry="18" fill="{light}"/>
        <ellipse cx="212" cy="250" rx="72" ry="12" fill="#C87D4B" fill-opacity="0.55"/>
        <!-- Right cup -->
        <path d="M298 268 Q314 392 338 456 L426 456 Q450 392 466 268 Z" fill="{primary}"/>
        <rect x="346" y="454" width="72" height="18" rx="5" fill="{dark}"/>
        <ellipse cx="382" cy="268" rx="84" ry="18" fill="{light}"/>
        <ellipse cx="382" cy="270" rx="72" ry="12" fill="#C87D4B" fill-opacity="0.55"/>
        """
    if cat == "tea":
        return f"""
        <!-- Botanical cylindrical airtight tea caddy tin -->
        <ellipse cx="300" cy="490" rx="128" ry="20" fill="{dark}" fill-opacity="0.18"/>
        <rect x="188" y="168" width="224" height="314" rx="22" fill="{dark}"/>
        <rect x="182" y="142" width="236" height="42" rx="12" fill="{primary}"/>
        <rect x="196" y="222" width="208" height="206" rx="14" fill="{light}"/>
        <!-- Botanical leaf motif -->
        <path d="M300 256 C334 274 342 322 300 356 C258 322 266 274 300 256 Z" fill="{primary}"/>
        <path d="M300 264 L300 366 M300 302 L320 286 M300 322 L280 306" stroke="{light}" stroke-width="3.5" stroke-linecap="round"/>
        <rect x="236" y="382" width="128" height="10" rx="5" fill="{dark}" fill-opacity="0.8"/>
        <rect x="256" y="402" width="88" height="7" rx="3.5" fill="{primary}"/>
        """
    # Brewing gear: Gooseneck kettle
    return f"""
    <!-- Precision Gooseneck Kettle with Analog Thermometer -->
    <ellipse cx="300" cy="486" rx="165" ry="20" fill="{dark}" fill-opacity="0.18"/>
    <!-- Gooseneck spout -->
    <path d="M214 395 C140 390 146 235 102 212" fill="none" stroke="{dark}" stroke-width="18" stroke-linecap="round"/>
    <!-- Kettle conical body -->
    <path d="M222 218 L378 218 L412 456 C414 470 402 478 386 478 L214 478 C198 478 186 470 188 456 Z" fill="{primary}"/>
    <path d="M230 218 L256 218 L234 476 L204 476 Z" fill="{light}" fill-opacity="0.18"/>
    <!-- Lid + thermometer dial -->
    <rect x="232" y="196" width="136" height="22" rx="8" fill="{dark}"/>
    <circle cx="300" cy="172" r="24" fill="{light}" stroke="{dark}" stroke-width="6"/>
    <line x1="300" y1="172" x2="312" y2="158" stroke="#C84B31" stroke-width="3.5" stroke-linecap="round"/>
    <!-- Angled walnut counter-balanced handle -->
    <path d="M382 246 L464 274 L444 404 L398 392" fill="none" stroke="#6E472B" stroke-width="22" stroke-linejoin="round" stroke-linecap="round"/>
    """


def generate_product_svgs(cfg: dict) -> None:
    prod_dir = STORE / "assets" / "products"
    prod_dir.mkdir(parents=True, exist_ok=True)

    for p in cfg["products"]:
        pid = p["id"]
        sku = p["sku"]
        cat = p["category"]
        primary, dark, light = p["palette"]
        title_en = html.escape(p["name"]["en"], quote=True)
        specs_en = [html.escape(s, quote=True) for s in p["specs"]["en"]]

        # View 1: Studio Vessel / Packaging Hero
        v1 = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" role="img" aria-label="{title_en} - Studio View">
  <defs>
    <radialGradient id="g1-{pid}" cx="50%" cy="38%" r="65%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="{light}"/>
    </radialGradient>
  </defs>
  <rect width="600" height="600" rx="32" fill="url(#g1-{pid})"/>
  <circle cx="300" cy="290" r="210" fill="{primary}" fill-opacity="0.09"/>
  {_vessel_artwork(cat, pid, primary, dark, light)}
  <text x="44" y="62" fill="{dark}" fill-opacity="0.55" font-family="system-ui, sans-serif" font-size="16" font-weight="600" letter-spacing="2">{sku} · STUDIO VIEW</text>
</svg>"""
        (prod_dir / f"{pid}-1.svg").write_text(v1, encoding="utf-8")

        # View 2: Extraction / Pour / Texture Close-up
        v2 = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" role="img" aria-label="{title_en} - Craft Detail">
  <rect width="600" height="600" rx="32" fill="{dark}"/>
  <circle cx="300" cy="310" r="190" fill="{primary}" fill-opacity="0.24"/>
  <circle cx="300" cy="310" r="144" fill="{light}"/>
  <circle cx="300" cy="310" r="118" fill="{primary}"/>
  <circle cx="272" cy="282" r="46" fill="{light}" fill-opacity="0.22"/>
  <!-- Concentric pour ripples -->
  <circle cx="300" cy="310" r="82" fill="none" stroke="{light}" stroke-opacity="0.45" stroke-width="3"/>
  <circle cx="300" cy="310" r="48" fill="none" stroke="{light}" stroke-opacity="0.65" stroke-width="3"/>
  <path d="M300 72 L300 296" stroke="{light}" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 0"/>
  <text x="44" y="64" fill="{light}" fill-opacity="0.75" font-family="system-ui, sans-serif" font-size="16" font-weight="600" letter-spacing="2">{sku} · EXTRACTION &amp; TEXTURE</text>
  <text x="300" y="546" text-anchor="middle" fill="{light}" font-family="Georgia, serif" font-size="22">{title_en}</text>
</svg>"""
        (prod_dir / f"{pid}-2.svg").write_text(v2, encoding="utf-8")

        # View 3: Origin & Technical Spec Sheet Card
        s0 = specs_en[0] if len(specs_en) > 0 else ""
        s1 = specs_en[1] if len(specs_en) > 1 else ""
        s2 = specs_en[2] if len(specs_en) > 2 else ""
        v3 = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" role="img" aria-label="{title_en} - Specifications">
  <rect width="600" height="600" rx="32" fill="{light}"/>
  <rect x="48" y="48" width="504" height="504" rx="24" fill="#FFFFFF" stroke="{primary}" stroke-opacity="0.35" stroke-width="2.5"/>
  <rect x="84" y="92" width="128" height="34" rx="17" fill="{primary}"/>
  <text x="148" y="115" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="14" font-weight="700" letter-spacing="1.5">{sku}</text>
  <text x="84" y="178" fill="{dark}" font-family="Georgia, serif" font-size="27" font-weight="700">{title_en[:34]}</text>
  <line x1="84" y1="210" x2="516" y2="210" stroke="{dark}" stroke-opacity="0.14" stroke-width="2"/>
  <circle cx="106" cy="268" r="10" fill="{primary}"/>
  <text x="132" y="275" fill="{dark}" font-family="system-ui, sans-serif" font-size="21" font-weight="500">{s0}</text>
  <circle cx="106" cy="336" r="10" fill="{primary}"/>
  <text x="132" y="343" fill="{dark}" font-family="system-ui, sans-serif" font-size="21" font-weight="500">{s1}</text>
  <circle cx="106" cy="404" r="10" fill="{primary}"/>
  <text x="132" y="411" fill="{dark}" font-family="system-ui, sans-serif" font-size="21" font-weight="500">{s2}</text>
  <rect x="84" y="462" width="432" height="52" rx="14" fill="{light}"/>
  <text x="300" y="494" text-anchor="middle" fill="{dark}" font-family="system-ui, sans-serif" font-size="16" font-weight="600">NUSANTARA ATELIER · QUALITY VERIFIED LOT</text>
</svg>"""
        (prod_dir / f"{pid}-3.svg").write_text(v3, encoding="utf-8")


def _synth_ambient_track(
    chords_hz: list[list[float]],
    arp_hz: list[float],
    duration_sec: float = 12.0,
    sr: int = 22050,
    warmth: float = 0.25,
    rain_level: float = 0.0,
    seed: int = 42,
) -> np.ndarray:
    """Synthesize a warm, soothing 12-second ambient electric-piano / acoustic chord track."""
    n = int(duration_sec * sr)
    t = np.linspace(0.0, duration_sec, n, endpoint=False, dtype=np.float64)
    mix = np.zeros(n, dtype=np.float64)

    seg_len = n // len(chords_hz)
    for idx, chord in enumerate(chords_hz):
        s0 = idx * seg_len
        s1 = n if idx == len(chords_hz) - 1 else (idx + 1) * seg_len
        lt = np.linspace(0.0, (s1 - s0) / sr, s1 - s0, endpoint=False)
        # Soft piano/pad attack + gentle exponential decay
        env = (1.0 - np.exp(-lt * 14.0)) * np.exp(-lt * 0.55)
        seg = np.zeros(s1 - s0, dtype=np.float64)
        for f in chord:
            # Fundamental + warm 2nd & 3rd overtone with subtle chorus detune
            seg += 0.55 * np.sin(2.0 * math.pi * f * lt)
            seg += warmth * np.sin(2.0 * math.pi * (f * 2.001) * lt) * np.exp(-lt * 1.1)
            seg += 0.08 * np.sin(2.0 * math.pi * (f * 3.0) * lt) * np.exp(-lt * 1.8)
        mix[s0:s1] += (seg / max(1, len(chord))) * env

    # Delicate bell/marimba arpeggio notes across the 12s bar
    step = n // len(arp_hz)
    for i, freq in enumerate(arp_hz):
        a0 = i * step
        a1 = min(n, a0 + int(1.35 * sr))
        lt = np.linspace(0.0, (a1 - a0) / sr, a1 - a0, endpoint=False)
        bell_env = (1.0 - np.exp(-lt * 45.0)) * np.exp(-lt * 2.8)
        note = np.sin(2.0 * math.pi * freq * lt) + 0.18 * np.sin(2.0 * math.pi * freq * 2.0 * lt)
        mix[a0:a1] += 0.22 * note * bell_env

    if rain_level > 0.0:
        rng = np.random.default_rng(seed)
        white = rng.normal(0.0, 1.0, n)
        # Simple moving-average lowpass for soft rain-on-window hush
        kernel = np.ones(18, dtype=np.float64) / 18.0
        soft_rain = np.convolve(white, kernel, mode="same")
        mix += rain_level * soft_rain

    # Smooth 0.4s cosine fade-in and fade-out for click-free sequential track transitions
    fade = int(0.4 * sr)
    ramp = 0.5 * (1.0 - np.cos(np.linspace(0.0, math.pi, fade)))
    mix[:fade] *= ramp
    mix[-fade:] *= ramp[::-1]

    peak = float(np.max(np.abs(mix))) + 1e-8
    pcm = np.clip((mix / peak) * 0.62 * 32767.0, -32767, 32767).astype(np.int16)
    return pcm


def generate_audio_tracks() -> None:
    audio_dir = STORE / "assets" / "audio"
    audio_dir.mkdir(parents=True, exist_ok=True)
    sr = 22050

    specs = [
        # DAY PLAYLIST: Bright sunlit major-9th & acoustic progressions
        (
            "day-01-morning-pour.wav",
            [[261.63, 329.63, 392.00, 493.88], [174.61, 261.63, 329.63, 440.00], [196.00, 293.66, 392.00, 493.88], [261.63, 329.63, 392.00, 587.33]],
            [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 783.99, 880.00, 783.99, 659.25, 587.33, 523.25],
            0.28,
            0.0,
            101,
        ),
        (
            "day-02-sunlit-kiln.wav",
            [[293.66, 369.99, 440.00, 554.37], [196.00, 293.66, 369.99, 493.88], [220.00, 329.63, 440.00, 554.37], [293.66, 369.99, 440.00, 659.25]],
            [587.33, 739.99, 880.00, 739.99, 659.25, 739.99, 880.00, 987.77, 880.00, 739.99, 659.25, 587.33],
            0.30,
            0.0,
            102,
        ),
        (
            "day-03-highland-breeze.wav",
            [[174.61, 261.63, 329.63, 440.00], [233.08, 293.66, 349.23, 440.00], [261.63, 329.63, 392.00, 440.00], [174.61, 261.63, 349.23, 523.25]],
            [523.25, 587.33, 659.25, 698.46, 783.99, 698.46, 659.25, 587.33, 523.25, 659.25, 698.46, 523.25],
            0.24,
            0.0,
            103,
        ),
        # NIGHT PLAYLIST: Warm evening lo-fi minor-9th & celesta café progressions
        (
            "night-01-amber-lantern.wav",
            [[220.00, 261.63, 329.63, 392.00], [146.83, 220.00, 261.63, 349.23], [196.00, 246.94, 329.63, 392.00], [130.81, 196.00, 246.94, 329.63]],
            [440.00, 523.25, 659.25, 587.33, 523.25, 440.00, 493.88, 587.33, 523.25, 493.88, 440.00, 392.00],
            0.16,
            0.012,
            201,
        ),
        (
            "night-02-rain-on-slate.wav",
            [[164.81, 246.94, 293.66, 369.99], [220.00, 261.63, 329.63, 392.00], [185.00, 246.94, 293.66, 369.99], [164.81, 246.94, 329.63, 392.00]],
            [493.88, 587.33, 659.25, 587.33, 523.25, 493.88, 440.00, 493.88, 587.33, 523.25, 440.00, 392.00],
            0.14,
            0.024,
            202,
        ),
        (
            "night-03-midnight-roast.wav",
            [[146.83, 220.00, 261.63, 329.63], [196.00, 233.08, 293.66, 349.23], [220.00, 277.18, 329.63, 392.00], [146.83, 220.00, 261.63, 349.23]],
            [440.00, 523.25, 587.33, 523.25, 466.16, 440.00, 392.00, 440.00, 523.25, 440.00, 392.00, 349.23],
            0.15,
            0.015,
            203,
        ),
    ]

    for fname, chords, arp, warmth, rain, seed in specs:
        pcm = _synth_ambient_track(chords, arp, duration_sec=12.0, sr=sr, warmth=warmth, rain_level=rain, seed=seed)
        with wave.open(str(audio_dir / fname), "wb") as wf:
            wf.setnchannels(1)
            wf.setsampwidth(2)
            wf.setframerate(sr)
            wf.writeframes(pcm.tobytes())


def main() -> None:
    cfg = json.loads(CONFIG_PATH.read_text(encoding="utf-8"))
    write_fallback_js(cfg)
    generate_brand_svgs()
    generate_product_svgs(cfg)
    generate_audio_tracks()
    print("Generated brand SVGs, 24 product SVGs, 6 procedural WAV tracks, and store-config-fallback.js successfully.")


if __name__ == "__main__":
    main()
