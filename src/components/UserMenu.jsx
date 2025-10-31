import React from 'react'
import { useAuthState } from 'react-firebase-hooks/auth'
import { auth } from '../firebase/config'
import { signOut } from 'firebase/auth'

export default function UserMenu(){
  const [user] = useAuthState(auth)
  return (
    <div>
      {user ? (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center">{user.displayName?.[0] || 'U'}</div>
          <div>
            <div className="text-sm">{user.displayName}</div>
            <button onClick={()=>signOut(auth)} className="text-xs text-red-400">Sign out</button>
          </div>
        </div>
      ) : (
        <div className="text-sm text-gray-400">Not signed in</div>
      )}
    </div>
  )
}
