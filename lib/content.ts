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
  { href: "/work/social/", label: "Social", line: "Posts our team has designed" },
  { href: "/work/apps/", label: "Web & apps", line: "Websites, apps and software, live" },
  { href: "/work/projects/", label: "Projects", line: "Whole websites, from first scroll to enquiry" },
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
  { name: "PhysioMove", handle: "physiomove.us", slug: "physiomove-us", posts: 4, where: "USA" },
  { name: "Foreign Buddy", handle: "foreignbuddyofficial", slug: "foreignbuddyofficial", posts: 5 },
  { name: "A4 Power Strikers", handle: "a4powerstrikers", slug: "a4powerstrikers", posts: 4 },
  { name: "Jupiter Enterprise", handle: "jupiterenterprise", slug: "jupiterenterprise", posts: 6 },
  { name: "KB's Scoops & Bakes", handle: "kbsscoops", slug: "kbsscoops", posts: 5, where: "Texas" },
  { name: "SRP Private Limited", handle: "srp_private_limited", slug: "srp-private-limited", posts: 5 },
  { name: "Kidney Care Hospital", handle: "kidneycare_hospital", slug: "kidneycare-hospital", posts: 5 },
  { name: "Canstar Light", handle: "canstarlightca", slug: "canstarlightca", posts: 6, where: "Canada" },
  { name: "Sanjay Mehta Associates", handle: "sanjay_mehta_associates", slug: "sanjay-mehta-associates", posts: 5 },
  { name: "Total Health Solutions", handle: "total_health_solutions_", slug: "total-health-solutions", posts: 5 },
  { name: "GoCharge", handle: "gocharge_evcharger", slug: "gocharge-evcharger", posts: 5 },
  { name: "Ovio", handle: "ovio_official_", slug: "ovio-official", posts: 5 },
  { name: "Ketan Decorators", handle: "ketandecoratorsvadodara", slug: "ketandecoratorsvadodara", posts: 5 },
  { name: "Siesta Farm", handle: "siesta.farm", slug: "siesta-farm", posts: 5 },
  { name: "Raas Ni Raat", handle: "raas_ni_raat", slug: "raas-ni-raat", posts: 7 },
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
  "PhysioMove", "Foreign Buddy", "A4 Power Strikers", "Jupiter Enterprise", "KB's Scoops & Bakes",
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
  { name: "Technology & Apps", clients: "Ovio" },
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

export const realEstateFaqs = [
  {
    q: "What does a real estate branding agency do?",
    a: "It gives a property project its name lock-up, logo and look, then carries that look through the brochure, site banners, launch film, social media, ads and website, so buyers see one clear story from teaser to possession.",
  },
  {
    q: "When should a developer start branding a project?",
    a: "Before the first teaser. The project logo and identity come first, because the brochure, site banners and launch creatives are all built on them.",
  },
  {
    q: "Can you work with developers in Dubai?",
    a: "Yes. Our studio is in Vadodara, India, and we can work with developers in Dubai and the UAE remotely. Our day covers 7:30am to 4:30pm Dubai time, and approvals happen over email or WhatsApp.",
  },
  {
    q: "What can you make for a project launch?",
    a: "Project logo and identity, brochures with 2D planning drawings, banners and standees, launch event branding, exhibition stalls, brand films, drone shoots, social media, Google Ads and the project website.",
  },
];

/* ---------------------------------------------------------------- real estate (target audience) */

