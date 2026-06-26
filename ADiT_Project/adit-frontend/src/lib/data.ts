export type Document = {
  id: string;
  catalogNo: string;
  title: string;
  author: string;
  category: string;
  language: "Kiswahili" | "English";
  year: number;
  pages: number;
  downloads: number;
  description: string;
  coverTone: string; // tailwind bg class for placeholder cover
};

export const categories = [
  { name: "Spirit of Prophecy", count: 412, icon: "feather" },
  { name: "Sabbath School Lessons", count: 286, icon: "book-open" },
  { name: "Youth Ministries", count: 198, icon: "users" },
  { name: "Pathfinder", count: 154, icon: "compass" },
  { name: "Adventurer", count: 87, icon: "star" },
  { name: "Master Guide", count: 63, icon: "award" },
  { name: "Health Ministries", count: 121, icon: "heart-pulse" },
  { name: "Family Ministries", count: 96, icon: "home" },
  { name: "Stewardship", count: 58, icon: "wallet" },
  { name: "Evangelism", count: 174, icon: "megaphone" },
  { name: "Church Manuals", count: 42, icon: "scroll" },
  { name: "Articles", count: 309, icon: "newspaper" },
  { name: "Research Papers", count: 77, icon: "flask-conical" },
];

export const documents: Document[] = [
  {
    id: "1",
    catalogNo: "ADiT-0142",
    title: "Anga la Utukufu",
    author: "Gamaliel Paul",
    category: "Articles",
    language: "Kiswahili",
    year: 2025,
    pages: 29,
    downloads: 1240,
    description: "Mwongozo wa kuunganisha unajimu na maandiko matakatifu, ukichunguza utukufu wa uumbaji kupitia anga la nyota.",
    coverTone: "from-[#16213F] to-[#2F5D55]",
  },
  {
    id: "2",
    catalogNo: "ADiT-0089",
    title: "Nukuu za Afya",
    author: "Gamaliel Paul",
    category: "Health Ministries",
    language: "Kiswahili",
    year: 2024,
    pages: 29,
    downloads: 980,
    description: "Kanuni za NEWSTART na maandiko ya Ellen G. White juu ya afya bora na maisha matakatifu.",
    coverTone: "from-[#2F5D55] to-[#A87C25]",
  },
  {
    id: "3",
    catalogNo: "ADiT-0211",
    title: "Mwongozo wa Mafunzo ya Sabato",
    author: "Idara ya Sabbath School",
    category: "Sabbath School Lessons",
    language: "Kiswahili",
    year: 2026,
    pages: 96,
    downloads: 3420,
    description: "Masomo ya robo mwaka kwa makanisa yote ya SDA Tanzania, yaliyotafsiriwa na kuhaririwa kwa lugha rahisi.",
    coverTone: "from-[#A87C25] to-[#16213F]",
  },
  {
    id: "4",
    catalogNo: "ADiT-0305",
    title: "Pathfinder Knot Tying Handbook",
    author: "AY Ministries Department",
    category: "Pathfinder",
    language: "English",
    year: 2023,
    pages: 54,
    downloads: 2110,
    description: "Complete illustrated guide to lashing, knots, and pioneering skills for Pathfinder Clubs.",
    coverTone: "from-[#3A4868] to-[#A87C25]",
  },
  {
    id: "5",
    catalogNo: "ADiT-0167",
    title: "Ellen G. White: Maisha na Huduma",
    author: "Ofisi ya Heritage",
    category: "Spirit of Prophecy",
    language: "Kiswahili",
    year: 2022,
    pages: 212,
    downloads: 4870,
    description: "Historia kamili ya maisha ya Ellen G. White na mchango wake katika ujenzi wa Kanisa la SDA.",
    coverTone: "from-[#16213F] to-[#3A4868]",
  },
  {
    id: "6",
    catalogNo: "ADiT-0254",
    title: "Church Manual 2025 Edition",
    author: "General Conference of SDA",
    category: "Church Manuals",
    language: "English",
    year: 2025,
    pages: 268,
    downloads: 1567,
    description: "Official governing handbook for local church organization, policy, and procedure.",
    coverTone: "from-[#2F5D55] to-[#16213F]",
  },
];

export const stats = [
  { label: "Nyaraka Zilizohifadhiwa", value: "5,200+" },
  { label: "Watumiaji Waliosajiliwa", value: "10,400+" },
  { label: "Upakuaji kwa Mwezi", value: "1,300+" },
  { label: "Makanisa Yanayotumia", value: "180+" },
];
