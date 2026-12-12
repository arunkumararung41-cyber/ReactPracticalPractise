import React from 'react'
import "./Show.css"
const Show = ({data}) => {
    
  return (
    <div>
      <div className="show-container">
        
        <div className="text">
            <h1>clock</h1>
        </div>
        <div className="cc">

      <div className="c">
           <h1>{data.getHours()}:</h1>
           <h1>{data.getMinutes()}:</h1>
           <h1>{data.getSeconds()}</h1>

      </div>
        </div>
      </div>
    </div>
  )
}

export default Show
