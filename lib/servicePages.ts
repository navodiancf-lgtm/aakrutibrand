// One page per main service (/services/<slug>/) and per real estate service (/real-estate/<slug>/), each written for one Google search.
// Facts only from CLAUDE.md: no prices, invented numbers, delivery times or client quotes.
import { caseStudies } from "./caseStudies";
import { guides } from "./guides";
import { designWork, films, products, projects, realEstateWork, reImg, socialClients } from "./content";

export type Faq = { q: string; a: string };
type Work = { src: string; alt: string; label: string };

export type ServicePage = {
  slug: string;
  path: string;
  service: string; // title of the matching entry in `services`
  title: string; // link text, breadcrumb and schema name
  headline?: string; // full H1; the title is used when there is none
  metaTitle: string;
  seo: string; // meta description, 160 characters at most
  line: string;
  answerTitle: string;
  answer: string[]; // the first paragraph has to make sense on its own: search and AI answers quote it. Later ones can hold [label](/path/) links
  includes: { title: string; text: string }[];
  workTitle: string;
  workShape: "wide" | "tall" | "screen";
  work: Work[];
  workHref: { href: string; label: string };
  workNote?: string; // who made the work, when it was not Aakruti Branding
  guide?: { title: string; intro: string; items: { title: string; text: string }[]; note?: { text: string; source: string; href: string } };
  faqs: Faq[];
  related: string[]; // paths of pages people often need next
};

const design = (n: number, alt: string): Work => {
  const w = designWork.find((d) => d.src === `/work/p${n}.webp`)!;
  return { src: w.src, alt, label: w.title };
};
const film = (id: string, alt: string): Work => {
  const f = films.find((x) => x.id === id)!;
  return { src: `/films/f${id}.webp`, alt, label: f.client ? `${f.title} · ${f.client}` : f.title };
};
const post = (slug: string, alt: string, n = 1): Work => {
  const c = socialClients.find((x) => x.slug === slug)!;
  return { src: `/social/${slug}-${n}.webp`, alt, label: c.where ? `${c.name}, ${c.where}` : c.name };
};
const reAd = (id: string): Work => {
  const p = realEstateWork.find((x) => x.creatives.some((c) => c.id === id))!;
  return { src: reImg(id), alt: p.creatives.find((c) => c.id === id)!.alt, label: `${p.name}, ${p.area}` };
};
const app = (name: string): Work => {
  const p = products.find((x) => x.name === name)!;
  return { src: p.img, alt: `${p.name}: ${p.text}`, label: `${p.name} · ${p.type}` };
};
const site = (slug: string, n = 1): Work => {
  const p = projects.find((x) => x.slug === slug)!;
  return { src: p.shots[n - 1].src, alt: p.shots[n - 1].alt, label: `${p.name} · ${p.kind}` };
};

