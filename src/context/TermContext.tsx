import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../hooks/useAuth'

// Update your Term interface to match Supabase schema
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

interface TermContextType {
  terms: Term[]
  loading: boolean
  addTerm: (term: Omit<Term, 'id' | 'user_id' | 'date_added'>) => Promise<void>
  updateTerm: (id: string, updates: Partial<Term>) => Promise<void>
  toggleUnderstood: (id: string) => Promise<void>
  deleteTerm: (id: string) => Promise<void>
  searchTerm: string
  setSearchTerm: (term: string) => void
}

const TermContext = createContext<TermContextType | undefined>(undefined)

export const useTerms = () => {
  const context = useContext(TermContext)
  if (context === undefined) {
    throw new Error('useTerms must be used within a TermProvider')
  }
  return context
}

export const TermProvider = ({ children }: { children: ReactNode }) => {
  const [terms, setTerms] = useState<Term[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const { user } = useAuth()

  // Fetch terms when user is available
  useEffect(() => {
    if (user) {
      fetchTerms()
    }
  }, [user])

  const fetchTerms = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('terms')
        .select('*')
        .order('date_added', { ascending: false })

      if (error) {
        console.error('Error fetching terms:', error)
        return
      }

      setTerms(data || [])
    } catch (error) {
      console.error('Error fetching terms:', error)
    } finally {
      setLoading(false)
    }
  }

  const addTerm = async (termData: Omit<Term, 'id' | 'user_id' | 'date_added'>) => {
    if (!user) return

    try {
      const { data, error } = await supabase
        .from('terms')
        .insert({
          ...termData,
          user_id: user.id,
          date_added: new Date().toISOString(),
        })
        .select()

      if (error) {
        console.error('Error adding term:', error)
        return
      }

      if (data) {
        setTerms(prev => [data[0], ...prev])
      }
    } catch (error) {
      console.error('Error adding term:', error)
    }
  }

  const updateTerm = async (id: string, updates: Partial<Term>) => {
    try {
      const { data, error } = await supabase
        .from('terms')
        .update(updates)
        .eq('id', id)
        .select()

      if (error) {
        console.error('Error updating term:', error)
        return
      }

      if (data) {
        setTerms(prev => prev.map(term => 
          term.id === id ? { ...term, ...data[0] } : term
        ))
      }
    } catch (error) {
      console.error('Error updating term:', error)
    }
  }

  const toggleUnderstood = async (id: string) => {
    const term = terms.find(t => t.id === id)
    if (!term) return

    const updates = {
      understood: !term.understood,
      date_understood: !term.understood ? new Date().toISOString() : null
    }

    await updateTerm(id, updates)
  }

  const deleteTerm = async (id: string) => {
    try {
      const { error } = await supabase
        .from('terms')
        .delete()
        .eq('id', id)

      if (error) {
        console.error('Error deleting term:', error)
        return
      }

      setTerms(prev => prev.filter(term => term.id !== id))
    } catch (error) {
      console.error('Error deleting term:', error)
    }
  }

  return (
    <TermContext.Provider value={{
      terms,
      loading,
      addTerm,
      updateTerm,
      toggleUnderstood,
      deleteTerm,
      searchTerm,
      setSearchTerm,
    }}>
      {children}
    </TermContext.Provider>
  )
}