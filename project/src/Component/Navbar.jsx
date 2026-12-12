import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'
const Navbar = ({length}) => {
    return (
        <div>
            <div className="nav-container">
                <div className="nav">
                    <Link to="/home">Home</Link>
                    <Link to="/contact">Contact</Link>
                    <Link to="/card">Cards</Link>
                    <Link to="/timee">Clock</Link>
                    <Link to="/qr">Qr</Link>
                    <Link to="/products"> Products</Link>
                    <Link to="/carts"> Carts </Link>
                    <Link to="/wishlist"> Wishlist</Link>
                </div>
            </div>
        </div>
    )
}

export default Navbar
