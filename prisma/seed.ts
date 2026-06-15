import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const CATEGORIES = [
  "Électronique",
  "Électroménager",
  "Meubles",
  "Vêtements",
  "Outils et bricolage",
  "Automobile",
  "Sports et loisirs",
  "Services",
];

async function main() {
  for (const name of CATEGORIES) {
    await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  const adminEmail = "admin@askanddeal.test";
  const existing = await prisma.user.findUnique({ where: { email: adminEmail } });
  if (!existing) {
    await prisma.user.create({
      data: {
        email: adminEmail,
        name: "Administrateur",
        passwordHash: await bcrypt.hash("Admin1234", 10),
        role: "ADMIN",
        emailVerified: new Date(),
      },
    });
  }

  console.log("Donnees de depart inserees : categories + compte admin (admin@askanddeal.test / Admin1234)");
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
