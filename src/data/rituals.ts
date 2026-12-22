export interface CoreSpecial {
  badge: string;
  title: string;
  schedule: string;
  detail: string;
}

export const coreSpecials: CoreSpecial[] = [
  {
    badge: "Every Single Day",
    title: "Dual Happy Hours",
    schedule: "10 AM – 3 PM Pull Tabs  •  3 PM – 7 PM Drinks",
    detail: "Daily Pull Tabs Happy Hour followed by afternoon Drink Happy Hour, 7 days a week.",
  },
  {
    badge: "Every Wednesday",
    title: "Bar Bingo Night",
    schedule: "Wednesdays @ 6:30 PM • Free to play",
    detail: "Grab your cards, order Bar Bites & Baskets and cold drinks, and play classic neighborhood Bar Bingo.",
  },
  {
    badge: "Every Sunday",
    title: "Free Pool Sundays",
    schedule: "All Day Sunday (10 AM – 2 AM)",
    detail: "Our pool table is free from 10 a.m. Sunday until we close at 2 a.m. Monday.",
  },
];

export interface WeeklyRitual {
  day: string;
  title: string;
  detail: string;
  highlight: string;
}

export const weeklyRituals: WeeklyRitual[] = [
  {
    day: "Monday",
    title: "Dual Happy Hours & Golden Tee",
    detail: "Pull Tabs Happy Hour (10am–3pm) & Drink Happy Hour (3pm–7pm). Golden Tee Golf, pool, and live games on TV.",
    highlight: "10am–7pm Specials",
  },
  {
    day: "Tuesday",
    title: "Happy Hours, Pull Tabs & Jukebox",
    detail: "Pull Tabs Happy Hour (10am–3pm) & Drink Happy Hour (3pm–7pm). Pull tabs, punchboards, Bar Bites & Baskets, and AMI Play Jukebox.",
    highlight: "Pull Tabs & Pints",
  },
  {
    day: "Wednesday",
    title: "Wednesday Bar Bingo",
    detail: "Free Bar Bingo kicks off at 6:30 PM. Pull Tabs Happy Hour (10am–3pm) & Drink Happy Hour (3pm–7pm) daily.",
    highlight: "Bingo @ 6:30 PM",
  },
  {
    day: "Thursday",
    title: "Thirsty Thursday Happy Hours",
    detail: "Pull Tabs Happy Hour (10am–3pm) & Drink Happy Hour (3pm–7pm). Drafts, full bar, pool, and jukebox.",
    highlight: "3pm–7pm Drink HH",
  },
  {
    day: "Friday",
    title: "Friday Happy Hours & Late Night",
    detail: "Pull Tabs Happy Hour (10am–3pm) & Drink Happy Hour (3pm–7pm), plus pool, Golden Tee, and full bar until 2 AM.",
    highlight: "Open Till 2:00 AM",
  },
  {
    day: "Saturday",
    title: "Saturday Pints, Pool & Baskets",
    detail: "Pull Tabs Happy Hour (10am–3pm) & Drink Happy Hour (3pm–7pm), Bar Bites & Baskets, and live games.",
    highlight: "10am–2am Saturday",
  },
  {
    day: "Sunday",
    title: "Free Pool Sunday",
    detail: "Free pool all day & night, paired with Pull Tabs Happy Hour (10am–3pm), Drink Happy Hour (3pm–7pm), and Bar Bites & Baskets.",
    highlight: "Free Pool All Day",
  },
];