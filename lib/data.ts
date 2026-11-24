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
    id: "netball-leadership-appointment",
    title: "Celebrating women's leadership in Nigerian netball",
    category: "Sport leadership",
    date: "13 January 2026",
    summary:
      "AFFAN shared a congratulatory post following the appointment of Oluwatoyin Aluko as President of the Nigeria Netball Federation.",
    image: "/images/affan-leadership.jpeg",
    imageAlt: "Portrait of a woman in formal attire at an AFFAN leadership event",
    content: [
      "On 13 January 2026, AFFAN shared a public post congratulating Oluwatoyin Aluko on her appointment as President of the Nigeria Netball Federation.",
      "The announcement is a reminder of the importance of women being visible and influential throughout sport—as athletes, mentors and leaders.",
      "This update is based on AFFAN's public Facebook post. For the original announcement and further context, visit the association's page.",
    ],
    sourceUrl:
      "https://www.facebook.com/affannigeria/posts/pfbid02pQuqTT864XWnkrMcCcjp9PCChukHKerfyVBPuKyGE9AdJ1ayXnmF68i5cq7jWunrl",
  },
];
