require("dotenv").config();

const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  const roles = [
    {
      name: "Player",
      description: "Competitive player account"
    },
    {
      name: "Organizer",
      description: "Tournament organizer"
    },
    {
      name: "Judge",
      description: "Game judge or rules official"
    },
    {
      name: "Content Creator",
      description: "Creates articles, guides, or media"
    },
    {
      name: "Data Contributor",
      description: "Contributes verified data"
    },
    {
      name: "Staff",
      description: "Dubious Disc staff member"
    },
    {
      name: "Admin",
      description: "Full platform administrator"
    }
  ];

  for (const role of roles) {
    await prisma.role.upsert({
      where: {
        name: role.name
      },
      update: {},
      create: role
    });
  }

  console.log("Default roles created");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });