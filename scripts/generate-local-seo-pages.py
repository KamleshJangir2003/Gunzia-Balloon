from __future__ import annotations

import html
import json
import re
from pathlib import Path
from urllib.parse import quote

from PIL import Image

from site_paths import rebase_html_paths


ROOT = Path(__file__).resolve().parents[1]
BASE_URL = "https://www.memoriesmakingfactory.com"
PHONE = "918302151144"
PHONE_DISPLAY = "+91 83021 51144"
EMAIL = "gunziaballoondecor@gmail.com"
BRAND = "Gunzia Balloon Decor"
ASSET_DIR = ROOT / "city-landing-assets"
IMAGE_CACHE: dict[str, tuple[str, int, int]] = {}


SERVICES = {
    "birthday": {
        "title": "Birthday Decoration",
        "link": "/shop/AdultBirthday.html?cid=5926762",
        "image": "birthday-balloon-decoration",
        "source": "longtail/item_category/5727819/BTwlvTeh.webp",
        "alt": "Balloon backdrop and styling for an adult birthday celebration",
        "copy": "Choose a birthday backdrop and colour palette to suit the room and celebration.",
    },
    "kids": {
        "title": "Kids' Birthday Decoration",
        "link": "/shop/KidsBirthday.html?cid=5926781",
        "image": "kids-birthday-theme-decoration",
        "source": "longtail/item_category/5727819/q6TMvxLp.webp",
        "alt": "Colourful balloon decoration for a children's birthday party",
        "copy": "Explore playful birthday styling and share the child's preferred theme when enquiring.",
    },
    "anniversary": {
        "title": "Anniversary Decoration",
        "link": "/shop/AnniversaryDecor.html?cid=5926792",
        "image": "anniversary-balloon-decoration",
        "source": "longtail/item_category/5727819/Dnzorjw2.webp",
        "alt": "Romantic anniversary balloon decoration with a warm colour palette",
        "copy": "Plan a romantic focal point with an anniversary colour palette and room details.",
    },
    "shower": {
        "title": "Baby Shower Decoration",
        "link": "/shop/BabyShower.html?cid=5926794",
        "image": "baby-shower-balloon-decoration",
        "source": "longtail/item_category/5727819/ipGNqkYb.webp",
        "alt": "Soft-colour balloon setup for a baby shower celebration",
        "copy": "Compare soft colour combinations and backdrop ideas for a baby shower.",
    },
    "welcome": {
        "title": "Welcome Baby Decoration",
        "link": "/shop/BabyWelcome.html?cid=5926795",
        "image": "newborn-welcome-balloon-decoration",
        "source": "longtail/item_category/5727819/tF9L6LE1.webp",
        "alt": "Welcome baby balloon decoration in gentle celebratory colours",
        "copy": "Ask about a welcome-baby arrangement and share the room or venue layout.",
    },
    "baby": {
        "title": "Naming & Baby Functions",
        "link": "/shop/BabyFunctions.html?cid=5926798",
        "image": "naming-ceremony-balloon-decoration",
        "source": "longtail/item_category/5727819/7DLAHo3N.webp",
        "alt": "Balloon decoration inspiration for a naming ceremony or baby function",
        "copy": "Browse decoration ideas for naming ceremonies and other baby functions.",
    },
    "room": {
        "title": "Room Decoration",
        "link": "/shop/RoomDecorations.html?cid=5926766",
        "image": "romantic-room-balloon-decoration",
        "source": "longtail/item_category/5727819/4nwLcosd.webp",
        "alt": "Romantic room decoration with balloons for a special occasion",
        "copy": "Share a room photo and the occasion to discuss a suitable room decoration.",
    },
    "premium": {
        "title": "Premium Party Setup",
        "link": "/shop/PremiumSetup.html?cid=5926789",
        "image": "premium-balloon-party-setup",
        "source": "longtail/item_category/5727819/aZ2FPkuO.webp",
        "alt": "Premium balloon arrangement for a special celebration",
        "copy": "See elevated setup inspiration and discuss the scale that fits your venue.",
    },
    "venue": {
        "title": "Venue Decoration",
        "link": "/shop/VenueDecorations.html?cid=5926790",
        "image": "venue-balloon-decoration",
        "source": "longtail/item_category/5727819/6WOsH5NO.webp",
        "alt": "Balloon decoration arranged for an event venue",
        "copy": "Venue decoration is available in the catalogue; confirm venue rules and setup access before booking.",
    },
    "proposal": {
        "title": "Proposal Decoration",
        "link": "/shop/ProposalSetup.html?cid=5926803",
        "image": "marriage-proposal-balloon-decoration",
        "source": "longtail/item_category/5727819/6FH0LIVS.webp",
        "alt": "Romantic balloon styling for a marriage proposal",
        "copy": "Plan a proposal setup around the chosen space, preferred colours and reveal moment.",
    },
    "haldi": {
        "title": "Haldi & Mehndi Decoration",
        "link": "/shop/HaldiMehndi.html?cid=5926805",
        "image": "haldi-mehndi-ceremony-decoration",
        "source": "longtail/store-items/5727819/jsnbuybm.jpeg",
        "alt": "Traditional Haldi and Mehndi ceremony decoration",
        "copy": "Discuss a Haldi or Mehndi palette and the usable area at your home or venue.",
    },
    "canopy": {
        "title": "Canopy Decoration",
        "link": "/shop/CanopyDecoration.html?cid=5926800",
        "image": "canopy-balloon-decoration",
        "source": "longtail/item_category/5727819/uBj4TTZ1.webp",
        "alt": "Canopy decoration setup for a family celebration",
        "copy": "Explore canopy styling options and share the installation space before selecting a setup.",
    },
}


