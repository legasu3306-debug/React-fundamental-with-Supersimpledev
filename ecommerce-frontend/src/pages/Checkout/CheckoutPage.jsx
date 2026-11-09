import "./Checkout.css"
import "./checkout-header.css"
import axios from "axios";
import {  useEffect, useState } from "react";

import { CheckoutHeader } from "./CheckoutHeader.jsx";
import { CheckoutHome } from "./CheckoutHome.jsx";
export function CheckoutPage({ cart }) {


    const [deliveryOptions, setDeliveryOptions] = useState([]);
    const [paymentSummary, setPeymentSummary] = useState(null);

    useEffect(() => {
        axios.get("/api/delivery-options?expand=estimatedDeliveryTime").then(respons => {
            setDeliveryOptions(respons.data);
        });

        axios.get("/api/payment-summary").then((respons) => {
            setPeymentSummary(respons.data);
        });
    }, []);


    return (
        <>
            <title>Checkout</title>
            <CheckoutHeader />

            <CheckoutHome paymentSummary={paymentSummary} deliveryOptions={deliveryOptions} cart={cart} />

        </>

    )



}