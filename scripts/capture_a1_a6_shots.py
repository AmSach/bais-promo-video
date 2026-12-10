"""Capture crisp 1920x1080 screenshots of the upgraded BAIS Studio A1-A6 UI for Remotion."""

from __future__ import annotations

from pathlib import Path
from playwright.sync_api import sync_playwright

SHOTS_DIR = Path(__file__).resolve().parent.parent / "public" / "shots"
BASE_URL = "http://127.0.0.1:8088"


def capture_all() -> None:
    SHOTS_DIR.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
        page.goto(BASE_URL, wait_until="networkidle")
        page.wait_for_selector("#traceStrip .trace-step", timeout=15000)
        page.wait_for_timeout(400)

        # 1. Deal Brief top (Hero, 8-step Live Work Trace, What-If, Next Move)
        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(200)
        page.screenshot(path=str(SHOTS_DIR / "01_deal_brief_a1_a6.png"))

        # 2. Deal Brief scrolled to A4-A6 Burnout / Switching Fear / Price Ceiling cards
        page.evaluate("""() => {
            const el = document.getElementById('a46Wrap');
            if (el) {
                const top = el.getBoundingClientRect().top + window.scrollY - 96;
                window.scrollTo(0, Math.max(0, top));
            }
        }""")
        page.wait_for_timeout(300)
        page.screenshot(path=str(SHOTS_DIR / "01b_a4_a6_cards.png"))

        # 3. Click 5 Unanswered Seller Follow-Ups deal -> show Back Off Alert + A3 pause
        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(150)
        page.locator(".deal-btn", has_text="5 Unanswered Seller Follow-Ups").first.click()
        page.wait_for_function("() => (document.getElementById('a46Wrap')?.innerText || '').includes('Back Off Alert')", timeout=15000)
        page.evaluate("""() => {
            const el = document.getElementById('move');
            if (el) {
                const top = el.getBoundingClientRect().top + window.scrollY - 96;
                window.scrollTo(0, Math.max(0, top));
            }
        }""")
        page.wait_for_timeout(300)
        page.screenshot(path=str(SHOTS_DIR / "02_whatif_backoff.png"))

        # 4. Custom & CSV tab -> load sample + clean CSV
        page.locator("button.tab[data-tab='custom']").click()
        page.wait_for_timeout(200)
        page.locator("[data-act='messysample']").click()
        page.wait_for_timeout(150)
        page.locator("[data-act='runcsv']").click()
        page.wait_for_function("() => (document.getElementById('csvStatus')?.innerText || '').includes('Done in')", timeout=15000)
        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(300)
        page.screenshot(path=str(SHOTS_DIR / "03_custom_csv_xray_v2.png"))

        # 5. Quality & Proof tab -> 8 module cards + 5 verification layers
        page.locator("button.tab[data-tab='proof']").click()
        page.wait_for_function("() => (document.getElementById('qualityBoard')?.textContent || '').toLowerCase().includes('verification layers')", timeout=15000)
        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(300)
        page.screenshot(path=str(SHOTS_DIR / "04_quality_proof_v2.png"))

        # 6. Self-Test tab -> wait for 18 / 18 PASSED
        page.locator("button.tab[data-tab='selftest']").click()
        page.wait_for_function("() => (document.getElementById('stressSuiteWrap')?.textContent || '').toLowerCase().includes('18 / 18 passed')", timeout=20000)
        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(350)
        page.screenshot(path=str(SHOTS_DIR / "05_selftest_18_passed.png"))

        browser.close()
    print("Captured 6 crisp 1920x1080 PNG screenshots in", SHOTS_DIR)


if __name__ == "__main__":
    capture_all()
