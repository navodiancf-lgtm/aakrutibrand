// One page per main service (/services/<slug>/), each written for one Google search.
// Facts only from CLAUDE.md: no prices, invented numbers, delivery times or client quotes.
import { designWork, films, products, projects, socialClients } from "./content";

export type Faq = { q: string; a: string };
type Work = { src: string; alt: string; label: string };

export type ServicePage = {
  slug: string;
  service: string; // title of the matching entry in `services`
  title: string; // H1 and link text
  metaTitle: string;
  seo: string; // meta description, 160 characters at most
  line: string;
  answerTitle: string;
  answer: string[]; // the first paragraph has to make sense on its own: search and AI answers quote it
  includes: { title: string; text: string }[];
  workTitle: string;
  workShape: "wide" | "tall" | "screen";
  work: Work[];
  workHref: { href: string; label: string };
  faqs: Faq[];
};

const design = (n: number, alt: string): Work => {
  const w = designWork.find((d) => d.src === `/work/p${n}.webp`)!;
  return { src: w.src, alt, label: w.title };
};
const film = (id: string, alt: string): Work => {
  const f = films.find((x) => x.id === id)!;
  return { src: `/films/f${id}.webp`, alt, label: f.client ? `${f.title} · ${f.client}` : f.title };
};
const post = (slug: string, alt: string): Work => {
  const c = socialClients.find((x) => x.slug === slug)!;
  return { src: `/social/${slug}-1.webp`, alt, label: c.where ? `${c.name}, ${c.where}` : c.name };
};
const app = (name: string): Work => {
  const p = products.find((x) => x.name === name)!;
  return { src: p.img, alt: `${p.name}: ${p.text}`, label: `${p.name} · ${p.type}` };
};
const site = (slug: string): Work => {
  const p = projects.find((x) => x.slug === slug)!;
  return { src: p.shots[0].src, alt: p.shots[0].alt, label: `${p.name} · ${p.kind}` };
};

export const servicePages: ServicePage[] = [
  {
    slug: "logo-design",
    service: "Brand Identity",
    title: "Logo design",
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
  },
  {
    slug: "brochure-design",
    service: "Creative & Print Design",
    title: "Brochure design",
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
  },
  {
    slug: "packaging-design",
    service: "Packaging & Product Design",
    title: "Packaging design",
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
  },
  {
    slug: "social-media-marketing",
    service: "Social Media Marketing",
    title: "Social media marketing",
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
  },
  {
    slug: "video-production",
    service: "Films, Animation & Motion",
    title: "Video production",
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
  },
  {
    slug: "website-design",
    service: "Websites, Apps & Software",
    title: "Website design",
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
  },
];

export const servicePageFor = (service: string) => servicePages.find((p) => p.service === service);
