export type IgType = "reel" | "post";

export type IgPerson =
  | "Dr. Sangeetha"
  | "Dr. Darshana Reddy"
  | "Medella Homoeo · Dr. Nishkala"
  | "Dr. Raksha Madhu"
  | "Dr. Mahendra M"
  | "Graphikardia Studio";

export type IgCategory =
  | "Obstetrics & Women's Health"
  | "Homoeopathy & Family Care"
  | "Lifestyle Medicine"
  | "Neurosurgery"
  | "Studio Work";

export interface IgMetrics {
  likes: number;
  comments: number;
  views: number;
}

export interface IgPost {
  id: string;
  type: IgType;
  handle: string;
  person: IgPerson;
  category: IgCategory;
  date: string;
  caption: string;
  tags: string[];
  videoUrl?: string;
  metrics: IgMetrics;
}

export const IG_PROFILE = "https://www.instagram.com/graphikardia";

export const postUrl = (p: IgPost) =>
  `https://www.instagram.com/${p.handle}/${p.type === "reel" ? "reel" : "p"}/${p.id}/`;

/* Reel covers downloaded from Instagram's CDN and hosted locally so they
   never expire or get blocked. Unlisted posts fall back to the live media
   endpoint below. */
const LOCAL_COVERS: Record<string, string> = {
  "Dc-m9R9Rjgo": "/work/ig/Dc-m9R9Rjgo.jpg",
  "DcNHRi-JC_9": "/work/ig/DcNHRi-JC_9.jpg",
  "DbM2q1Bp3ge": "/work/ig/DbM2q1Bp3ge.jpg",
  "Daz9jlwpd6G": "/work/ig/Daz9jlwpd6G.jpg",
  "DaHY97pxayN": "/work/ig/DaHY97pxayN.jpg",
  "DZ2oLTwSXNt": "/work/ig/DZ2oLTwSXNt.jpg",
  "DYRcNZcy_PZ": "/work/ig/DYRcNZcy_PZ.jpg",
  "DW3Ib_rEaaJ": "/work/ig/DW3Ib_rEaaJ.jpg",
  "DWAtzsFEyqH": "/work/ig/DWAtzsFEyqH.jpg",
  "DSjdSVOkUcM": "/work/ig/DSjdSVOkUcM.jpg",
  "DSZMOYggRZG": "/work/ig/DSZMOYggRZG.jpg",
  "DSJxBESCWH0": "/work/ig/DSJxBESCWH0.jpg",
  "DQJkpikEfDC": "/work/ig/DQJkpikEfDC.jpg",
  "DOTKv3ZgRcY": "/work/ig/DOTKv3ZgRcY.jpg",
  "DOaZ27WgSCK": "/work/ig/DOaZ27WgSCK.jpg",
  "DOV5yPckbkk": "/work/ig/DOV5yPckbkk.jpg",
  "DOezkSIk8vv": "/work/ig/DOezkSIk8vv.jpg",
  "DOtnm0rEuh2": "/work/ig/DOtnm0rEuh2.jpg",
  "DNXPoDvJuqO": "/work/ig/DNXPoDvJuqO.jpg",
  "DPET92ZgXr3": "/work/ig/DPET92ZgXr3.jpg",
  "DPoqiFuAVp9": "/work/ig/DPoqiFuAVp9.jpg",
  "DPeBy5zgeLA": "/work/ig/DPeBy5zgeLA.jpg",
  "DQLmpRuAWas": "/work/ig/DQLmpRuAWas.jpg",
  "DRwv7bIgTG9": "/work/ig/DRwv7bIgTG9.jpg",
  "DRWTxnNAVIU": "/work/ig/DRWTxnNAVIU.jpg",
  "DRKJKHTgWoX": "/work/ig/DRKJKHTgWoX.jpg",
  "DJIha3wBEkC": "/work/ig/DJIha3wBEkC.jpg",
  "DJDZzvaBg-9": "/work/ig/DJDZzvaBg-9.jpg",
  "DMziY45RBcp": "/work/ig/DMziY45RBcp.jpg",
  "DQd1-CKAdd4": "/work/ig/DQd1-CKAdd4.jpg",
};

/* Real, never-expiring Instagram thumbnail via the media-size endpoint. */
export const igMediaUrl = (p: IgPost) =>
  LOCAL_COVERS[p.id] ?? `https://www.instagram.com/p/${p.id}/media/?size=l`;