export const servicePages: ServicePage[] = [
  {
    slug: "logo-design",
    path: "/services/logo-design/",
    service: "Brand Identity",
    title: "Logo design",
    headline: "Logo design company in Vadodara",
    metaTitle: "Logo Design Company in Vadodara",
    seo: "Logo design in Vadodara with multiple concepts and 3D mockups, plus stationery, brand guidelines and rebranding. See our work and talk to the designer.",
    line: "Your logo is the first handshake. Make it a firm one, with a logo design studio in Vadodara.",
    answerTitle: "A logo, and the system around it",
    answer: [
      "Aakruti Branding is a logo design and brand identity studio in Vadodara, Gujarat. We design logos with multiple concepts and 3D mockups, then build the identity around them: business cards, letterheads, envelopes, digital business cards and brand guidelines. Director Umang Patel, with 10+ years in graphic design, leads the creative direction.",
      "A logo has to work on a visiting card, a shop board, a WhatsApp photo and the side of a box. So we show it in use before you choose, not only on a white page.",
    ],
    includes: [
      { title: "Logo concepts", text: "More than one direction to choose from, each shown on 3D mockups." },
      { title: "Identity system", text: "Colours, type and graphic elements that belong to your logo." },
      { title: "Stationery", text: "Business card, letterhead and envelope, ready for print." },
      { title: "Digital business card", text: "Your details in a card you can send from your phone." },
      { title: "Brand guidelines", text: "Clear rules, so every vendor and team member uses the brand the same way." },
      { title: "Rebranding", text: "A new form for a business that has outgrown its old look." },
    ],
    workTitle: "Identity work",
    workShape: "wide",
    work: [
      design(1, "Goa Daddy logo on a gold business card and a navy business card, lying on a notebook"),
      design(4, "Jewellery branding: diamond necklaces and a bracelet on dark rock"),
      design(2, "Industrial branding for the CutX series of cold cutting machines"),
    ],
    workHref: { href: "/work/design/", label: "See all design work" },
    faqs: [
      { q: "How much does a logo design cost in Vadodara?", a: "It depends on what you need: a logo alone, or a full identity with stationery and guidelines. We share the price in a written proposal once we understand your business, so you know the scope before we start." },
      { q: "How many logo concepts will I see?", a: "Identity work at Aakruti comes with multiple concepts, shown on 3D mockups. The exact number is written in your proposal." },
      { q: "Can you redesign our existing logo?", a: "Yes. Rebranding is part of our brand identity service. We start with what your customers already recognise, then decide with you what to keep and what to change." },
      { q: "Do I have to visit the studio?", a: "No. You are welcome at our Waghodia Road studio, but feedback and approvals can happen over email or WhatsApp." },
    ],
    related: ["/guides/logo-checklist/", "/services/graphic-design/", "/services/packaging-design/", "/services/website-design/"],
  },
  {
    slug: "brochure-design",
    path: "/services/brochure-design/",
    service: "Creative & Print Design",
    title: "Brochure design",
    headline: "Brochure design company in Vadodara",
    metaTitle: "Brochure Design Company in Vadodara",
    seo: "Corporate, product and real estate brochure design in Vadodara, with 2D planning drawings, leaflets, standees and presentations. See our brochure work.",
    line: "Corporate, product and real estate brochures from a design studio in Vadodara.",
    answerTitle: "Brochures that do the selling",
    answer: [
      "Aakruti Branding designs corporate, product and real estate brochures in Vadodara, Gujarat. Real estate brochures include 2D planning drawings. The same team also designs leaflets, flyers, banners, standees, corporate presentations, calendars and exhibition stalls, so the brochure on the sales desk matches everything around it.",
      "A good brochure answers a buyer's questions in the order they ask them. We plan that order first and design the pages after it.",
    ],
    includes: [
      { title: "Real estate brochures", text: "The project story, amenities and location, with 2D planning drawings." },
      { title: "Corporate brochures", text: "Who you are, what you make and why buyers should trust you." },
      { title: "Product brochures", text: "Ranges and features laid out so a buyer can compare them." },
      { title: "Leaflets & flyers", text: "One message on one sheet, for counters, events and newspapers." },
      { title: "Banners & standees", text: "Large-format pieces for sites, showrooms and exhibitions." },
      { title: "Presentations", text: "Slide design and animation for sales and investor meetings." },
    ],
    workTitle: "Print work",
    workShape: "wide",
    work: [
      design(7, "Folded hospital brochure for Viroc in teal and white"),
      design(9, "Kayak brochure open on a spread of action photographs"),
      design(11, "Brochure spread for a non-alcoholic beer range with three cans on a bar"),
    ],
    workHref: { href: "/work/design/", label: "See all design work" },
    faqs: [
      { q: "Do you design real estate brochures?", a: "Yes. We plan the project story, amenities and location, with 2D planning drawings. We can also build the project logo, launch film, social media and website around the same idea." },
      { q: "How much does brochure design cost?", a: "The number of pages, the drawings and photography needed, and the languages all change the work involved. Tell us these on WhatsApp and we will send a written proposal." },
      { q: "Will I get print-ready files?", a: "Yes. We deliver print-ready files at the end of the project." },
      { q: "What should I keep ready before we start?", a: "Your logo, any photographs or renders, product or project details, and one or two brochures you like. If you have none of these, we can start from a conversation." },
    ],
    related: ["/real-estate/brochure-design/", "/services/graphic-design/", "/services/video-production/"],
  },
  {
    slug: "packaging-design",
    path: "/services/packaging-design/",
    service: "Packaging & Product Design",
    title: "Packaging design",
    headline: "Packaging design company in Vadodara",
    metaTitle: "Packaging Design Company in Vadodara",
    seo: "Packaging design in Vadodara for boxes, labels, pouches and bottles: 3D mockups, print-ready artwork and printer coordination. See our packaging work.",
    line: "Boxes, labels, pouches and bottles, designed in Vadodara and made ready for the printer.",
    answerTitle: "From first sketch to the printer",
    answer: [
      "Aakruti Branding is a packaging design studio in Vadodara, Gujarat. We design labels, boxes, pouches and bottles for food, drinks and other consumer products, show each concept as a 3D mockup, prepare print-ready artwork and coordinate with your printer. We design packaging; your chosen printer or converter produces it.",
      "On a shelf, a pack gets a glance. We design for that glance first: what it is, whose it is and why to pick it up. Then we plan the whole range, so the next flavour already has a place.",
    ],
    includes: [
      { title: "Packaging concepts", text: "Ideas shown as 3D mockups, so you judge the pack and not a flat drawing." },
      { title: "Labels & boxes", text: "Front, back and sides planned together, with room for the details you must print." },
      { title: "Pouches & bottles", text: "Artwork that follows the shape of the pack." },
      { title: "Range architecture", text: "One system for every flavour, size and variant." },
      { title: "Print-ready artwork", text: "Final files prepared for your printer." },
      { title: "Printer coordination", text: "We speak to the printer, so you don't have to translate." },
    ],
    workTitle: "On the shelf",
    workShape: "wide",
    work: [
      design(10, "Red cola can with bold black lettering for Ahnlich's"),
      design(11, "Three cans of a non-alcoholic beer range in red, yellow and green"),
    ],
    workHref: { href: "/work/design/", label: "See all design work" },
    faqs: [
      { q: "Do you print the packaging too?", a: "We design it and prepare print-ready artwork, then coordinate with your printer. The printing itself is done by the printer or converter." },
      { q: "How much does packaging design cost?", a: "It depends on the number of products, sizes and pack types. We share it in a written proposal after we know your range." },
      { q: "Can I see the pack before it is printed?", a: "Yes. Concepts are shown as 3D mockups, so you can see the box, pouch or bottle before anything goes to the printer." },
      { q: "Can you design the brand as well as the pack?", a: "Yes. Logo, packaging, product films, social media and the website can all come from the same team." },
    ],
    related: ["/services/logo-design/", "/services/graphic-design/", "/services/video-production/"],
  },
  {
    slug: "social-media-marketing",
    path: "/services/social-media-marketing/",
    service: "Social Media Marketing",
    title: "Social media marketing",
    headline: "Social media marketing agency in Vadodara",
    metaTitle: "Social Media Marketing Agency in Vadodara",
    seo: "Social media marketing in Vadodara: monthly content plan, posts, reels, paid ads and reports for Instagram, Facebook, LinkedIn and X. See feeds we run.",
    line: "Feeds we plan, design and run from Vadodara, for brands in India, the USA and Canada.",
    answerTitle: "One team for the whole feed",
    answer: [
      "Aakruti Branding is a social media marketing agency in Vadodara, Gujarat. We plan, design, post and report every month on Instagram, Facebook, LinkedIn and X, and we set up and manage paid ads. We have made social media work for Kidney Care Hospital, GoCharge and Siesta Farm, PhysioMove and KB's Scoops & Bakes in the USA, and Canstar Light in Canada.",
      "Designers and film-makers sit in the same studio, so posts, carousels and reels follow one creative direction instead of three vendors' ideas.",
    ],
    includes: [
      { title: "Monthly content planner", text: "You see and approve the month before it goes live." },
      { title: "Posts, carousels & stories", text: "Designed for your brand, not filled into a template." },
      { title: "Reels", text: "Shot, edited or animated by our film team." },
      { title: "Profile setup", text: "Bio, highlights and page details put in order and optimised." },
      { title: "Paid ads", text: "Set-up and management of campaigns on social media." },
      { title: "Monthly reports", text: "What we posted, how it did and what we do next." },
    ],
    workTitle: "Feeds we run",
    workShape: "tall",
    work: [
      post("kidneycare-hospital", "Gujarati post for Kidney Care Hospital about sugar control and kidney health"),
      post("gocharge-evcharger", "GoCharge carousel cover about five checks before buying a home EV charger"),
      post("siesta-farm", "Siesta Farm post: land that grows, values that multiply"),
    ],
    workHref: { href: "/work/social/", label: "See all social work" },
    faqs: [
      { q: "How much does a social media marketing agency charge?", a: "It depends on the number of posts and reels each month, the platforms and whether you run paid ads. We share it in a written proposal." },
      { q: "Which platforms do you handle?", a: "Facebook, Instagram, LinkedIn and X. We suggest where to focus after we understand who your customers are." },
      { q: "Do you make posts in Gujarati and Hindi?", a: "We have made Gujarati posts, for example for Kidney Care Hospital. Tell us which languages your customers use and we will plan the content around them." },
      { q: "Will I approve posts before they go live?", a: "Yes. You get a monthly content planner, and approvals happen over email or WhatsApp." },
    ],
    related: ["/work/social/kidney-care-hospital/", "/work/social/canstar-light/", "/real-estate/social-media/", "/services/video-production/", "/real-estate/performance-marketing/"],
  },
  {
    slug: "video-production",
    path: "/services/video-production/",
    service: "Films, Animation & Motion",
    title: "Video production",
    headline: "Video production company in Vadodara",
    metaTitle: "Video Production Company in Vadodara",
    seo: "Video production in Vadodara: brand ads, corporate films, product launch films, motion graphics, reels, drone shoots and AI films. Watch our work.",
    line: "Brand ads, corporate films, reels and motion graphics, made in Vadodara.",
    answerTitle: "Film, motion and AI in one studio",
    answer: [
      "Aakruti Branding is a video production and motion graphics studio in Vadodara, Gujarat. We have made 51 films and motion pieces: 19 brand ads, 17 motion graphics, 8 reels, 6 corporate films and documentaries, and an AI series. We also handle HD cinematography, drone shoots, product and corporate photography, and video editing.",
      "Some ideas need a camera. Some are better animated, or made with AI. Because we do all three, we can suggest the one that suits your message.",
    ],
    includes: [
      { title: "Brand ads", text: "Short films for products, showrooms and launches." },
      { title: "Corporate films", text: "Your company, your people and your process on screen." },
      { title: "Motion graphics", text: "Explainers, kinetic typography, infographics and animated logos." },
      { title: "Reels & editing", text: "Vertical videos cut for Instagram and Facebook." },
      { title: "Drone & photography", text: "Aerial shots, HD cinematography, product and corporate photography." },
      { title: "AI cinema", text: "Films and series made with AI, directed by our team." },
    ],
    workTitle: "Frames from our films",
    workShape: "tall",
    work: [
      film("19", "Bagline ad: a black laptop bag under the words Conquer the World"),
      film("55", "Pramukh Solar film: charts showing an electricity bill before and after solar"),
      film("39", "Reel walking through the door of a furnished sample flat"),
    ],
    workHref: { href: "/work/films/", label: "Watch our films" },
    faqs: [
      { q: "How much does a corporate video cost?", a: "The length, shooting days, locations, presenters and animation decide it. Tell us what the film has to do and we will send a written proposal." },
      { q: "Can you make a video without a shoot?", a: "Yes. Motion graphics, whiteboard and infographic animation, kinetic typography and AI films need no shoot." },
      { q: "Do you do drone shoots?", a: "Yes. Drone shoots and HD cinematography are part of our photography and film service. They are useful for real estate sites, factories and events." },
      { q: "Which formats do you deliver?", a: "Vertical 9:16 for reels, square 1:1 and widescreen 16:9. Our films page shows work in each of these formats." },
    ],
    related: ["/services/social-media-marketing/", "/real-estate/", "/services/website-design/", "/real-estate/3d-renders/"],
  },
  {
    slug: "website-design",
    path: "/services/website-design/",
    service: "Websites, Apps & Software",
    title: "Website design",
    headline: "Website design company in Vadodara",
    metaTitle: "Website Design Company in Vadodara",
    seo: "Website design and development in Vadodara: business sites, e-commerce, web apps, custom software and ERP. See 8 sites and apps we built and shipped.",
    line: "Websites, web apps and custom software, designed and built in Vadodara.",
    answerTitle: "Designed and built by one team",
    answer: [
      "Aakruti Branding is a website design and development studio in Vadodara, Gujarat. We build business websites, e-commerce stores, web apps, custom software and ERP, and Windows desktop apps, and we handle domain, hosting and maintenance. Eight of our sites and apps are live, including Pramukh Solar's bilingual website and the WedLink Invites wedding platform.",
      "The people who design the pages work with the people who build them, so what you approve is what goes live.",
    ],
    includes: [
      { title: "Business websites", text: "Static and dynamic sites that explain what you do and bring enquiries." },
      { title: "E-commerce", text: "Online stores for your products." },
      { title: "Web apps & PWAs", text: "Tools that open in the browser and install on a phone." },
      { title: "Custom software & ERP", text: "Systems shaped around the way your team already works." },
      { title: "UI-UX design", text: "Screens planned for the person using them." },
      { title: "Hosting & maintenance", text: "Domain, hosting, server and updates after launch." },
    ],
    workTitle: "Sites we built",
    workShape: "screen",
    work: [app("Pramukh Solar"), site("truevalue-holidays"), app("WedLink Invites")],
    workHref: { href: "/work/apps/", label: "See websites and apps" },
    faqs: [
      { q: "How much does it cost to design a website?", a: "It depends on the number of pages, the features and the photography or films you need. We share it in a written proposal after a short conversation about your business." },
      { q: "Can you take the photos and make the graphics too?", a: "Yes. Photography, films and graphics can come from the same studio, so the site does not wait for other vendors." },
      { q: "Will my website be ready for Google?", a: "SEO is one of our services. Tell us which searches matter to your business and we will plan the pages around them. No agency can promise a first position on Google." },
      { q: "Do you look after the website after launch?", a: "Yes. We offer hosting, server and maintenance support." },
    ],
    related: ["/services/logo-design/", "/services/social-media-marketing/", "/work/projects/"],
  },
  {
    slug: "graphic-design",
    path: "/services/graphic-design/",
    service: "Illustration",
    title: "Graphic design",
    headline: "Graphic design company in Vadodara",
    metaTitle: "Graphic Design Company in Vadodara",
    seo: "Graphic design in Vadodara for posters, events, calendars, banners, presentations, illustration and social media creatives. 10+ years of design experience.",
    line: "Posters, events, calendars, illustration and everyday creatives from a studio in Vadodara.",
    answerTitle: "Design for every day of the business",
    answer: [
      "Aakruti Branding is a graphic design company in Vadodara, Gujarat. We design posters, flyers, banners, standees, calendars, event branding, exhibition stalls, presentations, email newsletters, social media creatives and illustration. Director Umang Patel has 10+ years in graphic design, and the studio has worked with 40+ brands in India, the USA and Canada.",
      "Most businesses do not need one big design. They need fifty small ones that look like they came from the same company. That is the part we care about.",
    ],
    includes: [
      { title: "Posters & flyers", text: "Offers, launches and announcements people can read in a glance." },
      { title: "Banners & standees", text: "Large-format design for shops, sites and exhibitions." },
      { title: "Event branding", text: "One look for the stage, tickets, posters and social media." },
      { title: "Calendars & newsletters", text: "Pieces that keep your name on the desk and in the inbox." },
      { title: "Presentations", text: "Corporate slides, designed and animated." },
      { title: "Illustration", text: "Pop art, portraits, sketches, characters and mascots." },
    ],
    workTitle: "Graphic design work",
    workShape: "wide",
    work: [
      design(5, "Event poster for a Lok Dayro concert in Melbourne with a singer at the microphone"),
      design(8, "Two desk calendars, one open on a page with a teal border"),
      design(3, "Sports nutrition creative: an athlete with ropes and a row of supplement tubs"),
    ],
    workHref: { href: "/work/design/", label: "See all design work" },
    faqs: [
      { q: "Can I get design work every month?", a: "Yes. A monthly retainer covers regular work such as social media creatives and content. Single projects with a fixed scope are welcome too." },
      { q: "What is the difference between graphic design and branding?", a: "Branding decides how your business should look and sound: logo, colours, type and rules. Graphic design uses those rules on real pieces, such as a poster, a standee or a post. If the rules do not exist yet, we suggest starting there." },
      { q: "How much does graphic design cost in Vadodara?", a: "It depends on how many pieces you need, their size and whether it is a one-time project or monthly work. We share it in a written proposal." },
      { q: "Do you make illustrations and mascots?", a: "Yes. We draw pop art, portraits, sketches, theme-based artwork, characters and mascots." },
    ],
    related: ["/guides/choose-branding-agency/", "/services/logo-design/", "/services/brochure-design/", "/services/social-media-marketing/"],
  },
];

