import React, { useEffect, useState } from "react";
import { Navigate, Link } from "react-router-dom";
import "./Orders.css";
function Orders() {

    const [orders, setOrders] = useState([]);

    const user = JSON.parse(localStorage.getItem("userObj"));

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    useEffect(() => {

        const fetchOrders = async () => {

            try {

                const res = await fetch(
                    `https://ecommerce-1-ryq5.onrender.com/orders/user/${user.id}`
                );

                if (res.ok) {

                    const data = await res.json();

                    console.log("Orders:", data);

                    setOrders(data);

                } else {

                    console.log("Failed to fetch orders");

                }

            } catch (error) {

                console.error("Orders error:", error);

            }
        };

        fetchOrders();

    }, [user.id]);


    return (
        <div>
                <div className="single-navbar">
                    <Link to="/">
                        <h2>Home</h2>
                    </Link>
            
                   
                </div>

            <div>
                

                <h2>My Orders</h2>
            </div>


            <div>

                {orders.length > 0 ? (

                    orders.map(order => (

                        <div key={order.id}>

                            <h3>
                                Order #{order.id}
                            </h3>

                            <p>
                                Total: ₹ {order.totalAmount}
                            </p>

                            <p>
                                Status: {order.status}
                            </p>

                        </div>

                    ))

                ) : (

                    <p>
                        You have no orders yet.
                    </p>

                )}

            </div>

        </div>
    );
}

export default Orders;