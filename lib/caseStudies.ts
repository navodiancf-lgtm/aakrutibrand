// Client case studies built from social posts (/work/social/<slug>/). Pictures in /public/social/<client>-<n>.webp.
// Describe only what the posts show. No results, reach, budgets or client quotes unless the owner supplies them.
import { socialClients } from "./content";

export type CaseStudy = {
  slug: string;
  path: string;
  client: string;
  handle: string;
  title: string; // H1 and link text
  metaTitle: string;
  seo: string; // meta description, 160 characters at most
  line: string;
  facts: { k: string; v: string }[];
  answerTitle: string;
  answer: string[]; // the first paragraph has to make sense on its own
  posts: { src: string; alt: string; title: string; text: string }[];
  lessonsTitle: string;
  lessons: { title: string; text: string }[];
  related: string[];
};

type Input = Omit<CaseStudy, "path" | "client" | "handle" | "posts"> & {
  feed: string; // slug in socialClients
  posts: { n: number; alt: string; title: string; text: string }[];
};

const build = ({ feed, posts, ...c }: Input): CaseStudy => {
  const s = socialClients.find((x) => x.slug === feed)!;
  return {
    ...c,
    path: `/work/social/${c.slug}/`,
    client: s.name,
    handle: s.handle,
    posts: posts.map(({ n, ...p }) => ({ ...p, src: `/social/${feed}-${n}.webp` })),
  };
};

