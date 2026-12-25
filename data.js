/* ==========================================================================
   FATIMAH SYEDAH — Portfolio Content Configuration
   Edit this single file to update projects, AI video reels, bio, or links.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Fatimah Syedah",
    email: "sydxstudio@gmail.com",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/_sydstudio/", handle: "@_sydstudio" },
      { label: "YouTube", href: "https://www.youtube.com/@sydstudioo", handle: "@sydstudioo" },
      { label: "Behance", href: "https://www.behance.net/fatimahsyedah", handle: "behance.net/fatimahsyedah" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/fatimah-syedah-457841401/", handle: "Fatimah Syedah" }
    ]
  },

  projects: [
    {
      id: "true-beauty",
      index: "01",
      title: "True Beauty",
      subtitle: "AI-Generated Story Reel & YouTube Short (9:16)",
      category: "AI Video",
      year: "2026",
      client: "Original AI Short",
      role: "AI Video Creator, Storyboarding & Premiere Pro Edit",
      aspect: "wide",
      image: "./assets/poster-competition.jpg",
      videoUrl: "./assets/true-beauty.mp4",
      youtubeId: null,
      isVertical: true,
      duration: "AI REEL",
      tools: ["Adobe Premiere Pro", "AI Video Generation", "Storyboarding", "Sound Design"],
      deliverables: ["9:16 YouTube Short", "Instagram Reel", "Multi-Scene AI Story Edit"],
      palette: ["#FFB8D4", "#E45C8A", "#FFF6F9", "#3B2330"],
      overview:
        "An original vertical AI-generated narrative short following Mia and Noah across expressive animated story scenes—edited with emotional pacing, transitions, and sound design in Adobe Premiere Pro.",
      challenge:
        "Maintain consistent character emotion, storytelling continuity, and smooth scene-to-scene rhythm across multiple AI-generated video clips in a vertical 9:16 format.",
      outcome:
        "Crafted a heartfelt, share-ready AI animated short tailored for YouTube Shorts and Instagram Reels."
    },
    {
      id: "dvd-screen-saver",
      index: "02",
      title: "DVD Screen Saver",
      subtitle: "Playful Retro Motion Edit in Adobe Premiere Pro (16:9 HD)",
      category: "Video Editing",
      year: "2026",
      client: "Original Video Edit",
      role: "Video Editor, Keyframe Motion & Sound Design",
      aspect: "standard",
      image: "./assets/poster-competition.jpg",
      videoUrl: "./assets/dvd-screen-saver.mp4",
      youtubeId: null,
      isVertical: false,
      duration: "00:30",
      tools: ["Adobe Premiere Pro", "Motion Keyframing", "Color & Timing", "Sound Design"],
      deliverables: ["16:9 Full HD Edit", "Motion Loop", "Premiere Pro Timeline"],
      palette: ["#FF3E8E", "#52142B", "#FFE9F2", "#7D3350"],
      overview:
        "A playful, nostalgic motion edit built from scratch in Adobe Premiere Pro, inspired by the iconic bouncing DVD screensaver—crafted with crisp timing, smooth keyframed movement, and Full HD 16:9 polish.",
      challenge:
        "Nail the suspenseful bounce physics, rhythmic pacing, and clean visual timing purely through manual editing and keyframing in Premiere Pro.",
      outcome:
        "Delivered a punchy 30-second Full HD edit designed to entertain, loop seamlessly, and showcase hands-on video editing craft."
    },
    {
      id: "the-brand-bureau-brochure",
      index: "03",
      title: "The Brand Bureau",
      subtitle: "Editorial Trifold Brochure & Print Mockup Design",
      category: "Graphic Design",
      year: "2026",
      client: "The Brand Bureau",
      role: "Graphic Designer, Print Layout & Mockup Presentation",
      aspect: "tall",
      image: "./assets/trifold-brochure-bb.jpg",
      videoUrl: null,
      tools: ["Adobe Illustrator", "Adobe Photoshop", "Print Layout", "Editorial Typography"],
      deliverables: ["Trifold Brochure Print Layout", "Panel Hierarchy & Grid", "3D Photorealistic Mockup"],
      palette: ["#563031", "#C5A77E", "#F7F5F2", "#2C1819"],
      overview:
        "A refined editorial trifold brochure crafted for The Brand Bureau—pairing deep chocolate-burgundy panels, warm champagne-gold accents, and crisp serif typography with a charming bunny-ear BB monogram.",
      challenge:
        "Balance studio storytelling, five service offerings, brand personality, and contact details across six trifold panels while maintaining generous breathing room and a luxury boutique feel.",
      outcome:
        "Delivered a print-ready trifold layout in Adobe Illustrator presented in a tactile studio mockup in Photoshop, highlighting clear editorial hierarchy and memorable brand warmth."
    },
    {
      id: "the-brand-bureau-business-card",
      index: "04",
      title: "The Brand Bureau",
      subtitle: "Business Card Mockup — Tactile, luxury first impressions crafted to turn introductions into lasting clients.",
      category: "Graphic Design",
      year: "2026",
      client: "The Brand Bureau",
      role: "Brand Identity Designer & Print Mockup Artist",
      aspect: "tall",
      image: "./assets/business-card-bb.jpg",
      videoUrl: null,
      tools: ["Adobe Illustrator", "Adobe Photoshop", "Brand Stationery", "Print Mockups"],
      deliverables: ["Double-Sided Business Cards", "Alternate Colorway Suite", "Photorealistic Print Mockup"],
      palette: ["#3B1112", "#C5A168", "#F9F7F4", "#6E4C36"],
      overview:
        "A refined business card suite for The Brand Bureau pairing deep espresso-burgundy, warm gilded sand, and textured ivory cotton stock—elevating a simple handover into a memorable brand moment.",
      challenge:
        "Design a pocket-sized touchpoint that immediately communicates luxury, creativity, and trust while staying effortlessly cohesive with the studio's trifold brochure and visual identity.",
      outcome:
        "Created an iconic, keep-worthy stationery set with bold monogram presence and tactile print realism designed to captivate prospective clients at first glance."
    },
    {
      id: "humanity-x-machine-poster",
      index: "05",
      title: "Humanity × Machine",
      subtitle: "Competition Poster Design — Two Intelligences. One Evolving Future.",
      category: "Visual Direction",
      year: "2026",
      client: "Poster Design Competition",
      role: "Visual Creator, Photoshop Compositor & Typographer",
      aspect: "standard",
      image: "./assets/poster-competition.jpg",
      fitContain: true,
      videoUrl: null,
      tools: ["Adobe Photoshop", "Photo Manipulation", "Light Compositing", "Editorial Typography"],
      deliverables: ["Competition Print Poster", "Sci-Fi Visual Direction", "Custom Glitch & Energy FX"],
      palette: ["#05050B", "#C69CFF", "#FF5EC4", "#C8FF3E"],
      overview:
        "An atmospheric poster competition entry crafted in Adobe Photoshop exploring the convergence of human creativity and artificial intelligence—uniting mirrored human and android silhouettes through a radiant neural light burst.",
      challenge:
        "Blend dramatic photo manipulation, glowing chromatic energy flares, and vertical digital data textures while keeping multi-section editorial typography crisp and scannable.",
      outcome:
        "Delivered a high-impact sci-fi visual direction piece celebrating how human intuition and machine precision evolve together."
    },
    {
      id: "modern-silhouette-illustration",
      index: "06",
      title: "Modern Silhouette",
      subtitle: "Fashion Figure Illustration & Technical Garment Flats",
      category: "Illustration",
      year: "2026",
      client: "Fashion Editorial Concept",
      role: "Digital Illustrator & Apparel Concept Artist",
      aspect: "wide",
      image: "./assets/fashion-illustration.jpg",
      fitContain: true,
      containTheme: "light",
      videoUrl: null,
      tools: ["Digital Illustration", "Adobe Illustrator", "Procreate", "Garment Flat Sketching"],
      deliverables: ["Styled Fashion Figure", "Front & Back Technical Flats", "Color & Drape Study"],
      palette: ["#FAF4EC", "#2E2926", "#6A4B3C", "#F0D5C5"],
      overview:
        "A clean, contemporary fashion illustration presenting a tailored sleeveless ivory mandarin-collar top with an asymmetric side-tie slit and charcoal skirt, accompanied by matching front and back technical garment flats.",
      challenge:
        "Balance editorial elegance and subtle fabric drape with crisp, construction-clear linework so both the styled silhouette and garment flats read effortlessly at a glance.",
      outcome:
        "Created a polished apparel presentation sheet ready for fashion lookbooks, brand pitch decks, and client design approvals."
    }
  ],

  aiReels: [
    {
      id: "reel-true-beauty",
      code: "REEL 01 / 02",
      title: "True Beauty",
      category: "AI Story Reel / YouTube Short",
      duration: "00:59",
      durationSeconds: 59,
      specs: "9:16 VERTICAL · YOUTUBE SHORT · PREMIERE PRO",
      image: "./assets/poster-competition.jpg",
      videoUrl: "./assets/true-beauty.mp4",
      youtubeId: null,
      isVertical: true,
      motionClass: "motion-pan-zoom",
      direction:
        "An expressive multi-scene AI animated story featuring Mia and Noah—edited in Adobe Premiere Pro for vertical YouTube Shorts and Reels.",
      pipeline: "AI Scene Generation → Character Continuity → Premiere Pro Timeline Edit & Transitions → Audio Balance",
      mood: "Heartfelt · Expressive · Cute Animated Story"
    },
    {
      id: "reel-dvd-screen-saver",
      code: "REEL 02 / 02",
      title: "DVD Screen Saver",
      category: "Video Editing · Premiere Pro",
      duration: "00:30",
      durationSeconds: 30,
      specs: "16:9 FULL HD · 1920×1080 · PREMIERE PRO",
      image: "./assets/poster-competition.jpg",
      videoUrl: "./assets/dvd-screen-saver.mp4",
      youtubeId: null,
      isVertical: false,
      motionClass: "motion-pan-zoom",
      direction:
        "A fun, nostalgic video edit crafted in Adobe Premiere Pro—recreating the classic bouncing DVD screensaver with playful timing, smooth keyframed motion, and Full HD polish.",
      pipeline: "Concept & Layout → Premiere Pro Keyframing & Motion Edit → Rhythm & Audio Sync → Full HD Export",
      mood: "Playful · Nostalgic · Crisp Motion Edit"
    }
  ],

  showreelScenes: [
    {
      index: "SCENE 01 / 02",
      title: "True Beauty",
      meta: "AI VIDEO REEL · 9:16 VERTICAL",
      image: "./assets/poster-competition.jpg",
      videoUrl: "./assets/true-beauty.mp4"
    },
    {
      index: "SCENE 02 / 02",
      title: "DVD Screen Saver",
      meta: "VIDEO EDITING · PREMIERE PRO · 16:9 HD",
      image: "./assets/poster-competition.jpg",
      videoUrl: "./assets/dvd-screen-saver.mp4"
    }
  ],

  disciplines: [
    {
      number: "01",
      title: "Graphic Design",
      startingPKR: 8000,
      summary: "Bold, memorable print and digital design—from posters and packaging to social campaigns with personality.",
      deliverables: [
        "Poster Series & Print Collateral",
        "Packaging & Merchandise Design",
        "Social Media Graphics & Decks",
        "Editorial Layouts & Typography"
      ]
    },
    {
      number: "02",
      title: "Illustration",
      startingPKR: 10000,
      summary: "Expressive, custom-crafted illustrations and charming visual elements that give your brand an unmistakable signature.",
      deliverables: [
        "Custom Editorial & Brand Illustrations",
        "Character, Mascot & Sticker Sets",
        "Illustrated Packaging & Book Covers",
        "Custom Icons, Bows & Decorative Assets"
      ]
    },
    {
      number: "03",
      title: "Brand Identity & Branding",
      startingPKR: 25000,
      summary: "Cohesive, heartfelt brand worlds built from the ground up so your audience instantly recognizes and remembers you.",
      deliverables: [
        "Logo Suite & Wordmark Design",
        "Color Palette & Typography Systems",
        "Brand Strategy & Style Guidelines",
        "Launch Assets & Brand Stationery"
      ]
    },
    {
      number: "04",
      title: "Visual Content Creation",
      startingPKR: 12000,
      summary: "Eye-catching campaign imagery, art direction, and curated digital visuals designed to stop the scroll.",
      deliverables: [
        "Campaign Key Visuals & Lookbooks",
        "Art Direction & Moodboarding",
        "Digital Launch & Social Storytelling",
        "Cover Art & Promotional Visuals"
      ]
    },
    {
      number: "05",
      title: "AI Video Creation",
      startingPKR: 15000,
      summary: "Imaginative AI-powered reels, YouTube Shorts, and Premiere Pro video edits blending motion with intentional storytelling.",
      deliverables: [
        "AI Reels & YouTube Shorts",
        "Brand Mood Films & Teasers",
        "Animated Story Shorts & Visualizers",
        "Premiere Pro Editing & Sound Design"
      ]
    }
  ],

  packages: [
    {
      id: "visual-spark",
      tier: "PACKAGE I",
      title: "Visual Spark",
      service: "Graphic Design",
      startingPKR: 8000,
      featured: false,
      summary: "Ideal for a standout poster, custom fashion illustration, or curated social launch visual.",
      includes: [
        "1 bespoke design or illustration concept",
        "High-resolution print & web files",
        "2 thoughtful revision rounds",
        "3–5 day typical turnaround"
      ]
    },
    {
      id: "signature-brand",
      tier: "PACKAGE II · MOST POPULAR",
      title: "Signature Brand Suite",
      service: "Brand Identity & Branding",
      startingPKR: 25000,
      featured: true,
      summary: "Complete brand world crafted from scratch—logo suite, typography, palette & print mockups.",
      includes: [
        "Primary logo, monogram & color palette",
        "Business card & trifold/stationery design",
        "Photorealistic 3D studio mockups",
        "Mini brand guidelines PDF"
      ]
    },
    {
      id: "motion-reel-studio",
      tier: "PACKAGE III",
      title: "Reel & AI Motion Production",
      service: "AI Video Creation",
      startingPKR: 15000,
      featured: false,
      summary: "Scroll-stopping 9:16 YouTube Short, Instagram Reel, or Premiere Pro motion edit.",
      includes: [
        "Concept storyboard & visual direction",
        "AI scene synthesis or Premiere Pro edit",
        "Rhythmic transitions & sound balancing",
        "HD / 4K ready-to-post export"
      ]
    }
  ]
};
