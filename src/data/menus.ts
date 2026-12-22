export interface MenuItem {
  name: string;
  price: string;
  detail?: string;
  extra?: string;
}

export const tavernMenu: MenuItem[] = [
  { name: "Chicken Strips", price: "$9" },
  { name: "Fish n' Chips", price: "$10" },
  { name: "Popcorn Shrimp", price: "$9" },
  { name: "Fried Pickles", price: "$8" },
  { name: "Corn Dog", price: "$2.50" },
  { name: "Chili Bowl", price: "$5", extra: "+$1 Cheese" },
  { name: "Popcorn", price: "$2" },
  { name: "Mozzarella Sticks (6)", price: "$9" },
  { name: "Jalapeño Poppers (6)", price: "$9" },
  { name: "Fried Mushrooms", price: "$8" },
  { name: "Onion Rings", price: "$10" },
  { name: "Buffalo Wings (6/12/18)", price: "$9 / $15 / $20" },
  { name: "Sampler Platter", price: "$16", detail: "Strips, Wings, Poppers, Mozz, Fries" },
  { name: "Basket of Fries", price: "$6" },
  { name: "Tots or JoJos", price: "$7" },
];

export const barOfferings = [
  {
    title: "Full Liquor Bar & Classic Drinks",
    detail: "Well and call spirits, straightforward mixed drinks, whiskey pours, and shots—no pretense.",
  },
  {
    title: "Drafts, Cans & Bottles",
    detail: "Domestic staples, Pacific Northwest pints, tallboys, ciders, and seltzers served 10 AM to 2 AM.",
  },
  {
    title: "Drink Happy Hour (3 PM – 7 PM Daily)",
    detail: "Daily afternoon drink specials seven days a week on Pacific Ave.",
  },
  {
    title: "Pull Tabs Happy Hour (10 AM – 3 PM Daily)",
    detail: "Early-shift ritual featuring daily Pull Tabs Happy Hour deals and punchboards.",
  },
];