CITIES = {
    "faridabad": {
        "name": "Faridabad",
        "slug": "balloon-decoration-faridabad",
        "hero": "proposal",
        "eyebrow": "Celebrations across Faridabad",
        "intro": (
            "Planning a birthday, anniversary or family function in Faridabad? Gunzia Balloon Decor "
            "offers occasion-decoration categories for home celebrations and booked venues. Choose "
            "a service, share the event date and setup space, and confirm the exact arrangement with "
            "the team before booking."
        ),
        "local": (
            "From Ballabgarh and NIT to Surajkund and Greater Faridabad, the right setup depends on "
            "the event, available wall or floor space and venue access. Send a current photo of the "
            "decoration area so the team can discuss a suitable option for your Faridabad booking."
        ),
        "themes": [
            "Colour-coordinated adult birthday backdrops",
            "Kids' birthday themes chosen around the child's interests",
            "Soft palettes for baby showers and welcome-baby occasions",
            "Romantic room and proposal arrangements",
            "Haldi and Mehndi ceremony styling",
        ],
        "services": ["birthday", "kids", "anniversary", "shower", "welcome", "baby", "room", "proposal", "venue", "haldi"],
        "faqs": [
            ("Which Faridabad areas can I enquire from?", "Bookings can be enquired from Ballabgarh, NIT Faridabad, Old Faridabad, the listed sectors, Greater Faridabad, Neharpar, Surajkund and Greenfield Colony. Share your exact location and event date so the team can confirm the requested setup."),
            ("What should I send for a Faridabad decoration enquiry?", "Send the occasion, date, area or map pin, preferred service and a wide photo of the setup space. Venue bookings should also include the venue's access or setup timing details."),
            ("Can I request a naming ceremony or Haldi setup?", "Naming and baby-function decoration, along with Haldi and Mehndi decoration, are listed services. Share the event details and preferred colours to confirm the right arrangement."),
        ],
    },
    "gurgaon": {
        "name": "Gurgaon",
        "slug": "balloon-decoration-gurgaon",
        "hero": "anniversary",
        "eyebrow": "Balloon styling in Gurgaon",
        "intro": (
            "For a Gurgaon birthday, anniversary, baby celebration or proposal, Gunzia Balloon Decor "
            "has dedicated service categories for different occasions. Tell us whether the setup is "
            "for a home or a booked venue, then share the date, locality and a photo of the space to "
            "plan the enquiry around the actual room or event layout."
        ),
        "local": (
            "Gurgaon bookings span the DLF phases, Golf Course Road, Sohna Road, sectors 49, 50, 56 "
            "and 57, Palam Vihar and Manesar. Venue access rules and available setup time can vary, "
            "so include those details when requesting a decoration plan."
        ),
        "themes": [
            "Milestone birthday backdrops for home celebrations",
            "Romantic anniversary and proposal room styling",
            "Baby shower and welcome-baby colour palettes",
            "Kids' birthday themes with a clear focal area",
            "Haldi and Mehndi decor for family functions",
        ],
        "services": ["birthday", "kids", "anniversary", "shower", "welcome", "baby", "room", "proposal", "venue", "haldi"],
        "faqs": [
            ("Which Gurgaon localities are covered for enquiries?", "You can enquire from DLF Phase 1–5, Golf Course Road, Sohna Road, Sectors 49, 50, 56 and 57, Palam Vihar and Manesar. Include your exact location and date for confirmation."),
            ("Can a Gurgaon setup be planned for an apartment or a venue?", "The catalogue includes room and venue decoration. Share the space type, a photo of the intended backdrop area and any venue access rules so the team can discuss a suitable setup."),
            ("Do you have decoration options for a Gurgaon baby function?", "Baby shower, welcome-baby and baby-function categories are available to enquire about. Mention the event format, palette and space so the team can confirm the details."),
        ],
    },
    "chandigarh": {
        "name": "Chandigarh",
        "slug": "balloon-decoration-chandigarh",
        "hero": "birthday",
        "eyebrow": "Balloon styling in Chandigarh",
        "intro": (
            "Planning a birthday, anniversary or family function in Chandigarh? Gunzia Balloon Decor "
            "offers occasion-decoration categories for home celebrations and booked venues. Choose a "
            "service, share the event date and setup space, and confirm the exact arrangement with the "
            "team before booking."
        ),
        "local": (
            "Local enquiries can include Manimajra, Chandigarh Sectors 8, 9, 15, 17, 21, 22, 34, 35 "
            "and 43, along with Panchkula and Zirakpur. Share your exact location, event date and setup "
            "photo so the team can confirm the requested arrangement and venue access."
        ),
        "themes": [
            "Colour-coordinated birthday backdrops",
            "Kids' birthday themes chosen around the child's interests",
            "Soft palettes for baby showers and welcome-baby occasions",
            "Romantic room and proposal arrangements",
            "Haldi and Mehndi ceremony styling",
        ],
        "services": ["birthday", "kids", "anniversary", "shower", "welcome", "baby", "room", "proposal", "venue", "haldi"],
        "faqs": [
            ("Which Chandigarh-area locations can I enquire from?", "You can enquire from Manimajra, Chandigarh Sectors 8, 9, 15, 17, 21, 22, 34, 35 and 43, Panchkula and Zirakpur. Share your exact location and event date so the team can confirm the request."),
            ("Can I enquire about traditional ceremony decoration in Chandigarh?", "Haldi and Mehndi decoration is part of the current service catalogue. Share the ceremony date, preferred palette and a photo or description of the setup area."),
            ("What details help plan a Chandigarh venue setup?", "Tell us the venue area, event timing, access window and preferred decoration category. A photo of the space helps the team discuss a setup that fits the room."),
        ],
    },
}


