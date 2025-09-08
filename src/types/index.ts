export interface Term {
  id: string
  term: string
  definition?: string
  understood: boolean
  date_added: string
  date_understood?: string
  initial_thoughts?: string
  notes?: string
  eli5?: string
  user_id: string
}

export interface User {
  id: string
  email: string
  created_at: string
}