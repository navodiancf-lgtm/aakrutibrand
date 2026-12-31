// Practical guides (/guides/ and /guides/<slug>/). Advice a business owner can use without hiring us.
// Text and FAQ answers (not titles) can link with [label](/path/ or https://...).
// Legal points need a source in `sources` or a link in the text. No prices, invented numbers or claims about other agencies.

export type Guide = {
  slug: string;
  path: string;
  title: string; // H1 and link text
  headline?: string; // a longer H1, when the title alone says too little
  metaTitle: string;
  seo: string; // meta description, 160 characters at most
  line: string;
  published: string; // ISO dates; change `updated` only when the advice changes
  updated: string;
  answerTitle: string;
  answer: string[]; // the first paragraph is the short answer: search and AI answers quote it
  sections: { title: string; intro?: string | string[]; items: { title: string; text: string; href?: string }[]; outro?: string | string[] }[]; // href turns the item title into a link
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
    related: ["/guides/dubai-off-plan-launch-checklist/", "/real-estate/brochure-design/", "/real-estate/social-media/", "/work/social/siesta-farm/"],
  },
  {
    slug: "dubai-off-plan-launch-checklist",
    path: "/guides/dubai-off-plan-launch-checklist/",
    title: "Dubai off-plan launch checklist",
    metaTitle: "Dubai Off-Plan Launch Branding Checklist",
    seo: "Launching an off-plan project in Dubai? A 5-step branding checklist covering naming, trust signals, RERA-ready ads, launch timeline and post-launch content.",
    line: "Five branding steps for developers, in the order we would do them.",
    published: "2026-12-25",
    updated: "2026-12-25",
    answerTitle: "Your brand is the product",
    answer: [
      "Off-plan project marketing in Dubai starts with one fact: buyers commit before a single floor is built, so for the first months your brand is the product.",
      "An off-plan buyer has no lobby to walk through. They judge the project by its name, its renders, its brochure, its ads and how quickly someone answers their question. If those feel generic or rushed, the project feels risky, however good the floor plans are.",
      "Dubai also sets clear rules on when and how you can market. RERA Circular 02-2025 tells developers not to market or promote a project until registration is complete and the escrow account is open, and it says every real estate advertisement must include a QR code linked to the project's marketing permit. So your branding has to be ready before the permit arrives, and compliant on the day it does.",
      "Here are the five branding steps we would complete before a Dubai off-plan launch, in the order we would do them.",
    ],
    sections: [
      {
        title: "Step 1: Lock the brand foundation before the permit",
        intro: "Build the brand while registration and escrow paperwork move forward, because none of this work is public yet.",
        items: [
          { title: "Buyer", text: "Decide who the project is really for. End users, such as families moving within Dubai, and investors, who look at yield, resale and the payment plan, want different messages. One launch rarely speaks well to both." },
          { title: "Positioning line", text: "One sentence that says why this project, in this location, for this buyer." },
          { title: "Name", text: "Check that it works in English and Arabic, is easy to say on a phone call, and is not already used by another project nearby." },
          { title: "Identity system", text: "Logo, colours, type and a render style that hold up on a site hoarding, an Instagram post and a 40-page brochure." },
        ],
      },
      {
        title: "Step 2: Build trust signals into every asset",
        intro: "Off-plan buyers have learned to look for proof. Property Finder's guide for agents advises pointing buyers to the project's escrow account, the Oqood registration and RERA-certified construction progress on Mashrooi, and to “trust audited progress, not brochures”. Good branding makes that proof easy to find.",
        items: [
          { title: "QR code space", text: "Reserve a place for the permit QR code in every ad and brochure layout from the start, so it is not squeezed in at the last minute." },
          { title: "Track record", text: "Give the developer's completed projects their own page or spread, with handover dates and photos of finished buildings." },
          { title: "Payment plan", text: "Show it as a clear visual timeline from booking to handover. Include the costs that sit outside the instalments, such as the 4% DLD registration fee, and say when each one is due." },
          { title: "Claims", text: "Avoid promises you can't prove, such as guaranteed returns or fixed handover dates you don't control. Specific and checkable beats loud." },
        ],
      },
      {
        title: "Step 3: Prepare a compliant launch kit",
        intro: "The launch kit is everything sales teams, brokers and ads will use in the first 60 days. Build it as one system, so every piece looks and sounds the same.",
        items: [
          { title: "Renders and walkthrough film", href: "/services/video-production/", text: "3D renders and a short film covering the exterior, lobby, a typical unit, amenities and views." },
          { title: "Brochure and floor-plan book", href: "/services/brochure-design/", text: "In English and Arabic, planned together rather than translated at the end." },
          { title: "Project website", href: "/services/website-design/", text: "A site or landing page with an enquiry form and a WhatsApp button that loads fast on mobile." },
          { title: "Ad creative set", text: "For Meta and Google in feed, story and display sizes, each with QR code space." },
          { title: "Broker kit", text: "Fact sheet, approved images, approved copy and the payment plan visual." },
        ],
        outro: "Permits go beyond ads. Dubai Land Department's Real Estate Ad Permit service, known as Trakheesi, covers activities such as online and outdoor ads, billboards, SMS campaigns, project launch events, exhibitions and seminars, each with its own documents. Leave time for them in your launch calendar.",
      },
      {
        title: "Step 4: Plan the launch timeline backwards",
        intro: "Fix the launch date and work back from it. Here is a sample 12-week plan that we would adjust for each project.",
        items: [
          { title: "Weeks 12 to 9", text: "Buyer research, positioning, name and identity." },
          { title: "Weeks 8 to 6", text: "Renders, walkthrough film and brochure design." },
          { title: "Weeks 5 to 3", text: "Website, ad creatives, broker kit and final Arabic versions." },
          { title: "Weeks 2 to 1", text: "Permits in hand, QR codes placed, final checks and broker briefing." },
          { title: "Launch week", text: "Event, ads live and every enquiry answered quickly." },
        ],
        outro: "If you plan to show the project at a property exhibition, DLD asks for the exhibition documents at least one month before the exhibition date, and only preliminary reservations are allowed there, not sales.",
      },
      {
        title: "Step 5: Keep the brand alive after launch day",
        intro: "Property Finder notes that most off-plan launches target handover in 18 to 36 months. That is a long time for a brand to go quiet.",
        items: [
          { title: "Progress updates", text: "Monthly posts and emails with real site photos, tied to verified construction progress." },
          { title: "Content calendar", href: "/services/social-media-marketing/", text: "Milestones, community stories and amenity reveals on social media." },
          { title: "Handover pack", text: "Designed in the same identity, so the last impression matches the first." },
        ],
      },
      {
        title: "Example: a mid-size launch",
        intro: "This is a hypothetical example, not a real project or client. Imagine “Sahara Grove”, a 120-unit mid-rise in a family-focused Dubai community, aimed at families moving up from renting.",
        items: [
          { title: "Foundation", text: "A calm, family-first positioning and a name tested in English and Arabic." },
          { title: "Trust", text: "The developer's finished buildings and a one-chart payment plan come early in the brochure." },
          { title: "Launch kit", text: "The walkthrough is built around the play area and the school run, with matching bilingual ads." },
          { title: "Timeline", text: "Work starts 12 weeks before launch, so permits and QR codes are ready on day one." },
          { title: "After launch", text: "A monthly “site diary” post keeps buyers engaged until handover." },
        ],
      },
      {
        title: "How Aakruti Branding can help",
        intro: "Aakruti Branding is a branding studio in Vadodara, India. We can work with developers in Dubai remotely, over WhatsApp and email. We design the pieces in this checklist: project logo and identity, brochures with plans, brand ad films, launch and event branding, exhibition stalls, project websites and ad creatives.",
        items: [
          { title: "Planning an off-plan launch in Dubai?", href: "/contact/", text: "Talk to us about your project." },
          { title: "Launching in Gujarat instead?", href: "/guides/real-estate-launch-checklist/", text: "Our real estate launch checklist covers GujRERA." },
        ],
      },
    ],
    note: "This is design advice, not legal advice. Check the current rules with DLD and RERA before you launch.",
    sources: [
      { label: "RERA Circular 02-2025 on marketing real estate projects (PDF)", href: "https://dubailand.gov.ae/media/ekpflxkw/compliance-with-law-no-8-of-2007-regarding-the-marketing-of-real-estate-projects.pdf" },
      { label: "Dubai Land Department: Real Estate Ad Permit", href: "https://dubailand.gov.ae/en/eservices/real-estate-permit-application/" },
      { label: "Property Finder's off-plan guide for agents", href: "https://www.propertyfinder.ae/partnerhub/the-fundamentals-every-agent-needs-to-know-about-off-plan-deals-in-dubai/" },
    ],
    faqs: [
      { q: "Can a developer start marketing an off-plan project before RERA registration?", a: "No. RERA Circular 02-2025 tells developers to refrain from marketing or promoting any real estate project until all registration requirements are met and the escrow account is open. Branding work can happen during this period; it just should not go public yet." },
      { q: "Does every off-plan ad in Dubai need a permit and a QR code?", a: "The same circular says developers need an official RERA permit before marketing, and that every real estate advertisement must include a QR code linked to the project's marketing permit. Launch events, exhibitions and seminars have their own permit types through DLD's Trakheesi service." },
      { q: "How early should branding start before an off-plan launch?", a: "We recommend about 12 weeks before launch for a mid-size project, and longer if the project needs a new name and identity from scratch." },
    ],
    related: ["/real-estate/off-plan-launch/", "/guides/dubai-developer-brand-identity/", "/guides/what-is-real-estate-branding/", "/real-estate/", "/guides/real-estate-launch-checklist/", "/real-estate/brochure-design/", "/real-estate/social-media/"],
  },
  {
    slug: "dubai-developer-brand-identity",
    path: "/guides/dubai-developer-brand-identity/",
    title: "Dubai developer brand identity",
    headline: "Real Estate Developer Brand Identity in Dubai: From Logo to Sales Gallery",
    metaTitle: "Real Estate Developer Brand Identity, Dubai",
    seo: "How to build a real estate developer brand identity in Dubai: project naming, an Arabic and English logo, simple brand rules and a sales gallery buyers trust.",
    line: "Five steps to a developer name that buyers recognise on every project.",
    published: "2026-12-27",
    updated: "2026-12-27",
    answerTitle: "The short answer",
    answer: [
      "A strong real estate developer brand identity in Dubai means a buyer recognises your company before they read the project’s name.",
      "Most launches get plenty of design: a project logo, renders, a brochure, a film. The company behind the project often gets one small line at the bottom of the page. Then the next launch arrives with a new agency, new colours and a new tone, and the developer starts from zero again.",
      "That is a risk in a busy market. Gulf News, citing Dubai Land Department (DLD) figures, reported that [186 new development companies](https://gulfnews.com/business/property/dubai-attracts-186-new-property-developers-in-first-seven-months-of-2026-1.500641994) entered Dubai in the first seven months of 2026. A buyer comparing two similar towers is also comparing two developers.",
      "Your brand identity is everything that stays the same from one project to the next: name, logo, colours, type, language, tone and the feel of your sales gallery. Here is how we would build it, in five steps. If you are preparing one specific launch, start with our [Dubai off-plan launch checklist](/guides/dubai-off-plan-launch-checklist/) instead.",
    ],
    sections: [
      {
        title: "Step 1: Decide how projects carry your name",
        intro: "Choose this before anyone draws a logo.",
        items: [
          { title: "Developer first", text: "Every project uses the company name and logo, with a simple project name beside it. This suits developers whose projects are alike." },
          { title: "Project first, developer signs", text: "Each project has its own logo, and “by [your company]” appears in a fixed place and size. This suits a mix of towers, villas and price levels." },
          { title: "Separate brands", text: "The projects don’t mention each other. Trust earned on one doesn’t help the next, so choose this only when the buyers are truly different." },
        ],
        outro: "For a new developer, we would usually start with the second option. Whichever you choose, settle it before you register the project name. [Renaming a registered project](https://dubailand.gov.ae/en/eservices/rename-project) means an application to DLD with your reasons, a no-objection letter from the main developer and a notice to investors.",
      },
      {
        title: "Step 2: Draw the logo in Arabic and English together",
        intro: "[Decree No. 6 of 2020](https://dlp.dubai.gov.ae/Legislation%20Reference/2020/Decree%20No.%20%286%29%20of%202020%20Regulating%20Advertisements%20in%20the%20Emirate%20of%20Dubai.html), which covers outdoor advertising in Dubai, asks for Arabic as the main language. It should fill at least half of the ad, at the top or on the right, with no spelling or grammar mistakes. So your Arabic name needs as much design care as the English one.",
        items: [
          { title: "One pair", text: "Design both versions at the same time, with the same weight and character." },
          { title: "Real sizes", text: "Test the pair on a site hoarding, a brochure spine and a WhatsApp profile photo." },
          { title: "One colour", text: "Make a version that works in etched glass, metal letters and a rubber stamp." },
          { title: "Protection", text: "Search the name, then apply for a trade mark early. The [Ministry’s process](https://www.moet.gov.ae/en/w/trademark-registration-2) includes an examination and a 30-day period in which others can object." },
        ],
        outro: "Our [logo checklist](/guides/logo-checklist/) has more checks to do before you approve a design.",
      },
      {
        title: "Step 3: Write rules people will really use",
        intro: "Nobody opens a 90-page brand book. Start with a few pages that answer four questions.",
        items: [
          { title: "What never changes?", text: "The developer’s logo position, the Arabic and English type, and the space for the permit QR code that [RERA requires in every real estate ad](https://dubailand.gov.ae/media/ekpflxkw/compliance-with-law-no-8-of-2007-regarding-the-marketing-of-real-estate-projects.pdf)." },
          { title: "What can change?", text: "Project colours, photography and headlines." },
          { title: "How do we speak?", text: "Choose facts over big words. Dubai Municipality launched [new outdoor advertising content guidelines](https://www.dm.gov.ae/advertising-content-guidelines-launched/) in October 2026, and they are [reported to ban](https://www.emirates247.com/uae/advertising-in-dubai-the-new-municipality-guide-bans-these-phrases-images-and-clothing-standards-on-billboards/6961) phrases such as “unparalleled in the world”." },
          { title: "Who says yes?", text: "Name one person who approves every piece, including the ones brokers make." },
        ],
      },
      {
        title: "Step 4: Repeat it in everything a buyer touches",
        intro: "Keep these pieces the same from launch to launch.",
        items: [
          { title: "Brochure", text: "Give every [project brochure](/real-estate/brochure-design/) the same developer page, with finished buildings, handover dates and who to call." },
          { title: "Website", text: "Keep project pages under one developer [website](/services/website-design/), so each launch adds to the last one." },
          { title: "Social media", text: "Run one developer account with a series for each project, not a new account for every launch." },
          { title: "Broker kit", text: "Share templates with the logo, facts and QR space locked, so brokers edit only their contact details." },
        ],
      },
      {
        title: "Step 5: Turn the sales gallery into your brand",
        intro: [
          "The gallery is where a buyer finally stands inside your identity. Two public examples, neither of them our work, show what developers put there. Wadan Developments’ Dubai gallery has [a furnished show apartment and a detailed scale model](https://www.khaleejtimes.com/property/wadan-developments-opens-sales-gallery-and-unveils-first-landmark-project-nuvana-in-dubai). Samana Developers says its Business Bay gallery displays [waterproofing and soundproofing systems](https://www.zawya.com/en/press-release/companies-news/samana-developers-strengthens-dubai-footprint-with-launch-of-a-new-sales-gallery-in-business-bay-d4320bjj) as well as appliances and finishes. Showing what is normally hidden behind a wall can earn trust.",
          "Plan the visit as a walk:",
        ],
        items: [
          { title: "Entrance", text: "The developer’s name first, the project’s name second." },
          { title: "Your story", text: "Finished projects and dates, before the visitor reaches the scale model." },
          { title: "Model and show apartment", text: "Labels in Arabic and English, in your brand type, with renders marked as artist’s impressions." },
          { title: "Materials table", text: "Real samples, named exactly as they are in the brochure." },
          { title: "Meeting room", text: "Payment plan, permit details and floor plans, in the same design on screen and on paper." },
          { title: "Way out", text: "One folder or one WhatsApp message that looks like the place they just left." },
        ],
      },
      {
        title: "Example: one developer, two projects",
        intro: [
          "This example is fictional. Sahrova and Lumarah are concept projects we designed for our own website, not real developments or clients.",
          "[Sahrova](/work/projects/sahrova/) is a tower rising out of the desert. [Lumarah](/work/projects/lumarah/) is a row of beachfront villas. Imagine that one developer is building both.",
        ],
        items: [
          { title: "What changes", text: "Sahrova keeps its sand, mist and height. Lumarah keeps its palms, glass and sea light. Each has its own logo and its own buyer." },
          { title: "What stays", text: "The “by” line in the same corner, one Arabic and English logo pair, the same developer page, the same materials table and the same plain way of writing." },
        ],
        outro: "A buyer who visited Sahrova last year walks into the Lumarah gallery and already knows whose it is.",
      },
      {
        title: "How Aakruti Branding can help",
        intro: [
          "Aakruti Branding is a branding studio in Vadodara, India. We can work with [real estate developers](/real-estate/) in Dubai remotely, over WhatsApp and email. We design logos and identity systems, brand guidelines, brochures, films, presentations, banners and websites, including the pieces a buyer sees inside a sales gallery. The interior fit-out stays with your interior team.",
          "Building a developer brand in Dubai? [Talk to us about your project](/contact/).",
        ],
        items: [],
      },
    ],
    note: "This is design advice, not legal advice. Check the current rules with DLD, RERA and Dubai Municipality before you advertise.",
    faqs: [
      { q: "What is the difference between a developer brand and a project brand?", a: "The project brand sells one project to one type of buyer. The developer brand belongs to the company and carries trust from one project to the next, so it should change slowly." },
      { q: "Does a developer’s logo need an Arabic version in Dubai?", a: "We recommend one. The outdoor advertising decree asks for Arabic as the main language of the ad, so your name will appear beside Arabic text on hoardings and billboards. Ask the authority that issues your permit how it treats logos and trade names." },
      { q: "What can a new developer show without any finished projects?", a: "Show what a buyer can check: the people running the company, the architect and contractor, the project’s registration and escrow details, and dated photos of site progress. Never present someone else’s buildings as your own." },
    ],
    related: ["/guides/what-is-real-estate-branding/", "/guides/dubai-off-plan-launch-checklist/", "/guides/logo-checklist/", "/real-estate/brochure-design/", "/work/projects/"],
  },
  {
    slug: "what-is-real-estate-branding",
    path: "/guides/what-is-real-estate-branding/",
    title: "What is real estate branding?",
    headline: "What Is Real Estate Branding and Why Do Dubai Projects Need It?",
    metaTitle: "What Is Real Estate Branding? Dubai Guide",
    seo: "Real estate branding explained: what it includes, how it differs from marketing, and four reasons off-plan projects in Dubai need it before launch.",
    line: "A plain answer for developers and brokers, and four reasons it matters more in Dubai than in most cities.",
    published: "2026-12-27",
    updated: "2026-12-27",
    answerTitle: "The short answer",
    answer: [
      "Real estate branding is the work of deciding what a project stands for, then making that visible in everything a buyer sees. That covers the name, the logo, the words, the renders, the brochure, the website, the ads and the sales gallery.",
      "Dubai projects need it for a simple reason. Most buyers here pay for a home that isn’t built yet, and they pick it from hundreds of launches. Until the building is finished, the brand is the only part of the project they can judge.",
    ],
    sections: [
      {
        title: "What real estate branding includes",
        intro: "Real estate branding has three layers. Each one depends on the one before it.",
        items: [
          { title: "Strategy", text: "Who the buyer is, what they compare you with, and one line that says why this project suits them." },
          { title: "Identity", text: "The name, the logo in English and Arabic, colours, type, the style of renders and photos, and the way you write." },
          { title: "Application", text: "Every piece a buyer or broker touches: brochure, floor plans, website, launch film, ad creatives, hoardings, broker kit and sales gallery." },
        ],
        outro: "It also works at two levels. A project brand sells one launch. A developer brand makes the next launch easier to sell. Our guide to [developer brand identity in Dubai](/guides/dubai-developer-brand-identity/) covers the second level.",
      },
      {
        title: "Branding is not the same as marketing",
        intro: "The two words get mixed up, so here is the split.",
        items: [
          { title: "Branding", text: "Decides what you say and how you look." },
          { title: "Marketing", text: "Puts that in front of buyers through ads, property portals, events, brokers and follow-up messages." },
        ],
        outro: [
          "Marketing without a brand can still bring enquiries. But every ad starts from zero, because nothing links it to the last one.",
          "Try a quick test. Cover the logo on your last five ads. If a buyer couldn’t tell they came from the same project, you have marketing but no brand yet.",
        ],
      },
      {
        title: "Why Dubai projects need it",
        items: [
          { title: "Buyers pay for something they can’t visit", text: "Off-plan activity made up 63.3% of total real estate investment activity in Dubai in 2025, according to the [Dubai Land Department’s annual data review](https://dubailand.gov.ae/en/open-data/research/dubai-real-estate-market-annual-data-review-2025). An off-plan buyer can’t walk through the lobby or check the view. They judge the renders, the brochure, the payment plan and how well the pieces fit together." },
          { title: "Buyers have a lot of choice", text: "About 250 new projects were launched in Dubai in the first five months of 2026, [Gulf Today reported](https://www.gulftoday.ae/business/2026/06/01/dubai-launched-250-real-estate-projects-worth-dhs75-billion-in-last-5-months), citing Dubai Land Department data. That is close to two a day. A project without a clear name, look and promise gets compared on price and payment plan alone." },
          { title: "Many buyers are new to the market", text: "The Dubai Land Department counted 29,312 new investors in the first quarter of 2026, [the Dubai Media Office said](https://mediaoffice.ae/en/news/2026/april/09-04/dubai-real-estate-transactions-surge-31-to-reach-aed252-billion-in-q1-2026). A first-time buyer has no history with your company. A consistent, professional brand is often the first proof they see that you are serious." },
          { title: "The rules reward a planned brand", text: "Dubai regulates how property is advertised. [RERA Circular 02-2025](https://dubailand.gov.ae/media/ekpflxkw/compliance-with-law-no-8-of-2007-regarding-the-marketing-of-real-estate-projects.pdf) says a developer must not market a project until it is registered and its escrow account is open. It also says every real estate ad must carry a QR code linked to the project’s marketing permit. Dubai’s outdoor advertising rules call for Arabic as the main language." },
        ],
        outro: "A brand planned around these rules has space for the QR code, an Arabic logo that matches the English one, and headlines built on facts. A brand planned without them gets redesigned in launch week. Our [Dubai off-plan launch checklist](/guides/dubai-off-plan-launch-checklist/) shows the order to do the work in.",
      },
      {
        title: "Example: what a name is worth in Dubai",
        intro: [
          "This is a public market example, not Aakruti Branding’s work.",
          "Dubai ranks first among world cities for branded residences, counting completed and planned projects, according to [Savills’ 2026 to 2027 report](https://www.savills.co.uk/insight-and-opinion/savills-news/397623/dubai-leads-global-branded-residences-market-as-middle-east-cities-feature-prominently-in-top-ten). These are homes that carry the name of a hotel, fashion or car brand.",
          "In the first half of 2026, branded homes in Dubai sold for 56% more per square foot than comparable non-branded homes. The figure comes from a Morgan’s International Realty report [covered by Khaleej Times](https://www.khaleejtimes.com/dubais-branded-residences-market-cools-on-volume-but-pricing-power-stays-strong).",
          "Part of that gap comes from finishes and hotel-style services, not from the name alone. But the lesson holds for a mid-size developer with no famous partner. Buyers pay more when a name they trust stands behind a clear promise. You can’t borrow that trust, but you can build it launch by launch.",
        ],
        items: [],
      },
      {
        title: "Where to start",
        items: [
          { title: "Positioning", text: "Write the positioning line before anyone opens design software." },
          { title: "Name and identity", text: "Fix the name and identity, in English and Arabic, before any public piece is made." },
          { title: "Launch kit", text: "Apply that identity to the whole launch kit as one system, not piece by piece." },
        ],
      },
      {
        title: "How Aakruti Branding can help",
        intro: [
          "Aakruti Branding is a branding studio in Vadodara, India. We can work with developers in Dubai remotely, over WhatsApp and email. We design project logos and identities, brochures, launch films, project websites and ad creatives for [real estate developers](/real-estate/).",
          "[Talk to us about your project](/contact/).",
        ],
        items: [],
      },
    ],
    note: "This is design advice, not legal advice. Check the current rules with DLD, RERA and Dubai Municipality before you advertise. The market figures come from the linked sources, read on 27 December 2026.",
    faqs: [
      { q: "Is real estate branding just a logo and a brochure?", a: "No. The logo and brochure are two outputs of it. Branding starts earlier, with who the buyer is and what the project promises them. It then sets the rules that keep every later piece consistent, from the first teaser ad to the handover pack." },
      { q: "Does a first-time developer need branding?", a: "Yes, and often more than an established one. A new developer has no finished buildings to point to, so buyers lean harder on what they can see. Our [developer brand identity guide](/guides/dubai-developer-brand-identity/) lists what a new developer can show instead." },
      { q: "Do real estate brokers need branding too?", a: "Yes. A brokerage often sells the same projects as its competitors, so its own name is what a client remembers. A clear logo, one look across listings and social posts, and a steady way of writing help a broker get recognised and called back." },
    ],
    related: ["/guides/dubai-developer-brand-identity/", "/guides/dubai-off-plan-launch-checklist/", "/real-estate/", "/real-estate/brochure-design/", "/real-estate/3d-renders/"],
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
    related: ["/services/logo-design/", "/guides/choose-branding-agency/", "/guides/dubai-developer-brand-identity/", "/services/packaging-design/"],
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