# Area introductions and FAQs are written per locality; do not replace them with a name-only template.
AREA_ROWS = [
    ("faridabad", "Ballabgarh", "balloon-decoration-ballabgarh", ["kids", "birthday", "anniversary"],
     "For a Ballabgarh celebration, first choose whether the decoration should centre on one photo wall or extend across a room. A wide, well-lit picture of that spot helps match the backdrop to the available space.",
     [("Can I enquire about a kids' birthday setup in Ballabgarh?", "Yes, kids' birthday decoration is in the catalogue. Send the date, Ballabgarh location, theme preference and a room photo so the team can confirm the requested setup."),
      ("What should I share for a Ballabgarh home booking?", "Mention the occasion and usable wall area, and note any furniture that must remain accessible. This helps the team discuss a practical layout before you book.")]),
    ("faridabad", "NIT Faridabad", "balloon-decoration-nit-faridabad", ["shower", "kids", "room"],
     "In NIT Faridabad, a useful enquiry starts with the occasion and the exact corner or wall available for decor. Include a room photo and the time the space will be accessible, especially when the celebration has a fixed start time.",
     [("Which service can I ask about for NIT Faridabad?", "You can enquire about baby shower, kids' birthday and room decoration. Share the occasion and date to confirm which arrangement fits your location."),
      ("Does the setup need a full-room photo?", "A wide photo of the intended decoration area is helpful; include enough of the surrounding room to show doors, furniture and the usable backdrop width.")]),
    ("faridabad", "Old Faridabad", "balloon-decoration-old-faridabad", ["anniversary", "welcome", "room"],
     "For an Old Faridabad booking, decide whether the occasion calls for a room arrangement or a single backdrop before choosing colours. Sharing the room dimensions or a reference photo makes it easier to discuss scale without guessing.",
     [("Can I request anniversary decor in Old Faridabad?", "Anniversary decoration is an active catalogue service. Send the date, preferred colours and a room photo; the team will confirm the suitable setup for your booking."),
      ("How do I enquire about welcome-baby decor here?", "Share the occasion date, Old Faridabad location and available setup space. The welcome-baby service page shows the category; final details are confirmed directly with the team.")]),
    ("faridabad", "Sector 15", "balloon-decoration-sector-15-faridabad", ["birthday", "shower", "proposal"],
     "Sector 15 enquiries can be planned around the event's focal point: a birthday backdrop, a baby-shower display or a proposal arrangement. Tell us which moment should stand out and attach a photo of the chosen space.",
     [("What decoration can I enquire about in Sector 15?", "Birthday, baby-shower and proposal setups are all in the service catalogue. Include the event date and venue or home details for an availability check."),
      ("Can the design be planned around my room colours?", "Yes. Share the room photo and any colours you want included or avoided; the team can discuss a coordinated option before you confirm.")]),
    ("faridabad", "Sector 16", "balloon-decoration-sector-16-faridabad", ["anniversary", "kids", "baby"],
     "For Sector 16, start by matching the service to the guest of honour: anniversary styling, a kids' birthday theme or a baby function. A brief note about the event and the setup surface helps narrow the design conversation.",
     [("Can I ask about a naming function in Sector 16?", "Baby Functions is a current service category and can be requested for a naming function. Send the date, location and event-space photo to confirm your booking details."),
      ("What helps plan a kids' party backdrop?", "Share the child's theme preference, the wall or corner available and whether guests need clear access around it. The team can then discuss a fitting arrangement.")]),
    ("faridabad", "Sector 21", "balloon-decoration-sector-21-faridabad", ["proposal", "anniversary", "room"],
     "A Sector 21 proposal or anniversary setup can be discussed around the reveal point and the amount of room needed for guests or photographs. Include a photo of the space and the time it will be available for decorating.",
     [("Can I enquire about a proposal setup in Sector 21?", "Proposal Setup is listed in the catalogue. Share the date, the intended reveal area and any access timing so the team can confirm the setup."),
      ("Should I mention photography plans?", "Yes. Let the team know where photos will be taken and what should remain in frame; this helps discuss backdrop placement and clear space.")]),
    ("faridabad", "Sector 28", "balloon-decoration-sector-28-faridabad", ["venue", "birthday", "haldi"],
     "Sector 28 enquiries can cover a home celebration or a booked venue. For venue decor, send the event-area photo and confirm venue permissions and access timing before settling on a design.",
     [("Is venue decoration available in Sector 28?", "Venue decoration is an active catalogue category. Share the venue name or area, event date and access rules so availability and setup requirements can be confirmed."),
      ("Can you help with a birthday at home?", "Birthday decoration is available to enquire about. A photo of the chosen wall and your preferred colour palette are useful starting details.")]),
    ("faridabad", "Sector 37", "balloon-decoration-sector-37-faridabad", ["welcome", "shower", "birthday"],
     "For Sector 37, baby celebrations and birthdays can each use a different backdrop scale. Mention whether guests will gather around a table, a wall or a larger room area so the enquiry reflects the real layout.",
     [("Can I request baby-shower decoration in Sector 37?", "Baby shower decoration is listed in the current services. Share the event date, Sector 37 location and a photo of the planned setup area for confirmation."),
      ("What details matter for a birthday arrangement?", "Tell us the age or milestone, preferred theme and available backdrop width. If the event is at a venue, include its setup window as well.")]),
    ("faridabad", "Greater Faridabad", "balloon-decoration-greater-faridabad", ["kids", "baby", "venue"],
     "Greater Faridabad enquiries benefit from an exact sector or map pin along with the event date. Add the venue or home type and a picture of the setup area so travel and layout questions can be discussed clearly.",
     [("What location details should I send for Greater Faridabad?", "Please include your exact sector or map pin, event date and venue type. The team can then confirm the requested service and booking details for that location."),
      ("Which celebration services can I ask for?", "Kids' birthdays, baby functions and venue decoration are among the catalogue options. Describe the event to identify the relevant service page and setup.")]),
    ("faridabad", "Neharpar", "balloon-decoration-neharpar", ["birthday", "room", "anniversary"],
     "For Neharpar, send the locality or sector pin rather than only the broad area name. Pair it with a photo of the intended backdrop and the occasion so the team can confirm the right service and logistics.",
     [("Can I book an anniversary arrangement in Neharpar?", "Anniversary decoration is available in the catalogue. Share your exact Neharpar location, event date and the room or venue photo to confirm the enquiry."),
      ("Why include an exact map pin?", "Neharpar covers a broad service area. An exact pin helps confirm the correct location and avoid confusion when discussing your requested setup.")]),
    ("faridabad", "Surajkund", "balloon-decoration-surajkund", ["haldi", "venue", "proposal"],
     "Surajkund celebrations may be planned at a home or a selected event venue; confirm which space is being decorated before choosing a service. A venue photo and its installation rules are especially useful for a larger function.",
     [("Can I enquire about Haldi or Mehndi decor near Surajkund?", "Haldi and Mehndi decoration is in the current catalogue. Include your date, exact location, preferred palette and setup-area photo."),
      ("What should I check for an event-venue booking?", "Confirm that decoration is permitted, share the access window and identify the area available for setup. These details help the team confirm a venue request.")]),
    ("faridabad", "Greenfield Colony", "balloon-decoration-greenfield-colony", ["anniversary", "shower", "room"],
     "A Greenfield Colony enquiry can be made more specific by naming the celebration and whether the decoration is for a room or a shared event space. Include the usable area and any building or venue access notes.",
     [("Can I enquire about a baby shower in Greenfield Colony?", "Baby shower decoration is listed as a service. Share the date, location and setup photo so the team can confirm the requested arrangement."),
      ("Should I mention building access?", "Yes. If there are entry, lift, parking or timing instructions, include them in your enquiry so logistics can be checked before booking.")]),

    ("gurgaon", "DLF Phase 1", "balloon-decoration-dlf-phase-1", ["anniversary", "proposal", "room"],
     "For DLF Phase 1, an anniversary or proposal enquiry should identify the exact room or reveal area and the time it will be available. A clear photo helps discuss a romantic focal point that suits the space.",
     [("Can I request proposal decoration in DLF Phase 1?", "Proposal Setup is a current service category. Send the date, DLF Phase 1 location and a photo of the reveal area for confirmation."),
      ("What makes a room-decoration enquiry easier to plan?", "Mention the occasion, preferred colours and whether any furniture needs to stay in place. A wide image of the room is more useful than a close-up.")]),
    ("gurgaon", "DLF Phase 2", "balloon-decoration-dlf-phase-2", ["kids", "birthday", "baby"],
     "A DLF Phase 2 birthday enquiry can begin with the guest age, preferred theme and one focal wall. For a baby function instead, share the event format and whether a stage or room backdrop is needed.",
     [("Can I ask about a kids' birthday theme in DLF Phase 2?", "Kids' birthday decoration is available in the catalogue. Share the child's theme, date and a photo of the setup area to confirm details."),
      ("Is a baby-function setup a separate service?", "Yes, Baby Functions is listed separately from baby shower and welcome-baby decor. Tell us the event format so the right service can be discussed.")]),
    ("gurgaon", "DLF Phase 3", "balloon-decoration-dlf-phase-3", ["welcome", "anniversary", "room"],
     "For DLF Phase 3, share whether your request is for a welcome-baby moment, an anniversary or another room occasion. The available wall width and any furniture constraints help shape a practical enquiry.",
     [("Can I enquire about welcome-baby decoration in DLF Phase 3?", "Welcome Baby is a listed service category. Share your date, exact location and setup-area photo for the team to confirm the request."),
      ("Can room decor be arranged around existing furniture?", "Include a wide room photo and point out items that cannot be moved. The team can discuss a layout around those constraints.")]),
    ("gurgaon", "DLF Phase 4", "balloon-decoration-dlf-phase-4", ["shower", "anniversary", "kids"],
     "DLF Phase 4 bookings can be planned around a baby shower, anniversary or children's birthday. Include the event date, setup surface and whether decoration must fit a particular venue access slot.",
     [("What should I send for a DLF Phase 4 baby-shower enquiry?", "Send the date, preferred colours, location and a wide photo of the event space. The team will confirm the service and setup details directly."),
      ("Can a birthday setup be planned for a venue?", "Venue decoration is listed in the catalogue. Mention venue permissions and access timing in addition to the birthday theme.")]),
    ("gurgaon", "DLF Phase 5", "balloon-decoration-dlf-phase-5", ["premium", "proposal", "venue"],
     "For DLF Phase 5, describe the scale you have in mind before choosing between a focused proposal display and a broader premium or venue arrangement. A room or venue image gives the team context for the enquiry.",
     [("Can I ask for a premium setup in DLF Phase 5?", "Premium Party Setup is a current catalogue category. Share the date, exact location and desired setup scale so its availability can be confirmed."),
      ("What details are needed for a proposal arrangement?", "Include the reveal area, access time, preferred colours and any venue rules. These details help the team discuss the arrangement before you confirm.")]),
    ("gurgaon", "Golf Course Road", "balloon-decoration-golf-course-road", ["venue", "anniversary", "proposal"],
     "For Golf Course Road enquiries, distinguish between a home or room celebration and a venue booking at the start. If a venue is involved, include its access policy and setup window with your preferred service.",
     [("Can I enquire about venue decor on Golf Course Road?", "Venue decoration is in the service catalogue. Share the event date, venue setup rules and event-area photo so the team can verify the request."),
      ("Is proposal decoration available for a room celebration?", "Proposal Setup is listed as a service. Send the room photo, location and preferred reveal timing to confirm the booking details.")]),
    ("gurgaon", "Sohna Road", "balloon-decoration-sohna-road", ["haldi", "kids", "venue"],
     "Sohna Road celebrations can call for very different layouts, from a kids' birthday focal wall to Haldi decor across a function area. Tell us the event type and exact venue or home location before discussing the setup.",
     [("Can I request Haldi-Mehndi decoration on Sohna Road?", "Haldi and Mehndi decoration is a listed service. Share the date, exact location and the area available for decoration to confirm the enquiry."),
      ("What information is useful for a kids' party?", "Tell us the theme, event date, preferred setup area and whether there is a fixed venue access window. A room photo helps clarify the layout.")]),
    ("gurgaon", "Sector 49", "balloon-decoration-sector-49-gurgaon", ["shower", "baby", "room"],
     "A Sector 49 baby-celebration enquiry should mention whether it is a shower, welcome-baby event or naming function. Choosing the exact category first helps match the request to the right service information.",
     [("Which baby services can I ask about in Sector 49?", "Baby Shower, Baby Welcome and Baby Functions are separate catalogue categories. Tell us which event you are planning and share its date and setup space."),
      ("Can I include a room photo with my enquiry?", "Yes. A wide photo showing the wall and surrounding furniture helps clarify the usable area for the requested baby celebration.")]),
    ("gurgaon", "Sector 50", "balloon-decoration-sector-50-gurgaon", ["anniversary", "birthday", "room"],
     "In Sector 50, start with the event and the one feature guests should notice first: a birthday backdrop, anniversary display or room arrangement. Share the available wall or floor area so the design discussion stays practical.",
     [("Can I enquire about birthday decoration in Sector 50?", "Adult Birthday and Kids' Birthday are separate catalogue services. Mention the celebration and theme so the team can confirm the relevant option."),
      ("What should I include for an anniversary room setup?", "Send the event date, Sector 50 location, preferred colours and a wide room image. Note anything that must remain unobstructed.")]),
    ("gurgaon", "Sector 56", "balloon-decoration-sector-56-gurgaon", ["welcome", "proposal", "shower"],
     "For a Sector 56 request, identify whether the celebration is a welcome-baby event, baby shower or proposal before sending references. Each has a different focal point, and the setup photo helps clarify what can fit.",
     [("Can I request a welcome-baby arrangement in Sector 56?", "Welcome Baby is listed in the active service catalogue. Share the date, location and setup-area picture to confirm the booking details."),
      ("Is a baby shower different from a baby function?", "Yes. Baby Shower and Baby Functions are separate service pages; describe the event format so the correct category can be discussed.")]),
    ("gurgaon", "Sector 57", "balloon-decoration-sector-57-gurgaon", ["kids", "venue", "birthday"],
     "A Sector 57 kids' party can be scoped by theme, backdrop width and how guests will move around the display. For a venue setup, also check decoration permissions and the allotted access time.",
     [("Can I enquire about a kids' birthday backdrop in Sector 57?", "Kids' Birthday is a current service category. Send the theme, date and a photo of the planned display area for confirmation."),
      ("Do venue enquiries need extra information?", "Yes. Include the venue's decoration rules, setup access window and the event-area photo so those requirements can be checked.")]),
    ("gurgaon", "Palam Vihar", "balloon-decoration-palam-vihar", ["anniversary", "baby", "haldi"],
     "For Palam Vihar, an enquiry is easier to assess when it names both the celebration and the exact setup location. Share a room or function-area photo and mention any access instructions that could affect installation.",
     [("Which family-function decor can I ask about in Palam Vihar?", "Baby Functions and Haldi-Mehndi decoration are in the catalogue. Share the event type, date and setup-area details to confirm what you need."),
      ("Can anniversary decoration be planned at home?", "Anniversary and room decoration are listed services. Include a room image and colour preferences so the team can discuss the setup.")]),
    ("gurgaon", "Manesar", "balloon-decoration-manesar", ["venue", "birthday", "haldi"],
     "For Manesar, include an exact map pin and whether the event is at a home or venue; the locality name alone may not identify the setup point. Add the venue access time and event-area photo for a complete enquiry.",
     [("Why is a map pin useful for a Manesar booking?", "Manesar covers a broad area. A precise pin lets the team verify the requested location before confirming the service and timing."),
      ("Can I enquire about venue or Haldi decor?", "Venue and Haldi-Mehndi decoration are listed services. Mention the event format, date and setup-area rules so the right option can be confirmed.")]),

    ("chandigarh", "Manimajra", "balloon-decoration-manimajra", ["kids", "birthday", "baby"],
     "For a Manimajra celebration, identify the main guest and occasion first: a kids' birthday, adult milestone or baby function. Then share the room or venue photo to discuss a backdrop suited to the available space.",
     [("Can I enquire about a kids' birthday setup in Manimajra?", "Kids' Birthday is listed in the service catalogue. Send your date, theme preference and a photo of the setup area for confirmation."),
      ("What should I share for a baby-function booking?", "Mention the event format, date, Manimajra location and whether the setup is for a room or venue. A photo helps clarify the usable area.")]),
    ("chandigarh", "Panchkula", "balloon-decoration-panchkula", ["anniversary", "proposal", "room"],
     "A Panchkula anniversary or proposal enquiry is best planned around the moment you want to frame. Share the room layout, preferred palette and when the space can be accessed for decoration.",
     [("Can I request proposal decor in Panchkula?", "Proposal Setup is a current service category. Share the reveal location, event date and access timing to confirm the arrangement."),
      ("Can anniversary decor be coordinated with room colours?", "Yes. Include a room photo and colour preferences in your enquiry so the team can discuss a coordinated option.")]),
    ("chandigarh", "Sector 8", "balloon-decoration-sector-8-chandigarh", ["shower", "welcome", "baby"],
     "For Sector 8 baby celebrations, distinguish between a shower, a welcome-baby moment and a naming function when you enquire. The service category, event format and setup-area photo together make the request clearer.",
     [("Which baby decoration categories can I enquire about in Sector 8?", "Baby Shower, Baby Welcome and Baby Functions are listed separately. Tell us which celebration you are planning and share its date and location."),
      ("Can the setup be arranged in a small room?", "Share a wide photo and approximate usable wall area. The team can discuss an arrangement based on the space and confirm what is feasible.")]),
    ("chandigarh", "Sector 9", "balloon-decoration-sector-9-chandigarh", ["venue", "birthday", "premium"],
     "A Sector 9 birthday enquiry can range from a single backdrop to a more complete party setup. Tell us the guest occasion, venue type and desired scale, then attach a photo of the event area.",
     [("Can I ask for venue decoration in Sector 9?", "Venue Decoration is in the active catalogue. Share the date, venue rules and setup-area photo to confirm the request."),
      ("How do I choose between birthday and premium setup?", "Describe the event and the scale you want. The team can point you to the relevant Adult Birthday, Kids' Birthday or Premium Party Setup category.")]),
    ("chandigarh", "Sector 15", "balloon-decoration-sector-15-chandigarh", ["venue", "anniversary", "proposal"],
     "For a Sector 15 enquiry, clarify whether decoration is for a room or an event venue before discussing the theme. Venue policies, access timing and the exact display area can shape what is possible.",
     [("What should a Sector 15 venue enquiry include?", "Send the event date, venue decoration policy, access window and a photo of the event area. The team can then verify the requested venue setup."),
      ("Can I request anniversary or proposal styling?", "Both Anniversary Decor and Proposal Setup appear in the service catalogue. Include the room or venue details and preferred palette in your enquiry.")]),
    ("chandigarh", "Sector 17", "balloon-decoration-sector-17-chandigarh", ["haldi", "baby", "venue"],
     "A Sector 17 family-function enquiry can begin with Haldi-Mehndi decor or a baby-function setup. Mention whether the decoration is for a ceremony area or a venue so the service and space requirements are clear.",
     [("Can I enquire about Haldi decoration in Sector 17?", "Haldi and Mehndi decoration is a current catalogue service. Share your date, preferred colours and setup-area photo for confirmation."),
      ("Is baby-function decoration also available here?", "Baby Functions is listed in the catalogue. Tell us the event format and location so the team can confirm the requested arrangement.")]),
    ("chandigarh", "Sector 21", "balloon-decoration-sector-21-chandigarh", ["venue", "birthday", "shower"],
     "For Sector 21 bookings, send the precise venue or home location with the occasion and date. If the event is at a venue, include its setup window so decoration planning can account for the permitted access time.",
     [("Can I ask about a venue birthday setup in Sector 21?", "Venue Decoration and Birthday Decoration are listed services. Share the event space, date and venue access rules to confirm the request."),
      ("What details help with a baby-shower enquiry?", "Include the preferred palette, event date, Sector 21 location and a wide photo of the setup area.")]),
    ("chandigarh", "Sector 22", "balloon-decoration-sector-22-chandigarh", ["kids", "welcome", "birthday"],
     "A Sector 22 enquiry should identify whether the celebration is a children's birthday or a baby welcome before selecting references. Share the intended backdrop and available floor clearance to help discuss guest flow.",
     [("Can I enquire about welcome-baby decor in Sector 22?", "Welcome Baby is a service category in the current catalogue. Send the date, location and setup photo to confirm details."),
      ("What helps plan a kids' birthday backdrop?", "Tell us the theme, backdrop width and where guests will gather. A photo showing the full wall and floor area makes the layout clearer.")]),
    ("chandigarh", "Sector 34", "balloon-decoration-sector-34-chandigarh", ["haldi", "birthday", "baby"],
     "For Sector 34, share an exact location pin along with the event type; a precise address helps distinguish the intended setup point. Add the function-area photo and any timing constraints to your enquiry.",
     [("Why should I send an exact Sector 34 location?", "An exact pin helps confirm where the booking is requested. Include it with your date and service choice so the team can check the details."),
      ("Can I ask for a traditional ceremony setup?", "Haldi and Mehndi decoration is listed in the catalogue. Share your colour preferences and the usable ceremony area for confirmation.")]),
    ("chandigarh", "Sector 35", "balloon-decoration-sector-35-chandigarh", ["anniversary", "kids", "room"],
     "For Sector 35, include the precise location in your first message and say whether the event is a room celebration or a larger gathering. That distinction helps direct your enquiry to anniversary, birthday or room decoration.",
     [("Can I enquire from Sector 35?", "Yes, this is a confirmed enquiry area. Send your exact location, event date and requested service so the team can confirm booking details."),
      ("Which photo is most helpful for a room setup?", "Send a wide view from the entrance or opposite wall that shows the decoration area and surrounding furniture.")]),
    ("chandigarh", "Sector 43", "balloon-decoration-sector-43-chandigarh", ["venue", "proposal", "birthday"],
     "For Sector 43, include the exact sector or venue name along with the event date. State whether you need venue decor, a birthday backdrop or a proposal setup, and share a picture of the event space.",
     [("How do I request decoration in Sector 43?", "Share an exact sector or venue name, event date and service category. This helps the team confirm the intended location and setup."),
      ("Can I ask about proposal decoration at a venue?", "Proposal Setup is in the catalogue. Include the venue's access rules, reveal area and preferred timing so the request can be checked.")]),
    ("chandigarh", "Zirakpur", "balloon-decoration-zirakpur", ["anniversary", "shower", "venue"],
     "For Zirakpur, decide whether the gathering calls for a room-focused display or a venue arrangement before sending references. A photo of the chosen wall or function area helps the team discuss appropriate scale.",
     [("Can I enquire about anniversary decor in Zirakpur?", "Anniversary decoration is available in the service catalogue. Send your date, Zirakpur location and room or venue photo for confirmation."),
      ("What should I include for a baby-shower booking?", "Mention the event date, preferred colour palette, exact location and setup-area photo. Add any access instructions if the event is at a venue.")]),
]


