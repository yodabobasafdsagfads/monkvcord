import React from 'react'
import { FaHashtag } from 'react-icons/fa'

export default function ChannelList({ channels, activeChannel, setActiveChannel }){
  return (
    <ul className="space-y-1">
      {channels.map(c => (
        <li key={c.id} onClick={()=>setActiveChannel(c)} className={`flex items-center gap-2 px-3 py-2 rounded cursor-pointer ${activeChannel?.id===c.id ? 'bg-white/6' : 'hover:bg-white/3'}`}>
          <FaHashtag className="text-gray-400" />
          <div>
            <div className="text-sm">{c.name}</div>
            <div className="text-xs text-gray-500">{c.description || ''}</div>
          </div>
        </li>
      ))}
    </ul>
  )
}
