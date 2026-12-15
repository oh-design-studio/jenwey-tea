export interface JournalArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface JournalPost {
  id: string;
  author: string;
  date: string;
  updatedLabel: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  views: number;
  comments: number;
  leadParagraphs: string[];
  sections: JournalArticleSection[];
}

export const JOURNAL_POSTS: JournalPost[] = [
  {
    id: "tea-adornments-are-a-thing",
    author: "jenweytea",
    date: "Oct 18",
    updatedLabel: "Updated: Oct 18",
    readTime: "2 min read",
    title: "Tea Adornments Are a Thing",
    excerpt:
      "We take luxury, beauty, and tea very seriously! And in doing so, I have designed a line of Tea Adornments I cannot wait for you to experience at our favorite hotels.",
    image: "/images/journal/tea-adornments.webp",
    imageAlt: "Tea Adornments on a luxury gold tray by Jenwey Tea Co.",
    views: 42,
    comments: 0,
    leadParagraphs: [
      "Tea service in five-star hospitality has always been about more than what rests inside the porcelain cup—it is about theatre, proportion, and quiet sensory surprise.",
      "This season, we introduced our signature line of edible Tea Adornments designed to sit gracefully alongside afternoon tea trays, private dining courses, and lounge rituals.",
    ],
    sections: [
      {
        heading: "Why Adornments Transform the Ritual",
        paragraphs: [
          "A single visual accent—pressed botanicals, crystallized citrus, or micro-layered confections—signals intention before the first sip is even taken.",
          "Rather than overwhelming delicate single-origin infusions, each adornment is balanced to complement floral whites, bright greens, and velvety spiced blacks.",
        ],
      },
      {
        heading: "Designed for Luxury Tables & Lounges",
        paragraphs: [
          "Every piece is arranged for effortless plating by pastry and sommelier teams, turning an afternoon pot of tea into an unforgettable table centerpiece.",
          "Experience the collection at our partner hotels or bring the same elevated presentation to private tastings at home.",
        ],
      },
    ],
  },
  {
    id: "now-offered-at-gurneys-montauk",
    author: "jenweytea",
    date: "Sep 29",
    updatedLabel: "Updated: Sep 29",
    readTime: "3 min read",
    title: "Now Offered at Gurney's Montauk",
    excerpt:
      "Where luxury meets seaside beaches and New England's most memorable evenings. We are beyond excited to share our bespoke resort and spa tea program.",
    image: "/images/journal/gurneys-montauk.webp",
    imageAlt: "Gurney's Montauk luxury tea program presentation",
    views: 58,
    comments: 2,
    leadParagraphs: [
      "Few coastal destinations capture timeless New England elegance quite like Montauk—where ocean air meets unhurried evenings.",
      "We are honored to bring Jenwey's curated whole-leaf blends and zero-proof botanical tea infusions to guests across dining tables, cabanas, and restorative spa suites.",
    ],
    sections: [
      {
        heading: "From Sunrise Infusions to Sunset Cocktails",
        paragraphs: [
          "Morning menus highlight luminous single-garden harvests and restorative herbal infusions crafted for oceanfront terraces.",
          "As evening arrives, chilled ruby botanicals and steeped tea reductions anchor signature cocktails behind the bar.",
        ],
      },
      {
        heading: "A Shared Standard of Hospitality",
        paragraphs: [
          "Every hospitality partnership begins at our blending table—tailoring flavor profiles, glassware rituals, and staff training to mirror the resort's exact character.",
        ],
      },
    ],
  },
  {
    id: "blessed-pure-and-direct",
    author: "jenweytea",
    date: "Sep 14",
    updatedLabel: "Updated: Sep 14",
    readTime: "2 min read",
    title: "Blessed Pure & Direct",
    excerpt:
      "Have you ever ordered tea that was blessed with your life in mind? One of our favorite monks visits our production facility to bless our tea inventory with wishes for love and prosperity.",
    image: "/images/journal/blessed-pure-direct.webp",
    imageAlt: "Blessed Pure and Direct tea in a luxury setting",
    views: 64,
    comments: 1,
    leadParagraphs: [
      "Every harvest begins long before leaves enter a tin—with patience in the soil, reverence among growers, and mindfulness in how each batch is prepared.",
      "For our Blessed Pure & Direct series, tradition continues inside our atelier with a quiet seasonal blessing dedicated to calm, warmth, and generosity.",
    ],
    sections: [
      {
        heading: "Single-Origin Purity, Unhurried Craft",
        paragraphs: [
          "Sourced directly from partner estates, these leaves are left unblended and free of artificial essences so their natural terroir shines cleanly in the cup.",
          "Whether steeped alone in the morning or shared across a quiet table with guests, the cup carries clarity and poise.",
        ],
      },
      {
        heading: "Crafted for Mindful Daily Rituals",
        paragraphs: [
          "Pair with minimal sweeteners or delicate handmade confections to let the clean aromatics linger smoothly on the palate.",
        ],
      },
    ],
  },
  {
    id: "the-art-of-hotel-tea-service",
    author: "jenweytea",
    date: "Aug 26",
    updatedLabel: "Updated: Aug 26",
    readTime: "4 min read",
    title: "The Art of Five-Star Tea Service",
    excerpt:
      "From in-room ritual trays to poolside botanical infusions, discover how leading luxury resorts transform tea service into a signature guest memory.",
    image: "/images/tea-lifestyle.webp",
    imageAlt: "Jenwey Tea Co. hotel tea table presentation",
    views: 39,
    comments: 0,
    leadParagraphs: [
      "Today's luxury travelers remember details: the aroma when a lid is lifted, the weight of a vessel, and the sense that a menu was curated thoughtfully rather than pulled from a catalog.",
      "Across suites, spas, and fine dining rooms, elevated tea service has quietly become one of hospitality's most distinctive touchpoints.",
    ],
    sections: [
      {
        heading: "Designing Across Every Touchpoint",
        paragraphs: [
          "In-room amenities set the tone upon check-in, while lobby lounges and dining rooms extend that narrative through tableside steeping and food pairings.",
        ],
      },
    ],
  },
  {
    id: "botanical-cocktails-and-tea-cakes",
    author: "jenweytea",
    date: "Aug 09",
    updatedLabel: "Updated: Aug 09",
    readTime: "3 min read",
    title: "Steeped Cocktails & Hand-Made Tea Cakes",
    excerpt:
      "Our farmers craft pressed tea cakes designed to preserve vibrant aromatics—whether brewed in porcelain teapots or infused behind the bar.",
    image: "/images/tea-cakes-lifestyle.webp",
    imageAlt: "Hand-made tea cakes and botanical cocktails",
    views: 51,
    comments: 0,
    leadParagraphs: [
      "Pressed tea cakes age gracefully, locking in complex aromatics that evolve with every steep.",
      "Behind the bar, those same concentrated infusions bring dry structure and jewel-toned color to seasonal aperitifs and zero-proof pours.",
    ],
    sections: [
      {
        heading: "From Porcelain Teapot to Mixing Glass",
        paragraphs: [
          "By cold-steeping whole botanical leaves overnight, bartenders capture bright hibiscus, bergamot, and dark berry notes without harsh bitterness.",
        ],
      },
    ],
  },
  {
    id: "autumn-reserve-spices",
    author: "jenweytea",
    date: "Jul 22",
    updatedLabel: "Updated: Jul 22",
    readTime: "2 min read",
    title: "Cloves, Cinnamon & Luxe Fall Blends",
    excerpt:
      "A look inside our seasonal blending table as warm ginger, Ceylon cinnamon, and whole cloves come together for crisp autumn afternoons.",
    image: "/images/luxe-fall-tea.webp",
    imageAlt: "Jenwey Luxe Fall Teas loose leaf blend",
    views: 47,
    comments: 0,
    leadParagraphs: [
      "As evenings cool, our blending table shifts toward deeper spices, toasted roots, and rich black-tea bases.",
      "Each whole clove, cracked cardamom pod, and ribbon of dried citrus peel is measured to perfume the room as soon as hot water meets leaf.",
    ],
    sections: [
      {
        heading: "Pairing Autumn Spices at the Table",
        paragraphs: [
          "Serve alongside dark cacao confections or spiced shortbread for an effortless afternoon gathering.",
        ],
      },
    ],
  },
  {
    id: "botanical-orchids-and-couture-blending",
    author: "jenweytea",
    date: "Jul 04",
    updatedLabel: "Updated: Jul 04",
    readTime: "3 min read",
    title: "Steeped Opulence: Inside the Atelier",
    excerpt:
      "Every Jenwey blend begins with whole-leaf harvests and real botanicals—expertly layered for clarity, aroma, and unhurried elegance.",
    image: "/images/luxury-orchid-tea.webp",
    imageAlt: "Luxury loose leaf tea with orchids",
    views: 73,
    comments: 3,
    leadParagraphs: [
      "Couture blending is an exercise in restraint. We start with intact, high-grown leaves and layer real petals, fruits, and aromatic spices one note at a time.",
      "The result is a cup that tastes as luminous and pure as its dry-leaf fragrance.",
    ],
    sections: [
      {
        heading: "Whole Ingredients, Zero Shortcuts",
        paragraphs: [
          "Small-batch blending preserves essential oils and color, ensuring every steep unfolds smoothly from first pour to finish.",
        ],
      },
    ],
  },
];

export function getJournalPostBySlug(slug: string): JournalPost | undefined {
  return JOURNAL_POSTS.find((post) => post.id === slug);
}

export function getRecentJournalPosts(
  excludeSlug: string,
  count = 3
): JournalPost[] {
  return JOURNAL_POSTS.filter((post) => post.id !== excludeSlug).slice(
    0,
    count
  );
}
