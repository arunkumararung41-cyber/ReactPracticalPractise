import React, { useContext } from 'react'
import { send1, send2 } from '../../App'

const D = () => {
  let recieve1=useContext(send1)
  let recieve2=useContext(send2)

  return (
    <div>
      <div className="d-container"></div>
      <h1>my name is {recieve1}</h1>
      <h1>my name is {recieve2.name}</h1>
      <h1>my name is {recieve2.con}</h1>

    </div>
  )
}

export default D