def esc(value: str) -> str:
    return html.escape(value, quote=True)


def image_asset(service_key: str) -> tuple[str, int, int]:
    if service_key in IMAGE_CACHE:
        return IMAGE_CACHE[service_key]
    service = SERVICES[service_key]
    source = ROOT / service["source"]
    target = ASSET_DIR / f'{service["image"]}.webp'
    small_target = ASSET_DIR / f'{service["image"]}-480.webp'
    ASSET_DIR.mkdir(exist_ok=True)
    if target.exists() and small_target.exists():
        try:
            with Image.open(target) as image:
                image.verify()
            with Image.open(target) as image:
                result = f'/city-landing-assets/{service["image"]}.webp', image.width, image.height
                IMAGE_CACHE[service_key] = result
                return result
        except OSError:
            pass
    with Image.open(source) as opened:
        image = opened.convert("RGB")
        if image.width > 1200:
            height = round(image.height * 1200 / image.width)
            image = image.resize((1200, height), Image.Resampling.LANCZOS)
        image.save(target, "WEBP", quality=82, method=4)
        image.resize((480, round(image.height * 480 / image.width)), Image.Resampling.LANCZOS).save(
            small_target, "WEBP", quality=80, method=4
        )
        result = f'/city-landing-assets/{service["image"]}.webp', image.width, image.height
        IMAGE_CACHE[service_key] = result
        return result


