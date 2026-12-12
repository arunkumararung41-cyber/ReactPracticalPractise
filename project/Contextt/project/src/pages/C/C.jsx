import React, { useContext } from 'react'
import D from '../D/D'
import { send1 } from '../../App'
const C = () => {
  let rec=useContext(send1)

  return (
    <div>
      <div className="c-container">
        <D/>
        <h1>this is c {rec}</h1>
      </div>
    </div>
  )
}

export default C
