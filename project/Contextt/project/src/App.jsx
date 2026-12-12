import React, { createContext, useEffect, useState } from 'react'
import A from './pages/A/A'
import Show from './datetime/Show'
import Qr from '../../../src/QR/Qr';

export let send1=createContext()
export let send2=createContext()
const App = () => {
  let me="Arun"

  let ob={
    name:"arun",
    con:"6548956898"
  }

  const [da,setda]=useState(new Date);
  const task=()=>{
    setInterval(()=>{
      setda(new Date)
    },1000);
  }
  useEffect(()=>{
    task()
  },[]);
  return (
    // <send2.Provider value={ob}>

    // <send1.Provider value={me}>

    // <div>
    //   <div className="app-container">
    //     <A/>
    //   </div>
    // </div>
    // </send1.Provider>
    // </send2.Provider>
    <div className="app-container">
      {/* <Show data={da}/> */}
      <Qr/>
    </div>
  )
}

export default App
