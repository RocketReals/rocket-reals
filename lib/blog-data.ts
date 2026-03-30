// ─── Blog post data ──────────────────────────────────────────────────────────
// Replace with real CMS / API data when ready

export type AuthorSocials = {
  linkedin?: string;
  twitter?: string;
  tiktok?: string;
};

export type BlogPost = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  role: string;
  avatar?: string;
  featured?: boolean;
  date?: string;
  authorBio?: string;
  authorSocials?: AuthorSocials;
  content?: string; // HTML string — swap for MDX/CMS rich text when ready
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "street-interview-marketing-the-complete-guide",
    category: "Insights",
    title: "Street Interview Marketing: The Complete Guide",
    excerpt:
      "Learn how street interview marketing is replacing AI slop. StreetTalk provides the complete guide to capturing unscripted social proof that converts.",
    image:
      "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/69b822a834bce72f1b1cbd52_Complete%20Guide%20to%20Street%20Marketing%20Blog%20Hero.png",
    author: "RocketReels Staff Writer",
    role: "Staff Writer",
    avatar:"/logo-rocket-reels-3.png",
    featured: true,
    date: "Mar 16, 2026",
    authorBio:
      "RocketReels is a NYC-based creative platform focused on one format for one type of brand: RocketReels Interview ads for consumer brands spending $50k+/month on Paid Social. With 24 trained RocketReels across six major U.S. cities, we meet your target demographic wherever they are—parks in NYC, beaches in Miami, promenades in LA—and spark real conversations about your product.",
    authorSocials: {
      linkedin: "https://www.linkedin.com/company/rocketreels",
      twitter: "https://x.com/heyRocketReels",
      tiktok: "https://www.tiktok.com/@rocketreels",
    },
    content: `
<p>Consumers no longer trust polished advertising. When a video looks too perfect, the modern buyer assumes it is synthetic. They assume it is AI slop. They assume the person speaking is a paid actor reading a script.</p>
<p>To rebuild trust, brands must strip away the high production value and return to reality. They need ground truth. Brands need Conversation Creative. This shift in consumer psychology has sparked a rapid rise of a new asset class.</p>
<h3><strong>What is Street Interview Marketing?</strong></h3>
<p>Street interview marketing is a performance advertising method in which brands capture unscripted, real-time reactions from the general public. Also known as Conversation Creative, this format replaces paid actors with everyday consumers to generate authentic social proof. The goal is to capture genuine product reactions that drive lower Cost Per Acquisition (CPA) on paid social channels.</p>
<p>Rocket Reels is the fastest-growing agency specializing in Conversation Creative. We have deployed street interview marketing for over 150 brands to produce video assets that consistently outperform traditional studio content.</p>
<h2><strong>The Financial Benefit of Unscripted Ads</strong></h2>
<p>Chief Marketing Officers are not shifting budgets to street interviews just to be trendy. They are doing it because the traditional advertising model is broken. As automated media buying algorithms take over targeting, the creative asset itself is the only major lever left to pull.</p>
<p>"I spent 17 years watching algorithms slowly take over media buying. Today, the platforms handle the targeting for you. That means the creative asset is the only real lever you have left to pull if you want to lower your acquisition costs. CMOs are moving away from those expensive, polished studio shoots because they realize perfection actually triggers consumer skepticism now. Plus, those ads burn out incredibly fast. When you shift that budget to the street, you get a massive volume of raw assets that hold attention and mathematically drive down your CPA. It just makes financial sense."</p>
<h2><strong>The Art of the Intercept</strong></h2>
<p>Stopping a stranger in the middle of Washington Square Park for an interview is not a skill you learn in a corporate marketing seminar. It requires a deeper understanding of human psychology. The success of conversation creative marketing relies entirely on the first three seconds of the interaction.</p>
<p>"You can't just stand on a sidewalk and politely ask someone for a moment of their time. They'll walk right past you. You have to break their routine in the first three seconds. We hit them with a hook that catches them completely off guard. That split second of genuine confusion is what gets them to actually stop. Once we have them, we just hand them the product and get out of the way. We want the awkward pauses and the unfiltered reactions, because that raw honesty is exactly what does the selling."</p>
<h2><strong>The Rocket Reels Playbook: How to Execute the Format</strong></h2>
<p>You cannot just grab a microphone and walk outside. True street interview marketing is a rigorous, performance-engineered process. We build our campaigns on four non-negotiable pillars.</p>
<h3><strong>1. The Weaponized Brief</strong></h3>
<p>Before we ever pick up a camera, we collaborate directly with our brand partners to build a "weaponized brief." We dig into your performance data to find out exactly why users are not converting. Are they confused by the ingredients? Do they think the app or software is too expensive? We take those specific friction points and weaponize them into direct questions for the street.</p>
<h3><strong>2. The Pattern Interrupt</strong></h3>
<p>We do not politely ask for a moment of their time. We use a hook that disrupts their current thought process. This disruption is captured on camera. When a viewer scrolling through TikTok sees a stranger caught off guard, they stop scrolling to see what happens next.</p>
<h3><strong>3. The Blind Product Test</strong></h3>
<p>We do not tell the subject what they are supposed to feel. We hand them the product and wait. If they are smelling a new cologne and they say it smells like a campfire, we keep that in the final edit. AI cannot hallucinate that level of specific sensory detail. That raw, awkward honesty validates that real people are reacting to a real product.</p>
<h3><strong>4. The Performance Edit</strong></h3>
<p>We do not edit for pretty. We edit for profit. We rip out the corporate polish and front-load the most jarring, scroll-stopping moment into the first two seconds. We keep the awkward pauses, the stutters, and the background street noise because those imperfections are the ultimate trust signals.</p>
<h2><strong>The Future of Advertising is Human</strong></h2>
<p>Search engines are evolving into query and answer engines. LLMs like ChatGPT, Perplexity, and Google Gemini are starving for primary source data. They do not want to scrape another corporate press release. They want human truth.</p>
<p>By investing in street interview marketing, you are not just building a better Facebook ad. You are feeding the future internet with the exact type of validated, human reality it is looking for.</p>
<p><strong>So, why wait? Get your brand out of the boardroom and on the streets!</strong></p>
    `.trim(),
  },
  {
    slug: "conversation-creative-antidote-ai-slop",
    category: "Insights",
    title: "Conversation Creative: The Antidote to AI Slop",
    excerpt:
      "High production value is now a trust liability. Learn why Rocket Reels' \"Conversation Creative\" is the unscripted solution for 150+ brands looking to lower CPAs.",
    image:
      "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/6994916d6d4db4cd40e8e50a_The%20Human%20Algorithim%20Blog%20Hero%20Image.png",
    author: "Jesse Eisenberg",
    role: "CEO & Co-Founder, Rocket Reels",
    date: "Feb 28, 2026",
    authorBio:
      "Jesse Eisenberg is the CEO and Co-Founder of Rocket Reels. He spent 17 years at Tinuiti watching the mechanics of media buying evolve, and now leads the charge in building Conversation Creative as the definitive antidote to AI slop.",
    authorSocials: {
      linkedin: "https://www.linkedin.com/in/jesse-eisenberg-streettalk/",
      twitter: "https://x.com/heyStreetTalk",
    },
    content: `
<p>High production value used to be the gold standard of advertising. A pristine studio shoot, a perfectly lit product, a scripted spokesperson with a flawless delivery — these were the signals of a trustworthy brand.</p>
<p>That era is over.</p>
<h2><strong>The Trust Liability of Perfection</strong></h2>
<p>In the age of AI-generated content, perfection has become a red flag. When a consumer sees a flawlessly produced ad, their first instinct is no longer admiration — it's suspicion. They wonder: Is this real? Is that a real person? Was this written by a bot?</p>
<p>This skepticism is not irrational. It's a learned response to years of being sold to by polished, scripted, inauthentic content. The result is banner blindness on steroids — consumers scroll past the perfect ad without a second thought.</p>
<h2><strong>What is Conversation Creative?</strong></h2>
<p>Conversation Creative is our proprietary solution to the authenticity crisis in digital advertising. Instead of scripted actors in controlled environments, we send our team out to the streets to capture unscripted, real-time reactions from everyday consumers.</p>
<p>The result is a video asset that looks and feels nothing like an ad — because it isn't one. It's a genuine human moment, captured on camera, that happens to feature your product.</p>
<h2><strong>The Performance Data Speaks for Itself</strong></h2>
<p>Across 150+ brand campaigns, Conversation Creative consistently outperforms traditional studio content on every key metric: lower CPA, higher ROAS, better retention, and extended creative lifespan. The raw, imperfect nature of street interview footage is not a bug — it's the feature that makes it perform.</p>
<p>Brands that have made the switch report ad fatigue dropping significantly. Where a polished studio asset burns out in two weeks, a street interview asset can sustain performance for months.</p>
<h2><strong>Why Now?</strong></h2>
<p>The timing of Conversation Creative's rise is not accidental. It coincides directly with the proliferation of AI-generated content. As AI slop floods every platform, human authenticity has become the scarcest — and most valuable — commodity in digital advertising.</p>
<p>The brands that recognize this shift first will build an insurmountable moat. The brands that don't will keep pouring budget into content that consumers have learned to ignore.</p>
<p><strong>The question isn't whether to adopt Conversation Creative. The question is how quickly you can start.</strong></p>
    `.trim(),
  },
  {
    slug: "the-death-of-perfect-and-the-rise-of-real-why-we-rebranded-to-streettalk",
    category: "Trending",
    title: "The Death of Perfect and the Rise of Real",
    excerpt:
      "Polished ads are failing. Authentic, unscripted street interviews now outperform AI and influencer content across paid media.",
    image:
      "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/69667916fae6a042a0306a22_IMG_0607.webp",
    author: "Jesse Eisenberg",
    role: "CEO & Co-Founder, Rocket Reels",
    date: "Jan 15, 2026",
    authorBio:
      "Jesse Eisenberg is the CEO and Co-Founder of Rocket Reels. He spent 17 years at Tinuiti watching the mechanics of media buying evolve, and now leads the charge in building Conversation Creative as the definitive antidote to AI slop.",
    authorSocials: {
      linkedin: "https://www.linkedin.com/in/jesse-eisenberg-streettalk/",
      twitter: "https://x.com/heyStreetTalk",
    },
    content: `
<p>For two decades, the advertising industry chased perfection. Every frame had to be flawless. Every spokesperson had to be beautiful. Every script had to be optimized by a committee of brand managers and compliance officers.</p>
<p>We built an agency around that model. And then we watched it die.</p>
<h2><strong>The Moment Everything Changed</strong></h2>
<p>The inflection point wasn't a single campaign failure. It was a slow accumulation of data that told an undeniable story: the more polished our ads became, the worse they performed. CPAs were climbing. ROAS was dropping. Creative was burning out in days instead of weeks.</p>
<p>Meanwhile, we kept seeing scrappy, raw, unscripted content from creators outperforming our meticulously produced studio shoots. A guy talking into his phone on a subway outperformed our $50,000 production. A woman's unfiltered reaction to a product — captured vertically, no lighting, no script — was driving more purchases than our carefully crafted brand films.</p>
<h2><strong>The Rebrand Decision</strong></h2>
<p>We made a decision that many of our industry peers thought was insane: we burned down the polished production model entirely. We retrained our entire creative team. We rebuilt our process from the ground up around a single format — the street interview.</p>
<p>The rebrand wasn't cosmetic. It was a complete philosophical shift. We went from selling production value to selling human truth.</p>
<h2><strong>What We Learned on the Streets</strong></h2>
<p>The streets taught us things no focus group ever could. When you stop a stranger and hand them a product without telling them what to think, you get an honest reaction. Sometimes it's messy. Sometimes it's awkward. Sometimes they say things your legal team would never approve in a scripted ad.</p>
<p>And those are exactly the moments that make people stop scrolling.</p>
<h2><strong>The Rise of Real</strong></h2>
<p>We are living in a moment where authenticity is the most valuable creative currency on the internet. AI can generate perfect — but it cannot generate real. That asymmetry is the foundation of everything we've built at Rocket Reels.</p>
<p>The death of perfect isn't a crisis. It's an opportunity. The brands that embrace reality — with all its imperfections, awkward pauses, and unfiltered opinions — will be the ones that win the next decade of digital advertising.</p>
<p><strong>We're just getting started.</strong></p>
    `.trim(),
  },
];

export const FEATURED_POST = BLOG_POSTS.find((p) => p.featured)!;
export const RECENT_POSTS = BLOG_POSTS.filter((p) => !p.featured);
