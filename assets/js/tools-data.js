/* ============================================================
   Afridi Tools — centralized directory data
   ------------------------------------------------------------
   ADD A TOOL: copy one object in TOOLS (or RESOURCES) and edit
   its fields. No homepage changes needed — search, filters,
   sorting, Trending and Recently Added update automatically.

   Fields:
     id            unique slug (used in #/tool/<id> detail view)
     name          display name
     description   one or two honest sentences (searchable)
     category      filter category
     icon          key from the ICONS map in app.js
     features      array of short feature strings
     compatibility e.g. "Web — any modern browser"
     status        "Live" | "Beta"
     url           destination URL (official / verified only)
     type          "Web app" | "Downloadable" | "External service" | "Built-in utility"
     popularity    0–100 score used for Popularity sort
     dateAdded     "YYYY-MM-DD" used for Newest sort / Recently Added
     trending      true to appear in Trending
     utilityId     (built-in only) widget to render on detail view
   RESOURCES entries also carry: os, license, version, source.
   ============================================================ */

window.SITE = {
  name: "Afridi Tools",
  owner: "M Ilyas Afridi",
  email: "hello@milyasafr.cv",
  lastUpdated: "18 December 2026"
};

window.TOOLS = [
  {
    id: "afridi-multi-downloader",
    name: "Afridi Multi Downloader",
    description: "Download videos and media from popular platforms through one simple web tool built by Afridi.",
    category: "Downloader",
    icon: "download",
    features: ["Multi-platform media downloading", "No installation needed", "Works on mobile and desktop"],
    compatibility: "Web — any modern browser",
    status: "Live",
    url: "https://downloader.milyasafr.cv",
    type: "Web app",
    popularity: 96,
    dateAdded: "2026-12-13",
    trending: true
  },
  {
    id: "muno-x-afridi-bot",
    name: "Muno x Afridi WhatsApp Bot",
    description: "Pair your WhatsApp number with the Muno x Afridi bot — downloaders, stickers, AI replies and group utilities.",
    category: "WhatsApp",
    icon: "chat",
    features: ["Secure pairing page", "Song and video download commands", "Group management utilities"],
    compatibility: "Web + WhatsApp",
    status: "Live",
    url: "https://bot.milyasafr.cv",
    type: "External service",
    popularity: 94,
    dateAdded: "2026-12-17",
    trending: true
  },
  {
    id: "afridi-ai",
    name: "Afridi AI",
    description: "Afridi AI by M Ilyas Afridi — chat with an AI assistant in your browser, no installation required.",
    category: "AI",
    icon: "spark",
    features: ["Browser-based AI chat", "No installation needed", "Mobile friendly"],
    compatibility: "Web — any modern browser",
    status: "Live",
    url: "https://ai.milyasafr.cv",
    type: "Web app",
    popularity: 90,
    dateAdded: "2026-12-13",
    trending: true
  },
  {
    id: "afridi-typing-master",
    name: "Afridi Typing Master",
    description: "Practice and improve your typing speed and accuracy with timed typing tests in the browser.",
    category: "Education",
    icon: "keyboard",
    features: ["Typing speed tests", "Accuracy tracking", "Practice anytime, free"],
    compatibility: "Web — desktop keyboard recommended",
    status: "Live",
    url: "https://typing.milyasafr.cv",
    type: "Web app",
    popularity: 82,
    dateAdded: "2026-12-13",
    trending: false
  },
  {
    id: "password-generator",
    name: "Password Generator",
    description: "Generate strong random passwords locally in your browser. Nothing is sent to a server.",
    category: "Security",
    icon: "lock",
    features: ["Cryptographically secure randomness", "Adjustable length and character sets", "One-click copy", "100% client-side"],
    compatibility: "Web — works offline after load",
    status: "Live",
    url: "#/tool/password-generator",
    type: "Built-in utility",
    utilityId: "password-generator",
    popularity: 88,
    dateAdded: "2026-12-18",
    trending: true
  },
  {
    id: "word-counter",
    name: "Word Counter",
    description: "Count words, characters, sentences and reading time instantly as you type or paste text.",
    category: "Text",
    icon: "text",
    features: ["Words, characters and sentences", "Estimated reading time", "Instant, as you type"],
    compatibility: "Web — works offline after load",
    status: "Live",
    url: "#/tool/word-counter",
    type: "Built-in utility",
    utilityId: "word-counter",
    popularity: 80,
    dateAdded: "2026-12-18",
    trending: false
  },
  {
    id: "base64-tool",
    name: "Base64 Encoder / Decoder",
    description: "Encode text to Base64 or decode Base64 back to text, correctly handling Unicode.",
    category: "Developer",
    icon: "code",
    features: ["Unicode-safe encoding", "Instant conversion", "One-click copy"],
    compatibility: "Web — works offline after load",
    status: "Live",
    url: "#/tool/base64-tool",
    type: "Built-in utility",
    utilityId: "base64-tool",
    popularity: 74,
    dateAdded: "2026-12-18",
    trending: false
  },
  {
    id: "json-formatter",
    name: "JSON Formatter & Validator",
    description: "Format, validate and minify JSON with clear error messages when something is wrong.",
    category: "Developer",
    icon: "braces",
    features: ["Pretty-print with indentation", "Validation with error detail", "Minify option"],
    compatibility: "Web — works offline after load",
    status: "Live",
    url: "#/tool/json-formatter",
    type: "Built-in utility",
    utilityId: "json-formatter",
    popularity: 76,
    dateAdded: "2026-12-18",
    trending: false
  },
  {
    id: "hack-sphere-x",
    name: "Hack Sphere X",
    description: "Cyber security and ethical hacking Shorts and tutorials by M Ilyas Afridi on YouTube.",
    category: "Education",
    icon: "shield",
    features: ["Daily cyber security Shorts", "Real terminal demos", "Roman Urdu explanations"],
    compatibility: "YouTube — any device",
    status: "Live",
    url: "https://milyasafr.cv/yt",
    type: "External service",
    popularity: 92,
    dateAdded: "2026-12-13",
    trending: true
  },
  {
    id: "portfolio",
    name: "M Ilyas Afridi — Portfolio",
    description: "The official portfolio of M Ilyas Afridi: projects, channel, bot and contact links in one place.",
    category: "Creator",
    icon: "user",
    features: ["All projects in one place", "Verified social links", "Contact information"],
    compatibility: "Web — any modern browser",
    status: "Live",
    url: "https://milyasafr.cv",
    type: "External service",
    popularity: 70,
    dateAdded: "2026-12-13",
    trending: false
  },
  {
    id: "case-converter",
    name: "Case Converter",
    description: "Convert text between UPPERCASE, lowercase, Title Case, camelCase, snake_case and kebab-case instantly.",
    category: "Text",
    icon: "case",
    features: ["7 case formats", "One-click copy", "Runs locally in your browser"],
    compatibility: "Web — any modern browser",
    status: "Live",
    url: "#/tool/case-converter",
    type: "Built-in utility",
    popularity: 78,
    dateAdded: "2026-12-18",
    trending: false,
    utilityId: "case-converter"
  },
  {
    id: "uuid-generator",
    name: "UUID Generator",
    description: "Generate random version-4 UUIDs for databases, testing and development, one or many at a time.",
    category: "Developer",
    icon: "uuid",
    features: ["Cryptographic randomness", "Generate up to 20 at once", "Copy all with one click"],
    compatibility: "Web — any modern browser",
    status: "Live",
    url: "#/tool/uuid-generator",
    type: "Built-in utility",
    popularity: 72,
    dateAdded: "2026-12-18",
    trending: false,
    utilityId: "uuid-generator"
  },
  {
    id: "sha256-hash",
    name: "SHA-256 Hash Generator",
    description: "Compute the SHA-256 hash of any text instantly, right in your browser. Nothing is uploaded.",
    category: "Developer",
    icon: "hash",
    features: ["Instant hex output", "Private — computed locally", "One-click copy"],
    compatibility: "Web — any modern browser",
    status: "Live",
    url: "#/tool/sha256-hash",
    type: "Built-in utility",
    popularity: 75,
    dateAdded: "2026-12-18",
    trending: false,
    utilityId: "sha256-hash"
  },
  {
    id: "color-converter",
    name: "Color Converter",
    description: "Convert colors between HEX, RGB and HSL with a live preview swatch and color picker.",
    category: "Design",
    icon: "color",
    features: ["HEX, RGB and HSL values", "Live preview swatch", "Native color picker sync"],
    compatibility: "Web — any modern browser",
    status: "Live",
    url: "#/tool/color-converter",
    type: "Built-in utility",
    popularity: 79,
    dateAdded: "2026-12-18",
    trending: false,
    utilityId: "color-converter"
  },
  {
    id: "unit-converter",
    name: "Unit Converter",
    description: "Convert length, weight and temperature units instantly — meters, feet, kilograms, pounds, Celsius and more.",
    category: "Utility",
    icon: "unit",
    features: ["Length, weight, temperature", "Instant results", "No login, works offline in page"],
    compatibility: "Web — any modern browser",
    status: "Live",
    url: "#/tool/unit-converter",
    type: "Built-in utility",
    popularity: 81,
    dateAdded: "2026-12-18",
    trending: false,
    utilityId: "unit-converter"
  },
  {
    id: "pomodoro-timer",
    name: "Pomodoro Timer",
    description: "Focus timer with 25/5 and 50/10 presets, progress bar and session counter for study sessions.",
    category: "Utility",
    icon: "pomodoro",
    features: ["25/5 and 50/10 presets", "Progress bar and session count", "Sound when time is up"],
    compatibility: "Web — any modern browser",
    status: "Live",
    url: "#/tool/pomodoro-timer",
    type: "Built-in utility",
    popularity: 83,
    dateAdded: "2026-12-18",
    trending: false,
    utilityId: "pomodoro-timer"
  },
  {
    id: "age-calculator", name: "Age Calculator",
    description: "Calculate your exact age in years, months and days, plus days until your next birthday.",
    category: "Calculators", icon: "age",
    features: ["Years, months and days", "Next birthday countdown", "Private — calculated locally"],
    compatibility: "Web — any modern browser", status: "Live",
    url: "#/tool/age-calculator", type: "Built-in utility", utilityId: "age-calculator",
    popularity: 84, dateAdded: "2026-12-18", trending: false
  },
  {
    id: "percentage-calculator", name: "Percentage Calculator",
    description: "Find any percentage of a number, or what percentage one number is of another — instantly.",
    category: "Calculators", icon: "percent",
    features: ["Percent of a number", "What percent is X of Y", "Instant results"],
    compatibility: "Web — any modern browser", status: "Live",
    url: "#/tool/percentage-calculator", type: "Built-in utility", utilityId: "percentage-calculator",
    popularity: 85, dateAdded: "2026-12-18", trending: false
  },
  {
    id: "bmi-calculator", name: "BMI Calculator",
    description: "Check your Body Mass Index from height and weight, with a clear health category.",
    category: "Calculators", icon: "bmi",
    features: ["BMI from height and weight", "Health category", "Metric units"],
    compatibility: "Web — any modern browser", status: "Live",
    url: "#/tool/bmi-calculator", type: "Built-in utility", utilityId: "bmi-calculator",
    popularity: 77, dateAdded: "2026-12-18", trending: false
  },
  {
    id: "emi-calculator", name: "EMI / Loan Calculator",
    description: "Calculate monthly loan installment (EMI), total interest and total payable amount.",
    category: "Calculators", icon: "emi",
    features: ["Monthly EMI", "Total interest and payable", "Any amount, rate and term"],
    compatibility: "Web — any modern browser", status: "Live",
    url: "#/tool/emi-calculator", type: "Built-in utility", utilityId: "emi-calculator",
    popularity: 80, dateAdded: "2026-12-18", trending: false
  },
  {
    id: "text-diff-checker", name: "Text Diff Checker",
    description: "Compare two texts line by line and see exactly what was added or removed, highlighted.",
    category: "Developer", icon: "diff",
    features: ["Line-by-line comparison", "Added/removed highlighting", "Private — runs locally"],
    compatibility: "Web — any modern browser", status: "Live",
    url: "#/tool/text-diff-checker", type: "Built-in utility", utilityId: "text-diff-checker",
    popularity: 73, dateAdded: "2026-12-18", trending: false
  },
  {
    id: "slug-generator", name: "Slug Generator",
    description: "Turn any title into a clean SEO-friendly URL slug with hyphens, ready to paste.",
    category: "Text", icon: "slug",
    features: ["SEO-friendly URLs", "Handles punctuation and spaces", "One-click copy"],
    compatibility: "Web — any modern browser", status: "Live",
    url: "#/tool/slug-generator", type: "Built-in utility", utilityId: "slug-generator",
    popularity: 71, dateAdded: "2026-12-18", trending: false
  },
  {
    id: "lorem-ipsum-generator", name: "Lorem Ipsum Generator",
    description: "Generate placeholder paragraphs for designs, mockups and documents in one click.",
    category: "Text", icon: "lorem",
    features: ["1–10 paragraphs", "Classic lorem ipsum text", "One-click copy"],
    compatibility: "Web — any modern browser", status: "Live",
    url: "#/tool/lorem-ipsum-generator", type: "Built-in utility", utilityId: "lorem-ipsum-generator",
    popularity: 70, dateAdded: "2026-12-18", trending: false
  },
  {
    id: "stopwatch", name: "Stopwatch",
    description: "Precise stopwatch with lap times for study sessions, workouts and typing practice.",
    category: "Utility", icon: "stopwatch",
    features: ["Lap times", "Millisecond precision", "Start, pause, reset"],
    compatibility: "Web — any modern browser", status: "Live",
    url: "#/tool/stopwatch", type: "Built-in utility", utilityId: "stopwatch",
    popularity: 78, dateAdded: "2026-12-18", trending: false
  },
  {
    id: "image-compressor", name: "Image Compressor",
    description: "Compress and resize JPG/PNG images right in your browser — nothing is uploaded anywhere.",
    category: "Design", icon: "compress",
    features: ["Quality slider", "Max-width resize", "Private — processed locally", "Save compressed image"],
    compatibility: "Web — any modern browser", status: "Live",
    url: "#/tool/image-compressor", type: "Built-in utility", utilityId: "image-compressor",
    popularity: 87, dateAdded: "2026-12-18", trending: false
  },
  {
    id: "markdown-preview", name: "Markdown Preview",
    description: "Write Markdown and see the formatted result live — headings, bold, lists, links and code.",
    category: "Developer", icon: "markdown",
    features: ["Live preview as you type", "Headings, lists, links, code", "Safe rendering"],
    compatibility: "Web — any modern browser", status: "Live",
    url: "#/tool/markdown-preview", type: "Built-in utility", utilityId: "markdown-preview",
    popularity: 76, dateAdded: "2026-12-18", trending: false
  }
];

