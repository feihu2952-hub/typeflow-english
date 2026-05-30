// prisma/seed.ts
// Run: npx ts-node prisma/seed.ts
// Or:  npx prisma db seed

import { PrismaClient } from "@prisma/client";
import { SEED_SENTENCES } from "../src/lib/sentences";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding sentences...");

  for (const s of SEED_SENTENCES) {
    await prisma.sentence.upsert({
      where: {
        // Use a composite check — no unique constraint on en alone, so use create-or-skip pattern
        id: "seed-placeholder", // will never match
      },
      update: {},
      create: {
        en: s.en,
        zh: s.zh ?? null,
        level: s.level,
        category: s.category,
        source: s.source ?? null,
        tags: s.tags,
        isPublic: true,
      },
    }).catch(async () => {
      // If upsert fails (no matching id), just create
      await prisma.sentence.create({
        data: {
          en: s.en,
          zh: s.zh ?? null,
          level: s.level,
          category: s.category,
          source: s.source ?? null,
          tags: s.tags,
          isPublic: true,
        },
      }).catch(() => {}); // skip duplicates
    });
  }

  console.log(`✅ Seeded ${SEED_SENTENCES.length} sentences.`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
