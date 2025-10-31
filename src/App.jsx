import React, { useState } from 'react'
import ServerBar from './components/ServerBar'
import Sidebar from './components/Sidebar'
import TopAppBar from './components/TopAppBar'
import ChatPanel from './components/ChatPanel'
import useTheme from './hooks/useTheme'

export default function App(){
  const [theme, setTheme] = useTheme();
  const [activeChannel, setActiveChannel] = useState(null);

  return (
    <div className={`min-h-screen flex ${theme==='dark' ? 'bg-[#07111a]' : 'bg-white text-black'}`}>
      <ServerBar />
      <div className="flex-1 flex flex-col">
        <TopAppBar theme={theme} setTheme={setTheme} />
        <div className="flex flex-1">
          <Sidebar activeChannel={activeChannel} setActiveChannel={setActiveChannel} />
          <ChatPanel activeChannel={activeChannel} />
        </div>
      </div>
    </div>
  )
}
