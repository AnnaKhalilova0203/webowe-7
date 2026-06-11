import { useEffect, useState } from "react";
import ProductsList from "./components/ProductsList";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategorFilter";

function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sort, setSort] = useState("");
  const [limit, setLimit] = useState(12);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "https://dummyjson.com/products?limit=100"
      );

      if (!response.ok) {
        throw new Error("Błąd pobierania produktów");
      }

      const data = await response.json();
      setProducts(data.products);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch(
        "https://dummyjson.com/products/categories"
      );

      const data = await response.json();

      setCategories(data);
    } catch (err) {
      console.error(err);
    }
  };

  let filteredProducts = [...products];

  if (search) {
    filteredProducts = filteredProducts.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (selectedCategory) {
    filteredProducts = filteredProducts.filter(
      (product) => product.category === selectedCategory
    );
  }

  if (sort === "priceAsc") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "priceDesc") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  filteredProducts = filteredProducts.slice(0, limit);

  if (loading) return <h2>Ładowanie...</h2>;

  if (error) return <h2>{error}</h2>;

  return (
    <div className="container">
      <h1>Sklep internetowy</h1>

      <SearchBar search={search} setSearch={setSearch} />

      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <div className="controls">
        <select onChange={(e) => setSort(e.target.value)}>
          <option value="">Sortowanie</option>
          <option value="priceAsc">Cena rosnąco</option>
          <option value="priceDesc">Cena malejąco</option>
        </select>

        <select onChange={(e) => setLimit(Number(e.target.value))}>
          <option value="12">12 produktów</option>
          <option value="24">24 produkty</option>
          <option value="50">50 produktów</option>
          <option value="100">Wszystkie</option>
        </select>
      </div>

      <ProductsList products={filteredProducts} />
    </div>
  );
}

export default App;