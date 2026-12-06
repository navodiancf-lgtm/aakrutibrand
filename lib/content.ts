// All site copy lives here. Source of truth: CLAUDE.md (sections 2 and 6).
// Do not add stats, testimonials, awards or prices that are not in CLAUDE.md.

export const company = {
  name: "Aakruti Branding",
  tagline: "We don't create Brands, We build Legacies",
  location: "Vadodara, Gujarat, India",
  address: ["Parivar Cross Road, Waghodia Road", "Vadodara 390025, Gujarat, India"],
  street: "Parivar Cross Road, Waghodia Road",
  postalCode: "390025",
  hours: "Mon to Fri, 9am to 6pm",
  maps: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Parivar Cross Road, Waghodia Road, Vadodara 390025"),
  instagram: "https://www.instagram.com/aakruti_branding/",
  instagramHandle: "@aakruti_branding",
  facebook: "https://www.facebook.com/p/Aakruti-Branding-61571641832163/",
  phoneDisplay: "+91 97148 46982",
  phoneHref: "tel:+919714846982",
  whatsapp: "https://wa.me/919714846982",
  email: "info@aakrutibranding.com",
  behance: "https://www.behance.net/umangpatel999",
  behanceDisplay: "behance.net/umangpatel999",
  directorSite: "https://umang-portfolio-woad.vercel.app",
};

export const waGreeting =
  "Hi Aakruti! I have a project in mind and would like to talk.";
