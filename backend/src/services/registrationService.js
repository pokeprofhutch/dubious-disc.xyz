require("dotenv").config();

const { PrismaPg } = require("@prisma/adapter-pg");
const { PrismaClient } = require("@prisma/client");

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});


async function registerUser(data) {
    const event = await prisma.event.findUnique({
    where: {
      id: data.eventId
    }
  });

  if (!event) {
    throw new Error("Event not found");
  }

  if (event.status !== "Open") {
    throw new Error("Event is not open for registration");
  }
  if (event.maxPlayers) {
  const count = await prisma.eventRegistration.count({
    where: {
      eventId: data.eventId
    }
  });

  if (count >= event.maxPlayers) {
    throw new Error("Event registration is full");
  }
}
  const existing = await prisma.eventRegistration.findFirst({
    where: {
      eventId: data.eventId,
      userId: data.userId
    }
  });

  if (existing) {
    throw new Error("User is already registered for this event");
  }

  return prisma.eventRegistration.create({
    data: {
      eventId: data.eventId,
      userId: data.userId,
      status: data.status || "Registered"
    }
  });
}


async function getEventRegistrations(eventId) {
  return prisma.eventRegistration.findMany({
    where: {
      eventId
    },
    include: {
      user: {
        select: {
          id: true,
          username: true
        }
      }
    }
  });
}


async function getUserRegistrations(userId) {
  return prisma.eventRegistration.findMany({
    where: {
      userId
    },
    include: {
      event: true
    }
  });
}

async function removeRegistration(id) {
  const registration = await prisma.eventRegistration.findUnique({
    where: {
      id
    }
  });

  if (!registration) {
    throw new Error("Registration not found");
  }

  return prisma.eventRegistration.delete({
    where: {
      id
    }
  });
}

async function updateRegistrationStatus(id, status) {
  const registration = await prisma.eventRegistration.findUnique({
    where: {
      id
    }
  });

  if (!registration) {
    throw new Error("Registration not found");
  }

  const allowedStatuses = [
    "Registered",
    "Checked-In",
    "Dropped",
    "Disqualified"
  ];

  if (!allowedStatuses.includes(status)) {
    throw new Error("Invalid registration status");
  }

  return prisma.eventRegistration.update({
    where: {
      id
    },
    data: {
      status
    }
  });
}

module.exports = {
  registerUser,
  getEventRegistrations,
  getUserRegistrations,
  removeRegistration,
updateRegistrationStatus
};