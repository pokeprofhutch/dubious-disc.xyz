const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

require("dotenv").config();

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});


async function createRound(data) {

  const event = await prisma.event.findUnique({
    where: {
      id: data.eventId,
    },
  });

  if (!event) {
    throw new Error("Event not found");
  }

  return prisma.tournamentRound.create({
    data: {
      eventId: data.eventId,
      roundNumber: data.roundNumber,
      status: data.status || "Pending",
    },
  });
}


async function getEventRounds(eventId) {

  return prisma.tournamentRound.findMany({
    where: {
      eventId,
    },
    include: {
      matches: true,
    },
    orderBy: {
      roundNumber: "asc",
    },
  });

}


async function completeRound(roundId) {

  const round = await prisma.tournamentRound.findUnique({
    where: {
      id: roundId,
    },
    include: {
      matches: true,
    },
  });

  if (!round) {
    throw new Error("Round not found");
  }

  if (round.matches.length === 0) {
    throw new Error("Round has no matches");
  }

  const unfinishedMatches = round.matches.filter(
    (match) => !match.winnerId
  );

  if (unfinishedMatches.length > 0) {
    throw new Error("All matches must have a winner before completing the round");
  }

  const completedRound = await prisma.tournamentRound.update({
    where: {
      id: roundId,
    },
    data: {
      status: "Completed",
    },
    include: {
      matches: true,
    },
  });

  return completedRound;
}


module.exports = {
  createRound,
  getEventRounds,
  completeRound,
};