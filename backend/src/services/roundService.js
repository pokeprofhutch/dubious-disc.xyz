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
      id: data.eventId
    }
  });

  if (!event) {
    throw new Error("Event not found");
  }


  return prisma.tournamentRound.create({
    data: {
      eventId: data.eventId,
      roundNumber: data.roundNumber,
      status: data.status || "Pending"
    }
  });
}


async function getEventRounds(eventId) {

  return prisma.tournamentRound.findMany({
    where: {
      eventId
    },
    include: {
      matches: true
    },
    orderBy: {
      roundNumber: "asc"
    }
  });

}


module.exports = {
  createRound,
  getEventRounds
};