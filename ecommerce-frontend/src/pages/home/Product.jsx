
import { formatMoney } from "../../utils/money";
import { useState } from "react";
import axios from "axios";

export function Product({ product, loadCart }) {
    const [quantity, SetQuantity] = useState(1);
    const [showAddedMessage, setShowAddedMessage] = useState(false);


    const addToCart = async () => {
        await axios.post("/api/cart-items", {
            productId: product.id,
            quantity
        });

        setShowAddedMessage(true);

        settimeout(() => {
            setShowAddedMessage(false);
            SetQuantity(1);

        }, 1000);


        await loadCart();
    }
    const selectQuantity = (event) => {
        const quantitySlected = Number(event.target.value);
        SetQuantity(quantitySlected);
    }
    return (
        <div className="product-container">
            <div className="product-image-container">
                <img data-testid="product-image" className="product-image"
                    src={product.image} />
            </div>

            <div className="product-name limit-text-to-2-lines">
                {product.name}                                        </div>

            <div className="product-rating-container">
                <img className="product-rating-stars" data-testid="rating-stars"
                    src={`images/ratings/rating-${product.rating.stars * 10}.png`} />
                <div className="product-rating-count link-primary">
                    {product.rating.count}                                            </div>
            </div>

            <div className="product-price">
                {formatMoney(product.priceCents)}                                        </div>

            <div className="product-quantity-container">
                <select value={quantity} onChange={selectQuantity}>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                </select>
            </div>

            <div className="product-spacer"></div>

            <div style={{ opacity: showAddedMessage && 1 }} className="added-to-cart">
                <img src="images/icons/checkmark.png" />
                Added
            </div>

            < button className="add-to-cart-button button-primary"
                onClick={addToCart}>
                Add to Cart
            </button>
        </div >
    )
}