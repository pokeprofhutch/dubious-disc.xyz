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

  const existingMatches = await prisma.match.count({
    where: {
      roundId,
    },
  });

  if (existingMatches > 0) {
    throw new Error("Matches have already been generated for this round");
  }

  const players = round.event.registrations.filter(
    (registration) => registration.status === "Checked-In"
  );

  if (players.length < 2) {
    throw new Error("Not enough checked-in players");
  }

  const previousMatches = await prisma.match.findMany({
    where: {
      round: {
        eventId: round.eventId,
        roundNumber: {
          lt: round.roundNumber,
        },
      },
    },
  });

  const standings = players.map((player) => {
    const playerMatches = previousMatches.filter(
      (match) =>
        match.playerOneId === player.id ||
        match.playerTwoId === player.id
    );

    const wins = playerMatches.filter(
      (match) => match.winnerId === player.id
    ).length;

    const losses = playerMatches.filter(
      (match) =>
        match.winnerId &&
        match.winnerId !== player.id
    ).length;

    return {
      player,
      wins,
      losses,
      points: wins * 3,
    };
  });

  standings.sort((a, b) => {
    if (b.points !== a.points) {
      return b.points - a.points;
    }

    if (b.wins !== a.wins) {
      return b.wins - a.wins;
    }

    return a.player.id.localeCompare(b.player.id);
  });

  const matches = [];
  const remaining = [...standings];

  while (remaining.length >= 2) {
    const playerOne = remaining.shift();

    let opponentIndex = remaining.findIndex((candidate) => {
      return !previousMatches.some(
        (match) =>
          (
            match.playerOneId === playerOne.player.id &&
            match.playerTwoId === candidate.player.id
          ) ||
          (
            match.playerTwoId === playerOne.player.id &&
            match.playerOneId === candidate.player.id
          )
      );
    });

    if (opponentIndex === -1) {
      opponentIndex = 0;
    }

    const playerTwo = remaining.splice(opponentIndex, 1)[0];

    const match = await prisma.match.create({
      data: {
        roundId,
        playerOneId: playerOne.player.id,
        playerTwoId: playerTwo.player.id,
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

  const roundMatches = await prisma.match.findMany({
    where: {
      roundId: match.roundId,
    },
  });

  const allMatchesComplete = roundMatches.every(
    (roundMatch) => roundMatch.winnerId !== null
  );

  if (allMatchesComplete) {
    await prisma.tournamentRound.update({
      where: {
        id: match.roundId,
      },
      data: {
        status: "Completed",
      },
    });
  }

  return updatedMatch;
}

module.exports = {
  generateMatches,
  recordMatchResult,
};