def img_markup(key: str, *, hero: bool = False) -> str:
    service = SERVICES[key]
    src, width, height = image_asset(key)
    base = Path(src).stem
    loading = 'eager' if hero else 'lazy'
    priority = ' fetchpriority="high"' if hero else ''
    sizes = '(max-width: 700px) 100vw, 52vw' if hero else '(max-width: 700px) 100vw, 33vw'
    return (
        f'<img src="{src}" srcset="/city-landing-assets/{base}-480.webp 480w, {src} {width}w" '
        f'sizes="{sizes}" width="{width}" height="{height}" alt="{esc(service["alt"])}" '
        f'loading="{loading}" decoding="async"{priority}>'
    )


def service_card(key: str) -> str:
    service = SERVICES[key]
    return (
        '<article class="service-card">'
        f'<a class="service-photo" href="{service["link"]}">{img_markup(key)}</a>'
        f'<div class="service-copy"><h3><a href="{service["link"]}">{esc(service["title"])}</a></h3>'
        f'<p>{esc(service["copy"])}</p><a class="text-link" href="{service["link"]}">Explore service</a></div>'
        '</article>'
    )


def faq_markup(items: list[tuple[str, str]]) -> str:
    return "".join(
        f'<details class="faq-item"><summary>{esc(question)}</summary><p>{esc(answer)}</p></details>'
        for question, answer in items
    )