export const realEstatePages: ServicePage[] = [
  {
    slug: "brochure-design",
    path: "/real-estate/brochure-design/",
    service: "Creative & Print Design",
    title: "Real estate brochure design",
    headline: "Real estate brochure design for Dubai and India",
    metaTitle: "Real Estate Brochure Design for Dubai & India",
    seo: "Real estate brochure design for developers in Dubai and India, with 2D planning drawings. Plus a checklist of what a project brochure should include.",
    line: "Project brochures with 2D plans, for builders and developers.",
    answerTitle: "The brochure on the sales desk",
    answer: [
      "Aakruti Branding designs real estate brochures for builders and developers from its studio in Vadodara, Gujarat. We plan the project story, design the pages and prepare the 2D planning drawings, so the buyer sees location, layout and amenities in one clear order. The same team makes the project logo, site banners, launch film and social media.",
      "A buyer takes the brochure home and shows it to people who never visited the site. It has to answer their questions without a salesperson in the room.",
    ],
    includes: [
      { title: "Project brochures", text: "The full story of the project, for the sales desk and site visits." },
      { title: "2D planning drawings", text: "Unit and layout plans drawn to be read by families, not only by architects." },
      { title: "Leaflets", text: "A short version for events, newspapers and channel partners." },
      { title: "Project logo & identity", text: "Name lock-up, colours and type the brochure is built on." },
      { title: "Hoardings & standees", text: "Site banners and standees that match the brochure." },
      { title: "Print-ready files", text: "Final artwork for your printer, and a PDF to share on WhatsApp." },
    ],
    guide: {
      title: "What to include",
      intro: "A real estate brochure should include the project name and promise, location, layout and unit plans, amenities, specifications, developer details and RERA registration. This is the order we suggest:",
      items: [
        { title: "Cover", text: "Project name, one strong image and one line that says who it is for." },
        { title: "Location", text: "A simple map with the roads, schools, hospitals and landmarks buyers ask about." },
        { title: "Layout plan", text: "Where the buildings, gates, parking and open spaces sit." },
        { title: "Unit plans", text: "2D plans with room sizes and carpet area, one unit type at a time." },
        { title: "Amenities", text: "What is inside the campus, with renders marked as artist's impressions." },
        { title: "Specifications", text: "Flooring, fittings, doors, electrical and structure, in plain words." },
        { title: "The developer", text: "Who is building it, and earlier projects." },
        { title: "RERA and contact", text: "Registration number, the authority's website, site address and phone number." },
      ],
      note: {
        text: "In India, section 11(2) of the RERA Act, 2016 asks the promoter's advertisement or prospectus to mention the authority's website address and the project's registration number prominently. In Gujarat, GujRERA is also reported to require a QR code block in the top right corner of the first page. State rules change, so check the final text with your RERA consultant.",
        source: "Read the Act",
        href: "https://lddashboard.legislative.gov.in/sites/default/files/A2016-16_0.pdf",
      },
    },
    workTitle: "Property ads by our team",
    workShape: "tall",
    work: [reAd("003"), reAd("034"), reAd("038")],
    workNote: "Earlier work by our team, created before Aakruti Branding.",
    workHref: { href: "/real-estate/", label: "See real estate work" },
    faqs: [
      { q: "How many pages should a real estate brochure have?", a: "As many as the buyer's questions need. A single tower with two unit types needs fewer pages than a township. We decide the page plan with you before design starts." },
      { q: "Can you draw the floor plans?", a: "Yes. We make 2D planning drawings for brochures from the plans your architect shares." },
      { q: "Can you make a WhatsApp version of the brochure?", a: "Yes. The same design can be prepared as a PDF for WhatsApp as well as print-ready files." },
      { q: "Do you design brochures for Dubai projects?", a: "Yes, we can. Our studio is in Vadodara and we can work with developers in Dubai and the UAE remotely, with approvals over email or WhatsApp." },
    ],
    related: ["/guides/real-estate-launch-checklist/", "/real-estate/social-media/", "/services/video-production/", "/services/logo-design/", "/real-estate/3d-renders/", "/work/social/siesta-farm/"],
  },
  {
    slug: "social-media",
    path: "/real-estate/social-media/",
    service: "Social Media Marketing",
    title: "Real estate social media",
    headline: "Real estate social media for Dubai and India",
    metaTitle: "Real Estate Social Media for Dubai & India",
    seo: "Social media for real estate developers in Dubai and India: what to post before launch, at launch, while selling and at handover, planned and designed for you.",
    line: "Instagram and Facebook for builders and developers, from teaser to possession.",
    answerTitle: "A feed that follows the project",
    answer: [
      "Aakruti Branding plans, designs and runs social media for real estate builders and developers from Vadodara, Gujarat. We make the monthly content plan, posts, carousels and reels, manage paid ads and send monthly reports. Siesta Farm in Vadodara is one of the property brands whose social media work we have made.",
      "Property is a slow decision. A buyer may follow a project for months before calling, so the feed has to keep answering questions, not only announce offers.",
    ],
    includes: [
      { title: "Monthly content plan", text: "Built around your project's stage, approved by you before it goes live." },
      { title: "Posts & carousels", text: "Location, plans, amenities and buyer questions, one idea at a time." },
      { title: "Reels & walkthroughs", text: "Sample flats, site progress and drone shots, edited for phones." },
      { title: "Paid ads", text: "Set-up and management of ads on social media." },
      { title: "Google & WhatsApp", text: "Google Ads and WhatsApp marketing alongside the feed." },
      { title: "Monthly reports", text: "What we posted, how it did and what we do next." },
    ],
    guide: {
      title: "What to post, and when",
      intro: "Match the content to the stage of the project. Buyers ask different questions before launch, at launch, while units are selling and at possession.",
      items: [
        { title: "Before launch", text: "Teasers, the project name reveal, the location and what is coming to the area." },
        { title: "At launch", text: "The launch film, layout and unit plans, amenities and an invitation to visit the site." },
        { title: "While selling", text: "Sample flat walkthroughs, site progress, buyer questions answered and festival posts." },
        { title: "At possession", text: "Handover moments with the families' permission, thank-you posts and the next project's teaser." },
      ],
    },
    workTitle: "Siesta Farm, Vadodara",
    workShape: "tall",
    work: [
      post("siesta-farm", "Siesta post: a family lying on the grass under the words Buying a plot?", 2),
      post("siesta-farm", "Siesta question and answer post: is buying land a good long-term decision?", 4),
      post("siesta-farm", "Siesta post: a pencil sketch turning into a finished house, Every plot is a canvas", 5),
    ],
    workHref: { href: "/work/social/", label: "See all social work" },
    faqs: [
      { q: "What should a real estate developer post on Instagram?", a: "Answer the questions buyers ask on site: where it is, how the plan works, what is included, how far the work has reached and who is building it. Mix these with reels of the sample flat and the site." },
      { q: "When should social media start for a new project?", a: "Before the launch, once the project name and identity are ready, so people already know the project when bookings open. Check with your RERA consultant when you are allowed to advertise." },
      { q: "Can you promise a number of leads?", a: "No. Leads depend on the location, the price, the ad budget and how quickly your team calls back. We plan the content and ads, report every month and improve from what the numbers show." },
      { q: "Do you also make the brochure and website?", a: "Yes. The project logo, brochure, films, ads and website can come from the same team, so buyers see one look everywhere." },
      { q: "Can you handle social media for a Dubai project?", a: "Yes, we can. We plan and design from Vadodara, and we can work with developers in Dubai and the UAE remotely. Share your permit details before an ad goes live, so its QR code has a place in the design." },
    ],
    related: ["/work/social/siesta-farm/", "/guides/real-estate-launch-checklist/", "/real-estate/brochure-design/", "/services/video-production/", "/real-estate/performance-marketing/"],
  },
  {
    slug: "performance-marketing",
    path: "/real-estate/performance-marketing/",
    service: "Performance Marketing",
    title: "Real estate performance marketing",
    headline: "Real estate performance marketing for Dubai",
    metaTitle: "Real Estate Performance Marketing for Dubai",
    seo: "Google Ads, paid social, SEO and WhatsApp marketing for real estate developers in Dubai and India, with ads, landing pages and reports from one studio.",
    line: "Google, social and WhatsApp campaigns for developers in Dubai and India.",
    answerTitle: "From the ad to the site visit",
    answer: [
      "Aakruti Branding plans and manages performance marketing for real estate developers from its studio in Vadodara, Gujarat. That covers Google Ads, paid social, SEO, WhatsApp and email marketing. The same team designs the ads and builds the landing page, and we can work with developers in Dubai and the UAE remotely.",
      "An ad only opens the door. The page behind it, the reply on WhatsApp and the call from your sales team decide whether an enquiry becomes a visit. So we plan the whole path, not only the ad.",
    ],
    includes: [
      { title: "Google Ads", text: "Search, display and YouTube campaigns for people already looking for property." },
      { title: "Paid social", text: "Set-up and management of ads on Instagram, Facebook and LinkedIn." },
      { title: "Landing pages", text: "One project, one page, with an enquiry form and a WhatsApp button." },
      { title: "SEO", text: "Project and location pages planned around what buyers search for." },
      { title: "WhatsApp & email", text: "Follow-ups for people who have asked to hear from you." },
      { title: "Monthly reports", text: "What ran, what it brought and what we change next." },
    ],
    guide: {
      title: "Before you spend",
      intro: "Check these six points before the first ad goes live. They cost little to fix now and a lot to fix during a campaign.",
      items: [
        { title: "Permission to advertise", text: "Have the project's registration and ad permit in hand. The rules differ between Dubai and each Indian state." },
        { title: "One buyer per campaign", text: "Families and investors ask different questions, so give each group its own ads and page." },
        { title: "A page that matches the ad", text: "The headline, picture and unit type in the ad should be the first things people see after the click." },
        { title: "A named person for enquiries", text: "Decide who replies, on which number and during which hours." },
        { title: "Tracking", text: "Count calls, forms and WhatsApp chats separately, so you know which ad brought which enquiry." },
        { title: "Feedback from sales", text: "Ask the sales team each week which enquiries were real, and move the budget accordingly." },
      ],
    },
    workTitle: "Property ads by our team",
    workShape: "tall",
    work: [reAd("016"), reAd("024"), reAd("006")],
    workNote: "Earlier work by our team, created before Aakruti Branding.",
    workHref: { href: "/real-estate/", label: "See real estate work" },
    faqs: [
      { q: "Can you run ads for a project in Dubai?", a: "Yes, we can. We work from Vadodara and can manage campaigns for developers in Dubai and the UAE remotely. Our day covers 7:30am to 4:30pm Dubai time." },
      { q: "Should a developer start with Google Ads or social media ads?", a: "Google Ads reach people who are already searching. Social ads introduce the project to people who are not searching yet. Many launches need both, and the split depends on the project, the budget and how well known the location is." },
      { q: "How much should we spend on ads?", a: "It depends on the number of units, the location and the time you have. We suggest a plan in a written proposal, and you decide the ad budget." },
      { q: "Do you guarantee leads or bookings?", a: "No. Results depend on the project, the price, the budget and how quickly enquiries are answered. We report every month and improve from what the numbers show." },
    ],
    related: ["/real-estate/social-media/", "/real-estate/off-plan-launch/", "/services/website-design/", "/services/social-media-marketing/", "/work/social/siesta-farm/"],
  },
  {
    slug: "off-plan-launch",
    path: "/real-estate/off-plan-launch/",
    service: "Brand Identity",
    title: "Off-plan project launch",
    headline: "Off-plan launch marketing for Dubai projects",
    metaTitle: "Off-Plan Launch Marketing for Dubai Projects",
    seo: "Off-plan launch branding and marketing for developers in Dubai and the UAE: project identity, brochure, launch film, website, ads and event design together.",
    line: "One launch kit for a project that buyers can't walk through yet.",
    answerTitle: "The whole launch, from one team",
    answer: [
      "Aakruti Branding is a studio in Vadodara, Gujarat, that designs off-plan launches for real estate developers: the project name lock-up and logo, brochure, launch film, website, ads and event branding. We can work with developers in Dubai and the UAE remotely, with briefs, reviews and approvals over email or WhatsApp.",
      "When five vendors make five pieces, the buyer sees five projects. We build every piece on one identity, so the hoarding, the brochure and the ad clearly belong together.",
      "Planning the launch yourself? Our [Dubai off-plan launch checklist](/guides/dubai-off-plan-launch-checklist/) covers the order of work, the permit points and a sample timeline.",
    ],
    includes: [
      { title: "Project identity", text: "Name lock-up, logo, colours and type that every other piece is built on." },
      { title: "Brochure & floor plans", text: "The sales story with 2D planning drawings, for print and for WhatsApp." },
      { title: "Launch film", text: "A brand film, teasers and reels, shot, animated or made with AI." },
      { title: "Project website", text: "A fast page that explains the project and brings enquiries to your team." },
      { title: "Ads & social media", text: "Teaser, launch and follow-up creatives, with campaigns set up and managed." },
      { title: "Event & exhibition design", text: "Launch event branding, stall design, banners and standees." },
    ],
    guide: {
      title: "What we need from you",
      intro: "A launch moves faster when these are ready at the start. If some are still open, tell us and we will plan around them.",
      items: [
        { title: "Architect's drawings", text: "The latest layout and unit plans, even if small changes are still expected." },
        { title: "Project facts", text: "Location, number of units, unit types, amenities and the specifications you can commit to." },
        { title: "Your buyer", text: "Who you expect to buy, and what your sales team hears from them most often." },
        { title: "Registration status", text: "What is approved, what is pending and who on your side handles permits." },
        { title: "Existing brand", text: "Your company logo, guidelines and brochures from earlier projects." },
        { title: "One decision maker", text: "The person who gives the final yes on names, designs and copy." },
      ],
    },
    workTitle: "Dubai launch concepts",
    workShape: "screen",
    work: [site("sahrova"), site("lumarah"), site("verandor")],
    workNote: "Fictional projects we designed for our own website, not real developments or clients.",
    workHref: { href: "/work/projects/", label: "See website projects" },
    faqs: [
      { q: "Do you have an office in Dubai?", a: "No. Our studio is in Vadodara, India. We can work with developers in Dubai and the UAE remotely, and our day covers 7:30am to 4:30pm Dubai time." },
      { q: "Can we hire you for only one part of the launch?", a: "Yes. You can start with the identity, the brochure or the website alone. If you already have a logo and guidelines, we follow them." },
      { q: "Will you apply for the advertising permits?", a: "No. Permits stay with you or your consultant. We leave space for the permit details and QR code in the designs and prepare the artwork your application needs." },
      { q: "Can you make the launch material in Arabic?", a: "We can design Arabic and English layouts together. The Arabic text should be written or checked by a native translator, and we can plan that step with you." },
    ],
    related: ["/guides/dubai-off-plan-launch-checklist/", "/real-estate/3d-renders/", "/real-estate/brochure-design/", "/real-estate/performance-marketing/", "/work/social/siesta-farm/"],
  },
  {
    slug: "3d-renders",
    path: "/real-estate/3d-renders/",
    service: "Films, Animation & Motion",
    title: "Real estate 3D renders",
    headline: "Real estate 3D renders for Dubai and India",
    metaTitle: "Real Estate 3D Renders for Dubai & India",
    seo: "Real estate 3D renders for developers in Dubai and India: exteriors, interiors, amenities and walkthrough films, planned to match your brochure and ads.",
    line: "Pictures of a building before there is a building.",
    answerTitle: "Show it before it is built",
    answer: [
      "Aakruti Branding plans and makes real estate 3D visuals from its studio in Vadodara, Gujarat: exterior views, interiors, amenities and short walkthrough films for brochures, websites and ads. We can work with developers in Dubai, the UAE and across India remotely, using the drawings your architect shares.",
      "A render is also a promise. We agree the camera angles, materials and light with you first, and suggest marking each picture as an artist's impression.",
    ],
    includes: [
      { title: "Exterior views", text: "The building in its setting, by day or at dusk." },
      { title: "Interior views", text: "Living rooms, bedrooms and kitchens, furnished for the buyer you want." },
      { title: "Amenities", text: "Pool, gym, garden, lobby and play area, each with one clear view." },
      { title: "Walkthrough films", text: "Camera moves around and through the project, for launch events and reels." },
      { title: "Crops for every use", text: "Views planned for the hoarding, the brochure spread and the phone screen." },
      { title: "One look", text: "Light and colour that match the project's identity in every picture." },
    ],
    guide: {
      title: "What to send us",
      intro: "The clearer the input, the fewer the corrections. This is what a render needs before work starts:",
      items: [
        { title: "Drawings", text: "Floor plans, elevations and sections from your architect, in CAD or PDF." },
        { title: "3D model", text: "The architect's model, if there is one. It saves time and avoids mistakes." },
        { title: "Materials", text: "Facade, flooring, glass and paint choices, with product names or photos." },
        { title: "Surroundings", text: "Site photos, neighbouring buildings and the direction the building faces." },
        { title: "The list of views", text: "Where each picture will be used, so we can plan the angle and shape." },
        { title: "References", text: "Two or three pictures whose light and mood you like." },
      ],
    },
    workTitle: "Concept visuals",
    workShape: "screen",
    work: [site("sahrova", 5), site("lumarah", 3), site("verandor", 4)],
    workNote: "Fictional projects we designed for our own website, not real developments or clients. These pictures were made with AI image tools, not modelled from an architect's drawings.",
    workHref: { href: "/work/projects/", label: "See website projects" },
    faqs: [
      { q: "Can you make renders for a project in Dubai?", a: "Yes, we can. Drawings, comments and approvals can all be shared over email or WhatsApp, so the work can be done remotely from our studio in Vadodara." },
      { q: "What is the difference between a render and a walkthrough?", a: "A render is a single still picture. A walkthrough is a film in which the camera moves around or through the building. Most launches begin with a few strong stills and add the film when the design is final." },
      { q: "Can AI images replace 3D renders?", a: "For a mood or an early idea, yes. For a real project, the picture has to follow the architect's drawings, because buyers will compare it with what is built." },
      { q: "How much does a 3D render cost?", a: "It depends on the number of views, the size of the project and whether a 3D model already exists. We share it in a written proposal." },
    ],
    related: ["/real-estate/off-plan-launch/", "/real-estate/brochure-design/", "/services/video-production/", "/work/projects/", "/work/social/siesta-farm/"],
  },
];

/** label for any path used in `related` */
const others: Record<string, string> = { "/real-estate/": "Real estate branding", "/work/projects/": "Website projects" };
export const labelFor = (path: string) => [...servicePages, ...realEstatePages, ...guides, ...caseStudies].find((p) => p.path === path)?.title ?? others[path] ?? path;

export const servicePageFor = (service: string) => servicePages.find((p) => p.service === service);
