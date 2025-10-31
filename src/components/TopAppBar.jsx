import React from 'react'
import { FaSearch } from 'react-icons/fa'

export default function TopAppBar({ theme, setTheme }){
  return (
    <header className="h-14 bg-[#07121a] flex items-center px-4 gap-4 border-b border-black/20">
      <div className="text-lg font-semibold">Discord-Inspired</div>
      <div className="flex-1">
        <div className="relative">
          <input className="w-full rounded-md bg-[#0b1620] px-3 py-2 text-sm focus:outline-none" placeholder="Search..." />
          <FaSearch className="absolute right-3 top-2.5 text-gray-400" />
        </div>
      </div>
      <div className="flex gap-3 items-center">
        <button onClick={()=>setTheme(theme==='dark' ? 'light' : 'dark')} className="px-3 py-2 rounded bg-white/5">Toggle Theme</button>
      </div>
    </header>
  )
}
