export type CategorySlug =
  | "technology"
  | "food"
  | "environment"
  | "travel"
  | "culture"
  | "lifestyle";

export interface Category {
  name: string;
  slug: CategorySlug;
  description: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  image: string;
  date: string;
  readTime: string;
  category: string;
  categorySlug: CategorySlug;
  author: string;
  excerpt: string;
  tags: string[];
}

export const CATEGORIES: Category[] = [
  {
    name: "Technology",
    slug: "technology",
    description: "Exploring emerging innovations, digital culture, cybersecurity, and the ideas shaping tomorrow.",
  },
  {
    name: "Food",
    slug: "food",
    description: "Stories, global flavors, fresh ingredients, and culinary traditions from around the table.",
  },
  {
    name: "Environment",
    slug: "environment",
    description: "Clean energy, sustainable living, and small environmental shifts creating lasting impact.",
  },
  {
    name: "Travel",
    slug: "travel",
    description: "Journeys beyond the ordinary, new cities, weekend getaways, and perspectives from afar.",
  },
  {
    name: "Culture",
    slug: "culture",
    description: "Music, heritage, modern conversations, and thoughtful stories for curious readers.",
  },
  {
    name: "Lifestyle",
    slug: "lifestyle",
    description: "Simple habits, mindful routines, and fresh ideas for a more meaningful everyday life.",
  },
];

export const TRENDING_TAGS = [
  "Dining",
  "Cinema",
  "Adventure",
  "Web",
  "Heritage",
  "Nature",
  "Mountains",
  "AI",
  "Coding",
  "Baking",
  "Hotels",
  "Flavors",
  "Habits",
  "Recycling",
  "Cities",
];

const CATEGORY_TAGS: Record<CategorySlug, string[]> = {
  technology: ["AI", "Web", "Coding", "Digital", "Future"],
  food: ["Dining", "Baking", "Flavors", "Tradition", "Fresh"],
  environment: ["Nature", "Recycling", "Energy", "Climate", "Green"],
  travel: ["Adventure", "Mountains", "Hotels", "Cities", "Journeys"],
  culture: ["Cinema", "Heritage", "Music", "Stories", "Modern"],
  lifestyle: ["Habits", "Wellness", "Mindful", "Daily", "Living"],
};

