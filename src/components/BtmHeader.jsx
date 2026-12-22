import { IoMenu } from "react-icons/io5";
import { IoIosArrowDropdownCircle } from "react-icons/io";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FiLogIn } from "react-icons/fi";
import { IoPersonAdd } from "react-icons/io5";
import { useEffect, useState } from "react";

const links = [
  { title: "Home", to: "/" },
  { title: "About", to: "/about" },
  { title: "Accessories", to: "/accessories" },
  { title: "Blog", to: "/blog" },
  { title: "Contact", to: "/contact" },
];

const BtmHeader = () => {
  const [category, setCategory] = useState([]);
  const [showCategory, setShowCategory] = useState(false);
  const navigate = useNavigate();

  async function getProductByCategory(item) {
    try {
      const response = await fetch(
        `https://dummyjson.com/products/category/${item}`,
      );
      const data = await response.json();
      console.log("data in btm header :", data);

      if (data.products && data.products.length > 0) {
        const randomIndex = Math.floor(Math.random() * data.products.length);

        const randomProduct = data.products[randomIndex];
        // Navigate using product ID
        navigate(`/products/${randomProduct.id}`);
      }

      setShowCategory(false);
    } catch (error) {
      console.log(error);
    }
  }

  async function getProdutList() {
    try {
      const response = await fetch(
        "https://dummyjson.com/products/category-list",
      );
      const data = await response.json();
      setCategory(data);
    } catch (error) {
      console.log("Fetched failed : ", error);
    }
  }

  useEffect(() => {
    getProdutList();
  }, []);

  return (
    <>
      <header className="btmHeader bg-(--main_color) flex justify-around h-10 items-center  ">
        <div
          className="category relative flex gap-2 items-center justify-around cursor-pointer  "
          onClick={() => setShowCategory(!showCategory)}
        >
          <IoMenu />
          <span className="text-black font-white ">
            <h6 className="text-white">Select Category</h6>
            {showCategory && (
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  setShowCategory(!showCategory);
                }}
                className="absolute w-45 z-50 bg-amber-50  border-2 border-(--p_color) border-t-(--main_color)  max-h-87.5 overflow-y-auto"
              >
                {category.map((item, key) => (
                  <Link
                    // to={`/products/${product.products[0]}`}
                    className="capitalize text-[15px] flex flex-col border-b border-(--p_color) px-2.5 py-2.5 "
                    id={key}
                    onClick={() => getProductByCategory(item)}
                  >
                    {item}
                  </Link>
                ))}
              </div>
            )}
          </span>
          <IoIosArrowDropdownCircle />
        </div>

        <div className="links hidden md:flex ">
          {links.map((item) => (
            <li className="list-none">
              <Link className="" to={item.to}>
                <h6 className="text-white px-5 py-2">{item.title}</h6>{" "}
              </Link>
            </li>
          ))}
        </div>

        <div className="profile flex gap-4 items-center">
          <FiLogIn />
          <IoPersonAdd />
        </div>
      </header>
    </>
  );
};

export default BtmHeader;
