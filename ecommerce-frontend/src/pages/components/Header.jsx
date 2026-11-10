import "./header.css"
import {  useState } from "react";
import { useNavigate } from "react-router";
export function Header({ cart }) {
    const navigate = useNavigate();

    const [searchInput, setSearchInput] = useState(null);


    const whenSearchButtonCliced = (event) => {
        navigate(`/?search=${searchInput}`);
    }
    const searchInputOnChage = (event) => {

        setSearchInput(event.target.value);
    }

    let totalQuantity = 0;
    cart.forEach(cartItem => {
        totalQuantity += cartItem.quantity;
    });

    return (
        <>
            <div className="header">
                <div className="left-section">
                    <a href="/" className="header-link">
                        <img className="logo"
                            src="images/logo-white.png" />
                        <img className="mobile-logo"
                            src="images/mobile-logo-white.png" />
                    </a>
                </div>

                <div className="middle-section">
                    <input onChange={searchInputOnChage} className="search-bar" type="text" placeholder="Search" />

                    <button className="search-button" onClick={whenSearchButtonCliced}>
                        <img className="search-icon" src="images/icons/search-icon.png" />
                    </button>
                </div>

                <div className="right-section">
                    <a className="orders-link header-link" href="orders">

                        <span className="orders-text">Orders</span>
                    </a>

                    <a className="cart-link header-link" href="checkout">
                        <img className="cart-icon" src="images/icons/cart-icon.png" />
                        <div className="cart-quantity">{totalQuantity}</div>
                        <div className="cart-text">Cart</div>
                    </a>
                </div>
            </div>

        </>
    )
}