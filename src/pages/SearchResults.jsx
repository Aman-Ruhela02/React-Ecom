
import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const search = searchParams.get("q") || "";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function getProducts() {
      if (!search.trim()) {
        setProducts([]);
        return;
      }

      try {
        setLoading(true);

        const response = await fetch(
          `https://dummyjson.com/products/search?q=${encodeURIComponent(search)}`
        );

        const data = await response.json();

        setProducts(data.products || []);
      } catch (error) {
        console.log("Search error:", error);
      } finally {
        setLoading(false);
      }
    }

    getProducts();
  }, [search]);

  return (
    <section className="px-5 py-8 md:px-10">
      <h2 className="text-2xl font-bold mb-6">
        Search results for: {search}
      </h2>

      {loading && <p>Loading products...</p>}

      {!loading && products.length === 0 && (
        <p>No products found.</p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {products.map((item) => (
          <Link
            to={`/products/${item.id}`}
            key={item.id}
            className="border rounded-lg p-3 hover:shadow-lg"
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-full h-40 object-contain"
            />

            <h3 className="font-semibold mt-3">
              {item.title}
            </h3>

            <p className="text-gray-600">
              ${item.price}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default SearchResults;
