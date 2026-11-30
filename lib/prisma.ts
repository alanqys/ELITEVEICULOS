import { PrismaClient } from "@prisma/client";

// Guarda a conexão para o Next não abrir uma nova a cada recarregamento em desenvolvimento
const globais = globalThis as unknown as { prisma?: PrismaClient }

export const prisma = globais.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== "production") globais.prisma = prisma
