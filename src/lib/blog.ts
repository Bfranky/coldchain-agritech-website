export interface BlogPost {
  slug: string;
  title: string;
  category: "Post-Harvest" | "Cold Storage" | "Produce Care" | "Health Cold Chain";
  readingTime: string;
  publishedAt: string;
  excerpt: string;
  takeaway: string;
  imageAlt: string;
  imageLabel: string;
  sections: Array<{
    heading?: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
  temperatureTable?: Array<{
    product: string;
    range: string;
  }>;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "what-is-post-harvest-loss-nigeria",
    title: "What is post-harvest loss and why does it cost Nigerian farmers so much?",
    category: "Post-Harvest",
    readingTime: "4 min read",
    publishedAt: "November 2026",
    excerpt:
      "Depending on the crop, between one-fifth and more than half of Nigeria's fresh produce spoils before it reaches a buyer. Here is why it happens and how cooling changes the math.",
    takeaway:
      "Cooling produce right after harvest slows decay from hours to weeks, letting farmers sell at fair market prices instead of dumping during a glut.",
    imageAlt: "Freshly harvested Nigerian tomatoes and peppers in reusable plastic crates",
    imageLabel: "Placeholder visual: Fresh harvest in crates",
    sections: [
      {
        paragraphs: [
          "Post-harvest loss is food that is grown, harvested and paid for in labour and inputs, but never eaten or sold because it spoils, bruises or dries out between the farm and the buyer.",
          "In Nigeria, fruits, vegetables, tubers, fish and dairy are hit hardest because heat speeds up ripening and bacterial growth within hours of harvest.",
        ],
      },
      {
        heading: "How big is the problem?",
        paragraphs: [
          "Figures vary by crop and year, which is why researchers report ranges rather than one single number:",
        ],
        bullets: [
          "OTACCWA reported that Nigeria lost an estimated 30 to 40 million tonnes of food in 2025, valued at ₦3.5 trillion to ₦5 trillion (reported by Nairametrics, Feb 2026).",
          "PwC Nigeria estimated about 45% of fresh tomatoes were lost in 2017, while a 2018 GAIN study estimated roughly 17% along the tomato chain.",
          "Industry speakers at a Lagos cold chain roundtable noted that only about 5% of Nigerians currently have access to cold chain solutions.",
        ],
      },
      {
        heading: "Why solar cooling breaks the cycle",
        paragraphs: [
          "Many farmers know cooling helps, but unreliable grid electricity and high diesel costs make conventional cold rooms too expensive to run.",
          "Solar-powered cold rooms remove the fuel bill. Farmers can pay only for the crates or space they store, keep produce fresh through a market glut, and sell when prices recover.",
        ],
      },
    ],
  },
  {
    slug: "7-ways-to-reduce-tomato-and-pepper-losses",
    title: "7 simple ways to reduce tomato and pepper losses after harvest",
    category: "Produce Care",
    readingTime: "5 min read",
    publishedAt: "November 2026",
    excerpt:
      "Practical steps from harvest timing and plastic crates to pre-cooling and refrigerated transport that keep tomatoes and peppers firm.",
    takeaway:
      "Switching from woven raffia baskets to ventilated plastic crates and cooling early can cut bruising and spoilage dramatically.",
    imageAlt: "Sorted tomatoes and peppers packed in clean ventilated crates",
    imageLabel: "Placeholder visual: Plastic crates vs baskets",
    sections: [
      {
        paragraphs: [
          "Tomatoes and peppers are delicate. Once their skin is bruised or overheated, rot spreads quickly through an entire load.",
        ],
        bullets: [
          "1. Harvest early in the morning when field heat is lowest.",
          "2. Keep picked produce in shade immediately instead of leaving crates in direct sun.",
          "3. Replace deep woven baskets and sacks with stackable plastic crates so bottom layers are not crushed.",
          "4. Sort out bruised or over-ripe fruit right at the farm so rot does not spread.",
          "5. Pre-cool produce as soon as possible before long-distance transport.",
          "6. Use refrigerated vans for trips across states instead of open-air trucks.",
          "7. Store unsold stock in a solar cold room during peak harvest gluts.",
        ],
      },
    ],
  },
  {
    slug: "how-solar-powered-cold-rooms-work",
    title: "How solar-powered cold rooms work without the grid",
    category: "Cold Storage",
    readingTime: "4 min read",
    publishedAt: "November 2026",
    excerpt:
      "Off-grid cold rooms combine rooftop solar panels, thermal storage or batteries, and thick insulated panels to hold steady temperatures 24/7.",
    takeaway:
      "Solar cold rooms run quietly without diesel, making cold storage viable right inside farm clusters and rural markets.",
    imageAlt: "Solar panels mounted above an insulated walk-in cold room",
    imageLabel: "Placeholder visual: Solar cold room",
    sections: [
      {
        paragraphs: [
          "A solar-powered cold room is built with high-density insulated walls that keep heat out, paired with a high-efficiency refrigeration unit powered by rooftop solar panels.",
          "During sunny hours, the solar array powers the compressor and charges energy or thermal storage so the room stays cool all night and on cloudy days.",
        ],
      },
      {
        heading: "Pay as you store, or build on your own site",
        paragraphs: [
          "Smallholder farmers and market traders can pay per crate or reserve a monthly business quota without buying any equipment.",
          "Larger farms, processors and aggregators can also have Adeomotayo Limited design and install a custom solar cold room directly at their facility.",
        ],
      },
    ],
  },
  {
    slug: "storing-produce-correctly-temperatures",
    title: "Storing produce correctly: temperatures for common crops and health goods",
    category: "Health Cold Chain",
    readingTime: "4 min read",
    publishedAt: "November 2026",
    excerpt:
      "Different crops and health products need different temperatures. Putting tomatoes too cold causes chilling injury, while leafy greens need near-freezing air.",
    takeaway:
      "Matching each item to its target temperature protects texture, shelf life and potency.",
    imageAlt: "Temperature-controlled storage shelves for fresh produce and health supplies",
    imageLabel: "Placeholder visual: Temperature zones",
    sections: [
      {
        paragraphs: [
          "Not everything belongs at the same temperature. Setting a cold room too cold can damage ripe tomatoes, while setting it too warm lets bacteria multiply in fish or vaccines.",
          "Below are typical approximate storage ranges used for planning. Exact settings are always confirmed with our technical team before storage.",
        ],
      },
    ],
    temperatureTable: [
      { product: "Leafy vegetables, fresh herbs", range: "0 to 4 °C" },
      { product: "Tomatoes (ripe)", range: "About 10 to 13 °C" },
      { product: "Peppers", range: "About 7 to 10 °C" },
      { product: "Onions (dry)", range: "0 to 2 °C" },
      { product: "Fresh meat, fish, dairy", range: "0 to 4 °C" },
      { product: "Frozen foods", range: "-18 °C or below" },
      { product: "Vaccines and many medicines", range: "2 to 8 °C" },
      { product: "Blood (whole blood, red cells)", range: "About 2 to 6 °C" },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