def city_areas(city_key: str) -> list[tuple]:
    return [row for row in AREA_ROWS if row[0] == city_key]


def area_url(city_key: str, area_slug: str) -> str:
    return f'/{CITIES[city_key]["slug"]}/{area_slug}/'


def breadcrumbs(items: list[tuple[str, str]]) -> str:
    return '<nav class="breadcrumbs" aria-label="Breadcrumb"><ol>' + "".join(
        f'<li><a href="{url}">{esc(label)}</a></li>' if url else f'<li aria-current="page">{esc(label)}</li>'
        for label, url in items
    ) + "</ol></nav>"


def schema_script(
    city: dict,
    canonical: str,
    title: str,
    crumbs: list[tuple[str, str]],
    area_name: str | None = None,
) -> str:
    breadcrumb_items = [
        {"@type": "ListItem", "position": index, "name": label, "item": BASE_URL + url if url else canonical}
        for index, (label, url) in enumerate(crumbs, start=1)
    ]
    schema = {
        "@context": "https://schema.org",
        "@graph": [
            {
            "@type": "Service",
            "name": title,
            "serviceType": "Balloon and occasion decoration",
            "provider": {
                "@type": "Organization",
                "name": BRAND,
                "url": BASE_URL,
                "telephone": f"+{PHONE}",
                "email": EMAIL,
            },
            "areaServed": (
                {
                    "@type": "Place",
                    "name": area_name,
                    "containedInPlace": {"@type": "City", "name": city["name"]},
                }
                if area_name
                else {"@type": "City", "name": city["name"]}
            ),
            "url": canonical,
        },
            {"@type": "BreadcrumbList", "itemListElement": breadcrumb_items},
        ],
    }
    return '<script type="application/ld+json">' + json.dumps(schema, ensure_ascii=False) + "</script>"


