import { useEffect, useState } from "react";
import HeroSlider from "../components/HeroSlider";
import ProductSlider from "../components/ProductSlider";

const Home = () => {
  const [category, setCategory] = useState([]);
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function getCategory() {
    try {
      const response = await fetch(
        "https://dummyjson.com/products/category-list",
      );
      if (!response.ok) {
        throw new Error(`HTTP error! Status :${response.status}`);
      }

      const data = await response.json();
      const randomCategory = [...data]
        .sort(() => Math.random() - 0.5)
        .slice(0, 4);

      setCategory(randomCategory);
      return randomCategory;
    } catch (error) {
      console.log("Fetched failed in category  : ", error);
    }
  }

  async function getProductByCategory(categories) {
    const productData = await Promise.all(
      categories.map(async (categoryName) => {
        const response = await fetch(
          `https://dummyjson.com/products/category/${categoryName}`,
        );
        if (!response.ok) {
          throw new Error(`Failed to fetch ${categoryName}`);
        }

        const data = await response.json();
        const products = [...data.products];

        return {
          category: categoryName,
          products: products,
        };
      }),
    );
    setProduct(productData);
  }

  useEffect(() => {
    async function start() {
      try {
        const categories = await getCategory();

        await getProductByCategory(categories);
      } catch (error) {
        console.log("Fetching failed:", error);
      } finally {
        setLoading(false);
      }
    }

    start();
  }, []);

  return (
    <>
      <HeroSlider />
      {loading && <p className="text-center py-10">Loading products...</p>}

      {error && <p className="text-center text-red-500">{error}</p>}

      {!loading &&
        !error &&
        product.map((item) => (
          <ProductSlider
            key={item.category}
            title={item.category}
            products={item.products}
          />
        ))}
    </>
  );
};

export default Home;
