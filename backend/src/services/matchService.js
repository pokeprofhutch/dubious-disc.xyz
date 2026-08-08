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
      id: roundId,
    },
    include: {
      event: {
        include: {
          registrations: true,
        },
      },
    },
  });

  if (!round) {
    throw new Error("Round not found");
  }

  const players = round.event.registrations.filter(
    (registration) =>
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
        playerTwoId: players[i + 1].id,
      },
    });

    matches.push(match);
  }

  return matches;
}


async function recordMatchResult(matchId, winnerId, result) {

  const match = await prisma.match.findUnique({
    where: {
      id: matchId,
    },
  });

  if (!match) {
    throw new Error("Match not found");
  }

  if (
    winnerId !== match.playerOneId &&
    winnerId !== match.playerTwoId
  ) {
    throw new Error("Winner must be one of the players in the match");
  }

  if (!result || typeof result !== "string") {
    throw new Error("Match result is required");
  }

  const updatedMatch = await prisma.match.update({
    where: {
      id: matchId,
    },
    data: {
      winnerId,
      result,
    },
  });

  return updatedMatch;
}


module.exports = {
  generateMatches,
  recordMatchResult,
};