// Who we build for. Dubai is a market we serve, not a client claim: no Dubai client is listed in CLAUDE.md.
export const realEstate = {
  promise: "Branding and marketing for real estate developers in India and Dubai.",
  // Studio hours in IST and the same hours in Dubai (GST is 1h30 behind IST)
  dubaiHours: "Mon to Fri, 9am to 6pm IST (7:30am to 4:30pm in Dubai)",
  // The same offer on the contact page
  remote: "We can work with developers in Dubai and the UAE remotely. Our day covers 7:30am to 4:30pm Dubai time, and approvals happen over email or WhatsApp.",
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

// Website case studies (/work/projects/ and /work/projects/<slug>/). Screenshots in /public/projects/<slug>/.
// No prices in copy or screenshots (CLAUDE.md rule 1). Concept work is always labelled as concept work.
export type Project = {
  slug: string;
  name: string;
  kind: string; // what it is, said plainly
  sector: string;
  place: string;
  live: string; // host and path, opened as https:// (served from our domain via vercel.json rewrites)
  concept: boolean; // true = pitch, fictional or sample-data project, not a commissioned site
  note?: string; // shown next to the Concept tag on the project page
  line: string;
  seo: string; // meta description, 160 characters at most
  intro: string[];
  features: { title: string; text: string }[];
  shots: { src: string; alt: string }[]; // desktop, first one is the cover
  mobile?: { src: string; alt: string };
};

const shot = (slug: string, file: string, alt: string) => ({ src: `/projects/${slug}/${file}.webp`, alt });

export const projects: Project[] = [
  {
    slug: "truevalue-holidays",
    name: "TrueValue Holidays",
    kind: "Website redesign",
    sector: "Travel",
    place: "Vadodara, Gujarat",
    live: "www.aakrutibranding.com/truevalueholidays/",
    concept: false,
    line: "A travel site that feels like the trip has already started.",
    seo: "How we redesigned the TrueValue Holidays website: a scroll into Dubai, seven destinations, packages shown as tickets and enquiries on WhatsApp.",
    intro: [
      "TrueValue Holidays is a Vadodara travel brand, travelling since 2015, best known for its Dubai tours. Families come to it for honest advice and packages where nothing is hidden.",
      "We redesigned the website around that promise: a hero you scroll straight into, seven destinations you flip through like postcards, every package laid out as a ticket, and a WhatsApp button that is never more than a thumb away.",
    ],
    features: [
      { title: "Scroll into Dubai", text: "The hero word is filled with the city. Scroll and you zoom through it into the skyline." },
      { title: "Seven destinations", text: "Dubai, Bali, Singapore, Vietnam, Goa, Kashmir and Kerala, as cards that open into their packages." },
      { title: "Packages as tickets", text: "Every itinerary is a ticket that opens the full brochure, dates and day plan." },
      { title: "Everything included", text: "Eight promises, from premium stays to tour managers, told on a dusk-blue parallax band." },
      { title: "About and memories", text: "A separate About page with vision and mission, and a wall of real guest photos from the trips." },
      { title: "Enquiry on WhatsApp", text: "Plan My Trip opens a WhatsApp chat, on every screen and every device." },
    ],
    shots: [
      shot("truevalue-holidays", "d1", "TrueValue Holidays home page: the word Dubai filled with the skyline and a traveller with a backpack"),
      shot("truevalue-holidays", "d2", "Scrolling through the Dubai skyline at sunset"),
      shot("truevalue-holidays", "d3", "Why TrueValue section: everything included, nothing hidden"),
      shot("truevalue-holidays", "d4", "About TrueValue section: your journey begins with trust"),
      shot("truevalue-holidays", "d5", "Memories wall with guest photos from Dubai trips"),
    ],
    mobile: shot("truevalue-holidays", "m1", "TrueValue Holidays home page on a phone"),
  },
  {
    slug: "gujarat-fire",
    name: "Gujarat Fire",
    kind: "Business website",
    sector: "Fire safety",
    place: "Vadodara, Gujarat",
    live: "www.aakrutibranding.com/gujaratfire/",
    concept: false,
    line: "One fire extinguisher, from empty to full, as you scroll.",
    seo: "The Gujarat Fire Safety Corporation website by Aakruti Branding: a scroll story about one extinguisher, a wall of safety equipment and enquiries on WhatsApp.",
    intro: [
      "Gujarat Fire Safety Corporation refills and supplies fire extinguishers in Vadodara, along with alarms, hydrant systems, safety signs and industrial PPE. It was established in 2016, with a workshop in Waghodia GIDC.",
      "Most people never look at their extinguisher until they need it. So the website opens with one question, when did you last check yours, and then follows a single extinguisher as it is used, emptied, refilled and hung back on the wall.",
    ],
    features: [
      { title: "Put out the fire", text: "Scroll to pull the pin, squeeze the handle and sweep. The flames clear and the page turns white." },
      { title: "The refill, opened up", text: "The extinguisher comes apart to show its valve, siphon tube, gauge and powder, then goes back together with the needle in the green." },
      { title: "The equipment wall", text: "Extinguishers, alarms, hydrant systems, helmets, harnesses and more, each on its own outline like a workshop wall." },
      { title: "A list on WhatsApp", text: "Tap Add to my list on anything you need, then send the whole list as one WhatsApp message." },
      { title: "Lights out", text: "The page goes dark and only the exit sign stays lit, to show why safety signage matters." },
      { title: "Call in one tap", text: "Phone, WhatsApp and directions to the office and workshop, with a WhatsApp button always in reach." },
    ],
    shots: [
      shot("gujarat-fire", "d1", "Gujarat Fire home page: When did you last check your fire extinguisher, with a firefighter facing the flames"),
      shot("gujarat-fire", "d2", "Fire extinguisher opened up to show its parts, with the words So we refill it"),
      shot("gujarat-fire", "d3", "Equipment wall with new fire extinguishers and a fire alarm system"),
      shot("gujarat-fire", "d4", "Dark scene with a lit exit sign above a door: When the lights go out, the way out stays lit"),
    ],
    mobile: shot("gujarat-fire", "m1", "Gujarat Fire home page on a phone"),
  },
  {
    slug: "pizza-bell",
    name: "Pizza Bell",
    kind: "Website redesign concept",
    sector: "Restaurant",
    place: "Vadodara, Gujarat",
    live: "www.aakrutibranding.com/pizzabell/",
    concept: true,
    note: "Concept: a redesign, not the official Pizza Bell website",
    line: "A pizza that grows, splits and gets eaten as you scroll.",
    seo: "Website redesign concept for Pizza Bell, Vadodara: a dish carousel, a pizza that changes size as you scroll, a searchable menu and an order list.",
    intro: [
      "Pizza Bell is a pure vegetarian pizza brand in Vadodara, since 2002, with outlets in Gotri and Atladara. This redesign concept takes its cream, navy and red, and the line drawings from its poster, and sets them moving.",
      "The food does the talking. Dishes turn on a carousel, a whole pizza changes size as you choose, and the full menu is a search box away. Then you make a list and call the nearest outlet.",
    ],
    features: [
      { title: "Dish carousel", text: "Pizza, pasta, subs, salads, mocktails and desserts turn in the hero, each with a link to its part of the menu." },
      { title: "Choose your pizza", text: "Scroll through crust, size and toppings while one big pizza grows from 8 to 12 inches and splits into slices." },
      { title: "A menu you can search", text: "Search by dish or ingredient, jump by category, or hide dishes that have no Jain option." },
      { title: "My order list", text: "Tap plus on any dish to build a list, pick an outlet and call it with everything in front of you." },
      { title: "Two outlets", text: "Address, call button, directions and an open or closed label that follows Vadodara time." },
      { title: "Ring the bell", text: "A small bell you can ring, with sound, because the name asks for it." },
    ],
    shots: [
      shot("pizza-bell", "d1", "Pizza Bell concept home page: Vadodara's own Pizza Brand, with a carousel of dishes"),
      shot("pizza-bell", "d2", "Choose your pizza section with a large paneer pizza cut into slices"),
      shot("pizza-bell", "d3", "Menu page with search, categories and an order list"),
      shot("pizza-bell", "d4", "Find your Pizza Bell page with the two Vadodara outlets"),
    ],
    mobile: shot("pizza-bell", "m1", "Pizza Bell concept home page on a phone"),
  },
  {
    slug: "justnature",
    name: "Just Nature",
    kind: "Website redesign concept",
    sector: "Food & FMCG",
    place: "India",
    live: "www.aakrutibranding.com/justnature/",
    concept: true,
    line: "Seven cold pressed oils, poured one by one as you scroll.",
    seo: "Website redesign concept for Just Nature cold pressed oils: a scroll-led online store that pours through the range, with quick shopping and clear answers.",
    intro: [
      "Just Nature makes cold pressed, wood pressed oils by the Kachi Ghani method: no heat, no chemicals, no preservatives. We built this redesign as a pitch, to show how the online store could feel as honest as the oil.",
      "The page slows down on purpose. Each oil gets the whole screen in its own colour, the process scrolls sideways like a walk through the mill, and the shop is quick: pick a size, add to cart, done.",
    ],
    features: [
      { title: "Parallax hero", text: "Peanuts, sunflowers, almonds and a splash of oil float at different depths around the headline." },
      { title: "Pour through the range", text: "A pinned showcase where each of the seven oils takes over the screen in its own colour." },
      { title: "The process, sideways", text: "Four steps of the Kachi Ghani method in a horizontal scroll, with photographs of the farm and the mill." },
      { title: "A store that is quick", text: "Size chips, add to cart with a fly-to-cart animation, and a cart drawer that opens the live store at checkout." },
      { title: "Answers up front", text: "Why does cold pressed oil foam? The FAQ answers the questions buyers actually ask." },
    ],
    shots: [
      shot("justnature", "d1", "Just Nature home page: The true taste of Nature, with nuts, seeds and a splash of oil"),
      shot("justnature", "d2", "Process step one, sourced with care, with a farmer holding groundnuts"),
      shot("justnature", "d3", "Process step three, no heat and no machine filtration, with oil pouring into a brass bowl"),
      shot("justnature", "d4", "FAQ section: Why does it fizz?"),
    ],
    mobile: shot("justnature", "m1", "Just Nature home page on a phone"),
  },
  {
    slug: "sahrova",
    name: "Sahrova",
    kind: "Real estate concept",
    sector: "Real estate",
    place: "Dubai (fictional project)",
    live: "www.aakrutibranding.com/sahrova/",
    concept: true,
    line: "A tower that rises out of the dunes, and a website you fly into.",
    seo: "Sahrova is a fictional Dubai tower. This real estate launch website concept uses a drone flythrough and a lift ride to sell a building before it exists.",
    intro: [
      "Sahrova is a fictional residential tower in the Dubai desert. We designed it to show developers how a launch website can sell a building before the first brick is laid.",
      "The scroll drives a drone flythrough up the twisting tower, then a lift ride through three ways of living, from the dune residences to the crown penthouses.",
    ],
    features: [
      { title: "Drone flythrough", text: "The scroll scrubs a film of the tower rising out of mist and sand." },
      { title: "Lift ride", text: "Floor buttons take you up through the residences, one way of living per level." },
      { title: "Amenities and location", text: "Pool, observatory, spa and the city at night, told in short lines and big pictures." },
      { title: "Ends on an enquiry", text: "Register interest goes straight to WhatsApp. Prices stay on request." },
    ],
    shots: [
      shot("sahrova", "d1", "Sahrova home page: the twisting tower between the letters of its name"),
      shot("sahrova", "d2", "The crown of the tower above the clouds"),
      shot("sahrova", "d3", "Dune residence terrace with an infinity pool over the desert"),
      shot("sahrova", "d4", "Double height living room looking out over the dunes"),
      shot("sahrova", "d5", "The tower at dusk between city and sand"),
    ],
    mobile: shot("sahrova", "m1", "Sahrova home page on a phone"),
  },
  {
    slug: "lumarah",
    name: "Lumarah",
    kind: "Real estate concept",
    sector: "Real estate",
    place: "Dubai (fictional project)",
    live: "www.aakrutibranding.com/lumarah/",
    concept: true,
    line: "Beachfront villas, built in layers of sky, palms and glass.",
    seo: "Lumarah is a fictional Dubai villa project. This real estate website concept layers sky, palms and glass to make beachfront homes feel real.",
    intro: [
      "Lumarah is a fictional line of beachfront villas on the Dubai coast. The site shows how layered parallax can make a project feel real: the name sits behind the villa, the palms move in front of it.",
      "Three villa types, The Shore, The Garden and The Sky, each get their own card, then the page walks you inside and out to the water at golden hour.",
    ],
    features: [
      { title: "Layered hero", text: "A giant name behind the villa, with a live palm frond moving in front." },
      { title: "Three homes, three moods", text: "Villa cards for the shore, the garden and the skyline." },
      { title: "Materials", text: "Travertine, oak and glass, each with one line on why it was chosen." },
      { title: "Private viewing", text: "The page ends on a WhatsApp enquiry. Prices and availability on request." },
    ],
    shots: [
      shot("lumarah", "d1", "Lumarah home page: the name behind a white villa under palm trees"),
      shot("lumarah", "d2", "Villa cards: The Shore, The Garden and The Sky"),
      shot("lumarah", "d3", "Double height living room open to the pool and the skyline"),
      shot("lumarah", "d4", "Amenities list next to a sunset infinity pool"),
    ],
    mobile: shot("lumarah", "m1", "Lumarah home page on a phone"),
  },
  {
    slug: "verandor",
    name: "Verandor",
    kind: "Real estate concept",
    sector: "Real estate",
    place: "Dubai (fictional project)",
    live: "www.aakrutibranding.com/verandor/",
    concept: true,
    line: "A private desert villa, walked through after dark.",
    seo: "Verandor is a fictional Dubai desert villa. A dark, cinematic real estate website concept where you scroll through the glass doors and into the house.",
    intro: [
      "Verandor is a fictional private villa at the edge of the Dubai desert. It is the dark, cinematic one of our three concepts: scroll to walk through the glass doors and into the house.",
      "Materials get the stage. Travertine and brass fill the letters of their own names, then the evening terrace and its fire pit close the story.",
    ],
    features: [
      { title: "Scroll to explore", text: "The camera moves from the reflecting pool through the doors and into the living room." },
      { title: "Materials in the type", text: "Travertine and brass textures fill giant headlines, one material per screen." },
      { title: "Evenings, outdoors", text: "A fire terrace with the city lights far away." },
      { title: "Private viewing", text: "One WhatsApp button, on every screen. Prices on request." },
    ],
    shots: [
      shot("verandor", "d1", "Verandor home page: a glass villa glowing at dusk over a reflecting pool"),
      shot("verandor", "d2", "Living room with a fireplace and warm lighting"),
      shot("verandor", "d3", "The word travertine filled with stone texture"),
      shot("verandor", "d4", "Evening terrace with a fire pit and the city on the horizon"),
    ],
    mobile: shot("verandor", "m1", "Verandor home page on a phone"),
  },
  {
    slug: "onewaycab",
    name: "One Way Cab Booking",
    kind: "Booking website",
    sector: "Travel & cabs",
    place: "Gujarat",
    live: "www.aakrutibranding.com/onewaycab/",
    concept: true,
    note: "Built as a ready template: brand, numbers and reviews are sample data",
    line: "Pick two cities, see the fare, book on WhatsApp.",
    seo: "A cab booking website template for one-way and outstation taxi operators: pick two cities, see the fare and book on WhatsApp. Built by Aakruti Branding.",
    intro: [
      "A one-way and outstation cab booking website, built as a ready template for a cab operator. Everything a customer needs fits on the first screen: where from, where to, when, and what it costs.",
      "There is no server and no monthly bill. Bookings and enquiries go straight to the operator on WhatsApp, every popular route gets its own search page, and a chat box answers the usual questions in English, Hinglish and Gujarati.",
    ],
    features: [
      { title: "Four kinds of trip", text: "One way, round trip, airport and local, with a fare estimate before anyone signs up." },
      { title: "Book on WhatsApp", text: "Pick a car, see the fare breakdown, and the whole booking opens as a WhatsApp message." },
      { title: "A page per route", text: "Popular routes like Ahmedabad to Udaipur get their own page with a fare table and FAQ, made for search." },
      { title: "Any two cities", text: "Routes that are not on the list still get an approximate fare from the distance between the cities." },
      { title: "Chat box, no API", text: "A rule-based assistant that understands English, Hinglish and everyday Gujarati, with no running cost." },
      { title: "Made for phones", text: "A sticky Call, WhatsApp and Chat bar on mobile, and a fleet page with every car." },
    ],
    shots: [
      shot("onewaycab", "d1", "Cab booking home page: Outstation cabs, made effortless, with the booking form"),
      shot("onewaycab", "d2", "What we do: one-way, round trip, airport and local rides"),
      shot("onewaycab", "d3", "About page with the company story and promises"),
      shot("onewaycab", "d4", "Contact page with an enquiry form that opens WhatsApp"),
    ],
    mobile: shot("onewaycab", "m1", "Cab booking home page on a phone"),
  },
  {
    slug: "psm100au",
    name: "PSM100",
    kind: "Corporate website",
    sector: "Industrial machinery",
    place: "Australia",
    live: "www.aakrutibranding.com/psm100au/",
    concept: false,
    line: "A machinery supplier's whole catalogue, one click from a quote.",
    seo: "Corporate website for PSM100, an industrial machine supplier in Australia: hero slider, full product portfolio, quote requests, blog and live chat.",
    intro: [
      "PSM100 supplies industrial machines in Australia: digital printers, CNC routers, laser machines, robotic systems and cutting plotters, with offices in Dandenong South and Berri.",
      "We built their website to work like a showroom: a bold hero slider for each machine line, a product portfolio that opens into each range, and a Get a Quote button that is always in reach.",
    ],
    features: [
      { title: "Hero slider", text: "One full-screen slide per machine line, from CNC routers to digital printers." },
      { title: "Product portfolio", text: "Six ranges, each with its own page: printers, CNC routers, lasers, robotics, plotters and consumables." },
      { title: "Get a quote", text: "A quote and appointment page, linked from the header and every slide." },
      { title: "Why PSM100", text: "Innovation, quality, customer focus and global reach, told in one band." },
      { title: "Blog and industries", text: "Articles and industry pages that help the site rank for the machines it sells." },
      { title: "Live chat", text: "A chat widget on every page, plus phone and email in the header." },
    ],
    shots: [
      shot("psm100au", "d1", "PSM100 home page: CNC Routers slide with a router cutting metal"),
      shot("psm100au", "d2", "Why choose PSM100 band and the About section"),
      shot("psm100au", "d3", "Product portfolio: digital printers, CNC routers, robotics, lasers, consumables and plotters"),
    ],
  },
];
