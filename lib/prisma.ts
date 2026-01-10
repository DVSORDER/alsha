import { PrismaClient } from '@prisma/client'

declare global {
  // allow global _prisma to prevent creating new client in dev
  // @ts-ignore
  var _prisma: PrismaClient | undefined
}

export const prisma = global._prisma || new PrismaClient()

if (process.env.NODE_ENV !== 'production') global._prisma = prisma
