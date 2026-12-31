export const brand = {
  name: "The Concept District",
  shortName: "The District",
  initials: "TCD",
  tagline: "Where perspectives meet.",
  welcome: "Welcome to the District.",
  supporting: "One destination. Different perspectives.",
  territory: ["Sports", "Entertainment", "AI & Tech", "Life & Culture", "Current Events", "Geopolitics"],
  xHandle: "@theconceptdist",
  xUrl: "https://x.com/theconceptdist",
} as const;

export const districts = [
  {
    id: "arena",
    name: "The Arena",
    category: "Sports",
    tagline: "Beyond the scoreboard.",
    color: "#343B2D",
    purpose:
      "Sports through performance, competition, fandom, business, and culture.",
    coverage: [
      "Professional and college sports, including football and basketball.",
      "Game reactions, predictions, matchups, rivalries, and league developments.",
      "Trades, team-building, coaching, leadership, and athlete careers.",
      "The business of sports and the experience of being a fan.",
    ],
    principle: "A hot take is stronger when there is a reason behind it.",
  },
  {
    id: "screening-room",
    name: "The Screening Room",
    category: "Movies, TV, Anime & Gaming Stories",
    tagline: "More than the credits.",
    color: "#34313B",
    purpose:
      "Movies, television, anime, gaming stories, and the creative choices that make entertainment memorable.",
    coverage: [
      "Movie reactions and reviews.",
      "Television series, season discussions, and finales.",
      "Anime recommendations, character arcs, world-building, and storytelling.",
      "Science fiction and fantasy.",
      "Entertainment news and industry changes.",
      "Gaming stories that connect to culture and storytelling.",
    ],
    principle:
      "Taste and critique can sit in the same conversation, and spoilers stay clearly marked.",
  },
  {
    id: "signal",
    name: "The Signal",
    category: "AI & Technology",
    tagline: "Make sense of what's next.",
    color: "#233B3A",
    purpose:
      "AI and technology, translated into useful conversations about what changed and why it matters.",
    coverage: [
      "AI product and model developments.",
      "Practical AI use, capability, and limitations.",
      "Cybersecurity, privacy, and data trust in everyday life.",
      "Emerging consumer technology and industry shifts.",
      "Work, creativity, judgment, and how people live with new tools.",
    ],
    principle:
      "Explain what changed, what it actually means, and why it matters. Marketing claims are not treated as verified facts.",
  },
  {
    id: "block",
    name: "The Block",
    category: "Life & Culture",
    tagline: "Real life. Real perspectives.",
    color: "#4A332B",
    purpose:
      "Candid conversations about the things people talk through with friends, families, and communities.",
    coverage: [
      "Personal growth, ambition, identity, and purpose.",
      "Relationships and social dynamics.",
      "Work, leadership, and everyday decisions.",
      "Culture, society, generational differences, and shared experiences.",
      "Music, lifestyle, fashion, and the culture around them.",
    ],
    principle:
      "Be candid without humiliating, stereotyping, or exploiting the people being discussed.",
  },
  {
    id: "daily-district",
    name: "The Daily District",
    category: "News & Current Events",
    tagline: "What matters today.",
    color: "#30383E",
    purpose:
      "Consequential and trending stories, with context, clarity, and an openly identified point of view.",
    coverage: [
      "Major news and current events.",
      "Trending stories across culture, entertainment, sports, and technology.",
      "The context behind headlines and public debate.",
      "Practical implications for everyday people.",
    ],
    principle: "Confirmed facts, interpretation, and speculation stay distinct. Errors get corrected openly.",
  },
  {
    id: "global-desk",
    name: "The Global Desk",
    category: "Geopolitics",
    tagline: "The world, in context.",
    color: "#2B3544",
    purpose:
      "Global events and power shifts, explained with sourced facts and open questions, never a side.",
    coverage: [
      "International conflicts and diplomacy.",
      "Space, security, and defense in plain language.",
      "Elections and alliances around the world.",
      "What global events mean for everyday life.",
    ],
    principle:
      "Lead with sourced facts, keep interpretation labeled, and leave room for open questions.",
  },
] as const;

export type DistrictId = (typeof districts)[number]["id"];

export const districtOptions = [
  ...districts.map((district) => ({ id: district.id, label: district.name })),
  { id: "across", label: "Across the District" },
] as const;

export const principles = [
  {
    title: "Authenticity over performance",
    detail: "The conversation sounds like real people, not a manufactured broadcast voice.",
  },
  {
    title: "Curiosity over certainty",
    detail: "The strongest conversations stay open to new information and a changed mind.",
  },
  {
    title: "Perspective over repetition",
    detail: "The point is a meaningful view, not another recap of what everyone already said.",
  },
  {
    title: "Depth without pretension",
    detail: "Intelligent discussion can still be relatable, candid, humorous, and accessible.",
  },
  {
    title: "Conversation over confrontation",
    detail: "Disagreement is welcome. Outrage for attention is not the point.",
  },
  {
    title: "Originality over imitation",
    detail: "The District keeps its own voice, even when the subject is already everywhere.",
  },
] as const;
