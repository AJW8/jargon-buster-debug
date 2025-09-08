import { useAuth } from '../hooks/useAuth'
import { LogOut, User } from 'lucide-react'

export const UserHeader = () => {
  const { user, signOut } = useAuth()

  const handleSignOut = async () => {
    await signOut()
  }

  return (
    <div className="bg-white shadow-sm border-b border-gray-200 px-4 py-2">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center space-x-2">
          <User size={20} className="text-gray-600" />
          <span className="text-sm text-gray-700">
            {user?.email}
          </span>
        </div>
        <button
          onClick={handleSignOut}
          className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-800"
        >
          <LogOut size={16} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  )
}