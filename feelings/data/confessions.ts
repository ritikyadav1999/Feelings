export type Confession = {
  id: string;
  text: string;
  mood: string;
  reactions: {
    heart: number;
    support: number;
    relate: number;
    wow: number;
  };
  timestamp: string;
  priority: "high" | "medium" | "low"; // For priority display
  category: string;
};

export const CONFESSIONS: Confession[] = [
  {
    id: "c1",
    text: "I still stalk my first love's profile every night. I know it's unhealthy, but I can't help wondering what could have been.",
    mood: "Bittersweet",
    reactions: { heart: 124, support: 89, relate: 234, wow: 12 },
    timestamp: "2 hours ago",
    priority: "high",
    category: "Love",
  },
  {
    id: "c2",
    text: "We broke up but still talk every night. It's like we're still together, just without the label. I don't know if this is healing or hurting.",
    mood: "Confused",
    reactions: { heart: 98, support: 156, relate: 187, wow: 8 },
    timestamp: "5 hours ago",
    priority: "high",
    category: "Relationship",
  },
  {
    id: "c3",
    text: "I rejected him and now I regret it every single day. He moved on, and I'm stuck wondering what if.",
    mood: "Regret",
    reactions: { heart: 203, support: 145, relate: 298, wow: 15 },
    timestamp: "8 hours ago",
    priority: "high",
    category: "Regret",
  },
  {
    id: "c4",
    text: "I've been pretending to be happy for months. Everyone thinks I'm fine, but I'm breaking inside.",
    mood: "Sad",
    reactions: { heart: 312, support: 267, relate: 445, wow: 23 },
    timestamp: "12 hours ago",
    priority: "high",
    category: "Mental Health",
  },
  {
    id: "c5",
    text: "I'm in love with my best friend. They're dating someone else, and I have to watch them be happy together.",
    mood: "Heartbreak",
    reactions: { heart: 189, support: 134, relate: 223, wow: 19 },
    timestamp: "1 day ago",
    priority: "medium",
    category: "Love",
  },
  {
    id: "c6",
    text: "I finally told my crush how I feel. They said they feel the same way. I'm the happiest person alive right now.",
    mood: "Happy",
    reactions: { heart: 456, support: 78, relate: 123, wow: 67 },
    timestamp: "1 day ago",
    priority: "medium",
    category: "Success",
  },
  {
    id: "c7",
    text: "I ghosted someone I really liked because I was scared of getting hurt. Now I realize I hurt them instead.",
    mood: "Guilt",
    reactions: { heart: 167, support: 198, relate: 234, wow: 14 },
    timestamp: "2 days ago",
    priority: "medium",
    category: "Regret",
  },
  {
    id: "c8",
    text: "My ex reached out after 3 years. Part of me wants to respond, but I know it's not healthy.",
    mood: "Torn",
    reactions: { heart: 145, support: 112, relate: 189, wow: 11 },
    timestamp: "2 days ago",
    priority: "low",
    category: "Relationship",
  },
  {
    id: "c9",
    text: "I've been single for 5 years and I'm starting to think there's something wrong with me.",
    mood: "Insecure",
    reactions: { heart: 278, support: 345, relate: 412, wow: 18 },
    timestamp: "3 days ago",
    priority: "medium",
    category: "Self-Doubt",
  },
  {
    id: "c10",
    text: "I said yes to a date even though I'm not ready. I don't want to hurt them, but I also don't want to lead them on.",
    mood: "Anxious",
    reactions: { heart: 134, support: 167, relate: 201, wow: 9 },
    timestamp: "3 days ago",
    priority: "low",
    category: "Dating",
  },
];

