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
  const games = [
  {
    name: "Pokémon Trading Card Game",
    shortName: "Pokemon TCG",
    publisher: "The Pokémon Company",
    website: "https://www.pokemon.com/us/pokemon-tcg/"
  },
  {
    name: "Magic: The Gathering",
    shortName: "MTG",
    publisher: "Wizards of the Coast",
    website: "https://magic.wizards.com/"
  }
];


for (const game of games) {
  await prisma.game.upsert({
    where: {
      name: game.name
    },
    update: {},
    create: game
  });
}


console.log("Default games created");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });