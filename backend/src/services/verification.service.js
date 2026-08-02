const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

async function createVerification(data) {
  return prisma.verification.create({
    data,
  });
}

async function getUserVerifications(userId) {
  return prisma.verification.findMany({
    where: {
      userId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

module.exports = {
  createVerification,
  getUserVerifications,
};