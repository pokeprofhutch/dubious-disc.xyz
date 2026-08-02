const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

require("dotenv").config();

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});


async function createEvent(data) {
  return prisma.event.create({
    data: {
      gameId: data.gameId,
      organizerId: data.organizerId,

      name: data.name,
      description: data.description,

      format: data.format,

      eventDate: new Date(data.eventDate),

      location: data.location,
      city: data.city,
      state: data.state,
      country: data.country,

      status: data.status || "Draft",
maxPlayers: data.maxPlayers || null
    }
  });
}


async function updateEvent(id, data) {
  return prisma.event.update({
    where: {
      id
    },

    data: {
      name: data.name,
      description: data.description,

      format: data.format,

      eventDate: data.eventDate
        ? new Date(data.eventDate)
        : undefined,

      location: data.location,
      city: data.city,
      state: data.state,
      country: data.country,

      status: data.status,
maxPlayers: data.maxPlayers
    }
  });
}

async function updateEventStatus(id, status) {
  const allowedStatuses = [
    "Draft",
    "Open",
    "Closed",
    "Completed",
    "Cancelled"
  ];

  if (!allowedStatuses.includes(status)) {
    throw new Error("Invalid event status");
  }

  return prisma.event.update({
    where: {
      id
    },

    data: {
      status
    }
  });
}

async function getEvents() {
  return prisma.event.findMany({
    include: {
      game: true,
      organizer: {
        select: {
          id: true,
          username: true
        }
      }
    },

    orderBy: {
      eventDate: "asc"
    }
  });
}


async function getOrganizerEvents(organizerId) {
  return prisma.event.findMany({
    where: {
      organizerId
    },

    include: {
      game: true,
      organizer: {
        select: {
          id: true,
          username: true
        }
      }
    },

    orderBy: {
      eventDate: "asc"
    }
  });
}


async function getEvent(id) {
  const event = await prisma.event.findUnique({
    where: {
      id
    },

    include: {
      game: true,
      organizer: {
        select: {
          id: true,
          username: true
        }
      }
    }
  });


  if (!event) {
    throw new Error("Event not found");
  }


  return event;
}


module.exports = {
  createEvent,
  updateEvent,
  updateEventStatus,
  getEvents,
  getOrganizerEvents,
  getEvent
};