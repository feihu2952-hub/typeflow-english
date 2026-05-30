// src/lib/sentences.ts
// Static seed sentences — loaded on first DB migration via prisma/seed.ts
// Also used as fallback when DB is unavailable (development).

import type { Sentence } from "@/types";

export const SEED_SENTENCES: Omit<Sentence, "id" | "isPublic">[] = [
  // ── Daily ──────────────────────────────────────────────────────────────────
  { en: "I didn't expect it to be this difficult.", zh: "我没想到会这么难。", level: "INTERMEDIATE", category: "Daily", source: null, tags: ["conversation"] },
  { en: "Could you please speak more slowly?", zh: "你能说慢一点吗？", level: "BEGINNER", category: "Daily", source: null, tags: ["request"] },
  { en: "I have no idea what you mean.", zh: "我完全不明白你的意思。", level: "INTERMEDIATE", category: "Daily", source: null, tags: ["conversation"] },
  { en: "Let me know if you need anything else.", zh: "如果你还需要什么，请告诉我。", level: "INTERMEDIATE", category: "Daily", source: null, tags: ["service"] },
  { en: "That's not exactly what I had in mind.", zh: "这并不完全是我想的那样。", level: "INTERMEDIATE", category: "Daily", source: null, tags: [] },
  { en: "It completely slipped my mind.", zh: "我完全忘了这件事。", level: "INTERMEDIATE", category: "Daily", source: null, tags: ["idiom"] },
  { en: "There's no easy way to say this.", zh: "这件事没有什么好的说法。", level: "ADVANCED", category: "Daily", source: null, tags: [] },
  { en: "Could you do me a favor?", zh: "你能帮我一个忙吗？", level: "BEGINNER", category: "Daily", source: null, tags: ["request"] },

  // ── Movies ─────────────────────────────────────────────────────────────────
  { en: "Life is like a box of chocolates. You never know what you're gonna get.", zh: "人生就像一盒巧克力，你永远不知道下一颗是什么口味。", level: "INTERMEDIATE", category: "Movie", source: "Forrest Gump (1994)", tags: ["famous", "metaphor"] },
  { en: "Get busy living, or get busy dying.", zh: "要么忙着活，要么忙着死。", level: "INTERMEDIATE", category: "Movie", source: "The Shawshank Redemption (1994)", tags: ["famous", "motivation"] },
  { en: "Hope is a good thing, maybe the best of things, and no good thing ever dies.", zh: "希望是美好的，也许是人间至善，而美好的事物永不消逝。", level: "ADVANCED", category: "Movie", source: "The Shawshank Redemption (1994)", tags: ["famous", "hope"] },
  { en: "You mustn't be afraid to dream a little bigger, darling.", zh: "你不必害怕去做更大的梦，亲爱的。", level: "INTERMEDIATE", category: "Movie", source: "Inception (2010)", tags: ["famous"] },
  { en: "An idea is like a virus. Resilient. Highly contagious.", zh: "一个想法就像病毒一样，有生命力，传染性极强。", level: "ADVANCED", category: "Movie", source: "Inception (2010)", tags: [] },
  { en: "I'm the king of the world!", zh: "我是世界之王！", level: "BEGINNER", category: "Movie", source: "Titanic (1997)", tags: ["famous"] },
  { en: "I'll never let go, Jack. I'll never let go.", zh: "我永远不会放手，杰克，永远不会。", level: "INTERMEDIATE", category: "Movie", source: "Titanic (1997)", tags: ["famous"] },
  { en: "To infinity and beyond!", zh: "飞向宇宙，浩瀚无垠！", level: "BEGINNER", category: "Movie", source: "Toy Story (1995)", tags: ["famous"] },
  { en: "Just keep swimming.", zh: "继续游，继续游。", level: "BEGINNER", category: "Movie", source: "Finding Nemo (2003)", tags: ["famous", "motivation"] },
  { en: "Why so serious?", zh: "为什么那么严肃？", level: "BEGINNER", category: "Movie", source: "The Dark Knight (2008)", tags: ["famous"] },
  { en: "Elementary, my dear Watson.", zh: "这很简单，我亲爱的华生。", level: "BEGINNER", category: "Movie", source: "Sherlock Holmes", tags: ["famous"] },

  // ── TV Shows ───────────────────────────────────────────────────────────────
  { en: "How you doin'?", zh: "你好吗？", level: "BEGINNER", category: "TV Show", source: "Friends — Joey Tribbiani", tags: ["famous", "greeting"] },
  { en: "We were on a break!", zh: "我们当时是分开的！", level: "BEGINNER", category: "TV Show", source: "Friends — Ross Geller", tags: ["famous"] },
  { en: "I'm not great at the advice. Can I interest you in a sarcastic comment?", zh: "我不擅长给建议，要不要来一句讽刺的话？", level: "ADVANCED", category: "TV Show", source: "Friends — Chandler Bing", tags: ["humor", "sarcasm"] },
  { en: "I am the one who knocks.", zh: "我就是那个来敲门的人。", level: "INTERMEDIATE", category: "TV Show", source: "Breaking Bad — Walter White", tags: ["famous", "drama"] },
  { en: "I am not in danger, Skyler. I am the danger.", zh: "我不是处于危险之中，斯凯勒，我就是危险本身。", level: "ADVANCED", category: "TV Show", source: "Breaking Bad — Walter White", tags: ["famous", "drama"] },
  { en: "You know nothing, Jon Snow.", zh: "你什么都不知道，琼恩·雪诺。", level: "INTERMEDIATE", category: "TV Show", source: "Game of Thrones", tags: ["famous"] },
  { en: "Winter is coming.", zh: "凛冬将至。", level: "BEGINNER", category: "TV Show", source: "Game of Thrones — House Stark", tags: ["famous"] },

  // ── Novels (Public Domain or Famous Quotes) ───────────────────────────────
  { en: "So we beat on, boats against the current, borne back ceaselessly into the past.", zh: "于是我们奋力向前，却如逆水行舟，不断地被推回到过去。", level: "EXPERT", category: "Novel", source: "The Great Gatsby — F. Scott Fitzgerald", tags: ["famous", "literary"] },
  { en: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.", zh: "这是一个公认的真理，一个有钱的单身汉，必定需要一位太太。", level: "EXPERT", category: "Novel", source: "Pride and Prejudice — Jane Austen (1813)", tags: ["famous", "literary", "public-domain"] },
  { en: "It does not do to dwell on dreams and forget to live.", zh: "沉湎于梦想而忘记生活，是没有好处的。", level: "ADVANCED", category: "Novel", source: "Harry Potter and the Sorcerer's Stone — J.K. Rowling", tags: ["famous"] },
  { en: "After all this time? Always.", zh: "这么多年过去了？永远如此。", level: "INTERMEDIATE", category: "Novel", source: "Harry Potter and the Deathly Hallows — J.K. Rowling", tags: ["famous", "emotion"] },
  { en: "And, when you want something, all the universe conspires in helping you to achieve it.", zh: "当你真心渴望某样东西，整个宇宙都会联合起来帮助你实现。", level: "ADVANCED", category: "Novel", source: "The Alchemist — Paulo Coelho", tags: ["famous", "motivation"] },
  { en: "Call me Ishmael.", zh: "叫我以实玛利。", level: "BEGINNER", category: "Novel", source: "Moby-Dick — Herman Melville (1851, public domain)", tags: ["famous", "public-domain"] },
  { en: "It was the best of times, it was the worst of times.", zh: "这是最好的时代，这是最坏的时代。", level: "INTERMEDIATE", category: "Novel", source: "A Tale of Two Cities — Charles Dickens (1859, public domain)", tags: ["famous", "public-domain"] },

  // ── Business ───────────────────────────────────────────────────────────────
  { en: "Please refer to the attached document for more details.", zh: "详情请参阅附件。", level: "INTERMEDIATE", category: "Business", source: "TOEIC Business English", tags: ["email", "formal"] },
  { en: "Could you please confirm receipt of this email?", zh: "请确认收到这封邮件。", level: "INTERMEDIATE", category: "Business", source: "TOEIC Business English", tags: ["email"] },
  { en: "The meeting has been rescheduled to next Thursday.", zh: "会议已重新安排到下周四。", level: "INTERMEDIATE", category: "Business", source: "TOEIC Business English", tags: ["meeting"] },
  { en: "We appreciate your prompt response to this matter.", zh: "感谢您对此事的及时回复。", level: "ADVANCED", category: "Business", source: "TOEIC Business English", tags: ["email", "formal"] },
  { en: "We need to be on the same page going forward.", zh: "我们需要在今后保持共识。", level: "ADVANCED", category: "Business", source: null, tags: ["idiom", "meeting"] },
  { en: "Let's circle back to this after the quarterly review.", zh: "季度审查结束后我们再回头讨论这个。", level: "UPPER_INTERMEDIATE", category: "Business", source: null, tags: ["meeting", "idiom"] },
  { en: "I'd like to take this offline and follow up with you directly.", zh: "我想私下处理这件事并直接跟进你那边。", level: "ADVANCED", category: "Business", source: null, tags: ["meeting"] },

  // ── IELTS ──────────────────────────────────────────────────────────────────
  { en: "The data clearly indicates a significant upward trend over the past decade.", zh: "数据清楚地表明，在过去十年中呈明显的上升趋势。", level: "ADVANCED", category: "IELTS", source: "IELTS Writing Task 1", tags: ["academic", "data"] },
  { en: "It can be argued that the benefits outweigh the drawbacks in this case.", zh: "可以说，在这种情况下，好处大于弊端。", level: "ADVANCED", category: "IELTS", source: "IELTS Writing Task 2", tags: ["academic", "opinion"] },
  { en: "To what extent do you agree or disagree with this statement?", zh: "你在多大程度上同意或不同意这一说法？", level: "INTERMEDIATE", category: "IELTS", source: "IELTS Writing Task 2", tags: ["question"] },
  { en: "This essay will examine both sides of the argument before reaching a conclusion.", zh: "本文将在得出结论之前分析这一论点的两面。", level: "ADVANCED", category: "IELTS", source: "IELTS Writing Task 2", tags: ["academic", "essay"] },

  // ── Shopping ───────────────────────────────────────────────────────────────
  { en: "Would you like to try this on?", zh: "你想试穿一下吗？", level: "BEGINNER", category: "Shopping", source: null, tags: [] },
  { en: "Do you have this in a different size?", zh: "这个有其他尺码吗？", level: "BEGINNER", category: "Shopping", source: null, tags: [] },
  { en: "Can I get a refund if it doesn't fit?", zh: "如果不合适可以退款吗？", level: "INTERMEDIATE", category: "Shopping", source: null, tags: [] },
];
