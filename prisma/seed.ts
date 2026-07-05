import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Jalankan: npx tsx prisma/seed.ts (setelah migrate)
async function main() {
  await prisma.theme.createMany({
    data: [
      // Tema umum
      { name: "Rustic Garden", slug: "rustic-garden", templateKey: "rustic", category: "umum", isPremium: false },
      { name: "Elegant Gold", slug: "elegant-gold", templateKey: "gold", category: "umum", isPremium: true },
      { name: "Minimalist Ivory", slug: "minimalist-ivory", templateKey: "ivory", category: "umum", isPremium: false },

      // Tema adat
      { name: "Jawa Klasik", slug: "jawa-klasik", templateKey: "adat-jawa", category: "adat-jawa", isPremium: true },
      { name: "Sunda Anggun", slug: "sunda-anggun", templateKey: "adat-sunda", category: "adat-sunda", isPremium: true },
      { name: "Batak Gorga", slug: "batak-gorga", templateKey: "adat-batak", category: "adat-batak", isPremium: true },
      { name: "Minang Rumah Gadang", slug: "minang-rumah-gadang", templateKey: "adat-minang", category: "adat-minang", isPremium: true },
      { name: "Bali Bunga & Janur", slug: "bali-bunga-janur", templateKey: "adat-bali", category: "adat-bali", isPremium: true },

      // Tema agama
      { name: "Nuansa Islami", slug: "nuansa-islami", templateKey: "islami", category: "islami", isPremium: false },
      { name: "Berkat Kristiani", slug: "berkat-kristiani", templateKey: "kristiani", category: "kristiani", isPremium: false },
      { name: "Hindu Dharma", slug: "hindu-dharma", templateKey: "hindu", category: "hindu", isPremium: true },
    ],
    skipDuplicates: true,
  });
  console.log("Seed selesai.");
}

main().finally(() => prisma.$disconnect());
