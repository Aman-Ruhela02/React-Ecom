
import { useParams } from "react-router-dom";
import ProductSlider from "../components/ProductSlider";
import { useEffect, useState, useContext } from "react";
import {CartContext} from "../context/cartContext";

const ProductDetails = () => {
  const { id } = useParams();

  const [product, setProduct] = useState({});
  const [allProduct, setAllProduct] = useState([]);

  // Access Context
  const { addToCart } = useContext(CartContext);

  async function getProductById() {
    try {
      const response = await fetch(
        `https://dummyjson.com/products/${id}`
      );
      const data = await response.json();
      setProduct(data);
      return data;
    } catch (error) {
      console.log("error in product detail:", error);
    }
  }

  async function getProductBycategory(categoryName) {
    try {
      const response = await fetch(
        `https://dummyjson.com/products/category/${categoryName}`
      );
      const data = await response.json();
      setAllProduct(data);
    } catch (error) {
      console.log("error in getting single product", error);
    }
  }

  useEffect(() => {
    async function start() {
      const data = await getProductById();

      if (data && data.category) {
        await getProductBycategory(data.category);
      }
    }

    start();
  }, [id]);

  // Add product to cart
  function handleAddToCart() {
    if (!product.id) return;

    addToCart(product);
    alert("Product added to cart!");
  }

  return (
    <>
      <div>
        <form className="product_details flex gap-10 mt-10 md:mt-15 px-2">

          <div className="image">
            <div className="thumbnail">
              <img
                src={product.thumbnail}
                alt={product.title || ""}
                className="w-full h-96 object-contain"
              />
            </div>
          </div>

          <div className="description flex flex-col gap-4">
            <h1 className="text-3xl font-bold">
              {product.title}
            </h1>

            <h6 className="text-2xl font-semibold">
              ${product.price}
            </h6>

            <h6>
              Availability: {product.availabilityStatus}
            </h6>

            <h6>
              Brand: {product.brand}
            </h6>

            <h6 className="text-[14px]">
              {product.description}
            </h6>

            <h6>
              Hurry Up! Only {product.stock} products left in stock
            </h6>

            <button
              type="button"
              onClick={handleAddToCart}
              className="bg-black text-white px-6 rounded-lg w-fit"
            >
              Add To Cart
            </button>

          </div>
        </form>

        <ProductSlider
          title={allProduct.category}
          products={allProduct.products}
        />
      </div>
    </>
  );
};

export default ProductDetails;

