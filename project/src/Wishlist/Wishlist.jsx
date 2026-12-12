import React from 'react'
import "./Wishlist.css"
const Wishlist = ({wtc,deletee}) => {
  
  return (
    <div>
      <div className="wishlist-container">
        <h1>My Wishlist</h1>
        <h1>total items {wtc.length}</h1>
        {wtc.map((e) => {
          let{id,title,image,price}=e
          return (
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">id</th>
                  <th scope="col">title</th>
                  <th scope="col">image</th>
                  <th scope="col">price</th>
                  <th scope="col">delete</th>

                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{id}</td>
                  <td>{title}</td>
                  <td><img src={image} alt="" /></td>
                  <td>{price}</td>
                  <td><button onClick={()=>deletee(id)}>Delete</button></td>

                </tr>
              </tbody>
            </table>
          )
        })}
      </div>
    </div>
  )
}

export default Wishlist