const rawPosts: Array<{
  slug: string;
  title: string;
  image: string;
  date: string;
  readTime: string;
  category: string;
  categorySlug: CategorySlug;
}> = [
  {
    "slug": "a-new-perspective-on-weekend-getaways",
    "title": "A New Perspective on Weekend Getaways",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d8da3be81882a80169fa6_Frame%202147229790.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Travel",
    "categorySlug": "travel"
  },
  {
    "slug": "simple-habits-that-make-everyday-life-better",
    "title": "Simple Habits That Make Everyday Life Better",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d8dd7db03f56aa5b42f7b_Frame%202147229791.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Lifestyle",
    "categorySlug": "lifestyle"
  },
  {
    "slug": "small-environmental-changes-that-create-lasting-impact",
    "title": "Small Environmental Changes That Create Lasting Impact",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d8e9a561058ed9fb8015d_Frame%202147229792.webp",
    "date": "Apr 05, 2026",
    "readTime": "10 min read",
    "category": "Environment",
    "categorySlug": "environment"
  },
  {
    "slug": "the-ideas-making-everyday-life-more-interesting",
    "title": "The ideas making everyday life more interesting",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d86aa6e53465ab4141477_Frame%202147229746.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Environment",
    "categorySlug": "environment"
  },
  {
    "slug": "the-future-of-clean-and-renewable-energy",
    "title": "The future of clean and renewable energy",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d87dfa45dbc48bbd04f84_Frame%202147229754.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Environment",
    "categorySlug": "environment"
  },
  {
    "slug": "stories-flavors-and-traditions-from-around-the-table",
    "title": "Stories, flavors, and traditions from around the table",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d8909a312770ada251965_Frame%202147229761.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Environment",
    "categorySlug": "environment"
  },
  {
    "slug": "the-joy-of-exploring-new-cities-through-food-people-and-stories",
    "title": "The joy of exploring new cities through food, people, and stories",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d86d294abdf0126fe57a8_Frame%202147229747.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Travel",
    "categorySlug": "travel"
  },
  {
    "slug": "all-fresh-stories-connecting-people-ideas-and-cultures-together",
    "title": "All fresh stories connecting people, ideas, and cultures together",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d87b8fee92dc14c72c37f_Frame%202147229753.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Travel",
    "categorySlug": "travel"
  },
  {
    "slug": "how-travel-can-change-the-way-we-see-home",
    "title": "How travel can change the way we see home",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d888cff602d1dc5e57cc1_Frame%202147229759.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Travel",
    "categorySlug": "travel"
  },
  {
    "slug": "exploring-ideas-that-inspire-more-meaningful-everyday-life",
    "title": "Exploring ideas that inspire more meaningful everyday life",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d84839584f4bce8d922a8_Frame%202147229740.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Lifestyle",
    "categorySlug": "lifestyle"
  },
  {
    "slug": "understanding-the-trends-driving-tomorrows-digital-experiences",
    "title": "Understanding the trends driving tomorrow’s digital experiences",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d86703987a9b37fc5ca75_Frame%202147229745.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Lifestyle",
    "categorySlug": "lifestyle"
  },
  {
    "slug": "a-closer-look-at-the-world-worth-discovering",
    "title": "A closer look at the world worth discovering",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d87063987a9b37fc659f1_Frame%202147229749.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Lifestyle",
    "categorySlug": "lifestyle"
  },
  {
    "slug": "why-cybersecurity-matters-in-an-increasingly-connected-world",
    "title": "Why cybersecurity matters in an increasingly connected world",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d87251bd3eb3282d95e13_Frame%202147229750.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Technology",
    "categorySlug": "technology"
  },
  {
    "slug": "discover-something-worth-thinking-about-today",
    "title": "Discover something worth thinking about today",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d884876f0e1022c9247b5_Frame%202147229757.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Technology",
    "categorySlug": "technology"
  },
  {
    "slug": "how-technology-is-transforming-creative-industries",
    "title": "How Technology Is Transforming Creative Industries",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d8aaa03229cbc93c80bca_Frame%202147229773.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Technology",
    "categorySlug": "technology"
  },
  {
    "slug": "stories-from-journeys-that-take-us-beyond-the-ordinary",
    "title": "Stories from journeys that take us beyond the ordinary",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d8491f63bc99ffceb5217_Frame%202147229741.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Culture",
    "categorySlug": "culture"
  },
  {
    "slug": "stories-that-spark-new-perspectives-and-conversations",
    "title": "Stories that spark new perspectives and conversations",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d8867a7c0f53d09e62324_Frame%202147229758.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Culture",
    "categorySlug": "culture"
  },
  {
    "slug": "exploring-the-world-through-fresh-and-thoughtful-ideas",
    "title": "Exploring the world through fresh and thoughtful ideas",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d88df1bd3eb3282db5a3d_Frame%202147229760.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Culture",
    "categorySlug": "culture"
  },
  {
    "slug": "5-habits-that-can-improve-creative-thinking",
    "title": "5 habits that can improve creative thinking",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d860662236fe25ee2cba1_Frame%202147229748.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Food",
    "categorySlug": "food"
  },
  {
    "slug": "why-fresh-ingredients-make-all-the-difference",
    "title": "Why fresh ingredients make all the difference",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d8805a7c0f53d09e5badb_Frame%202147229755.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Food",
    "categorySlug": "food"
  },
  {
    "slug": "explore-the-people-new-ideas-and-moments-shaping-modern-culture",
    "title": "Explore the people, new ideas, and moments shaping modern culture",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d89c4a65ab682daf4ee6c_Frame%202147229766.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Food",
    "categorySlug": "food"
  },
  {
    "slug": "exploring-the-ideas-shaping-the-future-of-tech-world",
    "title": "Exploring the ideas shaping the future of tech world",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d834506c0ef7ae5f49d06_6a8d7fab90f57dde9116a78c_Frame%25202147229736.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Technology",
    "categorySlug": "technology"
  },
  {
    "slug": "the-latest-thinking-shaping-the-future-of-business",
    "title": "The latest thinking shaping the future of business",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d846cf63bc99ffceb3226_Frame%202147229739.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Travel",
    "categorySlug": "travel"
  },
  {
    "slug": "the-ideas-creating-a-sustainable-future-for-everyone",
    "title": "The ideas creating a sustainable future everyone",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d849f292ccc92114b39ed_Frame%202147229742.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Environment",
    "categorySlug": "environment"
  },
  {
    "slug": "fresh-stories-from-every-corner-of-modern-life",
    "title": "Fresh stories from every corner of modern life",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d862da312770ada223d89_Frame%202147229744.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Technology",
    "categorySlug": "technology"
  },
  {
    "slug": "discovering-new-tastes-culinary-ideas-food",
    "title": "Discovering new tastes, culinary ideas & food",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d875d9c4e0305f22c6cb0_Frame%202147229751.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Lifestyle",
    "categorySlug": "lifestyle"
  },
  {
    "slug": "perspectives-that-make-you-think-more-differently-every-day",
    "title": "Perspectives that make you think more differently every day",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d878d62ee0e705e63d890_Frame%202147229752.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Lifestyle",
    "categorySlug": "lifestyle"
  },
  {
    "slug": "whats-happening-beyond-the-featured-headlines-today",
    "title": "What’s happening beyond the featured headlines today",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d88224d5fb289ded11a75_Frame%202147229756.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Lifestyle",
    "categorySlug": "lifestyle"
  },
  {
    "slug": "thoughtful-stories-for-curious-modern-readers-everywhere",
    "title": "Thoughtful stories for curious modern readers everywhere",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d893591dd3832d50d3e42_Frame%202147229762.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Culture",
    "categorySlug": "culture"
  },
  {
    "slug": "discover-stories-beyond-the-everyday-headlines-and-noise",
    "title": "Discover stories beyond the everyday headlines and noise",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d895a3987a9b37fc8a0b0_Frame%202147229763.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Lifestyle",
    "categorySlug": "lifestyle"
  },
  {
    "slug": "the-stories-behind-todays-biggest-ideas-and-trends",
    "title": "The stories behind today’s biggest ideas and trends",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d897e0c0f2dfe929aaded_Frame%202147229764.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Travel",
    "categorySlug": "travel"
  },
  {
    "slug": "latest-ideas-stories-and-perspectives-currently-in-focus",
    "title": "Latest ideas, stories, and perspectives currently in focus",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d899bf63bc99ffcefd90f_Frame%202147229765.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Lifestyle",
    "categorySlug": "lifestyle"
  },
  {
    "slug": "the-growing-movement-toward-sustainable-living",
    "title": "The Growing Movement Toward Sustainable Living",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d89ecfee92dc14c74f124_Frame%202147229768.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Lifestyle",
    "categorySlug": "lifestyle"
  },
  {
    "slug": "ideas-and-inspiration-for-making-everyday-moments",
    "title": "Ideas and inspiration for making everyday moments",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d8a05561058ed9fb43116_Frame%202147229769.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Environment",
    "categorySlug": "environment"
  },
  {
    "slug": "simple-ways-to-create-a-more-meaningful-life",
    "title": "Simple Ways to Create a More Meaningful Life",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d8a3c76f0e1022c9424da_Frame%202147229770.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Lifestyle",
    "categorySlug": "lifestyle"
  },
  {
    "slug": "the-joy-of-getting-lost-in-a-new-place",
    "title": "The Joy of Getting Lost in a New Place",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d8a5a3e587379b2f7b8ff_Frame%202147229771.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Travel",
    "categorySlug": "travel"
  },
  {
    "slug": "how-music-connects-people-across-generations",
    "title": "How Music Connects People Across Generations",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d8a874d5fb289ded3867a_Frame%202147229772.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Culture",
    "categorySlug": "culture"
  },
  {
    "slug": "understanding-the-impact-of-everyday-choices",
    "title": "Understanding the Impact of Everyday Choices",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d8acadb03f56aa5b19362_Frame%202147229774.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Environment",
    "categorySlug": "environment"
  },
  {
    "slug": "the-growing-influence-of-global-flavors-on-modern-cuisine",
    "title": "The growing influence of global flavors on modern cuisine",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d8b0b62ee0e705e67170e_Frame%202147229775.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Food",
    "categorySlug": "food"
  },
  {
    "slug": "discover-how-every-emerging-technology-is-changing",
    "title": "Discover how every emerging technology is changing",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d8b3d4d5fb289ded3fe72_Frame%202147229776.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Culture",
    "categorySlug": "culture"
  },
  {
    "slug": "how-environmental-awareness-is-changing-modern-communities",
    "title": "How environmental awareness is changing modern communities",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d8b65613a9d9fe3c6161d_Frame%202147229777.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Environment",
    "categorySlug": "environment"
  },
  {
    "slug": "why-cultural-heritage-still-matters-today",
    "title": "Why Cultural Heritage Still Matters Today",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d8ba64d5fb289ded47caa_Frame%202147229778.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Culture",
    "categorySlug": "culture"
  },
  {
    "slug": "how-travel-helps-us-see-familiar-things-from-a-different-side",
    "title": "How travel helps us see familiar things from a different side",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d8bcb3987a9b37fcacf73_Frame%202147229779.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Lifestyle",
    "categorySlug": "lifestyle"
  },
  {
    "slug": "exploring-a-more-thoughtful-approach-to-modern-living",
    "title": "Exploring a more thoughtful approach to modern living",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d8be581c75dc61c441fd8_Frame%202147229780.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Lifestyle",
    "categorySlug": "lifestyle"
  },
  {
    "slug": "how-emerging-technology-is-shaping-the-future",
    "title": "How emerging technology is shaping the future",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d8c209584f4bce8e072b1_Frame%202147229781.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Lifestyle",
    "categorySlug": "lifestyle"
  },
  {
    "slug": "rethinking-the-way-we-consume-everyday-products",
    "title": "Rethinking the Way We Consume Everyday Products",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d8c3da74f509e0c4e2358_Frame%202147229782.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Environment",
    "categorySlug": "environment"
  },
  {
    "slug": "explore-the-people-ideas-and-moments-shaping-modern-culture",
    "title": "Explore the people, ideas, and moments shaping modern culture",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d8c628a3192363936658f_Frame%202147229783.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Culture",
    "categorySlug": "culture"
  },
  {
    "slug": "why-digital-privacy-matters-more-than-ever",
    "title": "Why digital privacy matters more than ever",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d8c85561058ed9fb623d2_Frame%202147229784.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Technology",
    "categorySlug": "technology"
  },
  {
    "slug": "a-closer-look-at-the-traditions-dishes-and-people-behind-table",
    "title": "A closer look at the traditions, dishes, and people behind table",
    "image": "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02904/6a8d8ca981c75dc61c44d3b6_Frame%202147229785.webp",
    "date": "Aug 23, 2026",
    "readTime": "10 min read",
    "category": "Culture",
    "categorySlug": "culture"
  }
];

