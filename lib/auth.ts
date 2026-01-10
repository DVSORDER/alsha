import crypto from 'crypto'
import { prisma } from './prisma'

const SCRYPT_KEYLEN = 64
const SCRYPT_SALT_BYTES = 16

export function hashPassword(password: string) {
  const salt = crypto.randomBytes(SCRYPT_SALT_BYTES).toString('hex')
  const derived = crypto.scryptSync(password, salt, SCRYPT_KEYLEN)
  return `${salt}:${derived.toString('hex')}`
}

export function verifyPassword(password: string, stored: string) {
  const [salt, key] = stored.split(':')
  if (!salt || !key) return false
  const derived = crypto.scryptSync(password, salt, SCRYPT_KEYLEN)
  return crypto.timingSafeEqual(Buffer.from(key, 'hex'), derived)
}

// Helper: create user with hashed password
export async function createUser(data: { username: string; email: string; password: string; image?: string | null }) {
  const hashed = hashPassword(data.password)
  return prisma.user.create({ data: { username: data.username, email: data.email, password: hashed, image: data.image } })
}
