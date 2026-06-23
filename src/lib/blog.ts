export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Dental Care" | "Aesthetic" | "Kids" | "Clinic News";
  author: string;
  date: string;
  readTime: string;
  emoji: string;
  gradient: [string, string];
  /** Real header image (Unsplash, served via next/image). */
  image: string;
  /** Article body as structured content blocks. */
  content: { type: "p" | "h2" | "ul" | "tip"; text?: string; items?: string[] }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "teeth-whitening-complete-guide",
    title: "Teeth Whitening in Lahore: The Complete 2026 Guide",
    excerpt:
      "Everything you need to know about professional teeth whitening — how it works, what it costs, and how to make results last.",
    category: "Dental Care",
    author: "Dr. Ayesha Khan",
    date: "June 18, 2026",
    readTime: "6 min read",
    emoji: "✨",
    gradient: ["#fef9c3", "#fde68a"],
    image:
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=80",
    content: [
      { type: "p", text: "A bright, white smile is one of the most powerful confidence boosters there is. But with shelves full of whitening toothpastes, strips and home kits, it's hard to know what actually works. In this guide we break down professional teeth whitening — how it works at Smile District, what it costs in Lahore, and how to keep your results for years." },
      { type: "h2", text: "Why professional whitening beats home kits" },
      { type: "p", text: "Over-the-counter kits contain low concentrations of whitening gel (usually 3–6% hydrogen peroxide) and loose, one-size-fits-all trays. Professional in-clinic whitening uses concentrated, clinic-grade gel (15–25%) applied precisely to your teeth while protecting your gums." },
      { type: "ul", items: ["Up to 8 shades brighter in a single 60-minute session", "Gums and sensitive areas are protected throughout", "Even, controlled whitening — no patchy results", "Desensitising agents minimise post-treatment sensitivity"] },
      { type: "h2", text: "What does teeth whitening cost in Lahore?" },
      { type: "p", text: "At Smile District, professional in-clinic whitening starts at ₨12,000. The exact cost depends on the severity of staining and whether you add a take-home maintenance kit. Compared to the cost of veneers, whitening is the most affordable way to dramatically refresh your smile." },
      { type: "tip", text: "Whitening only works on natural enamel. Crowns, fillings and veneers won't change shade — so we recommend whitening first, then matching any restorations to your new colour." },
      { type: "h2", text: "How to make your results last" },
      { type: "ul", items: ["Avoid coffee, tea, cola and red wine for 48 hours after treatment", "Rinse with water after staining foods and drinks", "Brush twice daily with a whitening-friendly toothpaste", "Book a top-up session every 12–18 months", "Avoid smoking and tobacco completely"] },
      { type: "p", text: "Ready for a brighter smile? Message us on WhatsApp and we'll answer your questions and book your whitening session." },
    ],
  },
  {
    slug: "root-canal-myths-debunked",
    title: "5 Root Canal Myths Debunked (It Doesn't Have to Hurt)",
    excerpt:
      "Root canals have an unfair reputation. Modern endodontics is fast, painless and often saves your natural tooth.",
    category: "Dental Care",
    author: "Dr. Omar Raza",
    date: "June 10, 2026",
    readTime: "5 min read",
    emoji: "🦷",
    gradient: ["#ccfbef", "#99f6e0"],
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=80",
    content: [
      { type: "p", text: "If there's one dental treatment wrapped in fear and myth, it's the root canal. But the reality in 2026 is very different from the horror stories of decades past. Modern root canal treatment is precise, comfortable and — for most patients — completely painless." },
      { type: "h2", text: "Myth 1: Root canals are painful" },
      { type: "p", text: "This is the big one. With modern local anaesthesia and rotary endodontic instruments, a root canal feels no different to a routine filling. In fact, most patients come in with severe toothache and leave feeling immediate relief." },
      { type: "h2", text: "Myth 2: It's better to just pull the tooth" },
      { type: "p", text: "Whenever possible, saving your natural tooth is always the better choice. A root canal preserves your tooth root, maintains your bite and bone, and avoids the much higher cost of an implant or bridge." },
      { type: "ul", items: ["Natural teeth are stronger than any replacement", "Keeps your jawbone healthy and intact", "Often more affordable than extraction + implant", "Treatment is frequently completed in a single sitting"] },
      { type: "h2", text: "Myth 3: Root canals cause illness" },
      { type: "p", text: "This long-debunked claim from a 1920s study has been thoroughly discredited by decades of research. Root canals are a safe, routine procedure performed millions of times worldwide every year." },
      { type: "tip", text: "If you have lingering tooth pain, sensitivity to hot and cold, or swelling — don't wait. Early treatment is simpler, faster and more comfortable." },
      { type: "p", text: "Worried you might need a root canal? Send us a message and we'll arrange a consultation with Dr. Omar, our endodontist." },
    ],
  },
  {
    slug: "skincare-routine-aesthetic-treatments",
    title: "How to Complement Aesthetic Treatments With Daily Skincare",
    excerpt:
      "Professional treatments work best when supported by a smart, consistent daily routine. Here's our framework.",
    category: "Aesthetic",
    author: "Dr. Sana Malik",
    date: "June 2, 2026",
    readTime: "7 min read",
    emoji: "💧",
    gradient: ["#fdf2f8", "#fce7f3"],
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80",
    content: [
      { type: "p", text: "Professional aesthetic treatments — HydraFacials, peels, PRP — deliver dramatic results. But they're magnified many times over by a consistent, evidence-based daily skincare routine. Here's the simple framework we recommend to every patient." },
      { type: "h2", text: "The four-step daily minimum" },
      { type: "ul", items: ["Gentle cleanser (morning and night) — never harsh or stripping", "Vitamin C serum in the morning — protects against environmental damage", "Moisturiser suited to your skin type — hydration is non-negotiable", "SPF 50+ every single morning — the single most effective anti-ageing step"] },
      { type: "h2", text: "Treatments that supercharge your routine" },
      { type: "p", text: "Think of daily skincare as your foundation and in-clinic treatments as accelerators. A monthly HydraFacial deeply cleanses and hydrates what your daily routine maintains. Quarterly peels resurface texture that serums can't reach. And PRP stimulates collagen from within." },
      { type: "tip", text: "More products does not equal better skin. A simple, consistent routine almost always outperforms a complicated one — and it's easier to stick to." },
      { type: "h2", text: "Sunscreen — the non-negotiable" },
      { type: "p", text: "Up to 80% of visible skin ageing is caused by UV exposure. If you do nothing else, wear broad-spectrum SPF 50+ every morning, 365 days a year. It's also essential after any aesthetic treatment to protect your investment." },
      { type: "p", text: "Want a personalised skin plan? Book a consultation and we'll design a routine and treatment schedule around your goals." },
    ],
  },
  {
    slug: "kids-first-dental-visit",
    title: "Your Child's First Dental Visit: A Parent's Guide",
    excerpt:
      "When to go, what to expect and how to make it a positive experience that lasts a lifetime.",
    category: "Kids",
    author: "Dr. Ayesha Khan",
    date: "May 25, 2026",
    readTime: "4 min read",
    emoji: "👶",
    gradient: ["#ccfbef", "#5feace"],
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80",
    content: [
      { type: "p", text: "A child's first dental visit shapes how they feel about dentistry for the rest of their life. Done well, it builds a confident, dental-positive adult. Here's how to make it a success." },
      { type: "h2", text: "When should the first visit happen?" },
      { type: "p", text: "We recommend a first visit by your child's first birthday, or within six months of their first tooth appearing. This early visit is mostly about comfort — a friendly ride in the chair, counting teeth, and building positive associations." },
      { type: "h2", text: "How to prepare your child" },
      { type: "ul", items: ["Keep it positive and casual — avoid words like 'pain' or 'hurt'", "Read a children's book about visiting the dentist beforehand", "Choose a time when your child is well-rested and fed", "Stay calm yourself — children mirror their parents' emotions", "Praise bravery and avoid bribing with sweets"] },
      { type: "h2", text: "What we do differently for children" },
      { type: "p", text: "Our kids' room is bright and playful, and our team is trained to work at a child's pace. We use the 'tell-show-do' approach — explaining everything in kid-friendly language before we do it. Preventive measures like sealants and fluoride protect young teeth with zero discomfort." },
      { type: "tip", text: "Children who have a positive first visit are far less likely to develop dental anxiety later in life. Early positive experiences matter enormously." },
      { type: "p", text: "Ready to bring your little one? Message us — we love first visits." },
    ],
  },
  {
    slug: "veneers-vs-whitening",
    title: "Veneers vs Whitening: Which Is Right for You?",
    excerpt:
      "Both can transform your smile, but they solve very different problems. Here's how to decide.",
    category: "Dental Care",
    author: "Dr. Ayesha Khan",
    date: "May 15, 2026",
    readTime: "5 min read",
    emoji: "😁",
    gradient: ["#fef9c3", "#fde047"],
    image:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=80",
    content: [
      { type: "p", text: "Patients often ask whether they should get veneers or just whitening. The answer depends entirely on what you want to change about your smile. Both can deliver stunning results — but for very different reasons." },
      { type: "h2", text: "Choose whitening if..." },
      { type: "ul", items: ["Your teeth are healthy and a good shape, just stained or yellow", "You want a fast, affordable refresh", "You're happy with the size and alignment of your teeth", "Budget is a primary consideration"] },
      { type: "h2", text: "Choose veneers if..." },
      { type: "ul", items: ["You want to change the shape, size or alignment of teeth", "You have chips, gaps or worn edges", "Your teeth are deeply discoloured and won't respond to whitening", "You want a dramatic, lasting smile transformation"] },
      { type: "h2", text: "Can you do both?" },
      { type: "p", text: "Absolutely — and many of our smile makeovers do. We typically whiten the natural teeth first to a brighter base shade, then match veneers to that new colour for a seamless, harmonious result." },
      { type: "tip", text: "The best way to decide is a digital smile design consultation — we can show you a preview of both options before committing to anything." },
      { type: "p", text: "Not sure which is right for you? Book a consultation and we'll guide you honestly." },
    ],
  },
  {
    slug: "new-laser-suite-opens",
    title: "Our New Advanced Laser Suite is Now Open",
    excerpt:
      "We've invested in next-generation laser technology calibrated for South-Asian skin. Here's what's new.",
    category: "Clinic News",
    author: "Smile District Team",
    date: "May 1, 2026",
    readTime: "3 min read",
    emoji: "🔬",
    gradient: ["#ccfbef", "#2dd4b8"],
    image:
      "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?auto=format&fit=crop&w=1200&q=80",
    content: [
      { type: "p", text: "We're thrilled to announce the opening of our new Advanced Laser Suite, featuring next-generation diode and fractional laser technology specifically calibrated for South-Asian skin tones." },
      { type: "h2", text: "What's new?" },
      { type: "ul", items: ["Latest diode laser for safer, faster hair removal", "Fractional resurfacing for scars, fine lines and texture", "Pigmentation correction calibrated for melanin-rich skin", "Cooling technology for maximum comfort during treatment"] },
      { type: "h2", text: "Why skin-tone calibration matters" },
      { type: "p", text: "South-Asian skin has unique characteristics that require careful, individualised laser settings. Generic settings can cause pigmentation issues — our new suite uses personalised protocols developed specifically for our patient demographic." },
      { type: "tip", text: "Book a free patch test and consultation to see if laser treatment is right for you." },
      { type: "p", text: "To celebrate the launch, we're offering a complimentary skin consultation throughout June. Message us to claim yours." },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export const blogCategories = [
  "All",
  "Dental Care",
  "Aesthetic",
  "Kids",
  "Clinic News",
] as const;
