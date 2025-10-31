import React, { useEffect, useRef, useState } from 'react'
import { auth, db, storage, rtdb } from '../firebase/config'
import { useAuthState } from 'react-firebase-hooks/auth'
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore'
import { ref as sref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { ref as rref, onDisconnect, set } from 'firebase/database'
import formatTimestamp from '../utils/formatTimestamp'
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth'

export default function ChatPanel({ activeChannel }){
  const [user] = useAuthState(auth)
  const [messages,setMessages] = useState([])
  const [text,setText] = useState('')
  const [file,setFile] = useState(null)
  const endRef = useRef()

  // presence
  useEffect(()=>{
    if(!user) return
    const presenceRef = rref(rtdb, `presence/${user.uid}`)
    set(presenceRef, { online: true, displayName: user.displayName || 'Guest', lastSeen: Date.now() })
    onDisconnect(presenceRef).set({ online: false, displayName: user.displayName || 'Guest', lastSeen: Date.now() })
    const interval = setInterval(()=> set(presenceRef, { online:true, displayName: user.displayName||'Guest', lastSeen: Date.now() }), 25000)
    return ()=> clearInterval(interval)
  },[user])

  // subscribe to messages for active channel
  useEffect(()=>{
    if(!activeChannel) return setMessages([])
    const q = query(collection(db, `channels/${activeChannel.id}/messages`), orderBy('createdAt','asc'))
    const unsub = onSnapshot(q, snap => setMessages(snap.docs.map(d=>({id:d.id,...d.data()}))))
    return unsub
  },[activeChannel])

  useEffect(()=> endRef.current?.scrollIntoView({behavior:'smooth'}), [messages])

  const send = async (e) =>{
    e?.preventDefault()
    if(!activeChannel){ alert('Select a channel'); return }
    if(!text.trim() && !file) return

    let fileUrl = null
    if(file){
      const storageRef = sref(storage, `uploads/${user?.uid || 'anon'}/${Date.now()}_${file.name}`)
      await uploadBytes(storageRef, file)
      fileUrl = await getDownloadURL(storageRef)
    }

    await addDoc(collection(db, `channels/${activeChannel.id}/messages`), {
      text: text.trim() || null,
      fileUrl,
      userId: user?.uid || 'anon',
      displayName: user?.displayName || 'Guest',
      createdAt: serverTimestamp()
    })
    setText('')
    setFile(null)
  }

  const signIn = async ()=>{
    const provider = new GoogleAuthProvider()
    await signInWithPopup(auth, provider)
  }

  return (
    <main className="flex-1 p-6 flex flex-col">
      <div className="mb-4">
        <div className="text-sm text-gray-400">{activeChannel ? `# ${activeChannel.name}` : 'Select a channel'}</div>
      </div>

      <div className="flex-1 overflow-auto mb-4 bg-[#08121a] p-4 rounded scrollbar-thin">
        {!activeChannel && (
          <div className="text-center text-gray-500 mt-12">Pick or create a channel on the left to start chatting.</div>
        )}

        {messages.map(m => (
          <div key={m.id} className="mb-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white">{m.displayName?.[0] || 'U'}</div>
              <div>
                <div className="text-sm">{m.displayName} <span className="text-xs text-gray-500">{formatTimestamp(m.createdAt)}</span></div>
                {m.text && <div className="text-sm">{m.text}</div>}
                {m.fileUrl && <div className="mt-2"><a href={m.fileUrl} target="_blank" rel="noreferrer" className="underline">Download file</a></div>}
              </div>
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {user ? (
        <form onSubmit={send} className="flex gap-2">
          <input value={text} onChange={e=>setText(e.target.value)} placeholder={activeChannel ? `Message #${activeChannel.name}` : 'Select a channel'} className="flex-1 rounded px-3 py-2 bg-[#0b1620] focus:outline-none" />
          <input type="file" onChange={e=>setFile(e.target.files[0])} className="hidden" id="file-inp" />
          <label htmlFor="file-inp" className="px-3 py-2 rounded bg-white/5 cursor-pointer">Attach</label>
          <button type="submit" className="px-4 py-2 rounded bg-indigo-600">Send</button>
        </form>
      ) : (
        <div className="flex gap-2">
          <button onClick={signIn} className="px-4 py-2 rounded bg-green-600">Sign in with Google</button>
        </div>
      )}
    </main>
  )
}
