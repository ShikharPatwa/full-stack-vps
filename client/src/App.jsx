import { useState,useEffect } from 'react'

import './App.css'

function App() {
  const [msg, setMsg] = useState("")
  useEffect(()=>{
    fetch("http://localhost:4000/api/message")
    .then((res)=>res.json())
    .then((data)=>setMsg(data.message))
    .catch((err)=>{
      console.log("Error",err)
    })
  },[])

  return (
    <>
      <h1>Welcome To Frontend</h1>
      <h2>Data:{msg}</h2>
    </>
  )
}

export default App
