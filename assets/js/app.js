/* Afridi Tools — app logic. Data lives in tools-data.js. */
(function () {
  "use strict";

  /* App-icon glyphs: bold filled shapes, white on per-tool gradient tiles */
  var ICONS = {
    download: '<path d="M10.6 2.8h2.8v8.1l3-3 2 2-6.4 6.4-6.4-6.4 2-2 3 3V2.8Z" fill="currentColor"/><rect x="3.5" y="17.6" width="17" height="3.2" rx="1.6" fill="currentColor"/>',
    chat: '<path d="M12 3c5 0 9 3.6 9 8.1 0 4.4-4 8-9 8-1 0-2-.15-2.9-.44L4.6 20.4l1.1-3.6C4.2 15.3 3 13.3 3 11.1 3 6.6 7 3 12 3Z" fill="currentColor"/><path d="m7.6 13.6-1.3-4.4 3 2.1L12 7.6l2.7 3.7 3-2.1-1.3 4.4H7.6Z" fill="#7c3aed"/><rect x="7.6" y="14.3" width="8.8" height="1.5" rx=".75" fill="#7c3aed"/>',
    spark: '<path d="M11 2.5 13 8l5.5 2-5.5 2-2 5.5L9 12 3.5 10 9 8l2-5.5Z" fill="currentColor"/><circle cx="18.6" cy="17.6" r="2.3" fill="currentColor" opacity=".85"/><circle cx="5.2" cy="18.4" r="1.6" fill="currentColor" opacity=".7"/>',
    keyboard: '<rect x="2.5" y="6" width="19" height="12.5" rx="2.6" fill="currentColor"/><g fill="#92400e"><rect x="5" y="8.8" width="2.6" height="2.2" rx=".6"/><rect x="8.7" y="8.8" width="2.6" height="2.2" rx=".6"/><rect x="12.4" y="8.8" width="2.6" height="2.2" rx=".6"/><rect x="16.1" y="8.8" width="2.6" height="2.2" rx=".6"/><rect x="6.8" y="13.2" width="10.4" height="2.2" rx=".6"/></g>',
    lock: '<path d="M8 11V8a4 4 0 0 1 8 0v3h-2.6V8a1.5 1.5 0 0 0-3 0v3H8Z" fill="currentColor"/><rect x="4.8" y="10.6" width="14.4" height="10" rx="2.4" fill="currentColor"/><circle cx="12" cy="14.6" r="1.9" fill="#065f46"/><rect x="11.2" y="15.4" width="1.6" height="3" rx=".8" fill="#065f46"/>',
    text: '<rect x="3.5" y="4.6" width="13" height="2.7" rx="1.35" fill="currentColor"/><rect x="3.5" y="10" width="17" height="2.7" rx="1.35" fill="currentColor"/><rect x="3.5" y="15.4" width="9.5" height="2.7" rx="1.35" fill="currentColor"/><circle cx="18.2" cy="17.4" r="3.4" fill="#f59e0b"/><path d="M16.9 15.9h2.6M18.2 15.9v3M16.9 18.9h2.6" stroke="#171106" stroke-width="1.3" stroke-linecap="round"/>',
    code: '<path d="m8.6 6.4-5 5.6 5 5.6-2.2 2-6.9-7.6 6.9-7.6 2.2 2Zm6.8 0 2.2-2 6.9 7.6-6.9 7.6-2.2-2 5-5.6-5-5.6Z" fill="currentColor" transform="translate(-1.2 0) scale(.96)"/>',
    braces: '<path d="M9.5 3.4c-2.3 0-3 1.5-3 3.6v2.2c0 1.4-.6 2.1-1.8 2.8 1.2.7 1.8 1.4 1.8 2.8V17c0 2.1.7 3.6 3 3.6v-2.7c-.9 0-1-.5-1-1.7v-2.3c0-1-.4-1.6-1-1.9.6-.3 1-.9 1-1.9V7.8c0-1.2.1-1.7 1-1.7V3.4Zm5 0v2.7c.9 0 1 .5 1 1.7v2.3c0 1 .4 1.6 1 1.9-.6.3-1 .9-1 1.9v2.3c0 1.2-.1 1.7-1 1.7v2.7c2.3 0 3-1.5 3-3.6v-2.2c0-1.4.6-2.1 1.8-2.8-1.2-.7-1.8-1.4-1.8-2.8V7c0-2.1-.7-3.6-3-3.6Z" fill="currentColor"/>',
    shield: '<path d="M12 2.6 19.5 5.4v6.1c0 4.9-3.2 8.2-7.5 9.9-4.3-1.7-7.5-5-7.5-9.9V5.4L12 2.6Z" fill="currentColor"/><path d="m10 8.6 5.4 3.4L10 15.4V8.6Z" fill="#4c1d95"/>',
    user: '<circle cx="12" cy="8" r="4.2" fill="currentColor"/><path d="M3.6 21.4c1.4-4.3 4.6-6.4 8.4-6.4s7 2.1 8.4 6.4H3.6Z" fill="currentColor"/>',
    video: '<rect x="2.8" y="6" width="13.4" height="12" rx="2.6" fill="currentColor"/><path d="m16.2 10.4 5-3.1v9.4l-5-3.1v-3.2Z" fill="currentColor"/>',
    play: '<circle cx="12" cy="12" r="9.2" fill="currentColor"/><path d="m10 8.2 6 3.8-6 3.8V8.2Z" fill="#7c2d12"/>',
    image: '<rect x="3" y="4.6" width="18" height="14.8" rx="2.6" fill="currentColor"/><circle cx="8.8" cy="9.6" r="1.9" fill="#f59e0b"/><path d="m5 17.6 4.8-4.8 3 3 2.8-2.8 3.4 3.4v1H5v.2Z" fill="#374151"/>',
    doc: '<path d="M6.5 2.8h7.2l4.8 4.8v13.6h-12V2.8Z" fill="currentColor"/><path d="M13.7 2.8v4.8h4.8l-4.8-4.8Z" fill="#bbf7d0"/><rect x="9" y="12" width="6.4" height="1.9" rx=".95" fill="#15803d"/><rect x="9" y="15.6" width="4.6" height="1.9" rx=".95" fill="#15803d"/>',
    audio: '<g fill="currentColor"><rect x="3" y="9.5" width="2.6" height="5" rx="1.3"/><rect x="7" y="6.5" width="2.6" height="11" rx="1.3"/><rect x="11" y="4" width="2.6" height="16" rx="1.3"/><rect x="15" y="7.5" width="2.6" height="9" rx="1.3"/><rect x="19" y="10" width="2.6" height="4" rx="1.3"/></g>',
    archive: '<rect x="3" y="3.6" width="18" height="5" rx="1.6" fill="currentColor"/><path d="M5 8.6h14v11a1.6 1.6 0 0 1-1.6 1.6H6.6A1.6 1.6 0 0 1 5 19.6v-11Z" fill="currentColor"/><g fill="#f59e0b"><rect x="11" y="10.4" width="2" height="2"/><rect x="11" y="13.6" width="2" height="2"/><rect x="11" y="16.8" width="2" height="2"/></g>',
    globe: '<circle cx="12" cy="12" r="9" fill="#38bdf8"/><path d="M3.2 12h17.6M12 3.2c2.4 2.5 3.6 5.5 3.6 8.8s-1.2 6.3-3.6 8.8c-2.4-2.5-3.6-5.5-3.6-8.8S9.6 5.7 12 3.2Z" fill="none" stroke="#e0f2fe" stroke-width="1.7"/>',
    case: '<text x="12" y="17.5" text-anchor="middle" font-family="Space Grotesk,Arial,sans-serif" font-size="13.5" font-weight="700" fill="currentColor">Aa</text>',
    uuid: '<rect x="3" y="5" width="18" height="14" rx="2.6" fill="currentColor"/><circle cx="8.4" cy="11" r="2.3" fill="#4338ca"/><rect x="12.6" y="9.2" width="5.6" height="1.9" rx=".95" fill="#4338ca"/><rect x="12.6" y="12.8" width="4" height="1.9" rx=".95" fill="#4338ca"/><rect x="5.8" y="15.8" width="12.4" height="1.7" rx=".85" fill="#4338ca" opacity=".65"/>',
    hash: '<path d="M9.4 3.4h2.5L10.7 9h3.6l1.2-5.6h2.5L16.8 9h3.4v2.6h-3.9l-1 4.4h3.5v2.6h-4l-1.1 5h-2.5l1.1-5H8.7l-1.1 5H5.1l1.1-5H2.8V16h3.9l1-4.4H4.2V9h4l1.2-5.6Zm1 8.2-1 4.4h3.6l1-4.4h-3.6Z" fill="currentColor"/>',
    color: '<circle cx="12" cy="12" r="8.6" fill="currentColor"/><circle cx="9" cy="8.6" r="1.9" fill="#f43f5e"/><circle cx="15" cy="8.2" r="1.9" fill="#f59e0b"/><circle cx="8.2" cy="14" r="1.9" fill="#0ea5e9"/><circle cx="14.6" cy="15.2" r="2.6" fill="#14141f"/>',
    unit: '<rect x="2.6" y="9" width="18.8" height="6.4" rx="1.4" fill="currentColor"/><g fill="#075985"><rect x="5.4" y="9" width="1.5" height="3.2"/><rect x="9" y="9" width="1.5" height="2.2"/><rect x="12.6" y="9" width="1.5" height="3.2"/><rect x="16.2" y="9" width="1.5" height="2.2"/></g><path d="M4 19.4h13.4m0 0-2.6-2.6m2.6 2.6-2.6 2.6" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 -1.2)"/>',
    pomodoro: '<circle cx="12" cy="13.4" r="7.8" fill="currentColor"/><path d="M12 5.6c-.4-1.7.4-3 2-3.8.2 1.8-.6 3.2-2 3.8Zm0 0c.4-1.7-.4-3-2-3.8-.2 1.8.6 3.2 2 3.8Z" fill="#22c55e"/><path d="M12 9.8v3.9l2.8 1.7" stroke="#991b1b" stroke-width="2.1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    obs: '<circle cx="12" cy="12" r="8.8" fill="none" stroke="currentColor" stroke-width="2.3"/><circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="2.1"/><circle cx="12" cy="12" r="1.9" fill="currentColor"/><path d="M12 3.4v3.4M19.4 16.6l-3-1.7M4.6 16.6l3-1.7" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>',
    cone: '<path d="M12 2.8 17.8 18H6.2L12 2.8Z" fill="#f97316"/><path d="m9.5 9.4 5 0 1.1 3H8.4l1.1-3Zm-1.9 5.2h9l1 2.7H6.6l1-2.7Z" fill="#fff7ed"/><rect x="3.6" y="18.6" width="16.8" height="2.7" rx="1.35" fill="#f97316"/>',
    vscode: '<path d="M17.6 3.2 8.2 10 5 7.4a1.4 1.4 0 0 0-2.2 1.1v7a1.4 1.4 0 0 0 2.2 1.1l3.2-2.6 9.4 6.8c.9.7 2.4 0 2.4-1.2V4.4c0-1.2-1.5-1.9-2.4-1.2Zm0 4.1v9.4l-6.8-4.7 6.8-4.7Z" fill="currentColor"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 2-2.1 0-.7-.3-1.2-.3-1.9 0-1 .8-1.8 1.9-1.8H17a4.5 4.5 0 0 0 4.5-4.5C21.5 6.4 17.2 3 12 3Z" fill="currentColor"/><circle cx="7.6" cy="9.4" r="1.8" fill="#f43f5e"/><circle cx="12" cy="7.2" r="1.8" fill="#f59e0b"/><circle cx="16.4" cy="9.6" r="1.8" fill="#0ea5e9"/><circle cx="7.8" cy="14.4" r="1.8" fill="#22c55e"/>',
    firefox: '<circle cx="11" cy="13" r="7.4" fill="#2563eb"/><path d="M20.8 8.6c-.8-2.9-3.4-5-6.6-5.4 1.3 1 2 2.2 2.2 3.7-1.5-1.9-4-2.6-6.2-1.9C7.4 6 5.4 8.6 5.6 11.6c.1 1.6.8 3 1.9 4-.6-2 .2-4.2 1.9-5.4-.3 1.4.3 2.9 1.5 3.7 1.8 1.2 4.2.8 5.7-.8 1.4-1.6 1.7-3.9.7-5.8 1.6.7 2.7 2 3.1 3.7.6-1 .8-2.2.4-3.4Z" fill="#f97316"/>',
    film: '<rect x="3.4" y="4.6" width="17.2" height="14.8" rx="2.4" fill="currentColor"/><g fill="#7f1d1d"><rect x="5.8" y="7" width="2" height="2.4" rx=".5"/><rect x="5.8" y="11" width="2" height="2.4" rx=".5"/><rect x="5.8" y="15" width="2" height="2.4" rx=".5"/><rect x="16.2" y="7" width="2" height="2.4" rx=".5"/><rect x="16.2" y="11" width="2" height="2.4" rx=".5"/><rect x="16.2" y="15" width="2" height="2.4" rx=".5"/></g><path d="m10.6 9.2 4.6 2.8-4.6 2.8V9.2Z" fill="#b91c1c"/>',
    share: '<path d="M8.2 10.6 15.4 6.8m-7.2 6.6 7.2 3.8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="6" cy="12" r="3.1" fill="currentColor"/><circle cx="17.6" cy="5.4" r="3.1" fill="currentColor"/><circle cx="17.6" cy="18.6" r="3.1" fill="currentColor"/>',
    age: '<rect x="3.4" y="5" width="17.2" height="15.6" rx="2.6" fill="currentColor"/><rect x="3.4" y="5" width="17.2" height="4.6" rx="2.3" fill="#f59e0b"/><g fill="#9d174d"><circle cx="8" cy="13.4" r="1.5"/><circle cx="12" cy="13.4" r="1.5"/><circle cx="16" cy="13.4" r="1.5"/><circle cx="8" cy="17.4" r="1.5"/><circle cx="12" cy="17.4" r="1.5"/></g>',
    percent: '<circle cx="7.4" cy="7.4" r="3.6" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="16.6" cy="16.6" r="3.6" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M18.6 4.4 5.4 19.6" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>',
    bmi: '<path d="M12 20.7C6.4 16.9 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7-9 10.8Z" fill="currentColor"/><path d="M5.6 12h3.4l1.6-3.2 2.4 5.4 1.6-2.2h3.8" fill="none" stroke="#831843" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
    emi: '<rect x="4.4" y="3" width="15.2" height="18" rx="2.6" fill="currentColor"/><rect x="7" y="5.8" width="10" height="3.6" rx="1" fill="#164e63"/><g fill="#164e63"><circle cx="8" cy="12.6" r="1.35"/><circle cx="12" cy="12.6" r="1.35"/><circle cx="16" cy="12.6" r="1.35"/><circle cx="8" cy="16.6" r="1.35"/><circle cx="12" cy="16.6" r="1.35"/><circle cx="16" cy="16.6" r="1.35"/></g>',
    diff: '<rect x="3" y="4.6" width="8" height="14.8" rx="2" fill="currentColor" opacity=".55"/><rect x="13" y="4.6" width="8" height="14.8" rx="2" fill="currentColor"/><path d="M5.4 9h3.2M6.9 7.5v3" stroke="#052e16" stroke-width="1.7" stroke-linecap="round"/><path d="M15.4 15h3.2" stroke="#052e16" stroke-width="1.7" stroke-linecap="round"/>',
    slug: '<path d="M10.2 13.8a4.4 4.4 0 0 0 6.2 0l3-3a4.4 4.4 0 1 0-6.2-6.2l-1.5 1.5" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round"/><path d="M13.8 10.2a4.4 4.4 0 0 0-6.2 0l-3 3a4.4 4.4 0 1 0 6.2 6.2l1.5-1.5" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" opacity=".75"/>',
    lorem: '<path d="M6.5 2.8h7.2l4.8 4.8v13.6h-12V2.8Z" fill="currentColor"/><path d="M13.7 2.8v4.8h4.8l-4.8-4.8Z" fill="#fde68a"/><g fill="#92400e"><rect x="9" y="11.4" width="6.4" height="1.8" rx=".9"/><rect x="9" y="14.8" width="6.4" height="1.8" rx=".9"/><rect x="9" y="18.2" width="4.2" height="1.8" rx=".9"/></g>',
    stopwatch: '<rect x="9.4" y="2.4" width="5.2" height="2.6" rx="1.3" fill="currentColor"/><path d="M12 5v2.4" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="14.4" r="7.2" fill="currentColor"/><path d="M12 10.6v3.9l2.7 1.7" stroke="#1e3a8a" stroke-width="2.1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    compress: '<rect x="3" y="4.6" width="18" height="14.8" rx="2.6" fill="currentColor"/><circle cx="8.8" cy="9.6" r="1.9" fill="#f59e0b"/><path d="m5 17.6 4.8-4.8 3 3 2.8-2.8 3.4 3.4v1H5v.2Z" fill="#134e4a"/><path d="M17.8 3.2v4.4m0 0-1.8-1.8m1.8 1.8 1.8-1.8" stroke="#fde68a" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    markdown: '<rect x="2.6" y="5.4" width="18.8" height="13.2" rx="2.4" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M5.6 15.6V8.8l3 3.4 3-3.4v6.8M15.4 8.8v5.2m0 0-2-2m2 2 2-2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'

  };

  /* Per-tool app-icon tiles: gradient + glyph (existing asset for portfolio) */
  var TILES = {
    "afridi-multi-downloader": ["#2563eb", "#8b5cf6", "download"],
    "muno-x-afridi-bot": ["#6d28d9", "#db2777", "chat"],
    "afridi-ai": ["#8b5cf6", "#06b6d4", "spark"],
    "afridi-typing-master": ["#f59e0b", "#ef4444", "keyboard"],
    "password-generator": ["#059669", "#10b981", "lock"],
    "word-counter": ["#0ea5e9", "#2563eb", "text"],
    "base64-tool": ["#334155", "#0ea5e9", "code"],
    "json-formatter": ["#d97706", "#f59e0b", "braces"],
    "hack-sphere-x": ["#1e1b4b", "#8b5cf6", "shield"],
    "portfolio": ["#8b5cf6", "#f59e0b", "photo"],
    "case-converter": ["#ec4899", "#8b5cf6", "case"],
    "uuid-generator": ["#6366f1", "#06b6d4", "uuid"],
    "sha256-hash": ["#0f766e", "#14b8a6", "hash"],
    "color-converter": ["#f43f5e", "#f59e0b", "color"],
    "unit-converter": ["#0284c7", "#22d3ee", "unit"],
    "pomodoro-timer": ["#dc2626", "#f97316", "pomodoro"],
    "obs-studio": ["#23232e", "#101018", "logo:obsstudio-white.svg"],
    "vlc": ["#1e3a8a", "#0f172a", "logo:vlcmediaplayer.svg"],
    "vs-code": ["#0b2a4a", "#071a30", "logo:vscode.svg"],
    "gimp": ["#3a332a", "#171310", "logo:gimp-white.svg"],
    "libreoffice": ["#0d2b12", "#071a0b", "logo:libreoffice-white.svg"],
    "audacity": ["#172554", "#0a1128", "logo:audacity-white.svg"],
    "7zip": ["#23232e", "#101018", "logo:7zip-white.svg"],
    "firefox": ["#431407", "#1c0a02", "logo:firefoxbrowser.svg"],
    "handbrake": ["#2a0d0d", "#160505", "logo:handbrake.svg"],
    "sharex": ["#0c2a3e", "#071826", "logo:sharex.svg"],
    "age-calculator": ["#db2777", "#f59e0b", "age"],
    "percentage-calculator": ["#7c3aed", "#db2777", "percent"],
    "bmi-calculator": ["#e11d48", "#f97316", "bmi"],
    "emi-calculator": ["#0891b2", "#164e63", "emi"],
    "text-diff-checker": ["#16a34a", "#065f46", "diff"],
    "slug-generator": ["#f59e0b", "#b45309", "slug"],
    "lorem-ipsum-generator": ["#a16207", "#713f12", "lorem"],
    "stopwatch": ["#2563eb", "#1e3a8a", "stopwatch"],
    "image-compressor": ["#0d9488", "#134e4a", "compress"],
    "markdown-preview": ["#334155", "#0f172a", "markdown"],
    "blender": ["#2a1607", "#170b02", "logo:blender.svg"],
    "inkscape": ["#23232e", "#101018", "logo:inkscape-white.svg"],
    "krita": ["#0c2a3e", "#071826", "logo:krita.svg"],
    "notepad-plus-plus": ["#14240f", "#0a1407", "logo:notepadplusplus.svg"],
    "ffmpeg": ["#0d2b12", "#071a0b", "logo:ffmpeg-white.svg"],
    "bitwarden": ["#0e2a5c", "#071736", "logo:bitwarden.svg"],
    "signal": ["#1e2a8a", "#0d1440", "logo:signal.svg"],
    "telegram-desktop": ["#0c2a3e", "#071826", "logo:telegram.svg"]
  };

  function icon(name) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      (ICONS[name] || ICONS.spark) + "</svg>";
  }
  /* Logo/photo src: single-file preview injects window.__ICONS {filename: dataURI};
     normal site falls back to the local assets path. */
  function assetSrc(file, dir) {
    return (window.__ICONS && window.__ICONS[file]) || (dir + file);
  }
  document.addEventListener("error", function (e) {
    var t = e.target;
    if (t && t.tagName === "IMG" && t.hasAttribute("data-initial")) window.__logoFallback(t);
  }, true);
  window.__logoFallback = function (img) {
    var span = document.createElement("span");
    span.className = "logo-fallback";
    span.textContent = img.getAttribute("data-initial") || "A";
    img.replaceWith(span);
  };
  function iconTile(item, large) {
    var t = TILES[item.id] || ["#8b5cf6", "#f59e0b", item.icon || "spark"];
    var initial = esc((item.name || "A").charAt(0).toUpperCase());
    var inner = t[2] === "photo"
      ? '<img src="' + assetSrc("ilyas.svg", "assets/img/") + '" alt="" loading="lazy" data-initial="' + initial + '">'
      : t[2].indexOf("logo:") === 0
        ? '<img class="logo-img" src="' + assetSrc(t[2].slice(5), "assets/icons/") + '" alt="" loading="lazy" data-initial="' + initial + '">'
        : icon(t[2]);
    return '<span class="icon-badge' + (large ? " icon-badge-lg" : "") +
      '" style="--g1:' + t[0] + ";--g2:" + t[1] + '" aria-hidden="true">' + inner + "</span>";
  }

  /* Toast */
  function toast(msg) {
    var box = document.getElementById("toast");
    if (!box) {
      box = document.createElement("div");
      box.id = "toast"; box.className = "toast"; box.setAttribute("role", "status");
      document.body.appendChild(box);
    }
    box.textContent = msg;
    box.classList.add("show");
    clearTimeout(box._t);
    box._t = setTimeout(function () { box.classList.remove("show"); }, 2400);
  }

  /* Favorites + recently viewed (localStorage) */
  var memStore = {};
  function lsGet(key, fallback) {
    try { var v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; }
    catch (e) { return key in memStore ? memStore[key] : fallback; }
  }
  function lsSet(key, value) {
    memStore[key] = value;
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* file:// or private mode: memory fallback */ }
  }
  function getFavorites() { return lsGet("afridi-favorites", []); }
  function isFavorite(id) { return getFavorites().indexOf(id) !== -1; }
  function toggleFavorite(id, name) {
    var favs = getFavorites(), i = favs.indexOf(id);
    if (i === -1) { favs.push(id); toast("Added to favorites: " + name); }
    else { favs.splice(i, 1); toast("Removed from favorites: " + name); }
    lsSet("afridi-favorites", favs);
    return i === -1;
  }
  function favButton(item) {
    var active = isFavorite(item.id);
    return '<button type="button" class="fav-btn' + (active ? " active" : "") +
      '" data-fav="' + esc(item.id) + '" data-name="' + esc(item.name) +
      '" aria-pressed="' + active + '" aria-label="' +
      (active ? "Remove from favorites: " : "Add to favorites: ") + esc(item.name) +
      '" title="Favorite"><svg viewBox="0 0 24 24" aria-hidden="true">' +
      '<path d="M12 20.7C6.4 16.9 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7-9 10.8Z"/></svg></button>';
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function isExternal(url) { return /^https?:\/\//i.test(url); }

  var state = { query: "", category: "All", sort: "popularity" };

  /* ---------- Card rendering ---------- */
  function cardHTML(item, isResource) {
    var openLabel = item.type === "Built-in utility" ? "Open tool" :
      item.type === "Downloadable" ? "Official download" : "Open";
    var openAttrs = isExternal(item.url)
      ? ' href="' + esc(item.url) + '" target="_blank" rel="noopener noreferrer"'
      : ' href="' + esc(item.url) + '"';
    var meta = isResource
      ? esc(item.os) + " · " + esc(item.license) + " · " + esc(item.version)
      : esc(item.compatibility);
    return '<article class="card">' +
      '<div class="card-top">' + iconTile(item) +
      "<h3><a href=\"#/tool/" + esc(item.id) + '">' + esc(item.name) + "</a></h3>" + favButton(item) + "</div>" +
      "<p>" + esc(item.description) + "</p>" +
      '<div class="badges">' +
        '<span class="badge">' + esc(item.category) + "</span>" +
        '<span class="badge type">' + esc(item.type) + "</span>" +
        '<span class="badge status">' + esc(item.status) + "</span>" +
        (item.trending ? '<span class="badge trending">Trending</span>' : "") +
      "</div>" +
      '<div class="meta">' + meta + "</div>" +
      '<div class="meter" role="img" aria-label="Popularity ' + item.popularity + ' out of 100">' +
      '<span style="width:' + item.popularity + '%"></span></div>' +
      '<div class="card-actions"><a class="btn"' + openAttrs + ">" + openLabel + "</a>" +
      '<a class="btn ghost" href="#/tool/' + esc(item.id) + '">Details</a></div>' +
      "</article>";
  }

  function matches(item, q) {
    if (!q) return true;
    var hay = (item.name + " " + item.description + " " + item.category + " " +
      item.type + " " + (item.features || []).join(" ")).toLowerCase();
    return q.toLowerCase().split(/\s+/).every(function (word) {
      return hay.indexOf(word) !== -1;
    });
  }
  function sortItems(items, mode) {
    var arr = items.slice();
    if (mode === "newest") arr.sort(function (a, b) { return b.dateAdded.localeCompare(a.dateAdded) || b.popularity - a.popularity; });
    else if (mode === "az") arr.sort(function (a, b) { return a.name.localeCompare(b.name); });
    else arr.sort(function (a, b) { return b.popularity - a.popularity; });
    return arr;
  }

  /* ---------- Home rendering ---------- */
  function renderDirectory() {
    var grid = document.getElementById("tools-grid");
    if (!grid) return;
    var favs = getFavorites();
    var filtered = window.TOOLS.filter(function (t) {
      var inCat = state.category === "All" || t.category === state.category ||
        (state.category === "Favorites" && favs.indexOf(t.id) !== -1);
      return inCat && matches(t, state.query);
    });
    filtered = sortItems(filtered, state.sort);
    var count = document.getElementById("result-count");
    if (count) count.textContent = filtered.length + (filtered.length === 1 ? " tool" : " tools") + " found";
    if (!filtered.length) {
      grid.classList.remove("grouped");
      grid.innerHTML = '<div class="empty" role="status"><h3>' +
        (state.category === "Favorites" && !state.query
          ? "No favorites yet — tap the heart on any tool"
          : "No tools match your search") + "</h3>" +
        "<p>Try a different keyword, or clear the search and filters to see everything.</p>" +
        '<button class="btn" id="clear-filters" type="button">Clear search &amp; filters</button></div>';
      var btn = document.getElementById("clear-filters");
      if (btn) btn.addEventListener("click", clearFilters);
      return;
    }
    var grouped = state.category === "All" && !state.query && state.sort === "popularity";
    grid.classList.toggle("grouped", grouped);
    if (grouped) {
      var cats = [];
      filtered.forEach(function (t) { if (cats.indexOf(t.category) === -1) cats.push(t.category); });
      grid.innerHTML = cats.map(function (cat) {
        var items = filtered.filter(function (t) { return t.category === cat; });
        return '<div class="cat-group"><div class="cat-group-head"><h3>' + esc(cat) +
          '</h3><span>' + items.length + (items.length === 1 ? " tool" : " tools") + "</span></div>" +
          '<div class="grid">' + items.map(function (t) { return cardHTML(t, false); }).join("") +
          "</div></div>";
      }).join("");
    } else {
      grid.innerHTML = filtered.map(function (t) { return cardHTML(t, false); }).join("");
    }
  }

  var CAT_ICONS = {
    "Downloader": "download", "WhatsApp": "chat", "AI": "spark", "Education": "keyboard",
    "Security": "lock", "Text": "text", "Developer": "code", "Creator": "shield",
    "Design": "color", "Utility": "unit", "Calculators": "emi", "Video": "video",
    "Office": "doc", "Audio": "audio", "Browser": "globe", "Communication": "chat"
  };
  function categoryCounts() {
    var counts = {};
    window.TOOLS.concat(window.RESOURCES).forEach(function (t) {
      counts[t.category] = (counts[t.category] || 0) + 1;
    });
    return counts;
  }
  function applyCategory(cat) {
    var inTools = window.TOOLS.some(function (t) { return t.category === cat; });
    if (inTools) {
      state.category = cat;
      document.querySelectorAll(".chip").forEach(function (c) {
        c.setAttribute("aria-pressed", c.dataset.category === cat ? "true" : "false");
      });
      renderDirectory();
      var target = document.getElementById("directory");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    } else {
      var res = document.getElementById("resources");
      if (res) res.scrollIntoView({ behavior: "smooth" });
      toast(cat + " tools are in Premium Resources below");
    }
  }
  function renderCategoryShowcase() {
    var box = document.getElementById("category-grid");
    if (!box) return;
    var counts = categoryCounts();
    var cats = Object.keys(counts).sort(function (a, b) {
      return counts[b] - counts[a] || a.localeCompare(b);
    });
    box.innerHTML = cats.map(function (cat) {
      return '<button type="button" class="cat-tile" data-cat="' + esc(cat) + '">' +
        '<span class="cat-tile-icon">' + icon(CAT_ICONS[cat] || "spark") + "</span>" +
        '<span class="cat-tile-name">' + esc(cat) + "</span>" +
        '<span class="cat-tile-count">' + counts[cat] + (counts[cat] === 1 ? " tool" : " tools") + "</span>" +
        "</button>";
    }).join("");
    box.querySelectorAll("[data-cat]").forEach(function (b) {
      b.addEventListener("click", function () { applyCategory(b.getAttribute("data-cat")); });
    });
    var foot = document.getElementById("footer-categories");
    if (foot) {
      foot.innerHTML = cats.slice(0, 8).map(function (cat) {
        return '<li><a href="#directory" data-cat-link="' + esc(cat) + '">' + esc(cat) +
          " (" + counts[cat] + ")</a></li>";
      }).join("");
      foot.querySelectorAll("[data-cat-link]").forEach(function (a) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
          applyCategory(a.getAttribute("data-cat-link"));
        });
      });
    }
  }

  function clearFilters() {
    state.query = ""; state.category = "All";
    var input = document.getElementById("search-input");
    if (input) input.value = "";
    document.querySelectorAll(".chip").forEach(function (c) {
      c.setAttribute("aria-pressed", c.dataset.category === "All" ? "true" : "false");
    });
    renderDirectory();
  }

  function renderRecent() {
    var section = document.getElementById("recently-viewed");
    var grid = document.getElementById("recently-viewed-grid");
    if (!section || !grid) return;
    var ids = lsGet("afridi-recent", []);
    var items = ids.map(findItem).filter(Boolean);
    if (!items.length) { section.hidden = true; return; }
    section.hidden = false;
    grid.innerHTML = items.map(function (item) {
      return '<a class="recent-chip" href="#/tool/' + esc(item.id) + '">' +
        iconTile(item) + "<span>" + esc(item.name) + "</span></a>";
    }).join("");
  }

  function renderStaticSections() {
    var trending = document.getElementById("trending-grid");
    if (trending) {
      trending.innerHTML = sortItems(window.TOOLS.filter(function (t) { return t.trending; }), "popularity")
        .map(function (t) { return cardHTML(t, false); }).join("");
    }
    var recent = document.getElementById("recent-grid");
    if (recent) {
      recent.innerHTML = sortItems(window.TOOLS, "newest").slice(0, 3)
        .map(function (t) { return cardHTML(t, false); }).join("");
    }
    var resources = document.getElementById("resources-grid");
    if (resources) {
      var sortedRes = sortItems(window.RESOURCES, "popularity");
      var resCats = [];
      sortedRes.forEach(function (t) { if (resCats.indexOf(t.category) === -1) resCats.push(t.category); });
      resources.classList.add("grouped");
      resources.innerHTML = resCats.map(function (cat) {
        var items = sortedRes.filter(function (t) { return t.category === cat; });
        return '<div class="cat-group"><div class="cat-group-head"><h3>' + esc(cat) +
          '</h3><span>' + items.length + (items.length === 1 ? " app" : " apps") + "</span></div>" +
          '<div class="grid">' + items.map(function (t) { return cardHTML(t, true); }).join("") +
          "</div></div>";
      }).join("");
    }
    var statTools = document.getElementById("stat-tools");
    if (statTools) statTools.textContent = window.TOOLS.length + window.RESOURCES.length;
  }

  function renderChips() {
    var box = document.getElementById("category-chips");
    if (!box) return;
    var cats = ["All", "Favorites"];
    window.TOOLS.forEach(function (t) { if (cats.indexOf(t.category) === -1) cats.push(t.category); });
    var counts = categoryCounts();
    box.innerHTML = cats.map(function (c) {
      var label = c === "Favorites" ? "♥ Favorites" :
        c === "All" ? "All · " + window.TOOLS.length :
        esc(c) + " · " + window.TOOLS.filter(function (t) { return t.category === c; }).length;
      return '<button type="button" class="chip" data-category="' + esc(c) +
        '" aria-pressed="' + (c === state.category) + '">' + label + "</button>";
    }).join("");
    box.querySelectorAll(".chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        state.category = chip.dataset.category;
        box.querySelectorAll(".chip").forEach(function (c) {
          c.setAttribute("aria-pressed", c === chip ? "true" : "false");
        });
        renderDirectory();
      });
    });
  }

  /* ---------- Detail view (hash route #/tool/<id>) ---------- */
  function findItem(id) {
    return window.TOOLS.concat(window.RESOURCES).filter(function (t) { return t.id === id; })[0] || null;
  }

  function detailHTML(item) {
    var isResource = window.RESOURCES.indexOf(item) !== -1;
    var openLabel = item.type === "Downloadable" ? "Download from official site" : "Open " + item.name;
    var action = item.utilityId ? "" :
      '<a class="btn" href="' + esc(item.url) + '"' +
      (isExternal(item.url) ? ' target="_blank" rel="noopener noreferrer"' : "") + ">" + esc(openLabel) + "</a>";
    var rows =
      "<dt>Category</dt><dd>" + esc(item.category) + "</dd>" +
      "<dt>Type</dt><dd>" + esc(item.type) + "</dd>" +
      "<dt>Status</dt><dd>" + esc(item.status) + "</dd>" +
      "<dt>Compatibility</dt><dd>" + esc(item.compatibility) + "</dd>" +
      (isResource
        ? "<dt>Operating systems</dt><dd>" + esc(item.os) + "</dd>" +
          "<dt>License</dt><dd>" + esc(item.license) + "</dd>" +
          "<dt>Version</dt><dd>" + esc(item.version) + "</dd>" +
          "<dt>Download source</dt><dd>" + esc(item.source) + " (official site)</dd>"
        : "") +
      "<dt>Added</dt><dd>" + esc(item.dateAdded) + "</dd>";
    var related = window.TOOLS.concat(window.RESOURCES).filter(function (t) {
      return t.category === item.category && t.id !== item.id;
    }).slice(0, 3);
    var relatedHTML = related.length
      ? '<div class="related"><h2>More like <span>this</span></h2><div class="grid">' +
        related.map(function (t) {
          return cardHTML(t, window.RESOURCES.indexOf(t) !== -1);
        }).join("") + "</div></div>"
      : "";
    return '<div class="wrap detail">' +
      '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="#top" data-home>Home</a>' +
      '<span aria-hidden="true">/</span><a href="#directory" data-home>' + esc(item.category) + "</a>" +
      '<span aria-hidden="true">/</span><span aria-current="page">' + esc(item.name) + "</span></nav>" +
      '<a class="back-link" href="#top" data-home>&larr; Back to all tools</a>' +
      '<div class="detail-head">' + iconTile(item, true) +
      "<div><h1>" + esc(item.name) + "</h1>" +
      '<div class="badges"><span class="badge">' + esc(item.category) + '</span>' +
      '<span class="badge type">' + esc(item.type) + '</span>' +
      '<span class="badge status">' + esc(item.status) + "</span>" +
      (item.trending ? '<span class="badge trending">Trending</span>' : "") + "</div></div></div>" +
      '<p class="lede">' + esc(item.description) + "</p>" +
      '<div class="detail-actions">' + action +
      '<button type="button" class="btn ghost" id="share-btn">Share / copy link</button>' +
      favButton(item) + "</div>" +
      '<div class="detail-grid"><div class="panel"><h2>Features</h2><ul>' +
      (item.features || []).map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") +
      "</ul>" +
      (item.utilityId ? '<div id="utility-slot"></div>' : "") +
      '</div><div><div class="panel"><h2>Details</h2><dl class="kv">' + rows + "</dl></div>" +
      '<p class="note" style="margin-top:1rem">Link not working? ' +
      '<a href="mailto:' + esc(window.SITE.email) + "?subject=" +
      encodeURIComponent("Broken link: " + item.name) + '">Report a broken link</a> ' +
      "and it will be checked and fixed. Last updated: " + esc(window.SITE.lastUpdated) + ".</p>" +
      "</div></div>" + relatedHTML + "</div>";
  }

  function route() {
    if (window.__pomoTimer) { clearInterval(window.__pomoTimer); window.__pomoTimer = null; }
    if (window.__swTimer) { clearInterval(window.__swTimer); window.__swTimer = null; }
    var home = document.getElementById("home-view");
    var detail = document.getElementById("detail-view");
    if (!home || !detail) return;
    var m = window.location.hash.match(/^#\/tool\/([\w-]+)$/);
    if (m) {
      var item = findItem(m[1]);
      home.hidden = true; detail.hidden = false;
      if (!item) {
        detail.innerHTML = '<div class="wrap detail"><a class="back-link" href="#top" data-home>&larr; Back to all tools</a>' +
          '<div class="empty" role="status" style="margin-top:2rem"><h3>Tool not found</h3>' +
          "<p>This tool may have been moved or removed. Browse the full directory instead.</p></div></div>";
      } else {
        detail.innerHTML = detailHTML(item);
        document.title = item.name + " — Afridi Tools";
        var recent = lsGet("afridi-recent", []).filter(function (id) { return id !== item.id; });
        recent.unshift(item.id);
        lsSet("afridi-recent", recent.slice(0, 6));
        var shareBtn = document.getElementById("share-btn");
        if (shareBtn) shareBtn.addEventListener("click", function () {
          var url = window.location.href;
          if (navigator.share) {
            navigator.share({ title: item.name + " — Afridi Tools", url: url }).catch(function () {});
          } else {
            copyText(url, shareBtn);
          }
        });
        if (item.utilityId) mountUtility(item.utilityId);
      }
      window.scrollTo(0, 0);
    } else {
      detail.hidden = true; home.hidden = false;
      document.title = "Afridi Tools — Useful tools, without the noise";
      renderRecent();
    }
  }

  /* ---------- Built-in utilities (100% client-side) ---------- */
  function copyText(text, btn) {
    function done() {
      toast("Copied to clipboard");
      if (btn) { var o = btn.textContent; btn.textContent = "Copied"; setTimeout(function () { btn.textContent = o; }, 1400); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else fallback();
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (e) { /* clipboard unavailable */ }
      document.body.removeChild(ta); done();
    }
  }

  function mountUtility(id) {
    var slot = document.getElementById("utility-slot");
    if (!slot) return;
    if (id === "password-generator") mountPassword(slot);
    else if (id === "word-counter") mountWordCounter(slot);
    else if (id === "base64-tool") mountBase64(slot);
    else if (id === "json-formatter") mountJson(slot);
    else if (id === "case-converter") mountCase(slot);
    else if (id === "uuid-generator") mountUuid(slot);
    else if (id === "sha256-hash") mountHash(slot);
    else if (id === "color-converter") mountColor(slot);
    else if (id === "unit-converter") mountUnit(slot);
    else if (id === "pomodoro-timer") mountPomodoro(slot);
    else if (id === "age-calculator") mountAge(slot);
    else if (id === "percentage-calculator") mountPercent(slot);
    else if (id === "bmi-calculator") mountBmi(slot);
    else if (id === "emi-calculator") mountEmi(slot);
    else if (id === "text-diff-checker") mountDiff(slot);
    else if (id === "slug-generator") mountSlug(slot);
    else if (id === "lorem-ipsum-generator") mountLorem(slot);
    else if (id === "stopwatch") mountStopwatch(slot);
    else if (id === "image-compressor") mountCompress(slot);
    else if (id === "markdown-preview") mountMarkdown(slot);
  }

  function mountPassword(slot) {
    slot.innerHTML = '<div class="util"><h2 style="margin-top:1.6rem">Generate a password</h2>' +
      '<label for="pw-length">Length: <span id="pw-length-val">16</span></label>' +
      '<input type="range" id="pw-length" min="8" max="64" value="16" style="width:100%">' +
      '<div class="row">' +
      '<label class="check"><input type="checkbox" id="pw-upper" checked> Uppercase</label>' +
      '<label class="check"><input type="checkbox" id="pw-lower" checked> Lowercase</label>' +
      '<label class="check"><input type="checkbox" id="pw-digits" checked> Numbers</label>' +
      '<label class="check"><input type="checkbox" id="pw-symbols" checked> Symbols</label></div>' +
      '<output id="pw-out" aria-live="polite"></output>' +
      '<div class="row"><button class="btn" id="pw-gen" type="button">Generate new</button>' +
      '<button class="btn ghost" id="pw-copy" type="button">Copy</button></div>' +
      '<p class="meta">Generated locally with secure randomness. It is never sent anywhere.</p></div>';
    var out = slot.querySelector("#pw-out");
    function generate() {
      var sets = [];
      if (slot.querySelector("#pw-upper").checked) sets.push("ABCDEFGHJKLMNPQRSTUVWXYZ");
      if (slot.querySelector("#pw-lower").checked) sets.push("abcdefghijkmnpqrstuvwxyz");
      if (slot.querySelector("#pw-digits").checked) sets.push("23456789");
      if (slot.querySelector("#pw-symbols").checked) sets.push("!@#$%^&*()-_=+[]{}<>?");
      if (!sets.length) { out.textContent = "Select at least one character type."; return; }
      var len = parseInt(slot.querySelector("#pw-length").value, 10);
      var all = sets.join("");
      var buf = new Uint32Array(len);
      window.crypto.getRandomValues(buf);
      var chars = [];
      // Guarantee at least one character from each selected set.
      sets.forEach(function (set, i) { chars.push(set[buf[i] % set.length]); });
      for (var i = sets.length; i < len; i++) chars.push(all[buf[i] % all.length]);
      // Shuffle so guaranteed characters are not always first.
      var shuf = new Uint32Array(len);
      window.crypto.getRandomValues(shuf);
      for (var j = len - 1; j > 0; j--) {
        var k = shuf[j] % (j + 1); var tmp = chars[j]; chars[j] = chars[k]; chars[k] = tmp;
      }
      out.textContent = chars.join("");
    }
    slot.querySelector("#pw-length").addEventListener("input", function (e) {
      slot.querySelector("#pw-length-val").textContent = e.target.value; generate();
    });
    slot.querySelectorAll('input[type="checkbox"]').forEach(function (c) { c.addEventListener("change", generate); });
    slot.querySelector("#pw-gen").addEventListener("click", generate);
    slot.querySelector("#pw-copy").addEventListener("click", function (e) { copyText(out.textContent, e.target); });
    generate();
  }

  function mountWordCounter(slot) {
    slot.innerHTML = '<div class="util"><h2 style="margin-top:1.6rem">Count your text</h2>' +
      '<label for="wc-input">Paste or type your text</label>' +
      '<textarea id="wc-input" placeholder="Start typing…" aria-describedby="wc-stats"></textarea>' +
      '<div class="stat-row" id="wc-stats" aria-live="polite">' +
      "<div><strong id=\"wc-words\">0</strong>Words</div>" +
      "<div><strong id=\"wc-chars\">0</strong>Characters</div>" +
      "<div><strong id=\"wc-chars-ns\">0</strong>Characters (no spaces)</div>" +
      "<div><strong id=\"wc-sentences\">0</strong>Sentences</div>" +
      "<div><strong id=\"wc-reading\">0 min</strong>Reading time</div></div>" +
      '<div class="row"><button class="btn ghost" id="wc-clear" type="button">Clear</button></div></div>';
    var input = slot.querySelector("#wc-input");
    function update() {
      var text = input.value;
      var words = (text.trim().match(/\S+/g) || []).length;
      var sentences = (text.match(/[^.!?]+[.!?]+/g) || []).length;
      slot.querySelector("#wc-words").textContent = words;
      slot.querySelector("#wc-chars").textContent = text.length;
      slot.querySelector("#wc-chars-ns").textContent = text.replace(/\s/g, "").length;
      slot.querySelector("#wc-sentences").textContent = sentences;
      slot.querySelector("#wc-reading").textContent =
        words === 0 ? "0 min" : Math.max(1, Math.round(words / 200)) + " min";
    }
    input.addEventListener("input", update);
    slot.querySelector("#wc-clear").addEventListener("click", function () { input.value = ""; update(); input.focus(); });
    update();
  }

  function mountBase64(slot) {
    slot.innerHTML = '<div class="util"><h2 style="margin-top:1.6rem">Encode / decode</h2>' +
      '<label for="b64-input">Input</label><textarea id="b64-input" placeholder="Text or Base64…"></textarea>' +
      '<div class="row"><button class="btn" id="b64-enc" type="button">Encode to Base64</button>' +
      '<button class="btn ghost" id="b64-dec" type="button">Decode from Base64</button>' +
      '<button class="btn ghost" id="b64-copy" type="button">Copy result</button></div>' +
      '<label for="b64-out">Result</label><textarea id="b64-out" readonly></textarea>' +
      '<p class="error-msg" id="b64-err" role="alert"></p></div>';
    var input = slot.querySelector("#b64-input"), out = slot.querySelector("#b64-out"),
        err = slot.querySelector("#b64-err");
    slot.querySelector("#b64-enc").addEventListener("click", function () {
      err.textContent = "";
      try {
        var bytes = new TextEncoder().encode(input.value);
        var bin = ""; bytes.forEach(function (b) { bin += String.fromCharCode(b); });
        out.value = btoa(bin);
      } catch (e) { err.textContent = "Could not encode that input."; }
    });
    slot.querySelector("#b64-dec").addEventListener("click", function () {
      err.textContent = "";
      try {
        var bin = atob(input.value.trim());
        var bytes = Uint8Array.from(bin, function (c) { return c.charCodeAt(0); });
        out.value = new TextDecoder().decode(bytes);
      } catch (e) { out.value = ""; err.textContent = "That is not valid Base64."; }
    });
    slot.querySelector("#b64-copy").addEventListener("click", function (e) { copyText(out.value, e.target); });
  }

  function mountJson(slot) {
    slot.innerHTML = '<div class="util"><h2 style="margin-top:1.6rem">Format / validate</h2>' +
      '<label for="json-input">JSON input</label><textarea id="json-input" placeholder=\'{"name":"Afridi Tools","free":true}\'></textarea>' +
      '<div class="row"><button class="btn" id="json-format" type="button">Format</button>' +
      '<button class="btn ghost" id="json-minify" type="button">Minify</button>' +
      '<button class="btn ghost" id="json-copy" type="button">Copy result</button></div>' +
      '<label for="json-out">Result</label><textarea id="json-out" readonly></textarea>' +
      '<p id="json-msg" role="alert"></p></div>';
    var input = slot.querySelector("#json-input"), out = slot.querySelector("#json-out"),
        msg = slot.querySelector("#json-msg");
    function run(minify) {
      try {
        var parsed = JSON.parse(input.value);
        out.value = minify ? JSON.stringify(parsed) : JSON.stringify(parsed, null, 2);
        msg.className = "ok-msg"; msg.textContent = "Valid JSON.";
      } catch (e) {
        out.value = ""; msg.className = "error-msg";
        msg.textContent = "Invalid JSON: " + e.message;
      }
    }
    slot.querySelector("#json-format").addEventListener("click", function () { run(false); });
    slot.querySelector("#json-minify").addEventListener("click", function () { run(true); });
    slot.querySelector("#json-copy").addEventListener("click", function (e) { copyText(out.value, e.target); });
  }

  function mountCase(slot) {
    slot.innerHTML = '<div class="util"><h2 style="margin-top:1.6rem">Convert case</h2>' +
      '<label for="case-input">Your text</label>' +
      '<textarea id="case-input" placeholder="Type or paste text…">Afridi Tools are useful</textarea>' +
      '<div class="row">' +
      ["upper", "lower", "title", "sentence", "camel", "snake", "kebab"].map(function (m) {
        return '<button class="btn ghost" type="button" data-case="' + m + '">' +
          { upper: "UPPERCASE", lower: "lowercase", title: "Title Case", sentence: "Sentence case",
            camel: "camelCase", snake: "snake_case", kebab: "kebab-case" }[m] + "</button>";
      }).join("") + "</div>" +
      '<label for="case-out">Result</label><textarea id="case-out" readonly></textarea>' +
      '<div class="row"><button class="btn" id="case-copy" type="button">Copy result</button></div></div>';
    var input = slot.querySelector("#case-input"), out = slot.querySelector("#case-out");
    function words(s) { return s.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean); }
    function convert(mode) {
      var s = input.value;
      var w = words(s);
      if (mode === "upper") out.value = s.toUpperCase();
      else if (mode === "lower") out.value = s.toLowerCase();
      else if (mode === "title") out.value = s.toLowerCase().replace(/\b\w/g, function (c) { return c.toUpperCase(); });
      else if (mode === "sentence") out.value = s.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, function (c) { return c.toUpperCase(); });
      else if (mode === "camel") out.value = w.map(function (x, i) { return i ? x[0].toUpperCase() + x.slice(1) : x; }).join("");
      else if (mode === "snake") out.value = w.join("_");
      else if (mode === "kebab") out.value = w.join("-");
    }
    slot.querySelectorAll("[data-case]").forEach(function (b) {
      b.addEventListener("click", function () { convert(b.getAttribute("data-case")); });
    });
    slot.querySelector("#case-copy").addEventListener("click", function (e) { copyText(out.value, e.target); });
    convert("title");
  }

  function makeUuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    var b = new Uint8Array(16);
    crypto.getRandomValues(b);
    b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
    var hex = Array.from(b, function (x) { return x.toString(16).padStart(2, "0"); }).join("");
    return hex.slice(0, 8) + "-" + hex.slice(8, 12) + "-" + hex.slice(12, 16) + "-" +
      hex.slice(16, 20) + "-" + hex.slice(20);
  }
  function mountUuid(slot) {
    slot.innerHTML = '<div class="util"><h2 style="margin-top:1.6rem">Generate UUIDs</h2>' +
      '<label for="uuid-count">How many?</label>' +
      '<select id="uuid-count"><option>1</option><option selected>5</option><option>10</option><option>20</option></select>' +
      '<label for="uuid-out">UUIDs (version 4)</label><textarea id="uuid-out" readonly></textarea>' +
      '<div class="row"><button class="btn" id="uuid-gen" type="button">Generate new</button>' +
      '<button class="btn ghost" id="uuid-copy" type="button">Copy all</button></div></div>';
    var out = slot.querySelector("#uuid-out");
    function gen() {
      var n = parseInt(slot.querySelector("#uuid-count").value, 10);
      var list = [];
      for (var i = 0; i < n; i++) list.push(makeUuid());
      out.value = list.join("\n");
    }
    slot.querySelector("#uuid-gen").addEventListener("click", gen);
    slot.querySelector("#uuid-count").addEventListener("change", gen);
    slot.querySelector("#uuid-copy").addEventListener("click", function (e) { copyText(out.value, e.target); });
    gen();
  }

  function mountHash(slot) {
    slot.innerHTML = '<div class="util"><h2 style="margin-top:1.6rem">Hash your text</h2>' +
      '<label for="hash-input">Text to hash</label>' +
      '<textarea id="hash-input" placeholder="Type something…">Afridi Tools</textarea>' +
      '<label for="hash-out">SHA-256 (hex)</label><textarea id="hash-out" readonly></textarea>' +
      '<p class="error-msg" id="hash-err" role="alert"></p>' +
      '<div class="row"><button class="btn" id="hash-copy" type="button">Copy hash</button></div>' +
      '<p class="meta">Computed locally with Web Crypto. Your text never leaves this page.</p></div>';
    var input = slot.querySelector("#hash-input"), out = slot.querySelector("#hash-out"),
        err = slot.querySelector("#hash-err");
    function compute() {
      if (!window.crypto || !crypto.subtle || !crypto.subtle.digest) {
        err.textContent = "SHA-256 needs a secure context (HTTPS). Open this site over HTTPS to use it.";
        out.value = ""; return;
      }
      err.textContent = "";
      crypto.subtle.digest("SHA-256", new TextEncoder().encode(input.value)).then(function (buf) {
        out.value = Array.from(new Uint8Array(buf), function (x) {
          return x.toString(16).padStart(2, "0");
        }).join("");
      }).catch(function () { err.textContent = "Could not compute the hash in this browser."; });
    }
    input.addEventListener("input", compute);
    slot.querySelector("#hash-copy").addEventListener("click", function (e) { copyText(out.value, e.target); });
    compute();
  }

  function mountColor(slot) {
    slot.innerHTML = '<div class="util"><h2 style="margin-top:1.6rem">Convert a color</h2>' +
      '<div class="color-row"><input type="color" id="color-picker" value="#8b5cf6" aria-label="Pick a color">' +
      '<div class="swatch" id="color-swatch" aria-hidden="true"></div></div>' +
      '<label for="color-hex">HEX</label><input type="text" id="color-hex" value="#8b5cf6" spellcheck="false">' +
      '<div class="stat-row">' +
      '<div><strong id="color-rgb">—</strong>RGB</div>' +
      '<div><strong id="color-hsl">—</strong>HSL</div></div>' +
      '<p class="error-msg" id="color-err" role="alert"></p>' +
      '<div class="row"><button class="btn" id="color-copy" type="button">Copy HEX</button></div></div>';
    var picker = slot.querySelector("#color-picker"), hexIn = slot.querySelector("#color-hex"),
        swatch = slot.querySelector("#color-swatch"), err = slot.querySelector("#color-err");
    function show(hex) {
      var m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
      if (!m) { err.textContent = "Enter a 6-digit HEX color like #8b5cf6."; return; }
      err.textContent = "";
      var n = parseInt(m[1], 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
      var rf = r / 255, gf = g / 255, bf = b / 255;
      var max = Math.max(rf, gf, bf), min = Math.min(rf, gf, bf), l = (max + min) / 2, hue = 0, sat = 0;
      if (max !== min) {
        var d = max - min;
        sat = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        if (max === rf) hue = ((gf - bf) / d + (gf < bf ? 6 : 0)) * 60;
        else if (max === gf) hue = ((bf - rf) / d + 2) * 60;
        else hue = ((rf - gf) / d + 4) * 60;
      }
      var clean = "#" + m[1].toLowerCase();
      swatch.style.background = clean;
      picker.value = clean;
      if (document.activeElement !== hexIn) hexIn.value = clean;
      slot.querySelector("#color-rgb").textContent = "rgb(" + r + ", " + g + ", " + b + ")";
      slot.querySelector("#color-hsl").textContent =
        "hsl(" + Math.round(hue) + ", " + Math.round(sat * 100) + "%, " + Math.round(l * 100) + "%)";
    }
    picker.addEventListener("input", function () { hexIn.value = picker.value; show(picker.value); });
    hexIn.addEventListener("input", function () { show(hexIn.value); });
    slot.querySelector("#color-copy").addEventListener("click", function (e) { copyText(hexIn.value, e.target); });
    show("#8b5cf6");
  }

  function mountUnit(slot) {
    var UNITS = {
      length: { label: "Length", units: { "Meters": 1, "Kilometers": 1000, "Centimeters": 0.01,
        "Millimeters": 0.001, "Miles": 1609.344, "Yards": 0.9144, "Feet": 0.3048, "Inches": 0.0254 } },
      weight: { label: "Weight", units: { "Kilograms": 1000, "Grams": 1, "Milligrams": 0.001,
        "Pounds": 453.592, "Ounces": 28.3495, "Tonnes": 1000000 } },
      temperature: { label: "Temperature", units: { "Celsius": 1, "Fahrenheit": 1, "Kelvin": 1 } }
    };
    slot.innerHTML = '<div class="util"><h2 style="margin-top:1.6rem">Convert units</h2>' +
      '<label for="unit-cat">Category</label><select id="unit-cat">' +
      Object.keys(UNITS).map(function (k) {
        return '<option value="' + k + '">' + UNITS[k].label + "</option>";
      }).join("") + "</select>" +
      '<label for="unit-value">Value</label><input type="text" id="unit-value" value="1" inputmode="decimal">' +
      '<div class="row"><select id="unit-from" aria-label="From unit"></select>' +
      '<span aria-hidden="true">→</span><select id="unit-to" aria-label="To unit"></select></div>' +
      '<output id="unit-out" aria-live="polite"></output>' +
      '<div class="row"><button class="btn" id="unit-copy" type="button">Copy result</button></div></div>';
    var cat = slot.querySelector("#unit-cat"), val = slot.querySelector("#unit-value"),
        from = slot.querySelector("#unit-from"), to = slot.querySelector("#unit-to"),
        out = slot.querySelector("#unit-out");
    function fillUnits() {
      var names = Object.keys(UNITS[cat.value].units);
      from.innerHTML = to.innerHTML = names.map(function (n) {
        return "<option>" + n + "</option>";
      }).join("");
      to.selectedIndex = Math.min(1, names.length - 1);
      convert();
    }
    function convert() {
      var v = parseFloat(val.value);
      if (isNaN(v)) { out.textContent = "Enter a number to convert."; return; }
      var result;
      if (cat.value === "temperature") {
        var c = from.value === "Celsius" ? v : from.value === "Fahrenheit" ? (v - 32) * 5 / 9 : v - 273.15;
        result = to.value === "Celsius" ? c : to.value === "Fahrenheit" ? c * 9 / 5 + 32 : c + 273.15;
      } else {
        result = v * UNITS[cat.value].units[from.value] / UNITS[cat.value].units[to.value];
      }
      var rounded = Math.round(result * 1000000) / 1000000;
      out.textContent = v + " " + from.value + " = " + rounded + " " + to.value;
    }
    cat.addEventListener("change", fillUnits);
    [val, from, to].forEach(function (el) { el.addEventListener("input", convert); el.addEventListener("change", convert); });
    slot.querySelector("#unit-copy").addEventListener("click", function (e) { copyText(out.textContent, e.target); });
    fillUnits();
  }

  function mountPomodoro(slot) {
    slot.innerHTML = '<div class="util pomo"><h2 style="margin-top:1.6rem">Focus timer</h2>' +
      '<div class="row">' +
      '<button class="btn ghost" type="button" data-preset="25,5">25 / 5</button>' +
      '<button class="btn ghost" type="button" data-preset="50,10">50 / 10</button></div>' +
      '<div class="pomo-time" id="pomo-time" aria-live="polite">25:00</div>' +
      '<p class="meta" id="pomo-phase">Focus session · Sessions completed: <span id="pomo-count">0</span></p>' +
      '<div class="meter pomo-meter"><span id="pomo-bar" style="width:0%"></span></div>' +
      '<div class="row"><button class="btn" id="pomo-start" type="button">Start</button>' +
      '<button class="btn ghost" id="pomo-reset" type="button">Reset</button></div></div>';
    var focusMin = 25, breakMin = 5, total = focusMin * 60, left = total,
        running = false, onBreak = false, sessions = 0;
    var timeEl = slot.querySelector("#pomo-time"), bar = slot.querySelector("#pomo-bar"),
        phase = slot.querySelector("#pomo-phase"), count = slot.querySelector("#pomo-count"),
        startBtn = slot.querySelector("#pomo-start");
    function render() {
      var m = Math.floor(left / 60), s = left % 60;
      timeEl.textContent = (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
      bar.style.width = (total ? (100 - left / total * 100) : 0) + "%";
      phase.firstChild.textContent = (onBreak ? "Break time" : "Focus session") +
        " · Sessions completed: ";
      count.textContent = sessions;
      startBtn.textContent = running ? "Pause" : (left < total ? "Resume" : "Start");
    }
    function beep() {
      try {
        var ctx = new (window.AudioContext || window.webkitAudioContext)();
        var osc = ctx.createOscillator(), gain = ctx.createGain();
        osc.connect(gain); gain.connect(ctx.destination);
        osc.frequency.value = 880; gain.gain.value = 0.12;
        osc.start(); osc.stop(ctx.currentTime + 0.5);
      } catch (e) { /* audio unavailable */ }
    }
    function stop() {
      running = false;
      if (window.__pomoTimer) { clearInterval(window.__pomoTimer); window.__pomoTimer = null; }
    if (window.__swTimer) { clearInterval(window.__swTimer); window.__swTimer = null; }
    }
    function tick() {
      left--;
      if (left <= 0) {
        beep();
        if (!onBreak) { sessions++; onBreak = true; total = breakMin * 60; toast("Focus done — break time!"); }
        else { onBreak = false; total = focusMin * 60; toast("Break over — back to focus!"); }
        left = total;
      }
      render();
    }
    startBtn.addEventListener("click", function () {
      if (running) { stop(); render(); return; }
      running = true;
      window.__pomoTimer = setInterval(tick, 1000);
      render();
    });
    slot.querySelector("#pomo-reset").addEventListener("click", function () {
      stop(); onBreak = false; total = focusMin * 60; left = total; render();
    });
    slot.querySelectorAll("[data-preset]").forEach(function (b) {
      b.addEventListener("click", function () {
        var parts = b.getAttribute("data-preset").split(",");
        focusMin = parseInt(parts[0], 10); breakMin = parseInt(parts[1], 10);
        stop(); onBreak = false; total = focusMin * 60; left = total; render();
      });
    });
    render();
  }

  function mountAge(slot) {
    slot.innerHTML = '<div class="util"><h2 style="margin-top:1.6rem">Calculate your age</h2>' +
      '<label for="age-dob">Date of birth</label>' +
      '<input type="date" id="age-dob" value="2000-01-01">' +
      '<output id="age-out" aria-live="polite"></output>' +
      '<div class="stat-row"><div><strong id="age-years">—</strong>Years</div>' +
      '<div><strong id="age-months">—</strong>Months</div>' +
      '<div><strong id="age-days">—</strong>Days</div>' +
      '<div><strong id="age-next">—</strong>Days to next birthday</div></div></div>';
    var dob = slot.querySelector("#age-dob"), out = slot.querySelector("#age-out");
    function calc() {
      var parts = dob.value.split("-");
      if (parts.length !== 3) { out.textContent = "Pick your date of birth."; return; }
      var birth = new Date(+parts[0], +parts[1] - 1, +parts[2]);
      var now = new Date();
      if (birth > now) { out.textContent = "Date of birth cannot be in the future."; return; }
      var years = now.getFullYear() - birth.getFullYear();
      var months = now.getMonth() - birth.getMonth();
      var days = now.getDate() - birth.getDate();
      if (days < 0) {
        months--;
        days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
      }
      if (months < 0) { years--; months += 12; }
      var next = new Date(now.getFullYear(), birth.getMonth(), birth.getDate());
      if (next <= now) next = new Date(now.getFullYear() + 1, birth.getMonth(), birth.getDate());
      var toNext = Math.ceil((next - now) / 86400000);
      slot.querySelector("#age-years").textContent = years;
      slot.querySelector("#age-months").textContent = months;
      slot.querySelector("#age-days").textContent = days;
      slot.querySelector("#age-next").textContent = toNext;
      out.textContent = "You are " + years + " years, " + months + " months and " + days + " days old.";
    }
    dob.addEventListener("input", calc);
    dob.addEventListener("change", calc);
    calc();
  }

  function mountPercent(slot) {
    slot.innerHTML = '<div class="util"><h2 style="margin-top:1.6rem">Percentage calculator</h2>' +
      '<label for="pct-a">What is X% of Y?</label>' +
      '<div class="row"><input type="text" id="pct-a" value="20" inputmode="decimal" aria-label="Percent">' +
      '<span aria-hidden="true">% of</span>' +
      '<input type="text" id="pct-b" value="500" inputmode="decimal" aria-label="Number"></div>' +
      '<output id="pct-out1" aria-live="polite"></output>' +
      '<label for="pct-c">X is what percent of Y?</label>' +
      '<div class="row"><input type="text" id="pct-c" value="50" inputmode="decimal" aria-label="Part">' +
      '<span aria-hidden="true">is what % of</span>' +
      '<input type="text" id="pct-d" value="200" inputmode="decimal" aria-label="Whole"></div>' +
      '<output id="pct-out2" aria-live="polite"></output></div>';
    function num(id) { return parseFloat(slot.querySelector(id).value); }
    function fmt(n) { return Math.round(n * 100) / 100; }
    function calc() {
      var a = num("#pct-a"), b = num("#pct-b"), c = num("#pct-c"), d = num("#pct-d");
      slot.querySelector("#pct-out1").textContent =
        isNaN(a) || isNaN(b) ? "Enter both numbers." : a + "% of " + b + " = " + fmt(a / 100 * b);
      slot.querySelector("#pct-out2").textContent =
        isNaN(c) || isNaN(d) || d === 0 ? "Enter both numbers (second cannot be 0)."
        : c + " is " + fmt(c / d * 100) + "% of " + d;
    }
    ["#pct-a", "#pct-b", "#pct-c", "#pct-d"].forEach(function (id) {
      slot.querySelector(id).addEventListener("input", calc);
    });
    calc();
  }

  function mountBmi(slot) {
    slot.innerHTML = '<div class="util"><h2 style="margin-top:1.6rem">BMI calculator</h2>' +
      '<label for="bmi-height">Height (cm)</label>' +
      '<input type="text" id="bmi-height" value="170" inputmode="decimal">' +
      '<label for="bmi-weight">Weight (kg)</label>' +
      '<input type="text" id="bmi-weight" value="65" inputmode="decimal">' +
      '<output id="bmi-out" aria-live="polite"></output>' +
      '<p class="meta">BMI is a general guide, not medical advice.</p></div>';
    function calc() {
      var h = parseFloat(slot.querySelector("#bmi-height").value) / 100;
      var w = parseFloat(slot.querySelector("#bmi-weight").value);
      var out = slot.querySelector("#bmi-out");
      if (!h || !w || h <= 0 || w <= 0) { out.textContent = "Enter height and weight."; return; }
      var bmi = w / (h * h);
      var cat = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Healthy weight" :
        bmi < 30 ? "Overweight" : "Obese";
      out.textContent = "Your BMI is " + (Math.round(bmi * 10) / 10) + " — " + cat;
    }
    ["#bmi-height", "#bmi-weight"].forEach(function (id) {
      slot.querySelector(id).addEventListener("input", calc);
    });
    calc();
  }

  function mountEmi(slot) {
    slot.innerHTML = '<div class="util"><h2 style="margin-top:1.6rem">EMI / loan calculator</h2>' +
      '<label for="emi-principal">Loan amount</label>' +
      '<input type="text" id="emi-principal" value="100000" inputmode="decimal">' +
      '<label for="emi-rate">Annual interest rate (%)</label>' +
      '<input type="text" id="emi-rate" value="12" inputmode="decimal">' +
      '<label for="emi-years">Term (years)</label>' +
      '<input type="text" id="emi-years" value="1" inputmode="decimal">' +
      '<output id="emi-out" aria-live="polite"></output>' +
      '<div class="stat-row"><div><strong id="emi-monthly">—</strong>Monthly EMI</div>' +
      '<div><strong id="emi-interest">—</strong>Total interest</div>' +
      '<div><strong id="emi-total">—</strong>Total payable</div></div></div>';
    function fmt(n) {
      return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }
    function calc() {
      var P = parseFloat(slot.querySelector("#emi-principal").value);
      var annual = parseFloat(slot.querySelector("#emi-rate").value);
      var years = parseFloat(slot.querySelector("#emi-years").value);
      var out = slot.querySelector("#emi-out");
      if (!P || isNaN(annual) || !years || P <= 0 || years <= 0 || annual < 0) {
        out.textContent = "Enter amount, rate and term."; return;
      }
      var n = Math.round(years * 12), r = annual / 1200;
      var emi = r === 0 ? P / n : P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
      slot.querySelector("#emi-monthly").textContent = fmt(emi);
      slot.querySelector("#emi-interest").textContent = fmt(emi * n - P);
      slot.querySelector("#emi-total").textContent = fmt(emi * n);
      out.textContent = "Monthly EMI: " + (Math.round(emi * 100) / 100) +
        " for " + n + " months";
    }
    ["#emi-principal", "#emi-rate", "#emi-years"].forEach(function (id) {
      slot.querySelector(id).addEventListener("input", calc);
    });
    calc();
  }

  function mountDiff(slot) {
    slot.innerHTML = '<div class="util"><h2 style="margin-top:1.6rem">Compare two texts</h2>' +
      '<label for="diff-a">Original text</label>' +
      '<textarea id="diff-a">Afridi Tools\nFree utilities\nNo login</textarea>' +
      '<label for="diff-b">Changed text</label>' +
      '<textarea id="diff-b">Afridi Tools\nFree utilities for everyone\nNo login\nNew tools weekly</textarea>' +
      '<div class="row"><button class="btn" id="diff-run" type="button">Compare</button></div>' +
      '<div class="diff-out" id="diff-out" aria-live="polite"></div></div>';
    function diffLines(a, b) {
      var m = a.length, n = b.length, dp = [];
      for (var i = 0; i <= m; i++) { dp.push(new Array(n + 1).fill(0)); }
      for (var x = m - 1; x >= 0; x--) {
        for (var y = n - 1; y >= 0; y--) {
          dp[x][y] = a[x] === b[y] ? dp[x + 1][y + 1] + 1
            : Math.max(dp[x + 1][y], dp[x][y + 1]);
        }
      }
      var out = [], i2 = 0, j2 = 0;
      while (i2 < m && j2 < n) {
        if (a[i2] === b[j2]) { out.push([" ", a[i2]]); i2++; j2++; }
        else if (dp[i2 + 1][j2] >= dp[i2][j2 + 1]) { out.push(["-", a[i2]]); i2++; }
        else { out.push(["+", b[j2]]); j2++; }
      }
      while (i2 < m) { out.push(["-", a[i2]]); i2++; }
      while (j2 < n) { out.push(["+", b[j2]]); j2++; }
      return out;
    }
    function run() {
      var a = slot.querySelector("#diff-a").value.split("\n");
      var b = slot.querySelector("#diff-b").value.split("\n");
      slot.querySelector("#diff-out").innerHTML = diffLines(a, b).map(function (row) {
        var cls = row[0] === "+" ? "diff-add" : row[0] === "-" ? "diff-del" : "diff-same";
        return '<div class="diff-line ' + cls + '">' + esc(row[0] + " " + row[1]) + "</div>";
      }).join("");
    }
    slot.querySelector("#diff-run").addEventListener("click", run);
    run();
  }

  function mountSlug(slot) {
    slot.innerHTML = '<div class="util"><h2 style="margin-top:1.6rem">Generate a slug</h2>' +
      '<label for="slug-input">Title</label>' +
      '<input type="text" id="slug-input" value="My Awesome Tool — 2026 Guide!">' +
      '<label for="slug-out">URL slug</label>' +
      '<input type="text" id="slug-out" readonly>' +
      '<div class="row"><button class="btn" id="slug-copy" type="button">Copy slug</button></div></div>';
    var input = slot.querySelector("#slug-input"), out = slot.querySelector("#slug-out");
    function gen() {
      out.value = input.value.toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    }
    input.addEventListener("input", gen);
    slot.querySelector("#slug-copy").addEventListener("click", function (e) { copyText(out.value, e.target); });
    gen();
  }

  function mountLorem(slot) {
    var WORDS = ("lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod " +
      "tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis " +
      "nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat").split(" ");
    slot.innerHTML = '<div class="util"><h2 style="margin-top:1.6rem">Generate placeholder text</h2>' +
      '<label for="lorem-count">Paragraphs</label>' +
      '<select id="lorem-count"><option>1</option><option>2</option><option selected>3</option>' +
      '<option>5</option><option>10</option></select>' +
      '<label for="lorem-out">Lorem ipsum</label><textarea id="lorem-out" readonly></textarea>' +
      '<div class="row"><button class="btn" id="lorem-gen" type="button">Generate new</button>' +
      '<button class="btn ghost" id="lorem-copy" type="button">Copy text</button></div></div>';
    var out = slot.querySelector("#lorem-out");
    function sentence(first) {
      var len = 6 + Math.floor(Math.random() * 9), words = [];
      for (var i = 0; i < len; i++) {
        words.push(first && i < 2 ? WORDS[i] : WORDS[Math.floor(Math.random() * WORDS.length)]);
      }
      var text = words.join(" ");
      return text.charAt(0).toUpperCase() + text.slice(1) + ".";
    }
    function gen() {
      var n = parseInt(slot.querySelector("#lorem-count").value, 10), paras = [];
      for (var p = 0; p < n; p++) {
        var sentences = [];
        var count = 3 + Math.floor(Math.random() * 3);
        for (var sIdx = 0; sIdx < count; sIdx++) sentences.push(sentence(p === 0 && sIdx === 0));
        paras.push(sentences.join(" "));
      }
      out.value = paras.join("\n\n");
    }
    slot.querySelector("#lorem-gen").addEventListener("click", gen);
    slot.querySelector("#lorem-count").addEventListener("change", gen);
    slot.querySelector("#lorem-copy").addEventListener("click", function (e) { copyText(out.value, e.target); });
    gen();
  }

  function mountStopwatch(slot) {
    slot.innerHTML = '<div class="util pomo"><h2 style="margin-top:1.6rem">Stopwatch</h2>' +
      '<div class="pomo-time" id="sw-time" aria-live="off">00:00.00</div>' +
      '<div class="row"><button class="btn" id="sw-start" type="button">Start</button>' +
      '<button class="btn ghost" id="sw-lap" type="button">Lap</button>' +
      '<button class="btn ghost" id="sw-reset" type="button">Reset</button></div>' +
      '<ol class="lap-list" id="sw-laps"></ol></div>';
    var elapsed = 0, startedAt = 0, running = false, lapCount = 0;
    var timeEl = slot.querySelector("#sw-time"), startBtn = slot.querySelector("#sw-start"),
        laps = slot.querySelector("#sw-laps");
    function fmt(ms) {
      var totalSec = Math.floor(ms / 1000);
      var m = Math.floor(totalSec / 60), sec = totalSec % 60,
          cs = Math.floor((ms % 1000) / 10);
      return (m < 10 ? "0" : "") + m + ":" + (sec < 10 ? "0" : "") + sec +
        "." + (cs < 10 ? "0" : "") + cs;
    }
    function now() { return elapsed + (running ? Date.now() - startedAt : 0); }
    function render() { timeEl.textContent = fmt(now()); }
    startBtn.addEventListener("click", function () {
      if (running) {
        elapsed = now(); running = false;
        clearInterval(window.__swTimer); window.__swTimer = null;
        startBtn.textContent = "Resume";
      } else {
        running = true; startedAt = Date.now();
        window.__swTimer = setInterval(render, 31);
        startBtn.textContent = "Pause";
      }
      render();
    });
    slot.querySelector("#sw-lap").addEventListener("click", function () {
      lapCount++;
      var li = document.createElement("li");
      li.textContent = "Lap " + lapCount + " — " + fmt(now());
      laps.appendChild(li);
    });
    slot.querySelector("#sw-reset").addEventListener("click", function () {
      running = false; elapsed = 0; lapCount = 0; laps.innerHTML = "";
      clearInterval(window.__swTimer); window.__swTimer = null;
      startBtn.textContent = "Start";
      render();
    });
    render();
  }

  function mountCompress(slot) {
    slot.innerHTML = '<div class="util"><h2 style="margin-top:1.6rem">Compress an image</h2>' +
      '<label for="img-file">Choose an image (JPG or PNG)</label>' +
      '<input type="file" id="img-file" accept="image/*">' +
      '<label for="img-quality">Quality: <span id="img-quality-val">75</span>%</label>' +
      '<input type="range" id="img-quality" min="10" max="95" value="75" style="width:100%">' +
      '<label for="img-width">Max width (px)</label>' +
      '<input type="text" id="img-width" value="1280" inputmode="numeric">' +
      '<div class="img-preview" id="img-preview" hidden><img id="img-out" alt="Compressed preview"></div>' +
      '<output id="img-info" aria-live="polite">Pick an image — it is processed only in your browser, never uploaded.</output>' +
      '<div class="row"><a class="btn" id="img-save" href="#" download="afridi-tools-compressed.jpg" hidden>Save compressed image</a></div></div>';
    var fileIn = slot.querySelector("#img-file"), quality = slot.querySelector("#img-quality"),
        widthIn = slot.querySelector("#img-width"), info = slot.querySelector("#img-info"),
        preview = slot.querySelector("#img-preview"), imgOut = slot.querySelector("#img-out"),
        save = slot.querySelector("#img-save");
    var currentFile = null;
    function fmtSize(bytes) {
      return bytes < 1024 ? bytes + " B" : bytes < 1048576
        ? (Math.round(bytes / 102.4) / 10) + " KB"
        : (Math.round(bytes / 104857.6) / 10) + " MB";
    }
    function process() {
      if (!currentFile) return;
      var url = URL.createObjectURL(currentFile);
      var img = new Image();
      img.onload = function () {
        var maxW = parseInt(widthIn.value, 10) || img.naturalWidth;
        var scale = Math.min(1, maxW / img.naturalWidth);
        var canvas = document.createElement("canvas");
        canvas.width = Math.round(img.naturalWidth * scale);
        canvas.height = Math.round(img.naturalHeight * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(function (blob) {
          URL.revokeObjectURL(url);
          if (!blob) { info.textContent = "Could not compress that image in this browser."; return; }
          var outUrl = URL.createObjectURL(blob);
          imgOut.src = outUrl;
          preview.hidden = false;
          save.href = outUrl;
          save.hidden = false;
          var saved = Math.max(0, Math.round((1 - blob.size / currentFile.size) * 100));
          info.textContent = "Original " + fmtSize(currentFile.size) + " → Compressed " +
            fmtSize(blob.size) + " (" + saved + "% smaller, " +
            canvas.width + "×" + canvas.height + "px)";
        }, "image/jpeg", parseInt(quality.value, 10) / 100);
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        info.textContent = "That file could not be read as an image.";
      };
      img.src = url;
    }
    fileIn.addEventListener("change", function () {
      currentFile = fileIn.files && fileIn.files[0] ? fileIn.files[0] : null;
      process();
    });
    quality.addEventListener("input", function () {
      slot.querySelector("#img-quality-val").textContent = quality.value;
      process();
    });
    widthIn.addEventListener("input", process);
  }

  function mountMarkdown(slot) {
    slot.innerHTML = '<div class="util"><h2 style="margin-top:1.6rem">Markdown preview</h2>' +
      '<label for="md-input">Markdown</label>' +
      '<textarea id="md-input"># Afridi Tools\n\nWrite **bold**, *italic* and `code`.\n\n- Free utilities\n- No login\n\n[Visit Afridi Tools](https://afriditools.xyz)</textarea>' +
      '<label>Preview</label><div class="md-preview" id="md-out" aria-live="polite"></div></div>';
    var input = slot.querySelector("#md-input"), out = slot.querySelector("#md-out");
    function inline(text) {
      return esc(text)
        .replace(/`([^`]+)`/g, "<code>$1</code>")
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/\*([^*]+)\*/g, "<em>$1</em>")
        .replace(/\[([^\]]+)\]\((https?:[^)\s]+|mailto:[^)\s]+|#[^)\s]*)\)/g,
          '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    }
    function render() {
      var lines = input.value.split("\n"), html = [], inList = false;
      lines.forEach(function (line) {
        var heading = line.match(/^(#{1,3})\s+(.*)$/);
        var item = line.match(/^[-*]\s+(.*)$/);
        if (item) {
          if (!inList) { html.push("<ul>"); inList = true; }
          html.push("<li>" + inline(item[1]) + "</li>");
          return;
        }
        if (inList) { html.push("</ul>"); inList = false; }
        if (heading) {
          var level = heading[1].length;
          html.push("<h" + level + ">" + inline(heading[2]) + "</h" + level + ">");
        } else if (line.trim()) {
          html.push("<p>" + inline(line) + "</p>");
        }
      });
      if (inList) html.push("</ul>");
      out.innerHTML = html.join("");
    }
    input.addEventListener("input", render);
    render();
  }

  /* ---------- Init ---------- */
  function init() {
    if (document.fonts && document.fonts.load) {
      document.fonts.load('16px Anton').then(function (loaded) {
        if (loaded && loaded.length) document.documentElement.classList.add("fonts-loaded");
      }).catch(function () {});
    }
    // Mobile menu
    var menuBtn = document.querySelector(".menu-btn");
    var navLinks = document.querySelector(".nav-links");
    if (menuBtn && navLinks) {
      menuBtn.addEventListener("click", function () {
        var open = navLinks.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
    // Search (instant, name + description + category + features)
    var input = document.getElementById("search-input");
    if (input) {
      input.addEventListener("input", function () {
        state.query = input.value.trim();
        renderDirectory();
      });
      var form = document.getElementById("search-form");
      if (form) form.addEventListener("submit", function (e) {
        e.preventDefault();
        var target = document.getElementById("directory");
        if (target) target.scrollIntoView({ behavior: "smooth" });
      });
    }
    var sort = document.getElementById("sort-select");
    if (sort) sort.addEventListener("change", function () { state.sort = sort.value; renderDirectory(); });

    // Favorites toggle (event delegation, works on cards + detail)
    document.addEventListener("click", function (e) {
      var fav = e.target.closest ? e.target.closest("[data-fav]") : null;
      if (!fav) return;
      var active = toggleFavorite(fav.getAttribute("data-fav"), fav.getAttribute("data-name"));
      document.querySelectorAll('[data-fav="' + fav.getAttribute("data-fav") + '"]').forEach(function (b) {
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", active);
      });
      if (state.category === "Favorites") renderDirectory();
    });

    // Keyboard: "/" focuses search, Esc clears it
    document.addEventListener("keydown", function (e) {
      var tag = (e.target && e.target.tagName) || "";
      var typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
      if (e.key === "/" && !typing && input) {
        e.preventDefault();
        input.focus();
        input.scrollIntoView({ behavior: "smooth", block: "center" });
      } else if (e.key === "Escape" && input && document.activeElement === input) {
        input.value = ""; state.query = ""; renderDirectory(); input.blur();
      }
    });

    // Hero icon strip: every tool's app icon, click opens its page
    var strip = document.getElementById("icon-strip");
    if (strip) {
      var stripItems = window.TOOLS.concat(window.RESOURCES);
      var stripHTML = stripItems.map(function (item) {
        return '<a class="strip-item" href="#/tool/' + esc(item.id) + '" title="' +
          esc(item.name) + '" aria-label="' + esc(item.name) + '">' + iconTile(item) + "</a>";
      }).join("");
      strip.innerHTML = '<div class="strip-track">' + stripHTML + stripHTML + "</div>";
    }

    // Dynamic stats + animated counters
    var total = window.TOOLS.length + window.RESOURCES.length;
    var statTools = document.getElementById("stat-tools");
    if (statTools) statTools.setAttribute("data-count", total);
    var counters = document.querySelectorAll("[data-count]");
    function animateCount(el) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      var suffix = el.getAttribute("data-suffix") || "";
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !target) {
        el.textContent = target + suffix; return;
      }
      var start = null;
      function step(ts) {
        if (!start) start = ts;
        var progress = Math.min((ts - start) / 1100, 1);
        el.textContent = Math.round(target * progress) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if ("IntersectionObserver" in window && counters.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { animateCount(entry.target); io.unobserve(entry.target); }
        });
      }, { threshold: 0.4 });
      counters.forEach(function (el) { io.observe(el); });
    } else {
      counters.forEach(animateCount);
    }

    // Back to top
    var toTop = document.getElementById("to-top");
    if (toTop) {
      window.addEventListener("scroll", function () {
        toTop.classList.toggle("show", window.scrollY > 700);
      }, { passive: true });
      toTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Category showcase + footer category links
    renderCategoryShowcase();

    // Hero spotlight: rotating featured tool
    var spot = document.getElementById("spotlight");
    if (spot) {
      var featured = sortItems(window.TOOLS.filter(function (t) { return t.trending; }), "popularity");
      var spotIdx = 0;
      function renderSpot() {
        var item = featured[spotIdx % featured.length];
        spot.innerHTML = '<p class="spot-label">Featured tool</p>' +
          '<div class="spot-head">' + iconTile(item, true) +
          "<div><h2>" + esc(item.name) + "</h2>" +
          '<span class="badge status">' + esc(item.status) + "</span></div></div>" +
          "<p>" + esc(item.description) + "</p>" +
          '<div class="meter" role="img" aria-label="Popularity ' + item.popularity + ' out of 100">' +
          '<span style="width:' + item.popularity + '%"></span></div>' +
          '<div class="card-actions"><a class="btn" href="#/tool/' + esc(item.id) + '">Open tool</a>' +
          '<button type="button" class="btn ghost" id="spot-next">Next featured</button></div>' +
          '<div class="spot-dots" aria-hidden="true">' + featured.map(function (_, i) {
            return '<span class="' + (i === spotIdx % featured.length ? "on" : "") + '"></span>';
          }).join("") + "</div>";
        var nextBtn = document.getElementById("spot-next");
        if (nextBtn) nextBtn.addEventListener("click", function () { spotIdx++; renderSpot(); });
      }
      renderSpot();
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setInterval(function () {
          if (!document.hidden && !document.getElementById("home-view").hidden) {
            spotIdx++; renderSpot();
          }
        }, 6000);
      }
    }

    // Section reveal on scroll
    if ("IntersectionObserver" in window &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.classList.add("js-reveal");
      var revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            revealIO.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      document.querySelectorAll("section.block").forEach(function (sec) { revealIO.observe(sec); });
    }

    // Brief loading skeleton, then render (data is local, so this is fast).
    renderChips();
    setTimeout(function () { renderStaticSections(); renderDirectory(); renderRecent(); route(); }, 250);
    window.addEventListener("hashchange", route);
    document.addEventListener("click", function (e) {
      var homeLink = e.target.closest ? e.target.closest("[data-home]") : null;
      if (homeLink) { e.preventDefault(); window.location.hash = ""; route(); window.scrollTo(0, 0); }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

/* Quick-search chips + hero typing (external for CSP: no inline scripts) */
(function () {
  document.querySelectorAll(".quick-chips button[data-q]").forEach(function (b) {
    b.addEventListener("click", function () {
      var input = document.getElementById("search-input");
      if (!input) return;
      input.value = b.getAttribute("data-q");
      input.dispatchEvent(new Event("input", { bubbles: true }));
      var target = document.getElementById("directory");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  });
  var el = document.getElementById("typing");
  if (!el) return;
  var words = ["Multi Downloader", "Afridi AI Chat", "WhatsApp Bot", "Typing Master", "Free Utilities"];
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = words[0]; return; }
  var wi = 0, ci = 0, deleting = false;
  function tick() {
    var word = words[wi];
    ci += deleting ? -1 : 1;
    el.textContent = word.slice(0, ci);
    var delay = deleting ? 42 : 82;
    if (!deleting && ci === word.length) { delay = 1500; deleting = true; }
    else if (deleting && ci === 0) { deleting = false; wi = (wi + 1) % words.length; delay = 320; }
    setTimeout(tick, delay);
  }
  tick();
})();
