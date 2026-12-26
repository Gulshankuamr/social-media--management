/* Demo data cleared — non-connected modules show EmptyState without crashing. */
export const db = {
  media: [],
  users: [],
  accounts: [],
  posts: [],
  logs: [],
}

export const fake = (value) => new Promise((r) => setTimeout(() => r(structuredClone(value)), 150))
