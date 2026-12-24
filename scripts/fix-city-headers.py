"""
Fix city/area page headers to match homepage header structure.
Replaces the simple <header class="site-header"> with the full mmf-home-header.
"""

import os
import re

from site_paths import rebase_html_paths

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

CITY_DIRS = [
    "balloon-decoration-gurgaon",
    "balloon-decoration-faridabad",
    "balloon-decoration-chandigarh",
]

OLD_HEADER_PATTERN = re.compile(
    r'<header class="(?:site-header|mmf-home-header)">.*?</header>',
    re.DOTALL,
)

NEW_HEADER = """<header class="mmf-home-header">
<div class="mmf-home-header-row">
  <div class="mmf-home-header-start">
    <button class="mmf-home-menu-toggle" type="button" aria-label="Open menu" aria-expanded="false">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
    </button>
  </div>
  <a class="mmf-home-brand" href="/" aria-label="Gunzia Balloon Decor home">
    <img src="/gunzialogo1.jpeg" alt="Gunzia Balloon Decor">
  </a>
  <nav class="nav-links mmf-home-nav-links" aria-label="Main navigation">
    <a class="mmf-home-nav-link" href="/">Home</a>
    <details class="mmf-home-more">
      <summary class="mmf-home-nav-link">More</summary>
      <div class="mmf-home-more-dropdown">
        <section class="mmf-home-more-section">
          <h2>Explore Decor Options</h2>
          <div class="mmf-home-more-services">
            <a href="/shop/AdultBirthday.html?cid=5926762">Adult Birthday</a>
            <a href="/shop/KidsBirthday.html?cid=5926781">Kids Birthday</a>
            <a href="/shop/AnniversaryDecor.html?cid=5926792">Anniversary Decor</a>
            <a href="/shop/BabyShower.html?cid=5926794">Baby Shower</a>
            <a href="/shop/BabyWelcome.html?cid=5926795">Baby Welcome</a>
            <a href="/shop/BabyFunctions.html?cid=5926798">Baby Functions</a>
            <a href="/shop/RoomDecorations.html?cid=5926766">Room Decorations</a>
            <a href="/shop/PremiumSetup.html?cid=5926789">Premium Setup</a>
            <a href="/shop/VenueDecorations.html?cid=5926790">Venue Decorations</a>
            <a href="/shop/BacheloretteParty.html?cid=5926799">Bachelorette Party</a>
            <a href="/shop/CanopyDecoration.html?cid=5926800">Canopy Decoration</a>
            <a href="/shop/TerraceDecoration.html?cid=5926802">Terrace Decoration</a>
            <a href="/shop/ProposalSetup.html?cid=5926803">Proposal Setup</a>
            <a href="/shop/HaldiMehndi.html?cid=5926805">Haldi Mehndi</a>
            <a href="/shop/GurujiSatsang.html?cid=5926806">Guruji Satsang</a>
            <a href="/shop/GanpatiDecor.html?cid=5926815">Ganpati Decor</a>
            <a href="/shop/KidsActivities.html?cid=5927182">Kids Activities</a>
            <a href="/shop/CarBootDecor.html?cid=5928889">Car Boot Decor</a>
            <a href="/shop/HalloweenDecor.html?cid=6294526">Halloween Decor</a>
            <a href="/shop/TavreaArt.html?cid=6295206">Tavrea Art</a>
          </div>
        </section>
        <section class="mmf-home-more-section mmf-home-more-pages">
          <h2>More</h2>
          <a href="/p/partyplanner.html">Party Planning</a>
          <a href="/faq.html">FAQ's</a>
          <a href="/refund.html">Cancellation and Refund</a>
          <a href="/p/aboutus.html">About Us</a>
          <a href="/blog.html">Blogs</a>
        </section>
      </div>
    </details>
  </nav>
  <div class="mmf-home-header-actions">
    <a href="https://wa.me/918302151144?text=Hi%2C%20I%20am%20on%20your%20website.%20Pls%20connect." aria-label="WhatsApp Gunzia Balloon Decor">
      <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M24.5 14a10.7 10.7 0 0 1-15.8 9.3l-5.2 1.4 1.7-5A10.7 10.7 0 1 1 24.5 14Z"/><path d="M10 9.2c.4-.7.8-.6 1.2-.6.3 0 .5 0 .7.5l.8 1.8c.1.3.1.5-.1.7l-.7.8c-.2.2-.2.4 0 .7.6 1 1.5 1.8 2.5 2.3.3.1.5.1.7-.1l.9-1c.2-.2.4-.2.7-.1l1.8.9c.3.2.4.3.4.6-.1.9-.5 1.6-1.2 2-.8.5-1.8.5-3.1 0-2.7-1-4.9-3-5.8-5.1-.6-1.3-.5-2.5.1-3.4Z"/></svg>
    </a>
    <a href="tel:+918302151144" aria-label="Call Gunzia Balloon Decor">
      <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M8 3.8 5.3 4c-1 .1-1.8 1-1.7 2 .8 10.2 8.2 17.6 18.4 18.4 1 .1 1.9-.7 2-1.7l.2-2.7c.1-.8-.4-1.5-1.2-1.7l-4-1.1c-.6-.2-1.3 0-1.7.5l-1.6 1.6a15.7 15.7 0 0 1-6.7-6.7l1.6-1.6c.5-.4.7-1.1.5-1.7l-1.1-4c-.2-.8-.9-1.3-1.7-1.2Z"/></svg>
    </a>
  </div>
</div>
<nav class="mmf-home-menu" aria-label="Main navigation" hidden>
  <button class="mmf-home-menu-close" type="button" aria-label="Close menu">×</button>
  <a class="mmf-home-menu-home" href="/">Home</a>
  <h2>Explore Decor Options</h2>
  <div class="mmf-home-menu-services">
    <a href="/shop/AdultBirthday.html?cid=5926762">Adult Birthday</a>
    <a href="/shop/KidsBirthday.html?cid=5926781">Kids Birthday</a>
    <a href="/shop/AnniversaryDecor.html?cid=5926792">Anniversary Decor</a>
    <a href="/shop/BabyShower.html?cid=5926794">Baby Shower</a>
    <a href="/shop/BabyWelcome.html?cid=5926795">Baby Welcome</a>
    <a href="/shop/BabyFunctions.html?cid=5926798">Baby Functions</a>
    <a href="/shop/RoomDecorations.html?cid=5926766">Room Decorations</a>
    <a href="/shop/PremiumSetup.html?cid=5926789">Premium Setup</a>
    <a href="/shop/VenueDecorations.html?cid=5926790">Venue Decorations</a>
    <a href="/shop/BacheloretteParty.html?cid=5926799">Bachelorette Party</a>
    <a href="/shop/CanopyDecoration.html?cid=5926800">Canopy Decoration</a>
    <a href="/shop/TerraceDecoration.html?cid=5926802">Terrace Decoration</a>
    <a href="/shop/ProposalSetup.html?cid=5926803">Proposal Setup</a>
    <a href="/shop/HaldiMehndi.html?cid=5926805">Haldi Mehndi</a>
    <a href="/shop/GurujiSatsang.html?cid=5926806">Guruji Satsang</a>
    <a href="/shop/GanpatiDecor.html?cid=5926815">Ganpati Decor</a>
    <a href="/shop/KidsActivities.html?cid=5927182">Kids Activities</a>
    <a href="/shop/CarBootDecor.html?cid=5928889">Car Boot Decor</a>
    <a href="/shop/HalloweenDecor.html?cid=6294526">Halloween Decor</a>
    <a href="/shop/TavreaArt.html?cid=6295206">Tavrea Art</a>
  </div>
  <div class="mmf-home-menu-pages">
    <a href="/p/partyplanner.html">Party Planning</a>
    <a href="/faq.html">FAQ's</a>
    <a href="/blog.html">Blogs</a>
    <a href="/p/aboutus.html">About Us</a>
    <a href="/refund.html">Cancellation and Refund</a>
  </div>
</nav>
<button class="mmf-home-menu-backdrop" type="button" aria-label="Close menu" hidden></button>
</header>"""

def fix_file(filepath):
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()

    if 'class="site-header"' not in content and 'class="mmf-home-header"' not in content:
        return False

    new_content = rebase_html_paths(
        OLD_HEADER_PATTERN.sub(NEW_HEADER, content),
        filepath,
    )

    if new_content == content:
        return False

    with open(filepath, "w", encoding="utf-8") as f:
        f.write(new_content)
    return True


count = 0
for city_dir in CITY_DIRS:
    city_path = os.path.join(ROOT, city_dir)
    if not os.path.isdir(city_path):
        continue

    # city index.html
    city_index = os.path.join(city_path, "index.html")
    if os.path.isfile(city_index):
        if fix_file(city_index):
            print(f"Fixed: {city_dir}/index.html")
            count += 1

    # area subdirectories
    for area in os.listdir(city_path):
        area_path = os.path.join(city_path, area)
        if not os.path.isdir(area_path):
            continue
        area_index = os.path.join(area_path, "index.html")
        if os.path.isfile(area_index):
            if fix_file(area_index):
                print(f"Fixed: {city_dir}/{area}/index.html")
                count += 1

print(f"\nDone. {count} files updated.")