def page_head(title: str, description: str, canonical: str, og_image: str, schema: str) -> str:
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(description)}">
<meta name="robots" content="index,follow">
<link rel="canonical" href="{canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="{BRAND}">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(description)}">
<meta property="og:url" content="{canonical}">
<meta property="og:image" content="{BASE_URL}{og_image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" as="image" href="{og_image}" fetchpriority="high">
<link rel="stylesheet" href="/city-landing.css">
{schema}
</head>
<body class="local-seo-page">"""


def page_header() -> str:
    return f"""<header class="site-header">
<a class="brand" href="/" aria-label="{BRAND} home">
<img src="/gunzialogo1.jpeg" width="56" height="38" alt="" loading="eager" decoding="async">
<span>{BRAND}<small>Decor for life's celebrations</small></span>
</a>
<a class="header-cta" href="https://wa.me/{PHONE}?text=Hi%2C%20I%20am%20looking%20for%20balloon%20decoration.%20Please%20connect.">Enquire on WhatsApp</a>
</header>"""


def booking_cta(city_name: str, locality: str | None = None) -> str:
    place = f"{locality}, {city_name}" if locality else city_name
    text = quote(f"Hi, I am looking for balloon decoration in {place}. Please share availability and options.")
    return f"""<section class="booking-panel" id="book">
<div><p class="eyebrow">Plan your celebration</p><h2>Tell us what you have in mind</h2>
<p>Share your event date, {esc('area and ' if locality else '')}occasion and a photo of the setup space. The team will confirm service details and availability before booking.</p></div>
<div class="booking-actions"><a class="button button-primary" href="https://wa.me/{PHONE}?text={text}">Enquire on WhatsApp</a>
<a class="button button-secondary" href="tel:+{PHONE}">Call {PHONE_DISPLAY}</a>
<a class="email-link" href="mailto:{EMAIL}">{EMAIL}</a></div>
</section>"""


def footer() -> str:
    return f"""<footer class="site-footer"><p>© {BRAND}</p><p><a href="tel:+{PHONE}">{PHONE_DISPLAY}</a> <span aria-hidden="true">·</span> <a href="mailto:{EMAIL}">{EMAIL}</a></p></footer>
