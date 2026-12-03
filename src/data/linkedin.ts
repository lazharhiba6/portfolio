// LinkedIn posts shown on the Writing page, in this order.
//
// To add one: on LinkedIn, open the post's "…" menu → "Embed this post",
// then copy two things from the code it gives you:
//   - the part of src after /embed/feed/update/ (urn:li:share:… or urn:li:ugcPost:…)
//   - the height value
export interface LinkedInPost {
  urn: string;
  height: number;
}

export const linkedinPosts: LinkedInPost[] = [
  { urn: 'urn:li:share:7526696370162876419', height: 1200 },
  { urn: 'urn:li:share:7521246789992235009', height: 1531 },
  { urn: 'urn:li:share:7525548855967297536', height: 942 },
  { urn: 'urn:li:ugcPost:7461468470988333057', height: 880 },
  { urn: 'urn:li:ugcPost:7388277630250409984', height: 754 },
  { urn: 'urn:li:ugcPost:7273442418241196033', height: 880 },
  { urn: 'urn:li:ugcPost:7266466924320985088', height: 859 },
];
