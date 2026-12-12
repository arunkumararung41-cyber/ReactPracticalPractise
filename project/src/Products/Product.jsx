import React from 'react'
import "./Product.css"
const Product = ({data,atc,wtcc}) => {
    return (
        <div>
            <div className="product-container">
                <div className="cards">
                    {data.map((e)=>{
                        let{id,title,image,price}=e
                        return(
                            <div key={id} className="card">
                        <h1>{id}</h1>
                        <p>{title}</p>
                        <img src={image}></img>
                        <p>{price}</p>
                        <div className="btns">
                        <button onClick={()=>wtcc(e)}>add to WishList</button>
                        <button onClick={()=>atc(e)}>add to cart</button>
                        </div>
                    </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default Product
