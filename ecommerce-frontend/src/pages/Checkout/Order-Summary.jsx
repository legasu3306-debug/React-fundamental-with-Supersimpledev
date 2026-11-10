
import { CartItems } from "./CartItems";
export function OrederSummary({ cart, deliveryOptions, loadCart }) {
    return (
        <div className="order-summary">
            {deliveryOptions.length > 0 && cart.map((cartItem) => {

                const selectDeliveryOption = deliveryOptions.find((deliveryOption) => {
                    return deliveryOption.id === cartItem.deliveryOptionId;
                });




                return (<CartItems key={cartItem.productId} cartItem={cartItem} selectDeliveryOption={selectDeliveryOption} deliveryOptions={deliveryOptions} loadCart={loadCart} />);
            })}


        </div>
    );
}