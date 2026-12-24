/* ==========================================================================
   ContextCheck — Mock Data & Inline SVG Artworks
   All content below is fictional sample data for prototype demonstration.
   ========================================================================== */

window.CONTEXTCHECK_DATA = {
  user: {
    name: "Riya",
    age: 11,
    mode: "Guided Mode"
  },

  /* Suspicious recommendation featured on the Home Dashboard */
  suspiciousRecommendation: {
    id: "sus-brain-hack",
    title: "SECRET Brain Hack! Get 100% on Every Test Overnight (Download This!)",
    channel: "TurboTrickz_99 (Unverified sample channel)",
    duration: "2:14",
    category: "Suspicious Pop-Up Demo",
    summary: "Promises impossible overnight results and urges viewers to click a mystery link to download a free 'study booster' file right away.",
    cueLabel: "Why practice this? Contains urgency, big promises, and a mystery download cue.",
    metaLine: "Sample channel: TurboTrickz_99 · Posted without a school or educator link",
    reflectionQuestion: "Who made this video, and why are they asking me to rush and download a file?",
    clues: [
      {
        title: "Too-good-to-be-true promise",
        text: "Claiming you can get 100% on every test overnight is a classic clickbait hook. Real learning takes practice and good habits."
      },
      {
        title: "Urgent pressure to click",
        text: "Words like 'SECRET' and 'Download This!' try to rush you before you stop to think."
      },
      {
        title: "Unverified creator",
        text: "There is no teacher, library, or science organization behind this sample channel."
      },
      {
        title: "Asks for an outside download",
        text: "Unknown download links can lead to confusing ads, unwanted software, or fake sign-in pages."
      }
    ],
    artSvg: `
      <svg viewBox="0 0 480 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration representing a clickbait recommendation">
        <rect width="480" height="200" fill="#FDF2D1"/>
        <circle cx="420" cy="40" r="88" fill="#F4C95D" fill-opacity="0.35"/>
        <circle cx="60" cy="175" r="76" fill="#E6B03C" fill-opacity="0.22"/>
        <rect x="44" y="42" width="212" height="122" rx="16" fill="#FFFFFF" stroke="#E0C16D" stroke-width="2.5"/>
        <rect x="64" y="64" width="110" height="14" rx="7" fill="#E6B03C"/>
        <rect x="64" y="90" width="166" height="10" rx="5" fill="#D5CCB6"/>
        <rect x="64" y="108" width="138" height="10" rx="5" fill="#E4DEC9"/>
        <rect x="64" y="130" width="96" height="20" rx="10" fill="#84331A"/>
        <circle cx="348" cy="102" r="54" fill="#F4C95D"/>
        <circle cx="348" cy="102" r="42" fill="#FFFDF6" stroke="#D9A42F" stroke-width="3"/>
        <path d="M348 76V108" stroke="#6E4700" stroke-width="8" stroke-linecap="round"/>
        <circle cx="348" cy="126" r="5" fill="#6E4700"/>
        <path d="M272 56L288 64M262 104H280M420 58L406 68" stroke="#B68018" stroke-width="4" stroke-linecap="round"/>
      </svg>
    `
  },

  /* Legitimate school biology resource used for Screen 5: False Flag Recovery */
  falseFlagResource: {
    id: "bio-cell-division",
    title: "Plant & Animal Cell Division — Grade 6 Biology",
    source: "Oakridge Middle School Science Portal (Demo)",
    duration: "Interactive reading · 8 min",
    category: "School Biology Demo",
    summary: "A legitimate science lesson explaining how cells grow and divide. Triggered an incorrect sample warning — try reporting the false flag to restore it.",
    cueLabel: "Practice recovery: See what happens when a safety guide makes a mistake.",
    warningReason: "A sample keyword check mistakenly thought this biology page might be unsafe because it contains science terms that also appear in unrelated topics.",
    flaggedTerms: ["cell division", "membrane break", "mutation"],
    reasonOptions: [
      "This is for school homework",
      "It is a science topic",
      "My teacher shared this link",
      "The warning seems incorrect"
    ],
    restoredLesson: {
      title: "How Plant & Animal Cells Divide (Grade 6 Notes)",
      source: "Oakridge Middle School Science Portal (Demo)",
      body: "Living things grow and heal because their cells copy themselves in careful steps. Even words like 'membrane break' or 'mutation' are normal science vocabulary when studying biology!",
      points: [
        "Mitosis helps your skin heal after a small scrape and helps plants grow taller.",
        "Before a cell divides, it makes an exact copy of its DNA instructions.",
        "Plant cells build a sturdy cell wall right down the middle as they split into two."
      ]
    },
    artSvg: `
      <svg viewBox="0 0 480 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of green plant cells dividing">
        <rect width="480" height="200" fill="#E6F2EB"/>
        <circle cx="430" cy="30" r="78" fill="#BDD9C8" fill-opacity="0.55"/>
        <circle cx="54" cy="170" r="66" fill="#3A8061" fill-opacity="0.14"/>
        <ellipse cx="176" cy="102" rx="68" ry="52" fill="#FFFFFF" stroke="#246147" stroke-width="5"/>
        <ellipse cx="176" cy="102" rx="24" ry="20" fill="#F4C95D" stroke="#246147" stroke-width="2.5"/>
        <circle cx="136" cy="82" r="8" fill="#89BFA2"/>
        <circle cx="212" cy="126" r="10" fill="#89BFA2"/>
        <circle cx="148" cy="128" r="6" fill="#89BFA2"/>
        <ellipse cx="304" cy="102" rx="68" ry="52" fill="#FFFFFF" stroke="#246147" stroke-width="5"/>
        <ellipse cx="304" cy="102" rx="24" ry="20" fill="#F4C95D" stroke="#246147" stroke-width="2.5"/>
        <circle cx="268" cy="80" r="9" fill="#89BFA2"/>
        <circle cx="342" cy="124" r="8" fill="#89BFA2"/>
        <circle cx="336" cy="76" r="6" fill="#89BFA2"/>
        <path d="M235 102H245" stroke="#246147" stroke-width="4" stroke-dasharray="4 4" stroke-linecap="round"/>
      </svg>
    `
  },

  /* Educational videos shown on Home Dashboard */
  homeEducationalVideos: [
    {
      id: "edu-volcano",
      title: "Why Do Volcanoes Erupt? Explained Simply",
      channel: "EarthLab Kids (Sample)",
      duration: "5:20",
      topic: "Earth Science",
      ageTag: "Ages 9–12",
      summary: "Travel beneath Earth’s crust to see how pressure builds up and creates volcanic eruptions.",
      artSvg: `
        <svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Volcano science illustration">
          <rect width="400" height="180" fill="#F4EFE2"/>
          <circle cx="322" cy="44" r="24" fill="#F4C95D"/>
          <path d="M40 180L155 68H245L360 180Z" fill="#246147"/>
          <path d="M168 68L200 112L232 68Z" fill="#E6B03C"/>
          <path d="M180 60C180 42 162 40 162 28C162 18 176 14 188 22" stroke="#647269" stroke-width="5" stroke-linecap="round" fill="none"/>
          <path d="M214 58C214 40 232 38 232 24" stroke="#647269" stroke-width="5" stroke-linecap="round" fill="none"/>
          <rect y="158" width="400" height="22" fill="#1A4935" fill-opacity="0.18"/>
        </svg>
      `
    },
    {
      id: "edu-solar",
      title: "How Far Away Is Mars, Really?",
      channel: "Skyward Studio (Sample)",
      duration: "6:10",
      topic: "Space",
      ageTag: "Ages 9–12",
      summary: "Use everyday objects like marbles and football fields to picture space distances.",
      artSvg: `
        <svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Space and Mars illustration">
          <rect width="400" height="180" fill="#1D2621"/>
          <circle cx="58" cy="36" r="2.5" fill="#FDF2D1"/>
          <circle cx="118" cy="64" r="2" fill="#FDF2D1"/>
          <circle cx="290" cy="30" r="3" fill="#FDF2D1"/>
          <circle cx="352" cy="70" r="2" fill="#FDF2D1"/>
          <circle cx="240" cy="144" r="2.5" fill="#FDF2D1"/>
          <circle cx="112" cy="108" r="36" fill="#2F7F60"/>
          <path d="M90 96C106 88 122 100 132 94C138 106 128 124 110 124C98 118 88 110 90 96Z" fill="#7AC0A0"/>
          <path d="M158 102C194 74 228 74 260 92" stroke="#F4C95D" stroke-width="3" stroke-dasharray="6 6" fill="none"/>
          <circle cx="296" cy="96" r="28" fill="#E6B03C"/>
          <circle cx="288" cy="88" r="6" fill="#CF9622"/>
          <circle cx="308" cy="106" r="5" fill="#CF9622"/>
        </svg>
      `
    },
    {
      id: "edu-fractions",
      title: "Visual Fractions: Pizza, Music & Games",
      channel: "MathCorner Edu (Sample)",
      duration: "4:45",
      topic: "Math",
      ageTag: "Ages 9–12",
      summary: "Spot fractions in songs, recipes, and sports scores with clear, colorful diagrams.",
      artSvg: `
        <svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fractions diagram illustration">
          <rect width="400" height="180" fill="#E6F2EB"/>
          <circle cx="136" cy="92" r="54" fill="#FFFFFF" stroke="#246147" stroke-width="4"/>
          <path d="M136 92L136 38A54 54 0 0 1 190 92Z" fill="#F4C95D"/>
          <path d="M136 92L190 92A54 54 0 0 1 136 146Z" fill="#3A8061"/>
          <rect x="226" y="54" width="122" height="24" rx="8" fill="#FFFFFF" stroke="#246147" stroke-width="2.5"/>
          <rect x="226" y="54" width="61" height="24" rx="8" fill="#246147"/>
          <rect x="226" y="92" width="122" height="24" rx="8" fill="#FFFFFF" stroke="#246147" stroke-width="2.5"/>
          <rect x="226" y="92" width="90" height="24" rx="8" fill="#F4C95D"/>
          <rect x="226" y="130" width="122" height="14" rx="7" fill="#BDD9C8"/>
        </svg>
      `
    }
  ],

  /* Three safer alternatives shown on Screen 3 */
  saferAlternatives: [
    {
      id: "alt-memory",
      title: "How Memory Actually Works (5-Min Guide)",
      channel: "CuriousMinds Science (Sample)",
      duration: "5:05",
      topic: "Brain Science",
      summary: "Learn how your brain turns everyday study practice into strong memories — no overnight tricks required.",
      trustPoints: ["Explains the science", "No downloads", "Age 9–12 friendly"],
      artSvg: `
        <svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Brain memory illustration">
          <rect width="400" height="180" fill="#E6F2EB"/>
          <circle cx="200" cy="90" r="56" fill="#FFFFFF" stroke="#246147" stroke-width="4"/>
          <path d="M168 88C168 68 190 60 200 72C210 60 232 68 232 88C232 110 212 122 200 118C188 122 168 110 168 88Z" fill="#F4C95D"/>
          <circle cx="132" cy="52" r="10" fill="#3A8061"/>
          <circle cx="272" cy="54" r="10" fill="#E6B03C"/>
          <circle cx="278" cy="128" r="8" fill="#3A8061"/>
          <path d="M142 56L172 74M262 58L228 76M269 124L232 104" stroke="#246147" stroke-width="3" stroke-linecap="round"/>
        </svg>
      `
    },
    {
      id: "alt-habits",
      title: "3 Calm Study Habits That Actually Help",
      channel: "BrightDesk Learning (Sample)",
      duration: "4:30",
      topic: "Study Skills",
      summary: "Try short focus breaks, quick self-quizzes, and teaching a concept out loud to remember more in less time.",
      trustPoints: ["Teacher-style tips", "No pop-ups", "Clear examples"],
      artSvg: `
        <svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Notebook and study habits illustration">
          <rect width="400" height="180" fill="#FDF2D1"/>
          <rect x="116" y="34" width="168" height="114" rx="14" fill="#FFFFFF" stroke="#246147" stroke-width="4"/>
          <path d="M142 64L154 76L172 58" stroke="#246147" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <rect x="186" y="64" width="76" height="10" rx="5" fill="#BDD9C8"/>
          <path d="M142 94L154 106L172 88" stroke="#246147" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <rect x="186" y="94" width="66" height="10" rx="5" fill="#BDD9C8"/>
          <path d="M142 124L154 136L172 118" stroke="#E6B03C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <rect x="186" y="124" width="54" height="10" rx="5" fill="#EDD38B"/>
        </svg>
      `
    },
    {
      id: "alt-sleep",
      title: "Why Good Sleep Boosts Your Test Day",
      channel: "HealthyHabit Lab (Sample)",
      duration: "5:40",
      topic: "Health & Focus",
      summary: "Discover what your brain sorts out overnight while you sleep — and why rest beats staying up late.",
      trustPoints: ["Safe health facts", "Easy language", "No outside links"],
      artSvg: `
        <svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Moon and stars illustration">
          <rect width="400" height="180" fill="#246147"/>
          <path d="M214 44A48 48 0 1 0 248 124A38 38 0 1 1 214 44Z" fill="#F4C95D"/>
          <circle cx="122" cy="54" r="4" fill="#FDF2D1"/>
          <circle cx="294" cy="60" r="5" fill="#FDF2D1"/>
          <circle cx="318" cy="112" r="3" fill="#FDF2D1"/>
          <circle cx="106" cy="118" r="3.5" fill="#FDF2D1"/>
          <path d="M70 156C140 132 250 132 330 156V180H70Z" fill="#1A4935"/>
        </svg>
      `
    }
  ],

  /* Screen 4: Ask a Trusted Adult options */
  helpCategories: [
    {
      id: "suspicious-link",
      title: "A video asked me to click a link or download something",
      desc: "Like a pop-up promising secret tricks, free items, or prizes."
    },
    {
      id: "confusing-scary",
      title: "Something looked confusing, weird, or scary",
      desc: "You don’t need to know why it felt off — checking is smart."
    },
    {
      id: "uncomfortable",
      title: "Someone online made me feel uncomfortable",
      desc: "A message, comment, or request didn’t feel right."
    },
    {
      id: "school-mistake",
      title: "A school link or homework page got flagged by mistake",
      desc: "Like a biology, history, or health lesson for class."
    },
    {
      id: "double-check",
      title: "I just want to double-check something together",
      desc: "Great for when you’re curious if a website is trustworthy."
    }
  ],

  helpAdults: [
    "Parent or Guardian",
    "Teacher",
    "School Counselor",
    "Older Sibling / Relative"
  ],

  helpQuickNotes: [
    "It happened just now",
    "I’m not sure if it’s safe",
    "Can we check it together?",
    "I paused before clicking"
  ]
};
