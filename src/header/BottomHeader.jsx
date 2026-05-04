
import React, { useEffect, useState, useContext } from "react";
import { IoMdMenu } from "react-icons/io";
import { MdOutlineArrowDropDown } from "react-icons/md";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { PiSignInBold } from "react-icons/pi";
import { FaUserPlus } from "react-icons/fa6";
import { MdLogout } from "react-icons/md";
import { AuthContext } from "../components/context/AuthContext.jsx";
const NavLinks = [
  { title: "Home", link: "/" },
  { title: "Profile", link: "/profile" },
  // { title: "Accessories", link: "/accessories" },
  { title: "About", link: "/about" },
  { title: "Contact", link: "/contact" },
];

function BottomHeader() {
  const location = useLocation();
  const [categories, setCategories] = useState([]);

  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const { isAuthenticated, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    setIsCategoryOpen(false);
  }, [location]);

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  return (
    <div className="btm_header">
      <div className="container">
        <nav className="nav">
          <div className="category_nav">
            <div
              className="category_btn"
              onClick={() => setIsCategoryOpen(!isCategoryOpen)}
            >
              <IoMdMenu />
              <p>Browse Category</p>
              <MdOutlineArrowDropDown />
            </div>

            <div
              className={`category_nav_list ${isCategoryOpen ? "active" : ""}`}
            >
              {categories.map((category) => (
                <Link key={category.slug} to={`category/${category.slug}`}>
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="nav_links">
            {NavLinks.map((item) => (
              <li
                key={item.link}
                className={location.pathname === item.link ? "active" : ""}
              >
                <Link to={item.link}>{item.title}</Link>
              </li>
            ))}
          </div>
        </nav>

        <div className="sign_regs_icon">
          {!isAuthenticated ? (
            <>
              <Link to="/signup" title="Sign up" aria-label="Sign up">
                <PiSignInBold />
              </Link>
            </>
          ) : (
            <button
              type="button"
              className="logout_button"
              title="Logout"
              aria-label="Logout"
              onClick={() => {
                logout();
                navigate("/");
              }}
            >
              <MdLogout />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default BottomHeader;
