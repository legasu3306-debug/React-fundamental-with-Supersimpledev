
import dayjs from "dayjs";
import { formatMoney } from "../../utils/money";
import { DeliveryOption } from "./DeliveryOptions";
import axios from "axios";
export function OrederSummary({ cart, deliveryOptions, loadCart }) {
    return (
        <div className="order-summary">
            {deliveryOptions.length > 0 && cart.map((cartItem) => {

                const selectDeliveryOption = deliveryOptions.find((deliveryOption) => {
                    return deliveryOption.id === cartItem.deliveryOptionId;
                });

                const deleteCartItems = async () => {
                    await axios.delete(`/api/cart-items/${cartItem.productId}`);

                    loadCart();
                }

                /* const updateCartItems = async () => {

                    await axios(`/api/cart-items/${cartItem.productId}`, {
                        quantity: cartItem.quantity,
                        deliveryOptionId: selectDeliveryOption.id,
                    });
                    loadCart();
                } */
                return (
                    <div key={cartItem.productId} className="cart-item-container">
                        <div className="delivery-date">
                            Delivery date: {dayjs(selectDeliveryOption.estimatedDeliveryTimeMs).format('dddd,MMMM,D')}
                        </div>

                        <div className="cart-item-details-grid">
                            <img className="product-image"
                                src={cartItem.product.image} />

                            <div className="cart-item-details">
                                <div className="product-name">
                                    {cartItem.product.name}                                            </div>
                                <div className="product-price">
                                    {formatMoney(cartItem.product.priceCents)}                                            </div>
                                <div className="product-quantity">
                                    <span>
                                        Quantity: <span className="quantity-label">{cartItem.quantity}</span>
                                    </span>
                                    <span className="update-quantity-link link-primary" /* onClick={updateCartItems} */>
                                        Update
                                    </span>
                                    <span onClick={deleteCartItems} className="delete-quantity-link link-primary">
                                        Delete
                                    </span>
                                </div>
                            </div>

                            <DeliveryOption deliveryOptions={deliveryOptions} cartItem={cartItem} loadCart={loadCart} />
                        </div>
                    </div>

                );
            })}


        </div>
    );
}