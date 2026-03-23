import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from '@prisma/adapter-pg';

export const client = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
})