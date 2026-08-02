require("dotenv").config();

const { PrismaPg } = require("@prisma/adapter-pg");
const { PrismaClient } = require("@prisma/client");

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  const user = await prisma.user.upsert({
    where: {
      email: "admin@dubious-disc.xyz",
    },
    update: {},
    create: {
      username: "admin",
      email: "admin@dubious-disc.xyz",
    },
  });

  console.log("Test user created:");
  console.log(user);

  const organizerRole = await prisma.role.findUnique({
    where: {
      name: "Organizer",
    },
  });

  if (organizerRole) {
    await prisma.userRole.create({
      data: {
        userId: user.id,
        roleId: organizerRole.id,
      },
    });

    console.log("Organizer role assigned");
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });