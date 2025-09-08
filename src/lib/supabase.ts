import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      terms: {
        Row: {
          id: string
          term: string
          definition: string | null
          understood: boolean
          date_added: string
          date_understood: string | null
          initial_thoughts: string | null
          notes: string | null
          eli5: string | null
          user_id: string
        }
        Insert: {
          id?: string
          term: string
          definition?: string | null
          understood?: boolean
          date_added: string
          date_understood?: string | null
          initial_thoughts?: string | null
          notes?: string | null
          eli5?: string | null
          user_id: string
        }
        Update: {
          id?: string
          term?: string
          definition?: string | null
          understood?: boolean
          date_added?: string
          date_understood?: string | null
          initial_thoughts?: string | null
          notes?: string | null
          eli5?: string | null
          user_id?: string
        }
      }
    }
  }
}