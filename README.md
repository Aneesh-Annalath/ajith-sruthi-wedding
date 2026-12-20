# Ajith & Sruthi — Premium Kerala Hindu Wedding Invitation Website

A mobile-first, zero-dependency cinematic digital wedding invitation inspired by traditional Kerala Hindu wedding cards (deep crimson red, warm ivory parchment, metallic antique gold, ornamental SVG crests, and Radha-Krishna devotional artwork).

## Key Features

- **Cinematic Opening Experience** — Full-screen velvet envelope curtains, floral gold `A & S` monogram crest, gold shimmer sweep, and delicate petal burst on tap.
- **Couple Name Reveal** — Refined calligraphy reveal for *Ajith with Sruthi*, decorative Radha-Krishna devotional artwork, and gentle scroll transitions.
- **Traditional Invitation Card** — Warm ivory parchment card with crimson/gold double borders, family hosts, bride's parents, tap-to-call link, and an automatic slot for the original printed invitation image (`AJITH _ SRUTHI _ WEDDING invitationA-images-1.webp`).
- **Scratch-to-Reveal Wedding Date** — Touch- and mouse-friendly HTML5 Canvas gold foil scratch card with mobile scroll safety, celebratory flower petal & sparkle burst, and an accessible **Tap to Reveal Date** button.
- **Separate IST Countdowns** — Dynamic Asia/Kolkata countdown for the **Marriage Reception** (`31 January 2027, 5:00 PM IST`), plus an independent optional countdown for the **Thalikettu Ceremony** (never merged).
- **Reception & Thalikettu Sections** — Distinct evening crimson and dawn-temple ivory ceremonial cards with verified Google Maps button slots.
- **Couple Portrait & Editorial Gallery** — Lazy-loaded mixed portrait/landscape album with a full-screen touch/swipe & keyboard lightbox. **No artificial bride/groom faces are generated.**
- **Background Music Player** — Subtle floating player respecting iOS/Android autoplay rules with gentle fade-in/out.
- **WhatsApp Sharing & Calendar Invite** — Static Open Graph metadata, composed `1200×630` preview image (`assets/og-preview.jpg`), one-tap WhatsApp share, copy-link, and client-side `.ics` calendar download.

## How to Customize (Edit Only `config.js`)

Open [`config.js`](./config.js) to edit:

1. **Couple names & monogram** (`couple`)
2. **Reception date, time, venue & verified Google Maps URL** (`reception`)
3. **Thalikettu date, separate Muhurtham countdown ISO timestamp & Google Maps URL** (`thalikettu`)
4. **Invitation message & family details** (`invitation`, `hosts`, `partnerParents`)
5. **Original invitation image, real couple photos & gallery** (`assets`)
6. **Background music file path** (`music.src`)
7. **Colors & font stacks** (`theme`)
8. **Animation preferences** (`animations`)
9. **WhatsApp preview URL & text** (`sharing`) — *Also mirror `og:url` and `og:image` in `index.html` with your live HTTPS domain so WhatsApp's crawler displays the rich card.*

## Adding Your Real Media Files

Drop your files into `assets/` (see [`assets/README.md`](./assets/README.md)):

- `assets/AJITH _ SRUTHI _ WEDDING invitationA-images-1.webp` — Original printed invitation card
- `assets/couple-portrait.jpg` — Real couple photo (set `couplePortrait.hasRealPhoto: true` in `config.js`)
- `assets/wedding-music.mp3` — Background music track

## Local Preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser (or double-click `index.html` directly — no build step required).
