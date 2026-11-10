

import { OrederSummary } from "./Order-Summary.jsx";
import { PaymentSummary } from "./PaymentSummary.jsx";
export function CheckoutHome({ paymentSummary, deliveryOptions, cart, loadCart }) {

    return (
        <div className="checkout-page">
            <div className="page-title">Review your order</div>

            <div className="checkout-grid">
                <OrederSummary cart={cart} loadCart={loadCart} deliveryOptions={deliveryOptions} />

                <PaymentSummary  paymentSummary={paymentSummary} loadCart={loadCart} />

            </div>
        </div>
    );
}