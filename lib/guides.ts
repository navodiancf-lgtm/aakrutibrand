// Practical guides (/guides/ and /guides/<slug>/). Advice a business owner can use without hiring us.
// Legal points need a source in `sources`. No prices, invented numbers or claims about other agencies.

export type Guide = {
  slug: string;
  path: string;
  title: string; // H1 and link text
  metaTitle: string;
  seo: string; // meta description, 160 characters at most
  line: string;
  published: string; // ISO dates; change `updated` only when the advice changes
  updated: string;
  answerTitle: string;
  answer: string[]; // the first paragraph is the short answer: search and AI answers quote it
  sections: { title: string; intro?: string; items: { title: string; text: string }[] }[];
  note?: string;
  sources?: { label: string; href: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
};

export const guides: Guide[] = [
  {
    slug: "real-estate-launch-checklist",
    path: "/guides/real-estate-launch-checklist/",
    title: "Real estate launch checklist",
    metaTitle: "Real Estate Project Launch Checklist",
    seo: "What to design before a real estate launch and in which order: name, logo, plans, brochure, site board, film and ads, with RERA points for Gujarat.",
    line: "What to get designed for a new project, and in which order.",
    published: "2026-12-22",
    updated: "2026-12-22",
    answerTitle: "The short answer",
    answer: [
      "Design a real estate launch in this order: project name and logo, plans and renders, brochure, site board and hoardings, website and WhatsApp material, launch film, then ads and social media. In India, do not advertise a project that needs RERA registration until it is registered, and plan space for the registration details in every design.",
      "The order matters because each piece uses the one before it. A brochure made before the plans are final gets made twice. An ad made before the logo is final looks like it belongs to another project.",
    ],
    sections: [
      {
        title: "Before you design",
        intro: "Collect these first. Missing facts delay a launch more often than design does.",
        items: [
          { title: "RERA status", text: "Registration number and certificate, or the date you expect them. This decides when advertising can start." },
          { title: "Final plans", text: "Layout and unit plans from the architect, with carpet areas confirmed." },
          { title: "The buyer", text: "First home, upgrade, investor or weekend home. One project can have two buyers, but one brochure cover cannot." },
          { title: "One reason", text: "The single thing this project has that the next one on the road does not." },
        ],
      },
      {
        title: "Design in this order",
        items: [
          { title: "Name and logo", text: "Check that the name is easy to say in Gujarati, Hindi and English, and that it reads well on a gate, a hoarding and a phone." },
          { title: "Plans and renders", text: "Redraw the plans so a family can read them. Mark renders as artist's impressions." },
          { title: "Brochure", text: "Location, layout, unit plans, amenities, specifications, developer and RERA details, in the order buyers ask." },
          { title: "Site board and hoardings", text: "Few words, one image, a phone number that can be read from a moving car." },
          { title: "Website and WhatsApp kit", text: "A page for the project, a light PDF of the brochure and a location pin the sales team can send in one tap." },
          { title: "Launch film", text: "Site, neighbourhood and renders, cut once for the event and once upright for phones." },
          { title: "Ads and social media", text: "Teasers, launch posts and answers to buyer questions, planned for the months after launch and not only the week of it." },
        ],
      },
      {
        title: "RERA in your designs",
        intro: "Leave room for these from the first layout. Adding them at the end is what spoils a clean design.",
        items: [
          { title: "Register first", text: "Section 3 of the RERA Act bars advertising, marketing, booking or selling a project before it is registered. Small projects, up to 500 square metres of land or eight apartments, are among the exceptions." },
          { title: "Number and website", text: "Section 11(2) asks for the registration number and the authority's website to be mentioned prominently in the advertisement or prospectus." },
          { title: "QR block in Gujarat", text: "Since 15 June 2025, GujRERA is reported to require a block with the project's QR code, registration number and portal address in ads. In print it goes in the top right corner, on the first page if there are several." },
          { title: "Video and social media", text: "The same reports say the block should stay on screen for at least three seconds in a video ad, and the registration number should be spoken in an audio ad." },
          { title: "Information board at site", text: "GujRERA Order 112 of November 2025 asks for a project information board at the site entrance. Reports give its size as 1.2 by 2 metres, with a QR code of at least 15 by 15 centimetres." },
        ],
      },
      {
        title: "On launch day",
        items: [
          { title: "One look everywhere", text: "Gate, standees, brochure, stage screen and WhatsApp messages should look like the same project." },
          { title: "Same facts everywhere", text: "Compare areas, amenities and phone numbers across every piece. Buyers do." },
          { title: "Someone filming", text: "Site visits and the event give you posts for the next few weeks. Ask people before you show their faces." },
          { title: "A next step", text: "Every piece should end with one action: call, message or visit." },
        ],
      },
    ],
    note: "This is design advice, not legal advice. Rules change and other states have their own, so ask your RERA consultant to check the current orders and approve the final text.",
    sources: [
      { label: "Real Estate (Regulation and Development) Act, 2016", href: "https://lddashboard.legislative.gov.in/sites/default/files/A2016-16_0.pdf" },
      { label: "Real Estate Law Journal on GujRERA's QR code rule for ads", href: "https://realestatelawjournal.in/gujarat-rera-makes-qr-code-and-registration-display-mandatory-in-all-real-estate-ads/" },
      { label: "Text of GujRERA Order 112 on site boards, on TaxBabuji", href: "https://taxbabuji.com/gujrera-order-112-date-28-11-2025-display-a-board-banner-at-the-project-site/" },
    ],
    faqs: [
      { q: "Can I post a teaser before RERA registration?", a: "Treat a teaser as an advertisement. If the project needs registration, wait for it, and ask your RERA consultant about anything you want to show earlier. You can still use the time to prepare the logo, brochure and film." },
      { q: "What if the plans change after the brochure is printed?", a: "Print a small first lot and keep the unit plans on their own pages, so one page can be replaced. Update the PDF and the website on the same day." },
      { q: "Do I need a website for one project?", a: "A single good page is enough for many projects. It gives buyers one correct place for the plans, location and RERA details, and gives your ads somewhere to send people." },
      { q: "Should the project have its own logo?", a: "Usually yes, with the developer's name beside it. The project gets its own character and the developer's name builds trust for the next one." },
    ],
    related: ["/real-estate/brochure-design/", "/real-estate/social-media/", "/work/social/siesta-farm/"],
  },
  {
    slug: "logo-checklist",
    path: "/guides/logo-checklist/",
    title: "Logo checklist",
    metaTitle: "Logo Design Checklist Before You Approve",
    seo: "Ten checks before you approve a new logo: small size, one colour, shop board, look-alikes, files, fonts and ownership under Indian copyright law.",
    line: "Ten checks to do before you say yes to a new logo.",
    published: "2026-12-22",
    updated: "2026-12-22",
    answerTitle: "The short answer",
    answer: [
      "Before you approve a logo, check that it reads at the size of a WhatsApp photo, works in one colour, looks right on your real shop board or pack, and does not resemble a competitor's. Then make sure you receive vector files, know which font was used and have the ownership in writing.",
      "Most people judge a logo on a white screen, at full size, for ten seconds. Your customers will never see it that way. These checks take less than an hour and are far cheaper than changing a printed board.",
    ],
    sections: [
      {
        title: "How it looks",
        items: [
          { title: "Make it tiny", text: "Set it as your WhatsApp photo and look at it in the chat list. If the name disappears, ask for a short version, such as a symbol or initial." },
          { title: "Take the colour away", text: "Print it in black. Bills, rubber stamps, engraving and courier labels have no gradients." },
          { title: "Put it on dark and on photos", text: "You need a version for dark backgrounds. Ask to see it now, not after the first banner." },
          { title: "Stand far from it", text: "Tape a printout to a wall and walk across the road. A shop board has to work from there." },
          { title: "Read it aloud to someone", text: "Show it to a person who has never heard the name. If they read it wrongly, the letters are too clever." },
        ],
      },
      {
        title: "Whether it is yours",
        items: [
          { title: "Look for twins", text: "Put the logo into Google image search, then check the brands your customers would compare you with." },
          { title: "Search the trade mark register", text: "The Trade Marks Registry has a free public search by name and by picture code. For a name you will invest in, let a trade mark attorney do a proper search." },
          { title: "Get the rights in writing", text: "In India the person who creates a design is usually its first owner unless they made it as your employee, and a transfer of copyright is valid only in writing with a signature. Paying the bill is not the same as a signed assignment." },
        ],
      },
      {
        title: "What you should receive",
        items: [
          { title: "Vector files", text: "AI, SVG or PDF files that can be enlarged to any size. A JPG alone will not make a clean signboard." },
          { title: "The small rulebook", text: "Colour codes for print and screen, the font names and their licences, the clear space, and the versions for light, dark and one colour." },
        ],
      },
    ],
    note: "The ownership point is general information, not legal advice. Speak to an intellectual property lawyer about your own agreement.",
    sources: [
      { label: "Copyright Act, 1957, sections 17 and 19", href: "https://copyright.gov.in/Copyright_Act_1957/chapter_iv.html" },
      { label: "Trade Marks Registry public search", href: "https://tmrsearch.ipindia.gov.in/ESEARCH" },
    ],
    faqs: [
      { q: "How many people should approve a logo?", a: "Few. Collect opinions from customers and staff, but let one or two people decide. A logo that has to please ten people usually ends up saying nothing." },
      { q: "Can I use a logo made by a free app or AI?", a: "For testing an idea, yes. For a business you plan to grow, read the terms first: the same shapes may be offered to others, and your rights to the result can be limited." },
      { q: "When should an old logo change?", a: "When it causes a real problem: people misread it, it fails on phones, or the business now does something else. Being bored of it is not a reason. Your customers see it far less than you do." },
      { q: "Which file should I send to a printer?", a: "A PDF or AI vector file with the colour codes. Send a PNG only for screens." },
    ],
    related: ["/services/logo-design/", "/guides/choose-branding-agency/", "/services/packaging-design/"],
  },
  {
    slug: "choose-branding-agency",
    path: "/guides/choose-branding-agency/",
    title: "Choose a branding agency",
    metaTitle: "How to Choose a Branding Agency in Vadodara",
    seo: "How to choose a branding agency in Vadodara: what to prepare, how to read a portfolio, questions to ask, what a proposal needs and warning signs.",
    line: "Questions to ask any agency in Vadodara before you sign, including us.",
    published: "2026-12-22",
    updated: "2026-12-22",
    answerTitle: "The short answer",
    answer: [
      "To choose a branding agency in Vadodara, first write down what you need and by when. Shortlist three agencies whose past work solves a problem like yours, meet the person who will actually do the work, and compare written proposals on scope, revisions, files and ownership, not on the total alone.",
      "We are a branding agency, so read this with that in mind. We have kept to questions that are fair to ask anyone, and you should ask us the same ones.",
    ],
    sections: [
      {
        title: "Before you call anyone",
        items: [
          { title: "Name the problem", text: "“We need a logo” is a task. “Buyers think we are smaller than we are” is a problem, and a good agency may suggest something other than a logo." },
          { title: "List the pieces", text: "Logo, stationery, brochure, packaging, website, social media. Mark what you need now and what can wait." },
          { title: "Decide who decides", text: "Choose the one person who gives the final yes. Projects slow down when this is unclear." },
          { title: "Set a budget range", text: "Say it openly. It helps an agency suggest the right scope instead of guessing." },
        ],
      },
      {
        title: "Reading a portfolio",
        items: [
          { title: "Look for range", text: "If every client looks the same, you will too." },
          { title: "Ask what they did", text: "Was it the whole brand or one post? Was it for a client or a concept? Both are fine if they tell you." },
          { title: "See it in real life", text: "Mockups always look good. Ask for a photograph of the printed box, or the link to the live site." },
          { title: "Look beyond your industry", text: "Experience in your sector helps, but it can also mean you get your competitor's ideas." },
        ],
      },
      {
        title: "Questions to ask",
        items: [
          { title: "Who will do the work?", text: "Meet that person, not only the one who sells it." },
          { title: "What happens in week one?", text: "A clear answer about research and questions is a good sign. Going straight to designs is not." },
          { title: "How many concepts and revisions?", text: "Any number can work, as long as it is written down." },
          { title: "Which files will I own?", text: "Ask for editable source files and a written transfer of rights when the work is complete." },
          { title: "What do you not do in house?", text: "Printing, shoots or development may go to partners. You should know who they are and who is responsible." },
          { title: "What happens after delivery?", text: "Ask who fixes a print problem or updates the website, and how that is charged." },
        ],
      },
      {
        title: "Warning signs",
        items: [
          { title: "Guaranteed results", text: "Nobody can promise the first position on Google, a number of leads or a viral post." },
          { title: "No written scope", text: "If it is not in the proposal, you will each remember it differently." },
          { title: "Only good news", text: "An agency that never disagrees with you is taking orders, not giving advice." },
          { title: "Rushed approval", text: "A discount that ends tonight is a sales tactic. Your brand will be around for years." },
        ],
      },
    ],
    faqs: [
      { q: "Agency or freelancer: which is better?", a: "A freelancer can be a very good choice for one clear piece, such as a logo or a flyer. An agency makes more sense when several pieces have to match, or when you need design, film and a website together." },
      { q: "Does the agency have to be in Vadodara?", a: "No, but it helps for shoots, print checks and packaging samples. For design and websites, clear communication matters more than distance." },
      { q: "Should I ask agencies for free sample designs?", a: "It is better to ask how they solved an earlier problem. Free samples are made without knowing your business, so they mostly show who can decorate quickly." },
      { q: "What should a branding proposal include?", a: "Scope, number of concepts and revisions, timeline, what you must provide, final files, ownership, payment terms and what is not included." },
    ],
    related: ["/services/logo-design/", "/services/graphic-design/", "/guides/logo-checklist/"],
  },
];
