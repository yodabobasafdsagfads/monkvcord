import React, { useEffect, useState } from 'react'
import ChannelList from './ChannelList'
import UserMenu from './UserMenu'
import { db } from '../firebase/config'
import { collection, addDoc, onSnapshot, query, orderBy } from 'firebase/firestore'

export default function Sidebar({ activeChannel, setActiveChannel }){
  const [channels, setChannels] = useState([])

  useEffect(()=>{
    const q = query(collection(db,'channels'), orderBy('createdAt','asc'))
    const unsub = onSnapshot(q, snap => setChannels(snap.docs.map(d=>({id:d.id,...d.data()}))))
    return unsub
  },[])

  const createChannel = async () =>{
    const name = prompt('Channel name')
    if(!name) return
    await addDoc(collection(db,'channels'), { name, createdAt: new Date() })
  }

  return (
    <aside className="w-72 bg-[#071a24] p-3 border-r border-black/20 overflow-auto">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm text-gray-300">Channels</h3>
        <button onClick={createChannel} className="text-sm px-2 py-1 bg-indigo-600 rounded text-white">New</button>
      </div>

      <ChannelList channels={channels} activeChannel={activeChannel} setActiveChannel={setActiveChannel} />

      <div className="mt-6">
        <h4 className="text-sm text-gray-400 mb-2">Direct Messages</h4>
        <UserMenu />
      </div>
    </aside>
  )
}