export const waLink = (text: string = waGreeting) =>
  `${company.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { label: "Real estate", href: "/real-estate/" },
  { label: "About", href: "/about/" },
  { label: "Services", href: "/services/" },
  { label: "Work", href: "/work/" },
  { label: "Clients", href: "/clients/" },
  { label: "Contact", href: "/contact/" },
];

export type Chapter = { href: string; num: string; title: string; line: string };
export const chapters: Chapter[] = [
  { href: "/real-estate/", num: "01", title: "Real estate", line: "Branding and marketing for developers in India and Dubai, from the first teaser to the last unit sold." },
  { href: "/about/", num: "02", title: "About", line: "We give ideas a form." },
  { href: "/services/", num: "03", title: "Services", line: "Nine crafts under one roof, and how we'll give your idea a form, step by step." },
  { href: "/work/", num: "04", title: "Work", line: "Design, films, social and software we have shipped." },
  { href: "/clients/", num: "05", title: "Clients", line: "40+ brands across India, the USA and Canada." },
  { href: "/contact/", num: "06", title: "Contact", line: "Have a project in mind? Let's build legacies." },
];
/** the chapter at href, and the one after it (the last chapter points back to the first) */
export const chapter = (href: string) => chapters.find((c) => c.href === href)!;
export const nextChapter = (href: string) => chapters[(chapters.findIndex((c) => c.href === href) + 1) % chapters.length];

export const workPages = [
  { href: "/work/design/", label: "Design", line: "Identity, print, packaging" },
  { href: "/work/films/", label: "Films & motion", line: "Brand ads, motion graphics, reels, AI cinema" },
  { href: "/work/social/", label: "Social", line: "Feeds we plan, design and run" },
  { href: "/work/apps/", label: "Web & apps", line: "Websites, apps and software, live" },
];

export const stats = [
  { value: 10, suffix: "+", label: "Years of design", sub: "experience" },
  { value: 40, suffix: "+", label: "Brands", sub: "built and grown" },
  { value: 51, suffix: "", label: "Films & motion", sub: "pieces delivered" },
  { value: 3, suffix: "", label: "Countries", sub: "India · USA · Canada" },
  { value: 8, suffix: "", label: "Sites & apps", sub: "built and live" },
];

export const about =
  "We started with one belief: a brand is not a logo, it is everything people feel when they meet your business. So we work across the whole journey, from the first sketch of a logo to the brochure on a sales desk, the reel on someone's phone, the website that closes the deal and the campaign that keeps it growing.";

export const pillars = [
  {
    title: "Design & Identity",
    icon: "/gfx/icon-design.webp",
    text: "Logos, identity systems, print, packaging and illustration. Bold, impactful and premium.",
    color: "yellow",
  },
  {
    title: "Film & Motion",
    icon: "/gfx/icon-film.webp",
    text: "Brand ads, motion graphics, reels, corporate films, photography and AI cinema.",
    color: "orange",
  },
  {
    title: "Digital & Growth",
    icon: "/gfx/icon-digital.webp",
    text: "Websites, apps, custom software, social media and performance marketing.",
    color: "teal",
  },
] as const;

export const founder = {
  name: "Umang Patel",
  role: "Director",
  quote:
    "We don't just design, we build legacies. Every brand that walks into Aakruti deserves to walk out looking bigger, clearer and more confident than when it came in.",
  bio: "More than ten years in graphic design, the last two building Aakruti into a studio where design, film, marketing and technology sit at the same table.",
};

export const vision =
  "To be the creative partner growing businesses trust to turn them into brands that last, building legacies from Vadodara that are recognised across India and the world.";

export const mission = [
  "Give every business a brand identity that is clear, consistent and premium.",
  "Bring design, film, marketing and technology under one roof.",
  "Create work that drives real business results: enquiries, sales, trust and recall.",
  "Build long-term partnerships on honest advice, transparent process and dependable delivery.",
];

export const values = [
  "Bold by default",
  "Strategy before style",
  "Craft in every detail",
  "One roof, one vision",
  "Honest partnership",
  "Results that last",
];

export const services = [
  {
    title: "Brand Identity",
    items: ["Logo design with 3D mockups", "Identity systems", "Stationery", "Digital business cards", "Brand guidelines", "Rebranding"],
  },
  {
    title: "Creative & Print Design",
    items: ["Brochures", "Leaflets & flyers", "Banners & standees", "Corporate presentations", "Email newsletters", "Calendars", "Event branding", "Exhibition stalls"],
  },
  {
    title: "Packaging & Product Design",
    items: ["Packaging concepts with 3D mockups", "Labels & boxes", "Pouches & bottles", "Range architecture", "Print-ready artwork", "Printer coordination"],
  },
  {
    title: "Illustration",
    items: ["Pop art", "Portraits", "Sketches", "Character & mascot design", "Theme-based artwork"],
  },
  {
    title: "Social Media Marketing",
    items: ["Facebook · Instagram · LinkedIn · X", "Profile setup & optimisation", "Monthly content planner", "Posts, carousels, stories", "Paid ads management", "Monthly reports"],
  },
  {
    title: "Films, Animation & Motion",
    items: ["Brand ads", "Product launch films", "Motion graphics", "Kinetic typography", "Corporate films", "Reels", "AI cinema & AI series"],
  },
  {
    title: "Photography & Cinematography",
    items: ["Corporate & product", "Events & weddings", "Modelling & portfolio", "HD cinematography", "Drone shoots"],
  },
  {
    title: "Websites, Apps & Software",
    items: ["UI-UX", "Static & dynamic websites", "E-commerce", "Web apps & PWAs", "Custom software & ERP", "Windows desktop apps", "Hosting & maintenance"],
  },
  {
    title: "Performance Marketing",
    items: ["SEO", "Google Ads: search, display, YouTube", "WhatsApp marketing", "Email marketing"],
  },
];

export const process = [
  { title: "Discover", text: "We listen: your business, customers, competitors and goals." },
  { title: "Plan & Propose", text: "A clear direction, scope and timeline in a written proposal." },
  { title: "Create", text: "Designers, film-makers and developers build it. Identity work comes with multiple concepts and mockups." },
  { title: "Refine", text: "Feedback and approvals over email or WhatsApp." },
  { title: "Deliver & Launch", text: "Print-ready files, web assets, live sites, published campaigns." },
  { title: "Grow", text: "Social, ads and ongoing support, month after month." },
];

export const designWork = [
  { src: "/work/p1.webp", title: "Logo & Stationery Design", client: "Goa Daddy" },
  { src: "/work/p2.webp", title: "Industrial Branding" },
  { src: "/work/p3.webp", title: "Creative Sports Nutrition" },
  { src: "/work/p4.webp", title: "Jewellery Branding" },
  { src: "/work/p5.webp", title: "Event Branding" },
  { src: "/work/p6.webp", title: "Slot Machine Game Design" },
  { src: "/work/p7.webp", title: "Creative Print Media" },
  { src: "/work/p8.webp", title: "Calendar Customized Design" },
  { src: "/work/p9.webp", title: "Kayak Brochure Project" },
  { src: "/work/p10.webp", title: "Beverages Packaging Design" },
  { src: "/work/p11.webp", title: "Beverages Company Brochure" },
];

export const filmBreakdown = [
  { n: 19, label: "Brand ads" },
  { n: 17, label: "Motion graphics" },
  { n: 8, label: "Reels" },
  { n: 6, label: "Corporate & docs" },
  { n: 1, label: "AI series" },
];

export type FilmCat = "ads" | "motion" | "reels" | "ai" | "corporate";
export const filmCats: { id: FilmCat; label: string }[] = [
  { id: "ads", label: "Brand ads" },
  { id: "ai", label: "AI cinema" },
  { id: "motion", label: "Motion graphics" },
  { id: "reels", label: "Reels" },
  { id: "corporate", label: "Corporate" },
];
export type Film = { id: string; title: string; client?: string; cat: FilmCat; ratio: "9:16" | "1:1" | "16:9" | "4:5"; length: string };
// Media in /public/films: f{id}.webp (poster), f{id}-p.mp4 (4s muted preview), f{id}.mp4 (full film).
export const films: Film[] = [
  { id: "55", title: "Solar savings, visualised", client: "Pramukh Solar", cat: "ai", ratio: "9:16", length: "1:00" },
  { id: "19", title: "Conquer the World: bag launch", client: "Bagline", cat: "ads", ratio: "9:16", length: "0:28" },
  { id: "20", title: "Break the Glass Ceiling", cat: "motion", ratio: "16:9", length: "1:00" },
  { id: "07", title: "Showroom presenter film", client: "Arris Concepts", cat: "ads", ratio: "1:1", length: "0:26" },
  { id: "53", title: "Janmashtami: AI sketch film", cat: "ai", ratio: "9:16", length: "0:41" },
  { id: "28", title: "Custom workspace furniture", client: "Arcedior", cat: "ads", ratio: "9:16", length: "0:48" },
  { id: "13", title: "Kinetic type: Satisfied", cat: "motion", ratio: "1:1", length: "0:43" },
  { id: "30", title: "Some Enjoy the Challenge", client: "Alpha Mortal", cat: "ads", ratio: "9:16", length: "0:44" },
  { id: "57", title: "Rooftop solar, zero bill", client: "Pramukh Solar", cat: "ai", ratio: "9:16", length: "1:00" },
  { id: "49", title: "Back to school: 3D character film", cat: "motion", ratio: "16:9", length: "0:37" },
  { id: "12", title: "Travel luggage lookbook", client: "Bagline", cat: "ads", ratio: "9:16", length: "1:10" },
  { id: "02", title: "What is a CIBIL score?", client: "Aadhar Housing Finance", cat: "motion", ratio: "1:1", length: "1:00" },
  { id: "40", title: "Wedding app presenter series", cat: "reels", ratio: "4:5", length: "0:35" },
  { id: "52", title: "When the bill arrives: insurance film", cat: "ai", ratio: "9:16", length: "0:53" },
  { id: "16", title: "Cinematic door reveal", cat: "ads", ratio: "9:16", length: "0:29" },
  { id: "05", title: "Media partners reveal", client: "Indian Weekender", cat: "motion", ratio: "9:16", length: "0:43" },
  { id: "18", title: "Bamboo toothbrush demo", cat: "ads", ratio: "16:9", length: "0:35" },
  { id: "50", title: "Presenter film", cat: "corporate", ratio: "9:16", length: "0:21" },
  { id: "56", title: "Solar-powered drip irrigation", client: "Pramukh Solar", cat: "ai", ratio: "9:16", length: "1:00" },
  { id: "17", title: "Republic Day greeting", client: "Cambridge", cat: "motion", ratio: "1:1", length: "0:19" },
  { id: "42", title: "Wedding gifting reel", cat: "reels", ratio: "4:5", length: "0:26" },
  { id: "39", title: "Sample flat walkthrough", cat: "reels", ratio: "4:5", length: "0:25" },
  { id: "01", title: "Product explainer with presenter", cat: "reels", ratio: "4:5", length: "0:21" },
  { id: "37", title: "Very few plots left: launch reel", cat: "reels", ratio: "9:16", length: "0:40" },
];

// Posts in /public/social/{slug}-{n}.webp
export const socialClients: { name: string; handle: string; slug: string; posts: number; where?: string }[] = [
  { name: "PhysioMove", handle: "physiomove.us", slug: "physiomove-us", posts: 3, where: "USA" },
  { name: "Foreign Buddy", handle: "foreignbuddyofficial", slug: "foreignbuddyofficial", posts: 3 },
  { name: "A4 Power Strikers", handle: "a4powerstrikers", slug: "a4powerstrikers", posts: 3 },
  { name: "iAimHigh.ai", handle: "iaimhigh.ai", slug: "iaimhigh-ai", posts: 3 },
  { name: "Jupiter Enterprise", handle: "jupiterenterprise", slug: "jupiterenterprise", posts: 3 },
  { name: "KB's Scoops & Bakes", handle: "kbsscoops", slug: "kbsscoops", posts: 3, where: "Texas" },
  { name: "SRP Private Limited", handle: "srp_private_limited", slug: "srp-private-limited", posts: 3 },
  { name: "Kidney Care Hospital", handle: "kidneycare_hospital", slug: "kidneycare-hospital", posts: 3 },
  { name: "Canstar Light", handle: "canstarlightca", slug: "canstarlightca", posts: 3, where: "Canada" },
  { name: "Sanjay Mehta Associates", handle: "sanjay_mehta_associates", slug: "sanjay-mehta-associates", posts: 3 },
  { name: "Total Health Solutions", handle: "total_health_solutions_", slug: "total-health-solutions", posts: 3 },
  { name: "GoCharge", handle: "gocharge_evcharger", slug: "gocharge-evcharger", posts: 3 },
  { name: "Ovio", handle: "ovio_official_", slug: "ovio-official", posts: 3 },
  { name: "Ketan Decorators", handle: "ketandecoratorsvadodara", slug: "ketandecoratorsvadodara", posts: 3 },
  { name: "Siesta Farm", handle: "siesta.farm", slug: "siesta-farm", posts: 3 },
  { name: "Raas Ni Raat", handle: "raas_ni_raat", slug: "raas-ni-raat", posts: 1 },
];

export const products: { name: string; img: string; type: string; link?: string; platforms?: string; text: string }[] = [
  { name: "WedLink Invites", img: "/apps/site-wedlink.webp", type: "Web platform", link: "wedlinkinvites.in", text: "Wedding invite websites, 13 motion themes, RSVP and an admin dashboard." },
  { name: "QR Print", img: "/apps/site-qr2.webp", type: "Windows app + server", link: "qr-print-server.vercel.app", text: "Scan a QR, send files from your phone, print in one click. UPI billing." },
  { name: "TeamLink", img: "/apps/site-teamlink.webp", type: "Desktop messenger", platforms: "Windows · macOS · Linux", text: "Serverless office chat for 30+ people with end-to-end encryption." },
  { name: "KagazScan", img: "/apps/site-scanner.webp", type: "Web app / PWA", link: "scanner-one-phi.vercel.app", text: "In-browser document scanner with ID-card mode and PDF export." },
  { name: "Folio", img: "/apps/site-folio.webp", type: "Web app / PDF editor", link: "fiolo-iota.vercel.app", text: "Edit, sign, merge, split, compress and OCR PDFs, offline." },
  { name: "TypeRoll", img: "/apps/site-typeroll.webp", type: "Web app / notes", link: "typeroll-notes.netlify.app", text: "Typewriter-style notes for your phone, with Google Docs sync." },
  { name: "Athlento Old School", img: "/apps/athlento.webp", type: "Website / web app", link: "athlentooldschool.vercel.app", text: "Calisthenics platform with 50+ routines and 30-day challenges." },
  { name: "Pramukh Solar", img: "/apps/pramukh.webp", type: "Corporate website", link: "pramukh-solar-live.vercel.app", text: "Bilingual solar site with a PM Surya Ghar subsidy estimator." },
];

export const clients = [
  "PhysioMove", "Foreign Buddy", "A4 Power Strikers", "iAimHigh.ai", "Jupiter Enterprise", "KB's Scoops & Bakes",
  "SRP Private Limited", "Kidney Care Hospital", "Canstar Light", "Sanjay Mehta Associates", "Total Health Solutions",
  "GoCharge", "Ovio", "Raas Ni Raat", "Ketan Decorators", "Siesta Farm", "Aadhar Housing Finance", "Indian Weekender",
  "Unbox Tunes", "Arris Concepts", "Bagline", "Cambridge", "Boss", "Atithi", "Arcedior", "Alpha Mortal",
  "Aeron Composite", "VMC", "SUC", "Zeno", "SUS", "The Outdoors", "High Glow Immigrations", "Mobility Plus",
  "Lookback Travel", "Phoenix", "TWIS", "Goa Daddy", "Immense Industry", "Riddhi Sports Nutrition", "Ahnlich's",
  "BDQ IND", "Pramukh Solar",
];

export const industries = [
  { name: "Real Estate & Housing", clients: "Siesta Farm, Aadhar Housing Finance" },
  { name: "Healthcare", clients: "Kidney Care Hospital, Total Health Solutions, PhysioMove USA" },
  { name: "Education & Immigration", clients: "Foreign Buddy, High Glow Immigrations, Cambridge" },
  { name: "Manufacturing & Industrial", clients: "SRP Private Limited, Aeron Composite, Immense Industry" },
  { name: "Food & Hospitality", clients: "KB's Scoops & Bakes USA, Atithi" },
  { name: "Technology & Apps", clients: "iAimHigh.ai, Ovio" },
  { name: "EV, Energy & Lighting", clients: "GoCharge, Canstar Light Canada, Pramukh Solar" },
  { name: "Sports & Nutrition", clients: "A4 Power Strikers, Riddhi Sports Nutrition, Athlento" },
  { name: "Retail, Lifestyle & Interiors", clients: "Bagline, Arcedior, Arris Concepts, Ketan Decorators" },
  { name: "Travel", clients: "Lookback Travel, Indian Weekender, Goa Daddy" },
  { name: "Events", clients: "Raas Ni Raat, Unbox Tunes" },
  { name: "Professional Services", clients: "Sanjay Mehta Associates, Jupiter Enterprise, Mobility Plus" },
];

export const whyUs = [
  { title: "Everything under one roof", text: "Identity, print, packaging, films, social, websites and software. One partner, one creative direction." },
  { title: "Founder-led creative direction", text: "10+ years of design experience on every single project." },
  { title: "Bold, premium output", text: "Work that makes your business look like a much bigger company." },
  { title: "Design that can be built", text: "We ship real software, so our designs are practical, not just pretty." },
  { title: "Proven across sectors and borders", text: "40+ brands across India, the USA and Canada." },
  { title: "Clear process, quick approvals", text: "Written scopes, honest timelines and approvals on email or WhatsApp." },
];

export const waysToWork = [
  { title: "Project", text: "A fixed scope with a clear start, finish and deliverables." },
  { title: "Monthly retainer", text: "Social, content and ads, handled month after month." },
  { title: "Launch partner", text: "End-to-end branding, content and digital for new businesses." },
];

export const faqs = [
  {
    q: "How much does a project cost?",
    a: "Every brand needs something different, so we share pricing in a written proposal after we understand your business. Message us on WhatsApp and we'll start there.",
  },
  {
    q: "Do you only work with businesses in Vadodara?",
    a: "No. We are based in Vadodara, Gujarat, and work with brands across India, the USA and Canada. Approvals happen over email or WhatsApp.",
  },
  {
    q: "Can you handle design, film and the website together?",
    a: "Yes. Identity, print, packaging, films, social media, websites and custom software all happen under one roof, with one creative direction.",
  },
  {
    q: "What happens after launch?",
    a: "We can keep growing it with you: social media, ads and ongoing support on a monthly retainer.",
  },
];

/* ---------------------------------------------------------------- real estate (target audience) */

// Who we build for. Dubai is a market we serve, not a client claim: no Dubai client is listed in CLAUDE.md.
export const realEstate = {
  promise: "Branding and marketing for real estate developers in India and Dubai.",
  // Studio hours in IST and the same hours in Dubai (GST is 1h30 behind IST)
  dubaiHours: "Mon to Fri, 9am to 6pm IST (7:30am to 4:30pm in Dubai)",
  waText: "Hi Aakruti! I'm a real estate developer and would like to talk about a project.",
};

// A project's life, from teaser to possession, mapped to services in CLAUDE.md 6.4
export const launchStages = [
  {
    stage: "Before launch",
    title: "Give the project a face",
    text: "Project name lock-up, logo and identity, then the brochure that does the selling on the sales desk, with 2D planning drawings.",
    items: ["Project logo & identity", "Brochures with 2D plans", "Site banners & standees", "Teaser creatives"],
  },
  {
    stage: "Launch",
    title: "Make the launch an event",
    text: "Launch event branding and exhibition stalls, a brand film, and drone and HD cinematography of the site.",
    items: ["Launch & event branding", "Exhibition stall design", "Brand ad films", "Drone & HD shoots"],
  },
  {
    stage: "Selling",
    title: "Keep enquiries coming",
    text: "A steady feed on Instagram and Facebook, Google Ads that bring site visits, WhatsApp campaigns and a website that answers buyers' questions.",
    items: ["Social media marketing", "Google Ads", "WhatsApp & email marketing", "Project website"],
  },
  {
    stage: "Possession",
    title: "Hand over the keys, keep the name",
    text: "Possession and festive creatives, site reels and the next project's teaser, so the developer's brand outlives the building.",
    items: ["Possession & festive posts", "Reels & video edits", "Developer brand", "Next launch"],
  },
];

export type ReCreative = { id: string; w: number; h: number; alt: string };
export type ReProject = { name: string; by?: string; area: string; kind: string; creatives: ReCreative[] };

// Earlier real estate work by our team, made before Aakruti Branding (owner's PDF: "the work we did in our
// previous company"). Shown as team experience; these developers are NOT counted in the 40+ brands or the client wall.
export const realEstateWork: ReProject[] = [
  {
    name: "Shreenathji Palace",
    by: "Shreenathji Builders",
    area: "Sama-Savli Road, Vadodara",
    kind: "5 BHK flats",
    creatives: [
      { id: "037", w: 572, h: 613, alt: "Shreenathji Palace: night view of the tower, 5 BHK flats with a personal office" },
      { id: "038", w: 495, h: 609, alt: "Shreenathji Palace: three children cheering in front of the tower, 'Give your kids the most happening life'" },
    ],
  },
  {
    name: "Shreenathji Aangan",
    by: "Shreenathji Builders",
    area: "New Waghodia Road, Vadodara",
    kind: "3, 4 & 5 BHK bungalows",
    creatives: [
      { id: "003", w: 652, h: 841, alt: "Shreenathji Aangan: Shri Dwarikadhishji's haveli inside the campus, warm sandstone render" },
      { id: "006", w: 598, h: 629, alt: "Shreenathji Aangan: children running through the play area, 'A world of fun'" },
      { id: "033", w: 768, h: 868, alt: "Shreenathji Aangan: flower tunnel and peacock garden, 'Colours to your life'" },
      { id: "034", w: 645, h: 835, alt: "Shreenathji Aangan: the white entrance gate with palms, 'Extravagant entrance'" },
    ],
  },
  {
    name: "Mayur",
    area: "Bhayli, Vadodara",
    kind: "3 & 4 BHK flats",
    creatives: [
      { id: "010", w: 757, h: 757, alt: "Mayur: woman in a red suit on a velvet chair, 'A place that speaks about your class'" },
      { id: "024", w: 693, h: 693, alt: "Mayur: woman stretching by a sunlit window, 'Luxury life is calling'" },
      { id: "022", w: 701, h: 701, alt: "Mayur: glass clubhouse pavilion, 'Fully equipped clubhouse for your leisure and fitness'" },
      { id: "021", w: 687, h: 687, alt: "Mayur: Vastu tip post on a dark background, 'Did you know?'" },
    ],
  },
  {
    name: "Shree Aarna Sky Waves",
    by: "Shree Aarna",
    area: "New Alkapuri, Vadodara",
    kind: "Premium flats",
    creatives: [
      { id: "013", w: 696, h: 696, alt: "Shree Aarna Sky Waves: couple over a rooftop garden, 'Live the life of your dreams'" },
      { id: "014", w: 702, h: 702, alt: "Shree Aarna Sky Waves: mother lifting her daughter, 'You deserve a pampered life'" },
      { id: "019", w: 693, h: 693, alt: "Shree Aarna Sky Waves: Mahavir Jayanti greeting with a lotus and the tower" },
      { id: "020", w: 693, h: 693, alt: "Shree Aarna Sky Waves: the clubhouse at dusk, 'Celebration here'" },
    ],
  },
  {
    name: "Aarya Bliss",
    by: "Vaishnavi Developers",
    area: "Harni, Vadodara",
    kind: "3 & 4 BHK flats",
    creatives: [
      { id: "016", w: 689, h: 689, alt: "Aarya Bliss: a hand pulls back a red curtain on the building, 'Coming soon'" },
      { id: "026", w: 751, h: 751, alt: "Aarya Bliss: red cloth unveiling the building, 'Big, beautiful, blissful'" },
      { id: "017", w: 693, h: 693, alt: "Aarya Bliss: the building served on a tray, 'Home is where our story begins'" },
      { id: "015", w: 724, h: 724, alt: "Aarya Bliss: two hands holding the building, 'Built with love and care'" },
    ],
  },
];
export const reImg = (id: string) => `/realestate/re-${id}.webp`;
