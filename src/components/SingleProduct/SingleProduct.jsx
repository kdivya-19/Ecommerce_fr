import React, { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addItem } from '../Cart/cartSlice'
import './SingleProduct.css'

function SingleProduct() {

    const [items, setItems]=useState([])

    const {id}=useParams()

    const [sproduct, setProduct]=useState("")

    const countOfItems = JSON.parse(localStorage.getItem("counts")) || {};

    const total = Object.values(countOfItems).reduce((acc, count) => {
        return acc + count;
    }, 0);

    //const [cartLength, setCartLength]=useState(JSON.parse(localStorage.getItem("cartItems")) || [])

    const state= useSelector((store)=>store.cart.counts)
    console.log(state)

    const dispatch=useDispatch()
    
    const user=JSON.parse(localStorage.getItem("userObj"))
     if(!user){
            return <Navigate to="/login" replace />;
        }

    const navigate=useNavigate()

       


    useEffect( ()=>{

        const fetchData=async ()=>{

            let res=await fetch(`https://ecommerce-1-ryq5.onrender.com/products/${id}`)
            let data=await res.json()
            if(res.ok){
                console.log(data.title);
                fetchData2(data)
                setProduct(data)
                
                
                
            }

            
        }

        const fetchData2=async (sproduct)=>{
            let res=await fetch("https://ecommerce-1-ryq5.onrender.com/products") 
            let data=await res.json()
            if(res.ok){
                console.log(data);
                data.map(i=>console.log(i.category))

                setItems(data.filter(i=>i.category=== sproduct.category && i.id!=sproduct.id))
                console.log("length= ", items.length);
                console.log(sproduct.category)
                }   
            
            }
        fetchData()

    },[id])

   const addCart = async () => {

        const user = JSON.parse(localStorage.getItem("userObj"));

        if (!user) {
            navigate("/login");
            return;
        }

        let cart = JSON.parse(localStorage.getItem("cartItems")) || [];

        const alreadyExists = cart.some(item => item.id === sproduct.id);

        if (!alreadyExists) {
            cart.push(sproduct);
            localStorage.setItem("cartItems", JSON.stringify(cart));
        }

        const cartData = {
            userId: user.id,
            productId: sproduct.id,
            quantity: 1
        };

        console.log("Sending to backend:", cartData);

        try {

            const res = await fetch("https://ecommerce-1-ryq5.onrender.com/cart", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(cartData)
            });

            console.log("Response status:", res.status);

            if (!res.ok) {
                throw new Error("Failed to add item to backend cart");
            }

            const data = await res.json();

            console.log("Backend cart response:", data);

            navigate("/cart");

        } catch (error) {

            console.error("Cart error:", error);
        }
    };

  return (
<>
    <div className="single-navbar">
        <Link to="/">
            <h2>Home</h2>
        </Link>

        <Link to="/cart">
            <h2>Cart ({total})</h2>
        </Link>
    </div>

    <div className="product-container">

        <div className="image-section">
            <img src={sproduct.image} alt={sproduct.title} />
        </div>

        <div className="details-section">

            <p className="category">{sproduct.category}</p>

            <h1 className="title">{sproduct.title}</h1>

            <h2 className="price">${sproduct.price}</h2>

            <p className="description">
                {sproduct.description}
            </p>

            {sproduct.rating && (
                <p className="rating">
                    ⭐ {sproduct.rating.rate} ({sproduct.rating.count} Reviews)
                </p>
            )}

           <button
                className="cart-btn"
                onClick={async () => {
                    await addCart();
                    dispatch(addItem(sproduct.id));
                }}
                >
                Add To Cart
            </button>

        </div>

       

    </div>
     <div className='similar-products' >
            <h2>Similar Producrts</h2>
             <div className='similar-products-container' style={{display:"flex", gap:"20px", flexWrap:"wrap", justifyContent:"center"}}>
            {   items.map(i=>{
                    return ( <div key={i.id} className="similar-product" onClick={()=>navigate(`/product/${i.id}`)} style={{cursor:"pointer"}}>
                            <img style={{width:"150px", height:"125px"}} src={i.image} />
                            <p>{i.title}</p>
                        </div>
                    )
                    
                })
            }
            </div>   

        </div>
</>
);
}

export default SingleProduct
