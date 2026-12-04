import { useEffect, useState } from "react";
import { data } from "react-router-dom";

function Products(){
    const [products , setProducts] = useState([]);

    useEffect(()=>{
        async function getData(){
            try{
                const res = await axios.get("https://fakestoreapi.com/products")

                setProducts(res.data)
            }catch(error){
                console.log(error);
                
            }
        }
        getData()
    }, [])

    return(
        <>
            <h3>All Products</h3>

            <div className="products">
                {
                products.slice(0 , 8).map((i)=>(
                    <div className="card">
                        <img src={i.image} alt={i.title} />
                        <h3>{i.title}</h3>
                        <p>{i.category}</p>
                        <h3>{i.price}</h3>
                    </div>
                ))
            }
            </div>
        </>
    )
}
export default Products;