/* Person grouping order — Medella is pinned last per client's request. */
export const PERSON_ORDER: IgPerson[] = [
  "Dr. Sangeetha",
  "Dr. Darshana Reddy",
  "Dr. Raksha Madhu",
  "Dr. Mahendra M",
  "Graphikardia Studio",
  "Medella Homoeo · Dr. Nishkala",
];

export const WEIGHT: Record<string, number> = {
  "Dr. Sangeetha": 0,
  "Dr. Darshana Reddy": 1,
  "Dr. Raksha Madhu": 2,
  "Dr. Mahendra M": 3,
  "Graphikardia Studio": 4,
  "Medella Homoeo · Dr. Nishkala": 5,
};

export const instagramPosts: IgPost[] = [
  {
    id: "Dc-m9R9Rjgo",
    type: "reel",
    handle: "the.woman.wise.doc",
    person: "Dr. Sangeetha",
    category: "Obstetrics & Women's Health",
    date: "2026-09-04",
    caption:
      "She had a cesarean and still had to hear 'did she fail?'. Sangeetha's story is a reminder: birth isn't a test, and no mother owes anyone an explanation.",
    tags: ["#cesarean", "#nojudgement", "#motherhoodjourney", "#obgyn"],
    metrics: { likes: 26, comments: 1, views: 392 },
  },
  {
    id: "DcNHRi-JC_9",
    type: "reel",
    handle: "the.woman.wise.doc",
    person: "Dr. Sangeetha",
    category: "Obstetrics & Women's Health",
    date: "2026-08-28",
    caption:
      "The truth about your 'due date'? It's basically just a wild guess. Babies arrive anywhere between 37 and 42 weeks — only about 50% land close to the date.",
    tags: ["#pregnancyjourney", "#duedate", "#womenshealth", "#obgyn"],
    metrics: { likes: 10, comments: 0, views: 626 },
  },
  {
    id: "DbM2q1Bp3ge",
    type: "reel",
    handle: "the.woman.wise.doc",
    person: "Dr. Sangeetha",
    category: "Obstetrics & Women's Health",
    date: "2026-08-19",
    caption:
      "Turns out sex during pregnancy isn't nearly as taboo (or risky) as we make it out to be. Here's the truth, trimester by trimester.",
    tags: ["#pregnancyfacts", "#mythbusting", "#prenatalhealth"],
    metrics: { likes: 11, comments: 0, views: 84 },
  },
  {
    id: "Daz9jlwpd6G",
    type: "reel",
    handle: "the.woman.wise.doc",
    person: "Dr. Sangeetha",
    category: "Obstetrics & Women's Health",
    date: "2026-08-12",
    caption:
      "Normal delivery vs C-section — it's not about 'failing', it's about what's safest for you and your baby. There's no 'right' way to bring a baby into the world.",
    tags: ["#childbirtheducation", "#laboranddelivery", "#maternitycare"],
    metrics: { likes: 17, comments: 0, views: 34 },
  },
  {
    id: "DaHY97pxayN",
    type: "reel",
    handle: "the.woman.wise.doc",
    person: "Dr. Sangeetha",
    category: "Obstetrics & Women's Health",
    date: "2026-08-05",
    caption:
      "Newly pregnant and feeling overwhelmed? Your first antenatal visit happens between 6 and 12 weeks — ultrasound, blood parameters, and what to expect.",
    tags: ["#prenatalcare", "#healthypregnancy", "#firsttrimester"],
    metrics: { likes: 23, comments: 0, views: 482 },
  },
  {
    id: "DB1Wb0EszDE",
    type: "reel",
    handle: "the.woman.wise.doc",
    person: "Dr. Sangeetha",
    category: "Obstetrics & Women's Health",
    date: "2026-01-20",
    caption:
      "POV: your friend asks if her OTT gossips, and suddenly all the sand eating in your body makes total sense. Friend: 'san dimillara?'",
    tags: ["#justkidding"],
    metrics: { likes: 0, comments: 0, views: 0 },
  },
  {
    id: "DZ2oLTwSXNt",
    type: "reel",
    handle: "the_obgynexpert",
    person: "Dr. Sangeetha",
    category: "Obstetrics & Women's Health",
    date: "2026-06-21",
    caption:
      "Humbled and grateful to have been invited as the Chief Guest for the International Yoga Day celebration. What an honour to be part of this ceremony.",
    tags: ["#InternationalYogaDay", "#YogaForWellness"],
    metrics: { likes: 53, comments: 0, views: 454 },
  },
  {
    id: "DYRcNZcy_PZ",
    type: "reel",
    handle: "the_obgynexpert",
    person: "Dr. Sangeetha",
    category: "Obstetrics & Women's Health",
    date: "2026-05-10",
    caption:
      "Finally PCOS got its correct name: PMOS — Polyendocrine Metabolic Ovarian Syndrome. To treat PMOS, follow PMOS: Powerful Metabolism, Mindful habits, Ovulation restored, Strength regained.",
    tags: ["#PMOS", "#reproductivehealth"],
    metrics: { likes: 85, comments: 4, views: 1394 },
  },
  {
    id: "DW3Ib_rEaaJ",
    type: "reel",
    handle: "your_lifestyle_doctor",
    person: "Dr. Darshana Reddy",
    category: "Lifestyle Medicine",
    date: "2026-02-17",
    caption:
      "Perspective is a vital sign. The only thing we can't fix is a flatline. Everything else is just a complication we haven't managed yet. Take a breath, reset your vitals, keep moving.",
    tags: ["#perspectiveshift", "#mentalhealth", "#drdarshanareddy"],
    metrics: { likes: 102, comments: 0, views: 1601 },
  },
  {
    id: "DWAtzsFEyqH",
    type: "reel",
    handle: "your_lifestyle_doctor",
    person: "Dr. Darshana Reddy",
    category: "Lifestyle Medicine",
    date: "2026-02-10",
    caption:
      "New medicines in 2026 that every doctor must know. Swipe through before your next OPD shift — save this for your patients.",
    tags: ["#NewDrugs2026", "#doctorlife", "#pharmacology"],
    metrics: { likes: 70, comments: 1, views: 478 },
  },
  {
    id: "DSjdSVOkUcM",
    type: "reel",
    handle: "your_lifestyle_doctor",
    person: "Dr. Darshana Reddy",
    category: "Lifestyle Medicine",
    date: "2025-12-02",
    caption:
      "Hunger extends beyond physical feelings — it's a test of mental strength. The urge to eat is physical; the discipline to say no is mental. Control the mind, control the hunger.",
    tags: ["#hungercontrol", "#selfdiscipline", "#drdarshanareddy"],
    metrics: { likes: 74, comments: 1, views: 629 },
  },
  {
    id: "DQJkpikEfDC",
    type: "reel",
    handle: "your_lifestyle_doctor",
    person: "Dr. Darshana Reddy",
    category: "Lifestyle Medicine",
    date: "2025-09-08",
    caption:
      "STOP wasting your weekends on hangovers! A practical recovery protocol edited by Graphikardia & @mr.gk_gokul.",
    tags: ["#hangoverhack", "#drdarshanareddy"],
    metrics: { likes: 0, comments: 1, views: 0 },
  },
  {
    id: "DOezkSIk8vv",
    type: "reel",
    handle: "your_lifestyle_doctor",
    person: "Dr. Darshana Reddy",
    category: "Lifestyle Medicine",
    date: "2025-08-21",
    caption:
      "That 'just finished my shift' moment... and then comes one more patient update! Edited by Graphikardia & @mr.gk_gokul.",
    tags: ["#doctorlifestyle", "#drdarshanareddy"],
    metrics: { likes: 94, comments: 4, views: 644 },
  },
  {
    id: "DMziY45RBcp",
    type: "reel",
    handle: "your_lifestyle_doctor",
    person: "Dr. Darshana Reddy",
    category: "Lifestyle Medicine",
    date: "2025-06-24",
    caption:
      "Googling symptoms might give you more anxiety than answers. Self-medication without proper diagnosis can be risky. Trust a qualified doctor — not the internet.",
    tags: ["#stopselfmedication", "#drdarshanareddy"],
    metrics: { likes: 80, comments: 0, views: 814 },
  },
  {
    id: "DSZMOYggRZG",
    type: "reel",
    handle: "medella_homoeo",
    person: "Medella Homoeo · Dr. Nishkala",
    category: "Homoeopathy & Family Care",
    date: "2025-11-12",
    caption:
      "The scariest symptom isn't always the fever. Most parents watch the thermometer, but you need to watch their ribs. Here are the 3 red flags that should never be ignored in babies.",
    tags: ["#parentingtips", "#kidadvice", "#drnishkala"],
    metrics: { likes: 38, comments: 0, views: 208 },
  },
  {
    id: "DRwv7bIgTG9",
    type: "reel",
    handle: "medella_homoeo",
    person: "Medella Homoeo · Dr. Nishkala",
    category: "Homoeopathy & Family Care",
    date: "2025-10-14",
    caption:
      "STOP suppressing your digestion issues! Suppressing symptoms instead of targeting the root cause only makes things worse. Let's talk about digestion, the homoeopathic way.",
    tags: ["#digestion", "#guthealth", "#homoeopathy"],
    metrics: { likes: 9, comments: 0, views: 114 },
  },
  {
    id: "DRWTxnNAVIU",
    type: "reel",
    handle: "medella_homoeo",
    person: "Medella Homoeo · Dr. Nishkala",
    category: "Homoeopathy & Family Care",
    date: "2025-10-09",
    caption:
      "Is your life running on a DEAD battery? Always tired, brain fog, tingling hands — it could be a B12 deficiency. Here are the symptoms to watch out for.",
    tags: ["#b12deficiency", "#vitaminb12", "#drnishkala"],
    metrics: { likes: 8, comments: 0, views: 297 },
  },
  {
    id: "DRKJKHTgWoX",
    type: "reel",
    handle: "medella_homoeo",
    person: "Medella Homoeo · Dr. Nishkala",
    category: "Homoeopathy & Family Care",
    date: "2025-10-02",
    caption:
      "STOP letting knee pain control your life! Isometric quadriceps activation and seated heel press — movement you can do from a chair.",
    tags: ["#kneepainrelief", "#drnishkala"],
    metrics: { likes: 18, comments: 0, views: 410 },
  },
  {
    id: "DQLmpRuAWas",
    type: "reel",
    handle: "medella_homoeo",
    person: "Medella Homoeo · Dr. Nishkala",
    category: "Homoeopathy & Family Care",
    date: "2025-09-11",
    caption:
      "Why your homoeopathic treatment will be different. Watch Part 2 — how root-cause medicine is prescribed case by case.",
    tags: ["#homeopathicmedicine", "#drnishkala"],
    metrics: { likes: 0, comments: 0, views: 0 },
  },
  {
    id: "DPoqiFuAVp9",
    type: "reel",
    handle: "medella_homoeo",
    person: "Medella Homoeo · Dr. Nishkala",
    category: "Homoeopathy & Family Care",
    date: "2025-09-05",
    caption:
      "Real stories, real healing. Osteoarthritis — how homoeopathy offered long-term relief at Medella Homoeo Clinic, Yeshwanthpur.",
    tags: ["#osteoarthritisrelief", "#drnishkala"],
    metrics: { likes: 11, comments: 0, views: 179 },
  },
  {
    id: "DPET92ZgXr3",
    type: "reel",
    handle: "medella_homoeo",
    person: "Medella Homoeo · Dr. Nishkala",
    category: "Homoeopathy & Family Care",
    date: "2025-09-02",
    caption:
      "Sitting for long hours at your desk? That nagging back pain isn't just 'part of the job.' At Medella Homoeo Clinic, we focus on root-cause healing.",
    tags: ["#backpainrelief", "#drnishkala"],
    metrics: { likes: 35, comments: 0, views: 329 },
  },
  {
    id: "DOaZ27WgSCK",
    type: "reel",
    handle: "medella_homoeo",
    person: "Medella Homoeo · Dr. Nishkala",
    category: "Homoeopathy & Family Care",
    date: "2025-08-18",
    caption:
      "Are migraines taking over your life? At Medella Homoeo Clinic we treat the root cause for long-term relief. Comment MIGRAINE below to start.",
    tags: ["#migrainerelief", "#drnishkala"],
    metrics: { likes: 72, comments: 5, views: 471 },
  },
  {
    id: "DOTKv3ZgRcY",
    type: "reel",
    handle: "medella_homoeo",
    person: "Medella Homoeo · Dr. Nishkala",
    category: "Homoeopathy & Family Care",
    date: "2025-08-01",
    caption:
      "Discover Medella Homoeo Clinic — your trusted destination for natural healing and holistic healthcare.",
    tags: ["#MedellaHomoeoClinic", "#homeopathyclinic"],
    metrics: { likes: 16, comments: 0, views: 135 },
  },
  {
    id: "DPeBy5zgeLA",
    type: "post",
    handle: "medella_homoeo",
    person: "Medella Homoeo · Dr. Nishkala",
    category: "Homoeopathy & Family Care",
    date: "2025-09-15",
    caption:
      "STOP scrolling: are you or your child suffering from a silent epidemic? Vitamin D deficiency is alarmingly common in Bengaluru.",
    tags: ["#vitaminddeficiency", "#drnishkala"],
    metrics: { likes: 9, comments: 0, views: 0 },
  },
  {
    id: "DSJxBESCWH0",
    type: "reel",
    handle: "shecareby_dr.raksha",
    person: "Dr. Raksha Madhu",
    category: "Obstetrics & Women's Health",
    date: "2025-10-28",
    caption:
      "Clearing the confusion around PCOS and PCOD! Are they the same condition? Are they different? And what does it mean for your health?",
    tags: ["#pcosfaqs", "#womenshealth", "#drrakshamadhu"],
    metrics: { likes: 13, comments: 0, views: 309 },
  },
  {
    id: "DNXPoDvJuqO",
    type: "reel",
    handle: "shecareby_dr.raksha",
    person: "Dr. Raksha Madhu",
    category: "Obstetrics & Women's Health",
    date: "2025-07-15",
    caption:
      "You carried the life, we carried the care. From heartbreak to happiness — one brave mother's journey proves hope, expertise and constant care create miracles.",
    tags: ["#maternity", "#drrakshamadhu"],
    metrics: { likes: 22, comments: 0, views: 314 },
  },
  {
    id: "DOtnm0rEuh2",
    type: "reel",
    handle: "drmahendra.forbrains",
    person: "Dr. Mahendra M",
    category: "Neurosurgery",
    date: "2025-08-12",
    caption:
      "Inside the OT — the Neuro-Navigation System in action. Dr Mahendra M, Consultant Neurosurgeon.",
    tags: ["#DrMahendraM", "#neurosurgeon"],
    metrics: { likes: 14, comments: 0, views: 235 },
  },
  {
    id: "DOV5yPckbkk",
    type: "reel",
    handle: "drmahendra.forbrains",
    person: "Dr. Mahendra M",
    category: "Neurosurgery",
    date: "2025-07-20",
    caption:
      "Chiari Malformation with Syringomyelia — rare but treatable. At Altius Hospital, expert neurosurgeon Dr Mahendra M.",
    tags: ["#chiarimalformation", "#DrMahendraM"],
    metrics: { likes: 0, comments: 0, views: 0 },
  },
  {
    id: "DJIha3wBEkC",
    type: "reel",
    handle: "graphikardia",
    person: "Graphikardia Studio",
    category: "Studio Work",
    date: "2025-05-28",
    caption:
      "Protecting Our Shared Home: the responsibility of 1.45 billion Indians. A powerful speech by Yatin Basker — real change begins with us. Graphikardia Edits, part 2.",
    tags: ["#graphikardiadesigns", "#climateactionindia"],
    metrics: { likes: 10, comments: 0, views: 58 },
  },
  {
    id: "DJDZzvaBg-9",
    type: "reel",
    handle: "graphikardia",
    person: "Graphikardia Studio",
    category: "Studio Work",
    date: "2025-05-15",
    caption:
      "POWERFUL WORDS. PURPOSEFUL EDITS. We take on impactful storytelling — where voice meets visuals to ignite change.",
    tags: ["#GraphikardiaEdits", "#YatinBasker"],
    metrics: { likes: 8, comments: 0, views: 64 },
  },
  {
    id: "DQd1-CKAdd4",
    type: "post",
    handle: "graphikardia",
    person: "Graphikardia Studio",
    category: "Studio Work",
    date: "2025-10-31",
    caption:
      "Photo shared by Graphikardia, tagging @your_lifestyle_doctor.",
    tags: ["#graphikardia"],
    metrics: { likes: 11, comments: 1, views: 0 },
  },
];