const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

require("dotenv").config();

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});


async function getEventStandings(eventId) {

  const registrations = await prisma.eventRegistration.findMany({
    where: {
      eventId,
    },
    include: {
      user: {
        select: {
          id: true,
          username: true,
        },
      },
      matchesAsPlayerOne: true,
      matchesAsPlayerTwo: true,
    },
  });


  const standings = registrations.map((registration) => {

    const matches = [
      ...registration.matchesAsPlayerOne,
      ...registration.matchesAsPlayerTwo,
    ];


    const completedMatches = matches.filter(
      (match) => match.winnerId !== null
    );


    const wins = completedMatches.filter(
      (match) => match.winnerId === registration.id
    ).length;


    const losses = completedMatches.filter(
      (match) =>
        match.winnerId !== null &&
        match.winnerId !== registration.id
    ).length;


    const points = wins * 3;


    return {
      registrationId: registration.id,
      userId: registration.user.id,
      username: registration.user.username,
      wins,
      losses,
      points,
      matchesPlayed: completedMatches.length,
    };
  });


  standings.sort((a, b) => {

    if (b.points !== a.points) {
      return b.points - a.points;
    }

    if (b.wins !== a.wins) {
      return b.wins - a.wins;
    }

    return a.username.localeCompare(b.username);
  });


  return standings;
}


module.exports = {
  getEventStandings,
};