export const brand = {
  name: "The Concept District",
  shortName: "The District",
  initials: "TCD",
  tagline: "Where perspectives meet.",
  welcome: "Welcome to the District.",
  supporting: "One destination. Different perspectives.",
  territory: ["Sports", "Entertainment", "AI & Tech", "Life & Culture", "Current Events"],
  flagshipShow: "Concept District Tonight",
} as const;

export const districts = [
  {
    id: "arena",
    name: "The Arena",
    category: "Sports",
    tagline: "Beyond the scoreboard.",
    color: "#343B2D",
    purpose:
      "Discuss sports through performance, competition, fandom, business, and culture.",
    coverage: [
      "Professional and college sports, including football and basketball.",
      "Game reactions, predictions, matchups, rivalries, and league developments.",
      "Trades, team-building strategy, coaching, leadership, and athlete careers.",
      "The business of sports and the experience of being a fan.",
      "Broader sporting interests as the audience develops, including motorsport when relevant.",
    ],
    formats: [
      { name: "Game Talk", detail: "Game reactions and debate." },
      { name: "The Matchup", detail: "Compare teams, players, or strategies with context." },
      { name: "Beyond the Score", detail: "Examine what a sports story means outside the game." },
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
      "Explore movies, television, anime, gaming stories, and the creative choices that make entertainment memorable.",
    coverage: [
      "Movie reactions and reviews.",
      "Television series, season discussions, and finales.",
      "Anime recommendations, character arcs, world-building, and storytelling.",
      "Science-fiction and fantasy.",
      "Entertainment news and industry changes.",
      "Gaming experiences when they are relevant to storytelling and culture.",
    ],
    formats: [
      { name: "After the Credits", detail: "Reviews and post-viewing conversations." },
      { name: "Worth the Watch?", detail: "Spoiler-free recommendations and audience guidance." },
      { name: "Story Breakdown", detail: "Deeper analysis with explicit spoiler warnings." },
    ],
    principle:
      "Separate subjective taste from a reasoned critique, and protect the audience from unexpected spoilers.",
  },
  {
    id: "signal",
    name: "The Signal",
    category: "AI & Technology",
    tagline: "Make sense of what's next.",
    color: "#233B3A",
    purpose:
      "Translate AI and technology developments into useful, accessible conversations about real-world implications.",
    coverage: [
      "AI product and model developments.",
      "Practical AI use, capability, and limitations.",
      "Cybersecurity, privacy, and data trust in everyday life.",
      "Emerging consumer technology and industry shifts.",
      "The changing nature of work, creativity, cognition, and human judgment.",
      "Technology leadership and business impact where it serves a broad audience.",
    ],
    formats: [
      { name: "The Download", detail: "Noteworthy AI and tech news." },
      { name: "Signal Check", detail: "Separate real developments from hype." },
      { name: "AI in Real Life", detail: "Practical examples and trade-offs." },
    ],
    principle:
      "Explain what changed, what it actually means, and why the audience should care. Never treat marketing claims as verified facts.",
  },
  {
    id: "block",
    name: "The Block",
    category: "Life & Culture",
    tagline: "Real life. Real perspectives.",
    color: "#4A332B",
    purpose:
      "Create room for the candid conversations that happen among friends, families, and communities.",
    coverage: [
      "Personal growth, ambition, identity, and purpose.",
      "Relationships and social dynamics.",
      "Work, leadership, and everyday decision-making.",
      "Culture, society, generational differences, and shared experiences.",
      "Music, lifestyle, fashion, and broader cultural conversations when relevant.",
    ],
    formats: [
      { name: "Real Talk", detail: "Personal reflections and open discussions." },
      { name: "Different Perspectives", detail: "Explore a topic from multiple viewpoints." },
      { name: "Unpopular Opinion", detail: "Thoughtful, well-supported contrarian takes." },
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
      "Discuss consequential and trending stories with context, clarity, and an openly identified point of view.",
    coverage: [
      "Major news and current events.",
      "Trending stories across culture, entertainment, sports, and technology.",
      "The context behind headlines and public debate.",
      "Practical implications for everyday people.",
    ],
    formats: [
      { name: "The Rundown", detail: "A roundup of the most relevant stories." },
      { name: "Beyond the Headline", detail: "Context and commentary on a single issue." },
      {
        name: "The Daily District",
        detail: "Short, timely reactions when there is something substantive to add.",
      },
    ],
    principle: "Distinguish confirmed facts, interpretation, and speculation. Correct errors openly.",
    note: "The word Daily is a brand identity, not a commitment to publish every day during the initial launch.",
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
    detail:
      "The founder should sound like himself, not imitate popular hosts or adopt a manufactured broadcasting persona.",
  },
  {
    title: "Curiosity over certainty",
    detail:
      "The strongest conversations are willing to examine new information and reconsider a position.",
  },
  {
    title: "Perspective over repetition",
    detail:
      "The goal is not to summarize everything already said elsewhere; it is to add a meaningful point of view.",
  },
  {
    title: "Depth without pretension",
    detail: "Intelligent discussion can be relatable, candid, humorous, and accessible.",
  },
  {
    title: "Conversation over confrontation",
    detail: "Disagreement is welcome. Outrage for attention alone is not the operating model.",
  },
  {
    title: "Originality over imitation",
    detail:
      "Study why existing formats work, extract the underlying principle, then build a distinctly original expression.",
  },
] as const;

export const showStructure = [
  { segment: "Welcome to the District", duration: "1–2 min", purpose: "Hook, context, and introductions" },
  { segment: "The opening take", duration: "3–5 min", purpose: "State the main question or opinion" },
  { segment: "Primary conversation", duration: "15–30 min", purpose: "Deep dive, discussion, or interview" },
  { segment: "Across the District", duration: "5–15 min", purpose: "One or two additional topics when appropriate" },
  { segment: "Closing perspective", duration: "2–5 min", purpose: "Takeaway, conversation prompt, and sign-off" },
] as const;

export const introEpisode = {
  title: "Welcome to The Concept District — Why One Perspective Isn't Enough",
  objective:
    "Introduce the founder, the District concept, and the five content territories. Explain why this will not be a traditional single-topic podcast, preview what audiences can expect, and invite them into the conversation.",
  hook: "We all have more than one interest. Why do we have to pick just one conversation?",
  talkingPoints: [
    "Why sports, culture, entertainment, technology, and life belong in the same conversation.",
    "The founder's personal journey and the perspectives that shape the brand.",
    "What The Concept District will and will not be.",
    "The five districts and how viewers can influence future topics.",
    "Why authentic discussion matters in a world full of repetitive takes.",
  ],
  audienceQuestion: "What conversation do you want to have in the District?",
} as const;

export const episodeBank = [
  {
    district: "arena",
    districtName: "The Arena",
    topic: "What actually makes a sports dynasty?",
    angle: "Go beyond wins and examine leadership, strategy and consistency.",
  },
  {
    district: "arena",
    districtName: "The Arena",
    topic: "Are we judging athletes differently today?",
    angle: "Media, fandom, expectations and legacy.",
  },
  {
    district: "screening-room",
    districtName: "The Screening Room",
    topic: "What makes a great series finale?",
    angle: "Storytelling choices, emotional payoff, and audience expectations.",
  },
  {
    district: "screening-room",
    districtName: "The Screening Room",
    topic: "Why are power-fantasy anime so addictive?",
    angle: "Character progression, stakes, and audience satisfaction.",
  },
  {
    district: "signal",
    districtName: "The Signal",
    topic: "AI isn't an easy button",
    angle: "Separate cognitive support from cognitive offloading.",
  },
  {
    district: "signal",
    districtName: "The Signal",
    topic: "What does it mean to trust AI?",
    angle: "Everyday data trust, verification, and judgment.",
  },
  {
    district: "block",
    districtName: "The Block",
    topic: "When ambition changes your identity",
    angle: "Growth, career decisions, relationships and values.",
  },
  {
    district: "block",
    districtName: "The Block",
    topic: "Is being busy the same as being productive?",
    angle: "Modern work and real priorities.",
  },
  {
    district: "daily-district",
    districtName: "The Daily District",
    topic: "Beyond the headline",
    angle: "Pick a verified current story and examine context and implications.",
  },
  {
    district: "across",
    districtName: "Cross-district",
    topic: "The future of entertainment",
    angle: "Discuss the intersection of technology, creativity and culture.",
  },
] as const;

export const clipPrompts = [
  "Here's the part nobody is talking about.",
  "My perspective changed when I realized…",
  "The question isn't whether AI can do it. It's whether you should trust the answer.",
  "A great finale doesn't have to give you what you wanted.",
  "A winning team and a sustainable organization are not always the same thing.",
] as const;