export const BLOG_POSTS: BlogPost[] = rawPosts.map((p) => ({
  ...p,
  author: "Jesica Jasmine",
  excerpt:
    "Discover thoughtful perspectives, practical insights, and inspiring stories crafted for curious modern readers exploring the ideas shaping our world today.",
  tags: CATEGORY_TAGS[p.categorySlug] || ["Stories", "Ideas", "Modern"],
}));

export const TRENDING_SLUGS: string[] = [
  "exploring-the-ideas-shaping-the-future-of-tech-world",
  "the-latest-thinking-shaping-the-future-of-business",
  "exploring-ideas-that-inspire-more-meaningful-everyday-life",
  "stories-from-journeys-that-take-us-beyond-the-ordinary",
  "the-ideas-creating-a-sustainable-future-for-everyone",
  "5-habits-that-can-improve-creative-thinking",
  "fresh-stories-from-every-corner-of-modern-life",
  "understanding-the-trends-driving-tomorrows-digital-experiences",
  "the-ideas-making-everyday-life-more-interesting",
  "the-joy-of-exploring-new-cities-through-food-people-and-stories",
  "a-closer-look-at-the-world-worth-discovering",
  "why-cybersecurity-matters-in-an-increasingly-connected-world",
  "discovering-new-tastes-culinary-ideas-food",
  "perspectives-that-make-you-think-more-differently-every-day",
  "all-fresh-stories-connecting-people-ideas-and-cultures-together"
];