<a class="whatsapp-float" href="https://wa.me/{PHONE}?text=Hi%2C%20I%20am%20looking%20for%20balloon%20decoration.%20Please%20connect." aria-label="Enquire with Gunzia Balloon Decor on WhatsApp">WhatsApp</a>
<script src="/navigation.js" defer></script>
</body></html>"""


def city_page(city_key: str) -> str:
    city = CITIES[city_key]
    canonical = f'{BASE_URL}/{city["slug"]}/'
    title = f'Balloon Decoration in {city["name"]} | {BRAND}'
    description = f'Explore birthday, anniversary, baby and occasion decoration in {city["name"]}. View services, check local area coverage and enquire directly with {BRAND}.'
    crumbs = [("Home", "/"), ("Cities", ""), (city["name"], "")]
    schema = schema_script(city, canonical, title, crumbs)
    hero_image = img_markup(city["hero"], hero=True)
    availability_message = quote(f'Hi, I am looking for balloon decoration in {city["name"]}. Please connect.')
    area_links = "".join(
        f'<a class="area-chip" href="{area_url(city_key, row[2])}">{esc(row[1])}</a>'
        for row in city_areas(city_key)
    )
    services = "".join(service_card(key) for key in city["services"])
    themes = "".join(f"<li>{esc(theme)}</li>" for theme in city["themes"])
    return (
        page_head(title, description, canonical, f'/city-landing-assets/{SERVICES[city["hero"]]["image"]}.webp', schema)
        + page_header()
        + '<main class="page-shell">'
        + breadcrumbs(crumbs)
        + f'<section class="hero"><div class="hero-copy"><p class="eyebrow">{esc(city["eyebrow"])}</p>'
        + f'<h1>Balloon Decoration in {esc(city["name"])}</h1><p class="hero-lede">{esc(city["intro"])}</p>'
        + f'<div class="hero-actions"><a class="button button-primary" href="#services">Explore decoration services</a>'
        + f'<a class="button button-secondary" href="https://wa.me/{PHONE}?text={availability_message}">Check availability</a></div></div>'
        + f'<div class="hero-photo">{hero_image}<span class="photo-caption">Decoration inspiration · {esc(city["name"])}</span></div></section>'
        + f'<section class="intro-section"><div><p class="eyebrow">Local planning</p><h2>Celebration decor, planned around your space</h2></div><p>{esc(city["local"])}</p></section>'
        + f'<section class="content-section" id="services"><div class="section-heading"><div><p class="eyebrow">Current catalogue</p><h2>Decoration services in {esc(city["name"])}</h2></div>'
        + '<p>Choose a category to see its existing service details. Final setup and date availability are confirmed directly.</p></div>'
        + f'<div class="service-grid">{services}</div><div class="section-cta"><a class="button button-primary" href="#book">Ask about your event</a></div></section>'
        + f'<section class="theme-section"><div><p class="eyebrow">Ideas to get started</p><h2>Popular celebration directions</h2></div><ul class="theme-list">{themes}</ul></section>'
        + f'<section class="why-section"><p class="eyebrow">A clear way to plan</p><h2>Why enquire with {BRAND}</h2><div class="benefit-grid">'
        + '<article><h3>Choose from real services</h3><p>Each option links to a service category already offered in the existing catalogue.</p></article>'
        + '<article><h3>Plan with the actual space</h3><p>Share a room or venue photo, event date and access details before settling on a setup.</p></article>'
        + '<article><h3>Confirm before booking</h3><p>Use WhatsApp or phone to discuss location, service details and availability directly.</p></article>'
        + '</div></section>'
        + f'<section class="areas-section"><div class="section-heading"><div><p class="eyebrow">Confirmed localities</p><h2>Areas served in {esc(city["name"])}</h2></div><p>Select your area for focused service details and booking guidance.</p></div><div class="area-list">{area_links}</div></section>'
        + f'<section class="faq-section"><p class="eyebrow">Before you enquire</p><h2>{esc(city["name"])} decoration FAQs</h2>{faq_markup(city["faqs"])}</section>'
        + booking_cta(city["name"])
        + '</main>' + footer()
    )


def area_page(row: tuple) -> str:
    city_key, area_name, area_slug, service_keys, intro, faqs = row
    city = CITIES[city_key]
    city_url = f'/{city["slug"]}/'
    canonical = BASE_URL + area_url(city_key, area_slug)
    title = f'Balloon Decoration in {area_name}, {city["name"]} | {BRAND}'
    description = f'Plan birthday, baby, anniversary or occasion decoration in {area_name}, {city["name"]}. Browse real services and enquire about date and location availability.'
    crumbs = [("Home", "/"), (city["name"], city_url), (area_name, "")]
    schema = schema_script(city, canonical, title, crumbs, area_name)
    primary = service_keys[0]
    service_markup = "".join(service_card(key) for key in service_keys)
    availability_message = quote(
        f"Hi, I am looking for balloon decoration in {area_name}, {city['name']}. Please confirm availability."
    )
    body = (
        page_head(title, description, canonical, f'/city-landing-assets/{SERVICES[primary]["image"]}.webp', schema)
        + page_header()
        + '<main class="page-shell">'
        + breadcrumbs(crumbs)
        + f'<section class="hero area-hero"><div class="hero-copy"><p class="eyebrow">{esc(area_name)} · {esc(city["name"])}</p>'
        + f'<h1>Balloon Decoration in {esc(area_name)}, {esc(city["name"])}</h1><p class="hero-lede">{esc(intro)}</p>'
        + f'<div class="hero-actions"><a class="button button-primary" href="#local-services">View local service options</a>'
        + f'<a class="button button-secondary" href="https://wa.me/{PHONE}?text={availability_message}">Check this area</a></div></div>'
        + f'<div class="hero-photo">{img_markup(primary, hero=True)}<span class="photo-caption">Service inspiration · {esc(SERVICES[primary]["title"])}</span></div></section>'
        + f'<section class="content-section" id="local-services"><div class="section-heading"><div><p class="eyebrow">Existing service categories</p><h2>Options to enquire about in {esc(area_name)}</h2></div>'
        + '<p>These are real catalogue services. Send the occasion date and exact location to confirm the requested setup.</p></div>'
        + f'<div class="service-grid">{service_markup}</div><div class="section-cta"><a class="button button-primary" href="#book">Ask about this area</a></div></section>'
        + f'<section class="why-section"><p class="eyebrow">Booking checklist</p><h2>Make your {esc(area_name)} enquiry specific</h2><div class="benefit-grid">'
        + '<article><h3>Location and date</h3><p>Include the area, map pin if useful, event date and preferred setup time.</p></article>'
        + '<article><h3>Space and access</h3><p>Share a wide photo of the wall or venue area and note entry or setup restrictions.</p></article>'
        + '<article><h3>Occasion and palette</h3><p>Name the service category, theme direction and colours you want to discuss.</p></article>'
        + '</div></section>'
        + f'<section class="parent-link"><div><p class="eyebrow">Explore the full city page</p><h2>More decoration options across {esc(city["name"])}</h2>'
        + f'<p>Review all service categories and confirmed localities for {esc(city["name"])}.</p></div><a class="button button-secondary" href="{city_url}">View {esc(city["name"])} services</a></section>'
        + f'<section class="faq-section"><p class="eyebrow">Local booking questions</p><h2>{esc(area_name)} decoration FAQs</h2>{faq_markup(faqs)}</section>'
        + booking_cta(city["name"], area_name)
        + '</main>' + footer()
    )
    return body


def sitemap_urls() -> list[str]:
    urls = {BASE_URL + "/"}
    for path in ROOT.rglob("*.html"):
        source = path.read_text(encoding="utf-8", errors="ignore")
        if re.search(r'<meta\s+name=["\']robots["\']\s+content=["\']noindex', source, re.I):
            continue
        canonical = re.search(
            r'<link\b[^>]*\brel=["\']canonical["\'][^>]*\bhref=["\']([^"\']+)',
            source,
            re.I,
        )
        if not canonical:
            continue
        url = canonical.group(1).strip()
        if url in {"index.htm", "index.html", "./index.htm", "./index.html"}:
            url = BASE_URL + "/"
        elif url.startswith("/"):
            url = BASE_URL + url
        if url.startswith(BASE_URL):
            urls.add(url)
    return [BASE_URL + "/"] + sorted(urls - {BASE_URL + "/"})


def main() -> None:
    for service in SERVICES:
        image_asset(service)

    for city_key, city in CITIES.items():
        target = ROOT / city["slug"] / "index.html"
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(
            rebase_html_paths(city_page(city_key), target),
            encoding="utf-8",
        )

    for row in AREA_ROWS:
        target = ROOT / CITIES[row[0]]["slug"] / row[2] / "index.html"
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(
            rebase_html_paths(area_page(row), target),
            encoding="utf-8",
        )

    urls = sitemap_urls()
    url_entries = "".join(f"  <url><loc>{esc(url)}</loc></url>\n" for url in urls)
    (ROOT / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + url_entries
        + "</urlset>\n",
        encoding="utf-8",
    )
    (ROOT / "robots.txt").write_text(
        "User-agent: *\nAllow: /\nSitemap: " + BASE_URL + "/sitemap.xml\n",
        encoding="utf-8",
    )
    print(f"Generated {len(CITIES)} city pages, {len(AREA_ROWS)} area pages, {len(SERVICES)} optimized service images.")


if __name__ == "__main__":
    main()
