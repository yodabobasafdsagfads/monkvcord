import React from 'react'
import { FaPlus } from 'react-icons/fa'

const servers = Array.from({length:7});

export default function ServerBar(){
  return (
    <div className="w-20 bg-[#0b1520] flex flex-col items-center py-4 space-y-3">
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-b from-indigo-500 to-pink-500 flex items-center justify-center text-white font-semibold">A</div>
      <div className="flex-1 w-full flex flex-col items-center overflow-auto pt-3 scrollbar-thin">
        {servers.map((_,i)=> (
          <div key={i} className="w-10 h-10 rounded-full bg-gray-700 mb-3 flex items-center justify-center text-sm">S</div>
        ))}
        <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white"><FaPlus/></div>
      </div>
    </div>
  )
}