export const RECENT_LEFT_TOP_SLUG = "the-joy-of-exploring-new-cities-through-food-people-and-stories";
export const RECENT_LEFT_BOTTOM_SLUGS: string[] = [
  "the-future-of-clean-and-renewable-energy",
  "why-fresh-ingredients-make-all-the-difference"
];
export const RECENT_MIDDLE_SLUG = "why-cybersecurity-matters-in-an-increasingly-connected-world";
export const RECENT_RIGHT_SLUGS: string[] = [
  "whats-happening-beyond-the-featured-headlines-today",
  "discover-something-worth-thinking-about-today",
  "stories-that-spark-new-perspectives-and-conversations",
  "how-travel-can-change-the-way-we-see-home",
  "exploring-the-world-through-fresh-and-thoughtful-ideas"
];

export const STORIES_WORTH_READING_SLUGS: string[] = [
  "stories-flavors-and-traditions-from-around-the-table",
  "thoughtful-stories-for-curious-modern-readers-everywhere",
  "discover-stories-beyond-the-everyday-headlines-and-noise"
];

export const NEWSLETTER_MARQUEE_SLUGS: string[] = [
  "exploring-the-world-through-fresh-and-thoughtful-ideas",
  "stories-flavors-and-traditions-from-around-the-table",
  "thoughtful-stories-for-curious-modern-readers-everywhere",
  "discover-stories-beyond-the-everyday-headlines-and-noise",
  "the-stories-behind-todays-biggest-ideas-and-trends",
  "latest-ideas-stories-and-perspectives-currently-in-focus",
  "explore-the-people-new-ideas-and-moments-shaping-modern-culture",
  "the-growing-movement-toward-sustainable-living"
];