/* Premium Resources — legitimate free / open-source software only.
   Every link goes to the official project site. Version is shown as
   "Latest stable" instead of a guessed number. */
window.RESOURCES = [
  {
    id: "obs-studio", name: "OBS Studio",
    description: "Free and open-source software for video recording and live streaming. A genuine alternative to paid recording tools.",
    category: "Video", icon: "video",
    features: ["Screen recording", "Live streaming", "Scenes and sources"],
    compatibility: "Windows, macOS, Linux", os: "Windows / macOS / Linux",
    license: "Open source (GPL)", version: "Latest stable", source: "obsproject.com",
    status: "Live", url: "https://obsproject.com", type: "Downloadable",
    popularity: 95, dateAdded: "2026-12-18", trending: true
  },
  {
    id: "vlc", name: "VLC Media Player",
    description: "The famous free media player that plays almost every audio and video format without extra codecs.",
    category: "Video", icon: "play",
    features: ["Plays nearly all formats", "No ads, no tracking", "Subtitle support"],
    compatibility: "Windows, macOS, Linux, Android, iOS", os: "Windows / macOS / Linux / Mobile",
    license: "Open source (GPL)", version: "Latest stable", source: "videolan.org",
    status: "Live", url: "https://www.videolan.org", type: "Downloadable",
    popularity: 93, dateAdded: "2026-12-18", trending: false
  },
  {
    id: "vs-code", name: "Visual Studio Code",
    description: "Microsoft's free code editor with extensions, debugging and Git built in. The standard editor for developers.",
    category: "Developer", icon: "code",
    features: ["Extensions marketplace", "Integrated terminal and Git", "IntelliSense"],
    compatibility: "Windows, macOS, Linux", os: "Windows / macOS / Linux",
    license: "Freeware (MIT core)", version: "Latest stable", source: "code.visualstudio.com",
    status: "Live", url: "https://code.visualstudio.com", type: "Downloadable",
    popularity: 97, dateAdded: "2026-12-18", trending: true
  },
  {
    id: "gimp", name: "GIMP",
    description: "Free and open-source image editor — a legitimate alternative to paid photo editors for design and retouching.",
    category: "Design", icon: "image",
    features: ["Photo retouching", "Layers and masks", "Plugin support"],
    compatibility: "Windows, macOS, Linux", os: "Windows / macOS / Linux",
    license: "Open source (GPL)", version: "Latest stable", source: "gimp.org",
    status: "Live", url: "https://www.gimp.org", type: "Downloadable",
    popularity: 86, dateAdded: "2026-12-18", trending: false
  },
  {
    id: "libreoffice", name: "LibreOffice",
    description: "Free office suite with Writer, Calc and Impress — opens and saves Microsoft Office formats.",
    category: "Office", icon: "doc",
    features: ["Documents, spreadsheets, presentations", "Microsoft Office format support", "No subscription"],
    compatibility: "Windows, macOS, Linux", os: "Windows / macOS / Linux",
    license: "Open source (MPL)", version: "Latest stable", source: "libreoffice.org",
    status: "Live", url: "https://www.libreoffice.org", type: "Downloadable",
    popularity: 89, dateAdded: "2026-12-18", trending: false
  },
  {
    id: "audacity", name: "Audacity",
    description: "Free, open-source audio editor for recording, voice-overs and podcast editing.",
    category: "Audio", icon: "audio",
    features: ["Multi-track recording", "Effects and noise reduction", "Exports MP3/WAV"],
    compatibility: "Windows, macOS, Linux", os: "Windows / macOS / Linux",
    license: "Open source (GPL)", version: "Latest stable", source: "audacityteam.org",
    status: "Live", url: "https://www.audacityteam.org", type: "Downloadable",
    popularity: 84, dateAdded: "2026-12-18", trending: false
  },
  {
    id: "7zip", name: "7-Zip",
    description: "Free file archiver with very high compression. Opens ZIP, RAR, 7z and many other formats.",
    category: "Utility", icon: "archive",
    features: ["High compression ratio", "Opens RAR/ZIP/7z", "Small and fast"],
    compatibility: "Windows, Linux, macOS", os: "Windows / Linux / macOS",
    license: "Open source (LGPL)", version: "Latest stable", source: "7-zip.org",
    status: "Live", url: "https://www.7-zip.org", type: "Downloadable",
    popularity: 88, dateAdded: "2026-12-18", trending: false
  },
  {
    id: "firefox", name: "Mozilla Firefox",
    description: "Free and open-source web browser from Mozilla with strong privacy protection built in.",
    category: "Browser", icon: "globe",
    features: ["Enhanced tracking protection", "Open-source engine", "Sync across devices"],
    compatibility: "Windows, macOS, Linux, Android, iOS", os: "Windows / macOS / Linux / Mobile",
    license: "Open source (MPL)", version: "Latest stable", source: "mozilla.org",
    status: "Live", url: "https://www.mozilla.org/firefox/", type: "Downloadable",
    popularity: 90, dateAdded: "2026-12-18", trending: false
  },
  {
    id: "handbrake", name: "HandBrake",
    description: "Free and open-source video transcoder — convert and compress videos for any device.",
    category: "Video", icon: "video",
    features: ["Video conversion", "Device presets", "Batch encoding"],
    compatibility: "Windows, macOS, Linux", os: "Windows / macOS / Linux",
    license: "Open source (GPL)", version: "Latest stable", source: "handbrake.fr",
    status: "Live", url: "https://handbrake.fr", type: "Downloadable",
    popularity: 82, dateAdded: "2026-12-18", trending: false
  },
  {
    id: "sharex", name: "ShareX",
    description: "Free and open-source screenshot and screen-recording tool for Windows with powerful workflows.",
    category: "Utility", icon: "image",
    features: ["Screenshots and GIF recording", "Annotation tools", "Upload workflows"],
    compatibility: "Windows", os: "Windows",
    license: "Open source (GPL)", version: "Latest stable", source: "getsharex.com",
    status: "Live", url: "https://getsharex.com", type: "Downloadable",
    popularity: 80, dateAdded: "2026-12-18", trending: false
  }
,
  {
    id: "blender", name: "Blender",
    description: "Free and open-source 3D creation suite — modeling, animation, rendering and video editing.",
    category: "Design", icon: "image",
    features: ["3D modeling and sculpting", "Animation and rendering", "Built-in video editor"],
    compatibility: "Windows, macOS, Linux", os: "Windows / macOS / Linux",
    license: "Open source (GPL)", version: "Latest stable", source: "blender.org",
    status: "Live", url: "https://www.blender.org", type: "Downloadable",
    popularity: 91, dateAdded: "2026-12-18", trending: false
  },
  {
    id: "inkscape", name: "Inkscape",
    description: "Free and open-source vector graphics editor — a legitimate alternative for logos and illustration.",
    category: "Design", icon: "image",
    features: ["Vector illustration", "SVG native format", "Logo and icon design"],
    compatibility: "Windows, macOS, Linux", os: "Windows / macOS / Linux",
    license: "Open source (GPL)", version: "Latest stable", source: "inkscape.org",
    status: "Live", url: "https://inkscape.org", type: "Downloadable",
    popularity: 83, dateAdded: "2026-12-18", trending: false
  },
  {
    id: "krita", name: "Krita",
    description: "Free and open-source digital painting app loved by illustrators and concept artists.",
    category: "Design", icon: "image",
    features: ["Digital painting brushes", "Animation tools", "PSD support"],
    compatibility: "Windows, macOS, Linux", os: "Windows / macOS / Linux",
    license: "Open source (GPL)", version: "Latest stable", source: "krita.org",
    status: "Live", url: "https://krita.org", type: "Downloadable",
    popularity: 81, dateAdded: "2026-12-18", trending: false
  },
  {
    id: "notepad-plus-plus", name: "Notepad++",
    description: "Free, fast source-code editor for Windows with syntax highlighting for many languages.",
    category: "Developer", icon: "code",
    features: ["Syntax highlighting", "Multi-tab editing", "Lightweight and fast"],
    compatibility: "Windows", os: "Windows",
    license: "Open source (GPL)", version: "Latest stable", source: "notepad-plus-plus.org",
    status: "Live", url: "https://notepad-plus-plus.org", type: "Downloadable",
    popularity: 85, dateAdded: "2026-12-18", trending: false
  },
  {
    id: "ffmpeg", name: "FFmpeg",
    description: "The free multimedia framework behind most converters — record, convert and stream audio/video.",
    category: "Video", icon: "video",
    features: ["Convert any media format", "Command-line power", "Used by professionals"],
    compatibility: "Windows, macOS, Linux", os: "Windows / macOS / Linux",
    license: "Open source (LGPL/GPL)", version: "Latest stable", source: "ffmpeg.org",
    status: "Live", url: "https://ffmpeg.org", type: "Downloadable",
    popularity: 87, dateAdded: "2026-12-18", trending: false
  },
  {
    id: "bitwarden", name: "Bitwarden",
    description: "Free and open-source password manager with secure sync across all your devices.",
    category: "Security", icon: "lock",
    features: ["Unlimited passwords on free plan", "Cross-device sync", "Open-source and audited"],
    compatibility: "Windows, macOS, Linux, Android, iOS, Web", os: "Windows / macOS / Linux / Mobile",
    license: "Open source (GPL)", version: "Latest stable", source: "bitwarden.com",
    status: "Live", url: "https://bitwarden.com", type: "Downloadable",
    popularity: 89, dateAdded: "2026-12-18", trending: false
  },
  {
    id: "signal", name: "Signal",
    description: "Free, open-source private messaging with end-to-end encryption by default. No ads, no tracking.",
    category: "Communication", icon: "chat",
    features: ["End-to-end encryption", "Voice and video calls", "No ads or trackers"],
    compatibility: "Windows, macOS, Linux, Android, iOS", os: "Windows / macOS / Linux / Mobile",
    license: "Open source (AGPL)", version: "Latest stable", source: "signal.org",
    status: "Live", url: "https://signal.org", type: "Downloadable",
    popularity: 88, dateAdded: "2026-12-18", trending: false
  },
  {
    id: "telegram-desktop", name: "Telegram Desktop",
    description: "Official Telegram desktop app — fast messaging, channels, bots and large file sharing.",
    category: "Communication", icon: "chat",
    features: ["Channels and bots", "Large file sharing", "Syncs with mobile"],
    compatibility: "Windows, macOS, Linux", os: "Windows / macOS / Linux",
    license: "Open source (GPL)", version: "Latest stable", source: "desktop.telegram.org",
    status: "Live", url: "https://desktop.telegram.org", type: "Downloadable",
    popularity: 90, dateAdded: "2026-12-18", trending: false
  }
];
