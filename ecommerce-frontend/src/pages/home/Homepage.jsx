import "./HomePage.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { Header } from "../components/Header.jsx";
import { ProductsGrid } from "./ProductsGrid.jsx";
import { useSearchParams } from "react-router";

export function HomePage({ cart, loadCart }) {
    const [products, setProducts] = useState([]);
    const [searchParams] = useSearchParams();
    const search = searchParams.get("search")
    const [searchResponse, setSearchResponse] = useState(null);


    useEffect(() => {
        if (search) {
            const getSearchResult = async () => {
                const response = await axios.get(`/api/products?search=${search}`);
                setSearchResponse(response.data);
                return
            }

            getSearchResult();

        }
    }, [search]);
    
    
    
    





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
            <Header cart={cart} />


            <div className="home-page">

                <ProductsGrid loadCart={loadCart} products={products} />

            </div>
        </>
    );
}