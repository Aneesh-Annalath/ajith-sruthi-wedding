/**
 * =============================================================================
 * AJITH & SRUTHI — CENTRALIZED WEDDING CONFIGURATION
 * =============================================================================
 * Edit ONLY this file to update any text, date, venue, photo, music path,
 * color palette, font stack, or animation preference across the entire site.
 *
 * No UI component code needs to be modified.
 * =============================================================================
 */

window.WEDDING_CONFIG = {
  /* -------------------------------------------------------------------------
   * 1. COUPLE DETAILS
   * ------------------------------------------------------------------------- */
  couple: {
    groomFirstName: "Ajith",
    brideFirstName: "Sruthi",
    connectorWord: "with",
    monogramLetters: ["A", "S"],
    monogramSeparator: "&",
    displayNames: "Ajith & Sruthi",
    weddingHeadline: "Wedding Invitation",
    subtitle: "With the blessings of Lord Guruvayurappan",
  },

  /* -------------------------------------------------------------------------
   * 2. CEREMONY DATES, TIMES & TIMEZONE (IST = +05:30)
   * -------------------------------------------------------------------------
   * Keep Reception and Thalikettu dates/timings completely separate.
   * For `isoDateTime`, use valid ISO 8601 format with timezone offset.
   * Set `thalikettu.isoDateTime` to null (or "" ) if the Thalikettu date is
   * not yet configured; the UI will gracefully show the venue & muhurtham
   * window without showing a misleading countdown.
   */
  timezone: {
    label: "IST (UTC+5:30)",
    offset: "+05:30",
    iana: "Asia/Kolkata",
  },

  reception: {
    title: "Marriage Reception",
    kicker: "Evening Celebration",
    dateDisplay: "31 January 2027",
    dayDisplay: "Sunday",
    malayalamDate: "1202 Makaram 17",
    timeRange: "5:00 PM – 8:00 PM",
    // Exact ISO timestamp used for the live Reception countdown (IST)
    isoDateTime: "2027-01-31T17:00:00+05:30",
    countdownHeading: "The Countdown to Our Special Day",
    countdownSubheading: "Until our Marriage Reception begins",
    countdownEndedMessage: "Our celebration has begun. Thank you for blessing us with your presence.",
    venueName: "Sangeetha Shilpam Auditorium",
    venueAddressLines: [
      "SBT Junction, Sreekrishnapuram",
      "Palakkad District, Kerala – 679513",
    ],
    // Official Google Maps Directions query URL (swap with your exact pinned share link anytime)
    showDirectionsButton: true,
    googleMapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Sangeetha+Shilpam+Auditorium,+SBT+Junction,+Sreekrishnapuram,+Palakkad,+Kerala+679513",
    googleMapsButtonLabel: "Get Directions",
    venueNote: "Add the exact Google Maps URL in config.js (reception.googleMapsUrl).",
    venueImage: "assets/reception-stage.jpg",
    venueImageAlt: "Traditional crimson, ivory jasmine, and gold floral reception stage",
  },

  thalikettu: {
    title: "Thalikettu Ceremony",
    kicker: "Auspicious Muhurtham",
    // Set the actual Thalikettu wedding date separately when confirmed (e.g., "31 January 2027")
    dateDisplay: "Date to be announced separately",
    dayDisplay: "",
    muhurthamLabel: "Muhurtam",
    timeRange: "5:00 AM – 6:00 AM",
    // Optional separate ISO timestamp for Thalikettu countdown.
    // Example: "2027-01-31T05:00:00+05:30"
    isoDateTime: "",
    enableCountdown: true,
    countdownHeading: "Muhurtham Countdown",
    countdownSubheading: "Until the sacred Thalikettu ceremony",
    unconfiguredDateNote: "",
    venueName: "Guruvayur Sree Krishna Temple",
    venueAddressLines: [
      "East Nada, Guruvayur",
      "Thrissur District, Kerala – 680101",
    ],
    // Directions button disabled so only Sangeetha Shilpam Auditorium location is shown
    showDirectionsButton: false,
    googleMapsUrl: "",
    googleMapsButtonLabel: "Get Directions",
    venueNote: "Add a Google Maps URL in config.js (thalikettu.googleMapsUrl) if needed.",
    venueImage: "assets/guruvayur-temple.jpg",
    venueImageAlt: "Guruvayur Sree Krishna Temple with the sacred deepasthambham",
  },

  /* -------------------------------------------------------------------------
   * 3. INVITATION MESSAGE & FAMILY DETAILS
   * ------------------------------------------------------------------------- */
  invitation: {
    invocation: "॥ श्री गणेशाय नमः ॥",
    invocationNote: "With Divine Grace & Elders' Blessings",
    salutation: "Dear Family & Friends,",
    message:
      "We cordially invite your esteemed presence with your family on the auspicious occasion of the Marriage Reception of our Son Ajith with Sruthi.",
    closing: "With warm regards & heartfelt blessings,",
    signOff: "The Annalath Family",
    sharingHappinessLabel: "Sharing the Happiness",
    sharingHappinessNames: "Aneesh, Akhil, Friends & Family",
    sideRibbonText: "Heartily invite you",
  },

  hosts: {
    sectionTitle: "Hosted With Love By",
    roleLabel: "Parents of the Groom & Invitation Hosts",
    names: "Mr. Unnikrishnan & Mrs. Sreeja",
    addressLines: [
      "Annalath House, Valambilimanagalam",
      "Sreekrishnapuram – 679513",
    ],
    mobileDisplay: "9961259769",
    mobileHref: "tel:+919961259769",
    whatsappNumber: "919961259769",
  },

  partnerParents: {
    roleLabel: "Bride's Family",
    relationPrefix: "D/o",
    names: "Mr. Ramakrishnan & Mrs. Sunitha Ramakrishnan",
    addressLines: ["Ariyandath House, Parassery, Kongad"],
  },

  /* -------------------------------------------------------------------------
   * 4. SCRATCH-TO-REVEAL EXPERIENCE
   * ------------------------------------------------------------------------- */
  scratchCard: {
    sectionKicker: "Save the Date",
    sectionTitle: "Reveal Our Auspicious Day",
    promptTitle: "Something Beautiful Is Coming",
    promptSubtitle: "Scratch to Reveal Our Special Day",
    helperHint: "Gently scratch the gold foil with your finger or cursor",
    accessibleFallbackLabel: "Tap to Reveal Date",
    revealThreshold: 0.42, // Fraction (0..1) scratched before full auto-reveal
    revealedKicker: "Please Grace Us On",
    revealedDate: "31 January 2027",
    revealedDay: "Sunday",
    revealedMalayalam: "1202 Makaram 17",
    revealedSubtext: "Marriage Reception · 5:00 PM – 8:00 PM",
  },

  /* -------------------------------------------------------------------------
   * 5. VISUAL ASSETS & PHOTOGRAPHY
   * -------------------------------------------------------------------------
   * IMPORTANT:
   * - Replace `originalInvitation.image` with your uploaded file:
   *   "assets/AJITH _ SRUTHI _ WEDDING invitationA-images-1.webp"
   * - Replace `couplePortrait.image` with an actual couple photograph.
   *   No artificial bride/groom faces are generated.
   * - Keep `devotionalArtwork` strictly as a decorative Radha-Krishna element.
   */
  assets: {
    openingBackground: "assets/crimson-velvet-bg.jpg",

    // Exact floral gold "AS" monogram extracted from the original printed card
    originalMonogram: "assets/original-monogram.jpg",

    // Exact traditional Ganesha motif from the top of the original printed card
    originalGanesha: "assets/original-ganesha.jpg",

    // Original printed invitation card (untouched artwork, outer blank PDF margins trimmed only)
    originalInvitation: {
      enabled: true,
      image: "assets/original-invitation.jpg",
      alt: "Original printed wedding invitation of Ajith and Sruthi",
      caption: "Our Traditional Printed Wedding Invitation",
      showDownloadButton: false,
    },

    // Exact Radha-Krishna devotional artwork from the original card (strictly decorative)
    devotionalArtwork: {
      image: "assets/original-radha-krishna.jpg",
      alt: "Radha-Krishna devotional artwork from Ajith and Sruthi's original wedding invitation",
      caption: "Radha-Krishna Divine Blessings",
      isPlaceholderArtwork: false,
      replaceNote: "",
    },

    // Real engagement couple portrait of Ajith & Sruthi
    couplePortrait: {
      hasRealPhoto: true,
      image: "assets/couple-smiling.jpg",
      alt: "Ajith and Sruthi seated together smiling at their engagement ceremony",
      placeholderLabel: "Couple Portrait Placeholder",
      placeholderSubtext:
        "Add your actual photograph at assets/couple-portrait.jpg and set hasRealPhoto: true in config.js",
      caption: "Ajith & Sruthi",
    },

    ceremonyAtmosphere: {
      image: "assets/couple-gaze.jpg",
      alt: "Ajith and Sruthi looking warmly into each other's eyes at their engagement",
    },

    // Vertical 9:16 engagement highlight film
    engagementFilm: {
      enabled: true,
      src: "assets/couple-film.mp4",
      poster: "assets/couple-gaze.jpg",
      sectionKicker: "A Glimpse of Us",
      sectionTitle: "Our Engagement Film",
      subtitle: "Tap play to enjoy a short moment from our engagement celebration.",
      caption: "Ajith & Sruthi · Engagement Highlights",
    },

    // Gallery items (real engagement photos + original devotional artwork + Kerala venue ambience)
    gallery: [
      {
        src: "assets/couple-gaze.jpg",
        alt: "Ajith and Sruthi smiling warmly at each other",
        title: "Forever Begins With a Smile",
        subtitle: "Engagement Ceremony",
        orientation: "portrait",
      },
      {
        src: "assets/couple-smiling.jpg",
        alt: "Ajith and Sruthi holding hands together",
        title: "Hand in Hand",
        subtitle: "Ajith & Sruthi",
        orientation: "portrait",
      },
      {
        src: "assets/couple-standing.jpg",
        alt: "Ajith and Sruthi standing together in traditional attire",
        title: "Together Always",
        subtitle: "Engagement Portrait",
        orientation: "portrait",
      },
      {
        src: "assets/original-radha-krishna.jpg",
        alt: "Original Radha-Krishna devotional artwork from the invitation card",
        title: "Divine Blessings",
        subtitle: "Original Invitation Artwork",
        orientation: "portrait",
      },
      {
        src: "assets/reception-stage.jpg",
        alt: "Crimson velvet and ivory jasmine floral reception backdrop",
        title: "Evening Reception Ambience",
        subtitle: "Crimson, Ivory & Antique Gold",
        orientation: "landscape",
      },
      {
        src: "assets/ceremony-lamp.jpg",
        alt: "Traditional Kerala brass Nilavilakku oil lamp with jasmine garlands and lotus flowers",
        title: "Sacred Illumination",
        subtitle: "Nilavilakku & Jasmine",
        orientation: "portrait",
      },
      {
        src: "assets/guruvayur-temple.jpg",
        alt: "Guruvayur Sree Krishna Temple with the sacred deepasthambham",
        title: "Guruvayur Sree Krishna Temple",
        subtitle: "Sacred Thalikettu Venue",
        orientation: "portrait",
      },
    ],
  },

  /* -------------------------------------------------------------------------
   * 6. BACKGROUND MUSIC
   * -------------------------------------------------------------------------
   * Mobile browsers restrict autoplay. Music starts ONLY when the guest taps
   * the Play button (or opts in cleanly inside the music control).
   * Drop your mp3/m4a file in `assets/` and update `src`.
   */
  music: {
    enabled: true,
    src: "assets/wedding-music.mp3",
    title: "Traditional Wedding Melody",
    subtitle: "Tap to play ambient music",
    missingFileNotice: "Add your audio file at assets/wedding-music.mp3",
    volume: 0.45,
    loop: true,
    fadeDurationMs: 1200,
    startAfterOpenPrompt: false, // Never force playback automatically
  },

  /* -------------------------------------------------------------------------
   * 7. THEME PALETTE & TYPOGRAPHY
   * -------------------------------------------------------------------------
   * Directly mirrors the traditional Kerala Hindu crimson, ivory, antique gold
   * and deep sandalwood brown wedding invitation palette.
   */
  theme: {
    colors: {
      crimsonDeep: "#47050A",
      crimson: "#720D14",
      crimsonRich: "#8E141C",
      crimsonSoft: "#A9222C",
      ivory: "#FAF3E6",
      ivoryWarm: "#F4E8D1",
      ivoryCream: "#FFFDF9",
      goldLight: "#F5D97E",
      gold: "#CFA034",
      goldAntique: "#A67C2E",
      goldDark: "#7B581A",
      inkDark: "#361816",
      inkMuted: "#68433E",
    },
    fonts: {
      calligraphy: "'Alex Brush', 'Cormorant Garamond', 'Great Vibes', 'Snell Roundhand', cursive",
      display: "'Cinzel Decorative', 'Cinzel', 'Trajan Pro', Georgia, serif",
      serif: "'Cormorant Garamond', 'Playfair Display', 'Palatino Linotype', 'Book Antiqua', Georgia, serif",
      body: "'Lora', 'Cormorant Garamond', Georgia, 'Times New Roman', serif",
      sans: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    },
  },

  /* -------------------------------------------------------------------------
   * 8. SEO, CANONICAL URL & WHATSAPP SHARING PREVIEW
   * -------------------------------------------------------------------------
   * Remember to also mirror key values in index.html static <meta> tags so
   * WhatsApp's crawler (which does not execute JS) reads them accurately!
   */
  sharing: {
    siteTitle: "Ajith & Sruthi — Wedding Invitation | 31 January 2027",
    description:
      "With divine blessings, Mr. Unnikrishnan & Mrs. Sreeja cordially invite you and your family to the Marriage Reception of Ajith & Sruthi on Sunday, 31 January 2027 (1202 Makaram 17) at Sangeetha Shilpam Auditorium, Sreekrishnapuram.",
    canonicalUrl: "https://example.com/ajith-sruthi-wedding/",
    ogImage: "assets/og-preview.jpg",
    shareButtonText: "Share Wedding Invitation",
    // Editable WhatsApp invitation details (used by buildWhatsAppMessage in js/app.js)
    whatsappComplimentsAddress: [
      "Annalath House, Ambalimangalam",
      "Sreekrishnapuram - 679513",
    ],
    whatsappReceptionTime: "5:00 PM to 8:00 PM",
    whatsappReceptionVenue: "Sangeetha Shilpam Auditorium, SBT Junction, Sreekrishnapuram",
    whatsappThalikettuVenue: "At Guruvayur Sree Krishna Temple",
    whatsappThalikettuMuhurtham: "Between 5:00 AM and 6:00 AM",
    whatsappIncludeMapsLink: true,
    whatsappShareMessage: "",
  },

  /* -------------------------------------------------------------------------
   * 9. CEREMONIAL TIMELINE (Editable visual wedding journey)
   * ------------------------------------------------------------------------- */
  timeline: [
    {
      time: "5:00 AM – 6:00 AM",
      title: "Thalikettu Muhurtham",
      desc: "Sacred tying of the Thali at Guruvayur Sree Krishna Temple.",
      icon: "temple",
    },
    {
      time: "Morning",
      title: "Divine Blessings",
      desc: "Prayers to Lord Guruvayurappan and elders' warm blessings for a joyful new beginning.",
      icon: "lamp",
    },
    {
      time: "5:00 PM – 8:00 PM",
      title: "Marriage Reception",
      desc: "Sunday, 31 January 2027 (1202 Makaram 17) at Sangeetha Shilpam Auditorium, SBT Junction, Sreekrishnapuram.",
      icon: "lotus",
    },
    {
      time: "Forever After",
      title: "With Love & Gratitude",
      desc: "Thank you for joining Ajith & Sruthi and blessing their journey together.",
      icon: "heart",
    },
  ],

  /* -------------------------------------------------------------------------
   * 10. ANIMATION PREFERENCES
   * ------------------------------------------------------------------------- */
  animations: {
    enableFallingPetals: true,
    petalCount: 16, // Keep lightweight for smooth mobile performance
    enableGoldDust: true,
    goldDustCount: 18,
    enablePetalBurstOnOpen: true,
    enablePetalBurstOnScratch: true,
    enableGoldSweep: true,
    respectReducedMotion: true,
  },
};
