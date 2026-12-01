import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../../components/Cart/cartSlice";
import "./navbar.css";

function Navbar({ setCategory, setValue }) {

    // Get cart counts from Redux
    const state = useSelector((store) => store.cart.counts);

    // Calculate total number of products in cart
    const total = Object.values(state).reduce((acc, count) => {
        return acc + count;
    }, 0);

    // Get logged-in user
    const user = JSON.parse(localStorage.getItem("userObj"));

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleCategory = async (e) => {
        setCategory(e.target.textContent.toLowerCase());
        console.log(e.target.textContent.toLowerCase());
    };

    const hadleSearch = (e) => {
        setValue(e.target.value);
        console.log(e.target.value);
    };

    // Logout function
    const logout = () => {
        localStorage.removeItem("userObj");

        // Clear Redux cart
        dispatch(clearCart());

        // Go to login page
        navigate("/login");
    };

    return (
        <div className="navbar">

            <div className="categories">
                <ul type="none">

                    <li onClick={() => setCategory("all")}>
                        All
                    </li>

                    <li onClick={handleCategory}>
                        Mens Wear
                    </li>

                    <li onClick={handleCategory}>
                        Womens Wear
                    </li>

                    <li onClick={handleCategory}>
                        Kids Wear
                    </li>

                    <li onClick={handleCategory}>
                        Footwear
                    </li>

                </ul>
            </div>

            <div className="search">

                <input
                    onChange={hadleSearch}
                    type="search"
                    placeholder="Search for products..."
                />

                <p>
                    <NavLink to={user ? "/cart" : "/login"}>
                        Cart({total})
                    </NavLink>
                </p>

                <Link to="/orders">
                    My Orders
                </Link>

                <button onClick={user ? logout : () => navigate("/login")}>
                    {user ? "Logout" : "Login"}
                </button>

            </div>

        </div>
    );
}

export default Navbar;