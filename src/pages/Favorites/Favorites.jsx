import React, { useContext } from "react";
import { CartContext } from "../../components/context/CartContext";
import { AuthContext } from "../../components/context/AuthContext";
import PageTransition from "../../components/PageTransition";
import Product from "../../components/slideProducts/Product";

function Favorites() {
  const { favorites } = useContext(CartContext);
  const { isAuthenticated } = useContext(AuthContext);

  if (!isAuthenticated) {
    return (
      <PageTransition>
        <div className="category_products FavoritesPage">
          <div className="container">
            <div className="top_slide">
              <h2>Your Favorites</h2>
            </div>
            <p className="please_login_message">please log in to use</p>
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="category_products FavoritesPage">
        <div className="container">
          <div className="top_slide">
            <h2>Your Favorites</h2>
          </div>

          {favorites.length === 0 ? (
            <p>No Favorites Products yet.</p>
          ) : (
            <div className="products">
              {favorites.map((item) => (
                <Product item={item} key={item.id} />
              ))}
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}

export default Favorites;
