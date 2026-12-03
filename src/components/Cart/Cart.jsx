import React, { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import "./Cart.css";
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from "react-redux";
import {
    addItem,
    clearItem,
    removeItem,
    clearCart,
    setCart
} from "../../components/Cart/cartSlice";

function Cart() {

    const [items, setItems] = useState([]);

    const user = JSON.parse(localStorage.getItem("userObj"));

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    const state = useSelector((store) => store.cart.counts);



    // Calculate cart total count from Redux state
    const total = Object.values(state).reduce((acc, count) => {
        return acc + count;
    }, 0);

     const dispatch = useDispatch();

     const navigate = useNavigate();

    useEffect(() => {

        const fetchCart = async () => {
            try {
                const res = await fetch(
                    `https://ecommerce-1-ryq5.onrender.com/cart/user/${user.id}`
                );

                if (!res.ok) {
                    throw new Error("Failed to fetch cart");
                }

                const data = await res.json();

                setItems(
                    data.map(item => ({
                        ...item,
                        id: item.productId
                    }))
                );

                const backendCounts = {};

                data.forEach((item) => {
                    backendCounts[item.productId] = item.quantity;
                });

                dispatch(setCart(backendCounts));

            } catch (error) {
                console.error("Cart fetch error:", error);
            }
        };

        fetchCart();

    }, [user.id]);


    useEffect(() => {

        console.log(items.length);

    }, [items]);


    const delItems = async (id1) => {

        console.log(id1);

        const item = items.find(it => it.id === id1);

        if (!item) {
            return;
        }

        try {

            const res = await fetch(
                `https://ecommerce-1-ryq5.onrender.com/cart/${item.cartItemId}`,
                {
                    method: "DELETE"
                }
            );

            if (res.ok) {

                const updatedItems =
                    items.filter(it => it.id !== id1);

                setItems(updatedItems);

                localStorage.setItem(
                    "cartItems",
                    JSON.stringify(updatedItems)
                );

                dispatch(clearItem(id1));

                console.log("Item deleted successfully");

            } else {

                console.log("Failed to delete item");

            }

        } catch (error) {

            console.error("Delete error:", error);

        }

    };


    const increaseQuantity = async (item) => {

        const currentCount = state[item.id] || 1;

        const newCount = currentCount + 1;

        try {

            const res = await fetch(
                `https://ecommerce-1-ryq5.onrender.com/cart/${item.cartItemId}`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        quantity: newCount
                    })
                }
            );

            if (res.ok) {

                dispatch(addItem(item.id));

            } else {

                console.log("Failed to update quantity");

            }

        } catch (error) {

            console.error("Quantity update error:", error);

        }

    };


    const decreaseQuantity = async (item) => {

        const currentCount = state[item.id] || 1;

        if (currentCount <= 1) {
            return;
        }

        const newCount = currentCount - 1;

        try {

            const res = await fetch(
                `https://ecommerce-1-ryq5.onrender.com/cart/${item.cartItemId}`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        quantity: newCount
                    })
                }
            );

            if (res.ok) {

                dispatch(removeItem(item.id));

            } else {

                console.log("Failed to update quantity");

            }

        } catch (error) {

            console.error("Quantity update error:", error);

        }

    };


    const placeOrder = async () => {

        if (items.length === 0) {

            alert("Your cart is empty. Please add items to place an order.");
            return;
        }

        const totalAmount = items.reduce(
            (total, item) => {

                const quantity =
                    state[item.id] || 1;

                return total +
                    (item.price * quantity);

            },
            0
        );


        const orderData = {

            userId: user.id,

            totalAmount: totalAmount

        };


        console.log("Order data:", orderData);


        try {

            const res = await fetch(
                "https://ecommerce-1-ryq5.onrender.com/orders",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(orderData)
                }
            );


            if (res.ok) {

                const data = await res.json();

                console.log(
                    "Order created:",
                    data
                );


                // Clear cart from backend

                const cartRes = await fetch(
                    `https://ecommerce-1-ryq5.onrender.com/cart/user/${user.id}`,
                    {
                        method: "DELETE"
                    }
                );


                if (cartRes.ok) {

                    console.log(
                        "Backend cart cleared"
                    );


                    // Clear frontend cart

                    localStorage.removeItem(
                        "cartItems"
                    );


                    dispatch(clearCart());


                    setItems([]);


                    alert(
                        "Order placed successfully!"
                    );
                    navigate("/orders");


                } else {

                    console.log(
                        "Failed to clear backend cart"
                    );

                    console.log(
                        "Cart clear status:",
                        cartRes.status
                    );

                }


            } else {

                alert(
                    "Failed to place order"
                );

            }


        } catch (error) {

            console.error(
                "Order error:",
                error
            );

        }

    };


    const totalAmount = items.reduce(
        (total, item) => {

            const quantity =
                state[item.id] || 1;

            return total +
                item.price * quantity;

        },
        0
    );


    return (

        <div>

            <div className="cart-navbar">

                <Link to="/">
                    <h2>Home</h2>
                </Link>

                <h2>
                    Cart ({total})
                </h2>

            </div>


            <div className="cart-container">

                {items.length > 0 ? (

                    items.map(item => {

                        const count =
                            state[item.id] || 0;

                        return (

                            <div
                                className="item"
                                key={item.id}
                            >

                                <img
                                    src={item.image}
                                    alt={item.title}
                                />


                                <p className="item-title">
                                    {item.title}
                                </p>


                                <p className="item-price">
                                    ₹ {item.price}
                                </p>


                                {count <= 1 ? (

                                    <>

                                        {count}

                                        <button
                                            onClick={() =>
                                                increaseQuantity(item)
                                            }
                                        >
                                            +
                                        </button>


                                        <button
                                            className="delete-btn"
                                            onClick={() =>
                                                delItems(item.id)
                                            }
                                        >
                                            Delete
                                        </button>

                                    </>

                                ) : (

                                    <>

                                        <button
                                            onClick={() =>
                                                decreaseQuantity(item)
                                            }
                                        >
                                            -
                                        </button>


                                        {count}


                                        <button
                                            onClick={() =>
                                                increaseQuantity(item)
                                            }
                                        >
                                            +
                                        </button>


                                        <button
                                            className="delete-btn"
                                            onClick={() =>
                                                delItems(item.id)
                                            }
                                        >
                                            Delete
                                        </button>

                                    </>

                                )}

                            </div>

                        );

                    })

                ) : (

                    <p className="empty-cart">
                        Your Cart is Empty 🛒
                    </p>

                )}

            </div>


            <button onClick={placeOrder}>
                Place Order
            </button>

        </div>

    );

}

export default Cart;