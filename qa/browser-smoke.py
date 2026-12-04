"""Browser smoke test. See README for the Playwright setup command."""
import argparse
import re
from datetime import date, timedelta
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--url", default="http://127.0.0.1:5173/")
    parser.add_argument("--browser", help="Path to a local Chromium executable")
    parser.add_argument("--screenshots", type=Path)
    args = parser.parse_args()
    errors = []

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=args.browser)
        for width, height in [(1920, 1080), (1440, 900), (1024, 850), (768, 900), (430, 932), (390, 844), (320, 740)]:
            page = browser.new_page(viewport={"width": width, "height": height})
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.on("requestfailed", lambda request: errors.append(f"{request.failure}: {request.url}") if request.failure != "net::ERR_ABORTED" else None)
            page.on("console", lambda message: errors.append(f"{message.text} ({message.location})") if message.type == "error" else None)
            page.on("response", lambda response: errors.append(f"{response.status} {response.url}") if response.status >= 400 else None)
            page.goto(args.url, wait_until="networkidle")
            expect(page.locator("h1")).to_have_text("Savor Life’sFinest Moments")
            expect(page.get_by_role("button", name="Pause hero video")).to_be_visible()
            assert page.evaluate("document.documentElement.scrollWidth === innerWidth"), f"Overflow at {width}px"
            assert page.locator(".hero video").evaluate("video => video.videoWidth === 640 && video.muted")
            assert page.evaluate("document.fonts.check('500 55px Cormorant Garamond Variable')")
            if args.screenshots and width in [1440, 390]:
                args.screenshots.mkdir(parents=True, exist_ok=True)
                page.locator(".hero video").evaluate("video => { video.pause(); video.currentTime = 2.4 }")
                page.wait_for_timeout(450)
                name = "desktop" if width == 1440 else "mobile"
                page.screenshot(path=args.screenshots / f"senso-{name}.png", animations="disabled")
            if width <= 960:
                page.get_by_role("button", name="Open navigation").click()
                expect(page.get_by_role("navigation", name="Primary navigation").get_by_role("link", name="Menu", exact=True)).to_be_visible()
                page.keyboard.press("Escape")
                expect(page.get_by_role("button", name="Open navigation")).to_be_focused()
            print(f"PASS viewport {width} x {height}")
            page.close()

        page = browser.new_page(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("requestfailed", lambda request: errors.append(f"{request.failure}: {request.url}") if request.failure != "net::ERR_ABORTED" else None)
        page.on("console", lambda message: errors.append(f"{message.text} ({message.location})") if message.type == "error" else None)
        page.on("response", lambda response: errors.append(f"{response.status} {response.url}") if response.status >= 400 else None)
        page.goto(args.url)
        play = page.get_by_role("button", name="Play hero video")
        expect(play).to_be_visible()
        assert page.locator(".hero video").evaluate("video => !video.currentSrc && !!video.poster")
        play.click()
        page.get_by_role("button", name="Pause hero video").click()
        expect(play).to_be_visible()
        page.get_by_role("button", name="Watch Our Story").click()
        expect(page.get_by_role("dialog").locator("video")).to_be_visible()
        page.keyboard.press("Escape")
        expect(page.get_by_role("button", name="Watch Our Story")).to_be_focused()

        primary = page.get_by_role("navigation", name="Primary navigation")
        for label, target in [("About","about"),("Menu","menu"),("Reservations","reservations"),("Private Dining","private-dining"),("Contact","contact"),("Home","home")]:
            primary.get_by_role("link", name=label, exact=True).click()
            expect(page).to_have_url(re.compile("#" + target + "$"))
            expect(primary.get_by_role("link", name=label, exact=True)).to_have_attribute("aria-current", "location")
            assert abs(page.locator("#" + target).evaluate("element => element.getBoundingClientRect().top")) < 300 or target == "contact"

        primary.get_by_role("link", name="Menu", exact=True).click()
        menu = page.locator("#menu")
        expect(menu.locator(".menu-item")).to_have_count(24)
        menu.get_by_role("button", name="Seafood", exact=True).click()
        expect(menu.locator(".menu-item")).to_have_count(4)
        menu.get_by_role("searchbox").fill("lobster")
        expect(menu.locator(".menu-item")).to_have_count(1)
        menu.get_by_role("button", name="View details", exact=True).click()
        expect(page.get_by_role("dialog")).to_contain_text("Crustaceans")
        page.keyboard.press("Escape")
        menu.get_by_role("searchbox").fill("no matches")
        expect(menu.get_by_role("heading", name="No matching dishes")).to_be_visible()
        menu.get_by_role("button", name="Reset filters").click()
        expect(menu.locator(".menu-item")).to_have_count(24)
        menu.get_by_role("button", name="Add Filet Mignon to order").click()
        menu.get_by_role("button", name="Add Truffle Risotto to order").click()
        page.reload()
        page.get_by_role("button", name="Open order bag, 2 items").click()
        dialog = page.get_by_role("dialog")
        expect(dialog).to_contain_text("€76.00")
        dialog.get_by_role("button", name="Increase Filet Mignon").click()
        expect(dialog).to_contain_text("€122.00")
        dialog.get_by_role("button", name="Decrease Filet Mignon").click()
        dialog.get_by_role("button", name="Remove Truffle Risotto").click()
        dialog.get_by_label("Delivery", exact=True).check()
        expect(dialog).to_contain_text("€52.00")
        dialog.get_by_role("button", name="Continue to demo checkout").click()
        dialog.get_by_label("Full name").fill("Demo Guest")
        dialog.get_by_label("Email").fill("guest@example.com")
        dialog.get_by_label("Phone number").fill("+39 020 000000")
        dialog.get_by_label("Delivery address").fill("1 Example Street")
        dialog.get_by_role("button", name="Place demo order").click()
        expect(dialog).to_contain_text(re.compile(r"Order SO-[A-Z0-9]+"))
        page.keyboard.press("Escape")
        expect(page.get_by_role("button", name="Open order bag, 0 items")).to_be_visible()

        primary.get_by_role("link", name="Reservations", exact=True).click()
        reservation = page.locator("#reservations")
        date_input = reservation.get_by_label("Date")
        date_input.fill((date.today() - timedelta(days=2)).isoformat())
        assert date_input.evaluate("input => input.validity.rangeUnderflow")
        date_input.fill((date.today() + timedelta(days=3)).isoformat())
        reservation.get_by_label("Time").select_option("19:30")
        reservation.get_by_label("Full name").fill("Demo Guest")
        reservation.get_by_label("Email").fill("guest@example.com")
        reservation.get_by_label("Phone number").fill("+39 (02) 000000")
        reservation.get_by_role("button", name="Preview reservation").click()
        expect(reservation.get_by_role("status")).to_contain_text("Demo reservation complete")

        page.get_by_role("button", name="Inquire about private dining").click()
        dialog.get_by_label("Full name").fill("Demo Guest")
        dialog.get_by_label("Email").fill("guest@example.com")
        dialog.get_by_label("Preferred date").fill((date.today() + timedelta(days=3)).isoformat())
        dialog.get_by_label("Guest count").fill("8")
        dialog.get_by_label("Tell us about your occasion").fill("A dinner for friends")
        dialog.get_by_role("button", name="Preview inquiry").click()
        expect(dialog).to_contain_text("Demo inquiry complete")
        page.keyboard.press("Escape")
        page.locator(".gallery-img").first.click()
        expect(dialog).to_contain_text("1 / 6")
        dialog.get_by_role("button", name="Next photo").click()
        expect(dialog).to_contain_text("2 / 6")
        page.keyboard.press("Escape")
        page.get_by_role("textbox", name="Email for demo newsletter").fill("guest@example.com")
        page.get_by_role("button", name="Join demo").click()
        expect(page.get_by_text("Demo signup complete.")).to_be_visible()
        page.locator("img").evaluate_all("images => images.forEach(image => image.loading = 'eager')")
        page.wait_for_function("[...document.images].every(image => image.complete && image.naturalWidth > 0)")
        assert not errors, errors
        print("PASS anchors, search, filters, details, reduced motion, playback, focus return, cart persistence, totals, checkout, reservation, inquiry, gallery, newsletter, images and browser errors")


if __name__ == "__main__":
    main()
