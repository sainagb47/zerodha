import { useState, useEffect } from "react";
import Card from "./Card";

function Products() {
  const [products, setproducts] = useState([]);
  
  // States for text search and category filters
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    // Fetching data from your backend link
    fetch('https://ecommerce-yewh.onrender.com/products')
      .then(response => response.json())
      .then(data => setproducts(data))
      .catch(error => console.error("Error fetching data from backend: ", error));
  }, []);

  // 1. Extract unique categories dynamically from your backend data
  // Fallback to empty string if 'category' field is missing in your DB schema
  const categories = ["All", ...new Set(products.map((p) => p.category || ""))].filter(Boolean);

  // 2. Filter logic combining BOTH the category selection and the text search
  const filteredProducts = products.filter((p) => {
    const productCategory = p.category || "";
    const productTitle = p.title || "";

    const matchesCategory = selectedCategory === "All" || productCategory === selectedCategory;
    const matchesSearch = productTitle.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      {/* Search and Filter Section Layout */}
      <div style={{ textAlign: "center", margin: "20px 0", display: "flex", flexDirection: "column", gap: "15px", alignItems: "center" }}>
        
        {/* Text Filter Input */}
        <input
          type="text"
          placeholder="Search backend products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            padding: "10px",
            width: "350px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            fontSize: "16px"
          }}
        />

        {/* Dynamic Category Filter Buttons */}
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center" }}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              style={{
                padding: "8px 16px",
                borderRadius: "20px",
                border: "1px solid skyblue",
                backgroundColor: selectedCategory === category ? "skyblue" : "white",
                color: selectedCategory === category ? "white" : "black",
                cursor: "pointer",
                textTransform: "capitalize",
                fontWeight: selectedCategory === category ? "bold" : "normal",
                transition: "all 0.2s ease"
              }}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <hr style={{ border: "0.5px solid #eee", width: "90%", margin: "20px auto" }} />

      {/* Products Grid Context */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-around", gap: '20px', padding: "20px" }}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((p) => {
            // Using item _id or id from backend database to populate unique keys safely
            return <Card key={p._id || p.id} image={p.image} title={p.title} price={p.price} />;
          })
        ) : (
          <p style={{ fontSize: "18px", color: "gray", marginTop: "30px" }}>
            No products match your criteria.
          </p>
        )}
      </div>
    </>
  );
}

export default Products;