import "./Checkout.css"
import "./checkout-header.css"
import axios, { getAdapter } from "axios";
import { useEffect, useState } from "react";

import { CheckoutHeader } from "./CheckoutHeader.jsx";
import { CheckoutHome } from "./CheckoutHome.jsx";
export function CheckoutPage({ cart, loadCart }) {


    const [deliveryOptions, setDeliveryOptions] = useState([]);
    const [paymentSummary, setPeymentSummary] = useState(null);

    useEffect(() => {
        const getHomeData = async () => {
            const response = await axios.get("/api/delivery-options?expand=estimatedDeliveryTime")
            setDeliveryOptions(response.data);



        }
        getHomeData();
    }, []);

    useEffect(() => {
        const updatePaymentSummary = async () => {
            const response = await axios.get("/api/payment-summary")
            setPeymentSummary(response.data);
        }
        updatePaymentSummary();
    }, [cart]);

    return (
        <>
            <title>Checkout</title>
            <CheckoutHeader paymentSummary={paymentSummary} />

            <CheckoutHome paymentSummary={paymentSummary} deliveryOptions={deliveryOptions} loadCart={loadCart} cart={cart} />

        </>

    )



}