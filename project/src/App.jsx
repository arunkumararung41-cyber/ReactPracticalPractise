import React, { useEffect, useState } from 'react'
import Navbar from './Component/Navbar'
import Product from './Products/Product'
import axios from 'axios';
import { BrowserRouter ,Routes,Route} from 'react-router-dom';
import Carts from './Carts/Carts';
import Wishlist from "./Wishlist/Wishlist"
import Show from './Clock/Show';
import Qr from './QR/Qr';
import Card from './Cards/Card';
import Contact from './Contact/Contact';
import Home from './Home/Home';
const App = () => {

  const[data,setdata]=useState([]);

  const task=async()=>{
  let data=await axios.get("https://fakestoreapi.com/products")
  setdata(data.data)
  }
  useEffect(()=>{
    task()
    
  },[])

  const[atcc,setatcc]=useState([]);
  const atc=(e)=>{
   let x=confirm("do you want to add to cart this item")
    if(x){
      if(atcc.includes(e)){
        alert("already item in cart")
      }
      else{
        let copydata=[...atcc]
    copydata.push(e)
      setatcc(copydata)
      }
    }
  }
  
  const total=atcc.reduce((t,i)=>{
    return t+i.price;
  },0)

   const[wtc,setwtc]=useState([]);
  const wtcc=(e)=>{
    let x=confirm("do you want to add to wishlist this item")
    if(x){
      if(wtc.includes(e)){
        alert("already item in wishlist")
      }
      else{
        let copydat=[...wtc]
    copydat.push(e)
      setwtc(copydat)
      }
    }
   
  }
const [da,setda]=useState(new Date);
  const task1=()=>{
    setInterval(()=>{
      setda(new Date)
    },1000);
  }
  useEffect(()=>{
    task1()
  },[]);
  const del=(id)=>{
     let copy=atcc.filter((e)=>e.id!==id)
     setatcc(copy)
  }
   const deletee=(id)=>{
     let copyy=wtc.filter((e)=>e.id!==id)
     setwtc(copyy)
  }
  
  return (
    <div>
    <BrowserRouter>
    <Navbar length={atcc.length}/>
    <Routes>
     <Route path='/products' element={<Product  data={data} atc={atc} wtcc={wtcc}/>}></Route>
     <Route path="/timee" element={<Show data={da}/>}></Route>
     <Route path="/card" element={<Card/>}></Route>
     <Route path="/contact" element={<Contact/>}></Route>
     <Route path="/home" element={<Home/>}></Route>
     <Route path="/qr" element={<Qr/>}></Route>
     <Route path='/carts' element={<Carts atcc={atcc} del={del} total={total}/>}></Route>
     <Route path='/wishlist' element={<Wishlist wtc={wtc} deletee={deletee}/>}></Route>
    </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