export const LATEST_ARTICLE_SLUGS: string[] = [
  "latest-ideas-stories-and-perspectives-currently-in-focus",
  "explore-the-people-new-ideas-and-moments-shaping-modern-culture",
  "the-growing-movement-toward-sustainable-living",
  "ideas-and-inspiration-for-making-everyday-moments",
  "simple-ways-to-create-a-more-meaningful-life",
  "the-joy-of-getting-lost-in-a-new-place",
  "how-music-connects-people-across-generations",
  "how-technology-is-transforming-creative-industries",
  "understanding-the-impact-of-everyday-choices",
  "the-growing-influence-of-global-flavors-on-modern-cuisine",
  "discover-how-every-emerging-technology-is-changing",
  "how-environmental-awareness-is-changing-modern-communities"
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getPostsBySlugs(slugs: string[]): BlogPost[] {
  return slugs
    .map((slug) => getPostBySlug(slug))
    .filter((p): p is BlogPost => Boolean(p));
}

export function getPostsByCategory(categorySlug: string): BlogPost[] {
  return BLOG_POSTS.filter((p) => p.categorySlug === categorySlug.toLowerCase());
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug.toLowerCase());
}

export const ASSETS = {
  logo: "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02902/6a8da49a9f062cafdcc25f52_demsta-logo.svg",
  calendarIcon: "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02902/6a8de6c8e051b247aa36900d_calendar-todo-line.svg",
  clockIcon: "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02902/6a8de1703f4c567f5c48c956_time-line.svg",
  btnArrowWhite: "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02902/6a8dd8866341216d67d2947a_Btn%20Arrow%20White.svg",
  blackRightArrow: "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02902/6a88131ad9db4dbf1fd02932_black-right-arrow.svg",
  newsletterBg: "https://cdn.prod.website-files.com/6a88131ad9db4dbf1fd02902/6a9f037663c7dbee8de17e7f_Frame%202147230325.avif",
};
