require("dotenv").config();

const { PrismaPg } = require("@prisma/adapter-pg");
const { PrismaClient } = require("@prisma/client");

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});


async function generateMatches(roundId) {

  const round = await prisma.tournamentRound.findUnique({
    where: {
      id: roundId
    },
    include: {
      event: {
        include: {
          registrations: true
        }
      }
    }
  });


  if (!round) {
    throw new Error("Round not found");
  }


  const players = round.event.registrations.filter(
    registration =>
      registration.status === "Checked-In"
  );


  if (players.length < 2) {
    throw new Error("Not enough checked-in players");
  }


  const matches = [];


  for (let i = 0; i < players.length - 1; i += 2) {

    const match = await prisma.match.create({
      data: {
        roundId,
        playerOneId: players[i].id,
        playerTwoId: players[i + 1].id
      }
    });

    matches.push(match);
  }


  return matches;
}


module.exports = {
  generateMatches
};