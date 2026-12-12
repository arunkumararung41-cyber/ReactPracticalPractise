import React from 'react'
import "./Carts.css"
const Carts = ({atcc,del,total}) => {
  
  return (
    <div>
      <div className="cart-container">
        <h1>My Cart</h1>
        <h1>total items {atcc.length}</h1>
        {atcc.map((e) => {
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
                  <td><button onClick={()=>del(id)}>Delete</button></td>
                  
                </tr>
              </tbody>
            </table>
          )
        })}
      </div>
        <h1>total price: {total}</h1>
    </div>
  )
}

export default Carts
