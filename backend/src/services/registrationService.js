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


module.exports = {
  registerUser,
  getEventRegistrations,
  getUserRegistrations
};