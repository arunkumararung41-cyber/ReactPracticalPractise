import React, { useState } from 'react'
import "./Contact.css"
const Contact = () => {
    const[first,setfirst]=useState("");
    const[last,setlast]=useState("");
    const[email,setemail]=useState("");
    const[password,setpassward]=useState("");
    const[contact,setcontact]=useState("");



    const fn=(e)=>{
        setfirst(e.target.value)
    }
     const ln=(e)=>{
        setlast(e.target.value)
    }
     const ema=(e)=>{
        setemail(e.target.value)
    }
     const pas=(e)=>{
        setpassward(e.target.value)
    }
    const con=(e)=>{
        setcontact(e.target.value)
    }
    const[data,setdata]=useState([]);
    const sub=(e)=>{
        e.preventDefault()
        let copyda=[...data]
        copyda.push(
            {
                fn:first,
                ln:last,
                cn:contact,
                em:email,
                pa:password
            }
        )

        setdata(copyda)

    }

    const res=()=>{
        setfirst("")
        setlast("")
        setcontact("")
        setemail("")
        setpassward("")
    }
    return (
        <div>
            <div className="contact-container">
              <div className="arun">

                <form >
                    <div className="text4">

                        <input value={first} type="text" placeholder='enter first-name' onChange={fn} />
                        <input value={last} type="text" placeholder='enter last-name' onChange={ln} />
                        <input value={email} type="email" placeholder='enter email' onChange={ema} />
                        <input value={contact} type="text" placeholder='enter contact' onChange={con} />
                        <input value={password} type="password" placeholder='enter password' onChange={pas} />
                    </div>
                    <div className="btns1">

                        <button onClick={sub}>Submit</button>
                        <button onClick={res}>Reset</button>
                    </div>
                <div className="aru">
                {data.map((e,i)=>{
                    let{fn,ln,cn,em,pa}=e
                    return (
                        
                        <h1>my name is {fn+ln} email:-{em} contact:-{cn} password:-{pa}</h1>
                    )
                })}
                </div>
                </form>
                </div>
            </div>
        </div>
    )
}

export default Contact
