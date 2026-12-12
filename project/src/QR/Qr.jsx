import React, { useState } from 'react'
import "./Qr.css"
const Qr = () => {

    const[display,setdisplay]=useState("none");
    const[url,seturl]=useState("");
    const[value,setvalue]=useState("")

   let img_url=`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${url}`

    
    let sub=()=>{
        if(value==""){
            alert("value cannot be empty")
        }
        else if(!isNaN(value)){
            alert("value cannot be number")
        }
        else{
            setdisplay("block")
            seturl(value)
        }
        setvalue("")

        setTimeout(() => {
             setdisplay("none")

            
        }, 5000);
    }

  return (
    <div>
      <div className="qr-container">
        <div className="items">
            <div className="inner">
                <input onChange={(e)=>setvalue(e.target.value)} placeholder='enter value' type="text" value={value}/>
                <button onClick={sub}>submit</button>
                <img style={{display:display}} src={img_url} alt="" />
            </div>
        </div>
      </div>
    </div>
  )
}

export default Qr
