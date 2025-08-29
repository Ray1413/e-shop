// import { PrismaClient } from './generated/client/index.js'

import { PrismaClient } from "@internal/generated/api-product/prisma/client/index.js";

// import { PrismaClient } from "@internal/generated/api-product/prisma/dist/client/index.js";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
