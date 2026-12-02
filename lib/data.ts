export interface ImpactUpdate {
  id: string;
  title: string;
  category: string;
  date: string;
  summary: string;
  image: string;
  imageAlt: string;
  content: string[];
  sourceUrl: string;
}

export const impactUpdates: ImpactUpdate[] = [
  {
    id: "athletes-in-community",
    title: "Former athletes strengthening their communities",
    category: "Community",
    date: "AFFAN magazine",
    summary:
      "AFFAN brings former female athletes together around mentorship, participation and community development.",
    image: "/images/magazine/magazine-page-17-02.png",
    imageAlt: "AFFAN members gathered for a community programme",
    content: [
      "The Association of Former Female Athletes of Nigeria creates spaces where former athletes can continue to contribute through sport.",
      "Community gatherings connect experience with opportunity, helping women and girls build confidence, networks and lasting relationships.",
      "This story is drawn from the AFFAN magazine publication.",
    ],
    sourceUrl:
      "https://www.facebook.com/affannigeria/",
  },
  {
    id: "sport-and-participation",
    title: "Keeping women active, visible and connected",
    category: "Sport participation",
    date: "AFFAN magazine",
    summary:
      "Magazine moments highlighting participation, inclusion and the continuing influence of female athletes.",
    image: "/images/magazine/magazine-page-17-03.png",
    imageAlt: "AFFAN members celebrating together at an association event",
    content: [
      "Participation in sport builds health, confidence and stronger community ties.",
      "AFFAN's programme work places former athletes at the centre of activities that inspire younger participants and celebrate women's achievements.",
      "This story is drawn from the AFFAN magazine publication.",
    ],
    sourceUrl: "https://www.facebook.com/affannigeria/",
  },
  {
    id: "women-in-sport",
    title: "Women represented across sport and leadership",
    category: "Leadership",
    date: "AFFAN magazine",
    summary:
      "AFFAN celebrates women contributing to sport as athletes, organisers, mentors and leaders.",
    image: "/images/magazine/magazine-page-47-02.png",
    imageAlt: "AFFAN member speaking at a sports event",
    content: [
      "Women contribute to sport in every role: on the field, in administration, in mentoring and across community programmes.",
      "The AFFAN magazine documents the association's commitment to visibility, representation and sustained leadership.",
      "This story is drawn from the AFFAN magazine publication.",
    ],
    sourceUrl: "https://www.facebook.com/affannigeria/",
  },
];
