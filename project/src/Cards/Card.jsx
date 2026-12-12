import React, { useState } from 'react'
import "./Card.css"
const Card = () => {
  const [firstname, setfirstname] = useState("");
  const [lastname, setlastname] = useState("");
  const [contact, setcontact] = useState("");
  const [email, setemail] = useState("");

  const fn = (e) => {
    setfirstname(e.target.value)
  }
  const ln = (e) => {
    setlastname(e.target.value)
  }
  const co = (e) => {
    setcontact(e.target.value)
  }
  const em = (e) => {
    setemail(e.target.value)
  }
  const [data, setdata] = useState([]);

  const sub = (e) => {
    e.preventDefault()
    let copydata = [...data];
    copydata.push({
      fn: firstname,
      ln: lastname,
      co: contact,
      em: email
    })
    setdata(copydata)
    setfirstname("")
    setlastname("")
    setcontact("")
    setemail("")
  }

  const del=(i)=>{
    let copydata=[...data]
    copydata.splice(i,1);
    setdata(copydata)
  }
  return (
    <div>
      <div className="app-container">
        <form onSubmit={sub} >
          <input value={firstname} onChange={fn} type="text" placeholder='enter first name' />
          <input value={lastname} onChange={ln} type="text" placeholder='enter last name' />
          <input value={contact} onChange={co} type="text" placeholder='enter contact' />
          <input value={email} onChange={em} type="text" placeholder='enter email' />
          <button onClick={sub}>submit</button>
        </form>
        <div className="cards2">
          <div className="card2">
            {data.map((e,i) => {
              let {fn, ln, co, em} = e
              return (
                <div className="text5">
                  <p>{i+1}</p>
                  <p>name:-{fn + ln}</p>
                  <p>contact:-{co}</p>
                  <p>email:-{em}</p>
                  <button onClick={()=>del(i)}>Delete</button>
                </div>
              )
            })}

          </div>
        </div>
      </div>
    </div>
  )
}

export default Card
