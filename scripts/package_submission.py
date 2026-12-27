"""Package Nusantara Atelier (TSK-CG3MFSPF) into nusantara-atelier-storefront.zip + inline submission.md."""

from __future__ import annotations

from pathlib import Path
import zipfile

ROOT = Path(__file__).resolve().parent.parent
ZIP_OUT = ROOT / "nusantara-atelier-storefront.zip"
MD_OUT = ROOT / "submission.md"


def build_inline_markdown() -> None:
    readme = (ROOT / "README.md").read_text(encoding="utf-8").strip()
    lic = (ROOT / "LICENSE").read_text(encoding="utf-8").strip()
    vrep = (ROOT / "verification-report.json").read_text(encoding="utf-8").strip()

    inline_files = [
        ("storefront/index.html", "html"),
        ("storefront/manifest.webmanifest", "json"),
        ("storefront/sw.js", "javascript"),
        ("storefront/data/store-config.json", "json"),
        ("storefront/css/styles.css", "css"),
        ("storefront/js/audio-player.js", "javascript"),
        ("storefront/js/app.js", "javascript"),
        ("scripts/generate_assets.py", "python"),
        ("scripts/verify_and_capture.js", "javascript"),
    ]

    parts = [
        readme,
        "\n---\n\n## 9. MIT License\n\n```text\n" + lic + "\n```",
        "\n---\n\n## 10. Automated Chrome Headless Verification & Measured Performance Report (`verification-report.json`)\n\n```json\n"
        + vrep
        + "\n```",
        "\n---\n\n## 11. Complete Inline Source Code\n\n> **Note:** The attached `nusantara-atelier-storefront.zip` contains the ready-to-run `storefront/` folder (including all 24 generated SVG product illustrations and 6 procedural `.wav` Day/Night ambient tracks) plus all 6 PNG screenshots in `screenshots/`. Every source file is also reproduced inline below.",
    ]

    for rel, lang in inline_files:
        text = (ROOT / rel).read_text(encoding="utf-8").strip()
        parts.append(f"\n### `{rel}`\n\n```{lang}\n{text}\n```")

    MD_OUT.write_text("\n".join(parts) + "\n", encoding="utf-8")
    print(f"Wrote {MD_OUT.name}: {MD_OUT.stat().st_size:,} bytes")


def build_zip() -> None:
    include_roots = ["README.md", "LICENSE", "verification-report.json", "storefront", "screenshots", "scripts"]
    count = 0
    with zipfile.ZipFile(ZIP_OUT, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for item in include_roots:
            p = ROOT / item
            if p.is_file():
                zf.write(p, arcname=p.name)
                count += 1
            elif p.is_dir():
                for sub in sorted(p.rglob("*")):
                    if sub.is_file() and "__pycache__" not in sub.parts:
                        zf.write(sub, arcname=sub.relative_to(ROOT).as_posix())
                        count += 1
    print(f"Wrote {ZIP_OUT.name}: {ZIP_OUT.stat().st_size:,} bytes ({count} files archived)")


if __name__ == "__main__":
    build_inline_markdown()
    build_zip()