export const caseStudies: CaseStudy[] = [
  build({
    slug: "siesta-farm",
    feed: "siesta-farm",
    title: "Siesta Farm",
    metaTitle: "Siesta Farm: Plot Marketing on Instagram",
    seo: "How we designed Instagram posts for Siesta Farm, leisure homes and plots in Vadodara: five posts, the buyer question behind each and what to borrow.",
    line: "Selling land on Instagram, where there is no building to photograph.",
    facts: [
      { k: "Sector", v: "Plots and leisure homes" },
      { k: "Where", v: "Vadodara, Gujarat" },
      { k: "What we made", v: "Social media posts" },
      { k: "Language", v: "English" },
    ],
    answerTitle: "The problem with plots",
    answer: [
      "Aakruti Branding designs social media posts for Siesta Farm, a leisure homes and plots brand in Vadodara, Gujarat. A plot is hard to advertise because there is little to see: no lobby, no sample flat, no view from the tenth floor. So each post sells either the life that will happen there, or the answer to a question a careful buyer is already asking.",
      "The green comes from the logo and the lawns. The logo sits at the top and the office address and phone number at the bottom of every post, so a post forwarded on WhatsApp still tells people where to call.",
    ],
    posts: [
      { n: 2, alt: "Siesta post: a family sitting on the grass beside the words Buying a plot? You don't have to figure it all out alone", title: "Start with the worry", text: "“Buying a plot?” is set large, and the line under it takes the fear out: you don't have to figure it all out alone. The family sits on grass, not in front of a render, because grass is what is being sold." },
      { n: 4, alt: "Siesta post in a question and answer card: is buying land a good long-term decision?", title: "Answer the hard question", text: "A question and answer card on whether land is a good long-term decision. It ends by telling buyers to check the location, development and purpose before investing. Honest advice is more believable than another offer." },
      { n: 5, alt: "Siesta post: a pencil sketch of a house turning into the finished home, under the words Every plot is a canvas", title: "Show the empty plot as a promise", text: "Half pencil sketch, half finished home, with the hand still drawing. One picture explains what a plot is: a place where the buyer decides what comes next." },
      { n: 1, alt: "Siesta post: friends playing carrom, with chess and table tennis on either side, under the words Land that grows, values that multiply", title: "Sell the weekend", text: "Carrom in colour in the middle, chess and table tennis in grey at the sides. The post is about land, but the picture is about the people who will use it." },
      { n: 3, alt: "Siesta post: a phone showing a search for weekend homes near Vadodara, above a white leisure home with a red roof", title: "Meet buyers where they search", text: "A phone, a search for weekend homes near Vadodara, and the home standing below it. It mirrors what an interested buyer does next." },
    ],
    lessonsTitle: "What developers can borrow",
    lessons: [
      { title: "One question per post", text: "If a post needs two headlines, it is two posts." },
      { title: "Photograph the use, not the land", text: "An empty field looks like every other empty field. People on it do not." },
      { title: "Put the address on every post", text: "Property posts travel on WhatsApp, away from your profile and its contact button." },
      { title: "Tell buyers what to check", text: "A brand that helps you compare feels safer than one that hurries you." },
    ],
    related: ["/guides/real-estate-launch-checklist/", "/real-estate/social-media/", "/real-estate/brochure-design/"],
  }),
  build({
    slug: "kidney-care-hospital",
    feed: "kidneycare-hospital",
    title: "Kidney Care Hospital",
    metaTitle: "Kidney Care Hospital: Social Media Design",
    seo: "How we designed Gujarati and Hindi health posts for Kidney Care Hospital, Vadodara: five posts, the design choice behind each and tips for clinics.",
    line: "Kidney health, explained in the language patients speak at home.",
    facts: [
      { k: "Sector", v: "Healthcare" },
      { k: "Where", v: "Vadodara, Gujarat" },
      { k: "What we made", v: "Social media posts" },
      { k: "Languages", v: "Gujarati, Hindi, English" },
    ],
    answerTitle: "Medical, but not frightening",
    answer: [
      "Aakruti Branding designs social media posts for Kidney Care Hospital, a super-speciality hospital in Vadodara, Gujarat. The posts explain kidney and urology topics in Gujarati and Hindi, with the medical words people already know kept in English. Every post carries the two doctors' names and faces, the phone number and the address.",
      "Health posts can easily scare people or bury them in terms. Here each one takes a single idea, says it in a large headline and uses a clean blue and teal palette taken from the hospital's logo.",
    ],
    posts: [
      { n: 1, alt: "Gujarati post for Kidney Care Hospital: a worried woman holding a glucose meter, with two kidneys drawn in sugar on the table", title: "Two kidneys made of sugar", text: "The headline asks, in Gujarati: your sugar is in control, but are your kidneys safe? The kidneys on the table are drawn in sugar, so the link between diabetes and kidney health is clear before you read the text." },
      { n: 2, alt: "Hindi post comparing what a urologist treats with what a nephrologist treats", title: "Which doctor do I need?", text: "Urologist or nephrologist is a real confusion. Two panels and a small “vs” list what each one treats, in Hindi, so the family can decide whom to call." },
      { n: 4, alt: "Gujarati post: a gloved hand holding two kidneys above six icons for healthy kidney habits", title: "Six habits, six icons", text: "Weight, water, blood sugar, exercise, no smoking and good food. Each habit is an icon with a few words, which makes the post easy to save and send to a parent." },
      { n: 3, alt: "Gujarati post: a stethoscope curling around a blue model of the kidneys and bladder", title: "Name the problem, list the help", text: "The question sits at the top, the available treatments sit below as a short list. A stethoscope wraps around the kidneys, so the subject reads even at thumbnail size." },
      { n: 5, alt: "Gujarati post about men's health problems, with five faded portraits of men of different ages", title: "A private topic, treated with respect", text: "Men's health is hard to talk about. The portraits are faded, the tone is calm and the closing line says not to ignore the problem out of shame." },
    ],
    lessonsTitle: "What clinics can borrow",
    lessons: [
      { title: "Write as patients speak", text: "Gujarati or Hindi for the sentence, English for the word they heard from the doctor." },
      { title: "Keep the doctors visible", text: "People choose a doctor, not a building. Same place, same size, every time." },
      { title: "One picture, one idea", text: "If the picture needs a caption to make sense, look for another picture." },
      { title: "Let a doctor check every word", text: "Design can make a post clear. Only the doctor can make it correct." },
    ],
    related: ["/services/social-media-marketing/", "/services/graphic-design/", "/guides/choose-branding-agency/"],
  }),
  build({
    slug: "canstar-light",
    feed: "canstarlightca",
    title: "Canstar Light",
    metaTitle: "Canstar Light: Festive Social Media Design",
    seo: "How we designed festive social media posts for Canstar Light, a permanent holiday lighting brand in Canada, from our studio in Vadodara, India.",
    line: "Snow, Santa and Halloween, designed in Vadodara for homes in Canada.",
    facts: [
      { k: "Sector", v: "Home lighting" },
      { k: "Where", v: "Canada" },
      { k: "What we made", v: "Social media posts" },
      { k: "Language", v: "English" },
    ],
    answerTitle: "One product, many festivals",
    answer: [
      "Aakruti Branding, a studio in Vadodara, Gujarat, designs social media posts for Canstar Light, a Canadian brand of permanent outdoor holiday lighting. The lights stay on the house all year and change with an app, so the posts had to show one product in many moods: Christmas, Halloween and an ordinary evening.",
      "The house is the hero every time. It is always shown after dark, the lights are the brightest thing in the frame, and the offer sits in one clear line at the bottom.",
    ],
    posts: [
      { n: 1, alt: "Canstar post: Santa looking at a modern house lit in many colours, with the words No more ladders this festive season", title: "Sell the job they won't do again", text: "“No more ladders” says more than any feature. Everyone who has hung lights in the cold knows the feeling. The features follow as four small icons." },
      { n: 2, alt: "Canstar post: a brick and stone home with warm lights along the roofline, under the words Bring home the Christmas glow", title: "Then the quiet version", text: "The same season without Santa: warm lights along one roofline and gold lettering. It speaks to people who want their home to look elegant, not loud." },
      { n: 6, alt: "Canstar post: a house lit in orange with pumpkins, bats and a full moon, under the words Skip the ladders", title: "Same promise, new festival", text: "For Halloween the headline idea stays and the world around it changes: orange light, pumpkins, a full moon. Permanent lighting is easier to believe when you see it in two seasons." },
      { n: 4, alt: "Canstar post: a phone with the lighting app in front of a house lit in blue, under the words Your home, smarter", title: "Show the control", text: "The app gets a post of its own. Three short lines, control, schedule and set, explain how it works, with a blue-lit house behind the phone." },
    ],
    lessonsTitle: "What seasonal brands can borrow",
    lessons: [
      { title: "Keep one idea across festivals", text: "Change the scene, not the promise. People remember the line by the second season." },
      { title: "Design for the customer's street", text: "Canadian homes, Canadian snow. A stock picture from elsewhere breaks the spell." },
      { title: "Give features their own post", text: "The emotional post opens the door. The practical one answers how it works." },
      { title: "Distance is not the hard part", text: "Approvals can happen over email or WhatsApp. Understanding the customer's festival is where the work is." },
    ],
    related: ["/services/social-media-marketing/", "/services/graphic-design/", "/services/website-design/"],
  }),
];
