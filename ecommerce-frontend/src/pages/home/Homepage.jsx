import "./HomePage.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { Header } from "../components/Header.jsx";
import { formatMoney } from "../../utils/money.js";
import { ProductsGrid } from "./ProductsGrid.jsx";

export function HomePage({ cart, loadCart }) {
    const [products, setProducts] = useState([]);


    useEffect(() => {
        const getHomeData = async () => {
            const response = await axios.get("/api/products");
            setProducts(response.data);
        }
        getHomeData();
    }, []);



    return (
        <>
            <title>Ecommerce</title>
            <Header cart={cart}  />


            <div className="home-page">

                <ProductsGrid loadCart={loadCart} products={products} />

            </div>
        </>
    );
}