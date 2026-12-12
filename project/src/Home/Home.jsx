import React from 'react'
import "./Home.css"


const Home = () => {
  return (
    <div className="home-container">

  <div className="card1">

    <div className="text3">
      <h1>Hello, My name is Arun</h1>
      <p>I am a web developer</p>
      <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ducimus libero doloribus similique molestias explicabo, assumenda quia officiis porro.</p>
    </div>

    <div className="im">
      <img src="https://imgs.search.brave.com/Y-MzxToMvn4N_i7YRCXN1GoLrHgtu9P3Aqmhvbvnwn8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTcx/NjcyODAxOS9waG90/by90aGlydXZhbmFu/dGhhcHVyYW0taW5k/aWEtdmlyYXQta29o/bGktb2YtaW5kaWEt/cG9zZXMtZm9yLWEt/cG9ydHJhaXQtYWhl/YWQtb2YtdGhlLWlj/Yy1tZW5zLmpwZz9z/PTYxMng2MTImdz1n/aSZrPTIwJmM9elRY/Y3ZTa180VXpOUlRS/Wm1hYmU3N2ZLaklQ/ZmdneUNrLUFVYUUw/cGgxWT0" alt="My Photo" />
    </div>


    <div className="icons">
      <a href="#"><i className="fab fa-instagram"></i></a>
      <a href="#"><i className="fab fa-twitter"></i></a>
      <a href="#"><i className="fab fa-whatsapp"></i></a>
      <a href="#"><i className="fab fa-youtube"></i></a>

    </div>

    <div className="btns">
      <a href="">Contact me</a>
    </div>

  </div>

</div>
  )
}

export default Home
