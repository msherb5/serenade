import { eq } from 'drizzle-orm'
import { db } from '../../db/index.js'
import { users } from '../../db/schema/index.js'

interface CreateUserInput {
  id: string
  email: string
  username: string
  displayName: string
}

export const usersService = {
  async createUser(input: CreateUserInput) {
    const [user] = await db
      .insert(users)
      .values({
        id: input.id,
        email: input.email,
        username: input.username,
        displayName: input.displayName,
      })
      .onConflictDoNothing()
      .returning()
    return user
  },

  async getUser(id: string) {
    const [user] = await db.select().from(users).where(eq(users.id, id))
    return user ?? null
  },

  async getUserByUsername(username: string) {
    const [user] = await db.select().from(users).where(eq(users.username, username))
    return user ?? null
  },
}
