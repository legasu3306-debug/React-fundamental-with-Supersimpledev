import dayjs from "dayjs";
import { formatMoney } from "../../utils/money";
import { DeliveryOption } from "./DeliveryOptions";
import axios from "axios";
import { useState } from "react";




export function CartItems({ cartItem, selectDeliveryOption, deliveryOptions, loadCart }) {

    const deleteCartItems = async () => {
        await axios.delete(`/api/cart-items/${cartItem.productId}`);

        loadCart();
    }

    const orginalQuantity = cartItem.quantity;
    const [updateInput, setUdateInput] = useState(orginalQuantity);

    const [showInputAndSave, setShowInputAndSave] = useState(false);


    const whenSaveClicked = async () => {

        await updateCartItems();
        setShowInputAndSave(false);

    }


    const onChangeOfUpdate = (event) => {
        setUdateInput(Number(event.target.value));
    }
    const inputKeyDown = (event) => {

        if (event.key === "Enter") {
            whenSaveClicked();
        }

        else if (event.key === "Escape") {
            setUdateInput(orginalQuantity);
        }


    }


    const updateCartItems = async () => {
        if (updateInput < 1 || !Number.isInteger(updateInput)) {
            return;
        }
        await axios.put(`/api/cart-items/${cartItem.productId}`, {
            quantity: updateInput,
        });

        loadCart();
    }



    const whenUpdateClicked = () => {
        setShowInputAndSave(true);
    }


    return (


        <div className="cart-item-container">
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
                            Quantity: <span className="quantity-label" style={{ display: showInputAndSave && "none" }} >{cartItem.quantity}</span>
                        </span>

                        <input onKeyDown={inputKeyDown} className="js-new-quantity-input new-quantity-input" type="number"
                            min="1" data-testid="new-quantity-input" onChange={onChangeOfUpdate} style={{ display: !showInputAndSave && "none", width: "50px" }} value={updateInput} />


                        <span className="update-quantity-link link-primary" style={{ display: showInputAndSave && "none" }} onClick={whenUpdateClicked}>
                            Update
                        </span>


                        <span className="js-save-quantity-link save-quantity-link link-primary" data-testid="save-quantity-link" onClick={whenSaveClicked} style={{ display: !showInputAndSave && "none" }} >
                            Save
                        </span>


                        <span onClick={deleteCartItems} className="delete-quantity-link link-primary">
                            Delete
                        </span>
                    </div>
                </div>

                <DeliveryOption deliveryOptions={deliveryOptions} cartItem={cartItem} loadCart={loadCart} />
            </div>
        </div>


    )

}