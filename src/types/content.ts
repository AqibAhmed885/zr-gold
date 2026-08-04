export type FAQ = { id: string; category: string; question: string; answer: string };
export type BlogPost = { title: string; slug: string; excerpt: string; category: string; image: string; date: string; readingTime: string; author: string; body: string[]; seoTitle: string; seoDescription: string };
export type Category = { name: string; slug: string; group: "jewellery" | "bullion"; description: string; image: string };
