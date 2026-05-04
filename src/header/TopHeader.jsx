import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FaRegHeart } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import "./header.css";
import Logo from "../flowers web images/logo.png";
import { CartContext } from "../components/context/CartContext";
import SearchBox from "./SearchBox";

function TopHeader() {
  const { cartItems, favorites } = useContext(CartContext);
  return (
    <div className="top_header">
      <div className="container">
        {/* <Link className="logo" to="/">
          {" "}
          <img src={Logo} alt="Logo" />
        </Link> */}
        <div className="webname">
          velvet
        </div>

        <SearchBox />

        <div className="header_icons">
          <div className="icon">
            <Link to="/favorites" title="Favorites" aria-label="Favorites">
              <FaRegHeart />
              <span className="count">{favorites.length}</span>
            </Link>
          </div>

          <div className="icon">
            <Link to="/cart" title="Cart" aria-label="Cart">
              <TiShoppingCart />
              <span className="count">{cartItems.length}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TopHeader;
