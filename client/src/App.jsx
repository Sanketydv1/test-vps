import { useState , useEffect } from 'react'
import './App.css'

function App() {

  const [message , setMessage] =useState();

  useEffect(() =>{
    fetch("http://157.173.220.211:4004/api/message")
    .then((res) => res.json())
    .then((data) => setMessage(data.message))
    .catch((err) => {
      console.error("Failed to load Message", err);
      
    }) 

  },[])

  return (
    <>
      <h1>Welcome to Frontend </h1>
      <h3>Data : {message} </h3>
    </>
  )
}

export default App
