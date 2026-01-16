import { useState, useEffect } from "react";
import {
  Shirt,
  Edit2,
  Trash2,
  Package,
  DollarSign,
  ShoppingBag,
  AlertCircle,
  Image as ImageIcon
} from "lucide-react";

const INITIAL_PRODUCTS = [
  {
    id: "1",
    name: "Cotton T-Shirt",
    category: "T-Shirts",
    price: "1299",
    stock: "50",
    size: "M",
    color: "Navy Blue",
    description: "Comfortable cotton t-shirt perfect for casual wear",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
  }
];

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [filterCategory, setFilterCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    size: "",
    color: "",
    description: "",
    image: ""
  });

  useEffect(() => {
    const saved = localStorage.getItem("fashionProducts");
    if (saved) setProducts(JSON.parse(saved));
    else {
      setProducts(INITIAL_PRODUCTS);
      localStorage.setItem("fashionProducts", JSON.stringify(INITIAL_PRODUCTS));
    }
    setLoading(false);
  }, []);

  const saveProducts = (data) => {
    localStorage.setItem("fashionProducts", JSON.stringify(data));
    setProducts(data);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      saveProducts(
        products.map(p =>
          p.id === editingId ? { ...formData, id: editingId } : p
        )
      );
      setEditingId(null);
    } else {
      saveProducts([
        ...products,
        { ...formData, id: Date.now().toString() }
      ]);
    }

    setFormData({
      name: "",
      category: "",
      price: "",
      stock: "",
      size: "",
      color: "",
      description: "",
      image: ""
    });
  };

  const handleEdit = (p) => {
    setFormData(p);
    setEditingId(p.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    if (confirm("Delete this product?")) {
      saveProducts(products.filter(p => p.id !== id));
    }
  };

  const filteredProducts = products.filter(p =>
    (filterCategory === "all" || p.category === filterCategory) &&
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalValue = products.reduce((s, p) => s + (+p.price || 0), 0);
  const totalStock = products.reduce((s, p) => s + (+p.stock || 0), 0);

  return (
    <div className="app">
      <header className="header">
        <h1><Shirt size={36}/> Fashion Boutique Manager</h1>
        <p>Modern inventory management system</p>
      </header>

      <section className="stats">
        <div className="stat"><Package/> {products.length} Products</div>
        <div className="stat"><DollarSign/> Rs {totalValue}</div>
        <div className="stat"><ShoppingBag/> {totalStock} Stock</div>
      </section>

      <main className="layout">
        {/* FORM */}
        <form className="form-card" onSubmit={handleSubmit}>
          <h2>{editingId ? "Edit Product" : "Add Product"}</h2>

          {Object.keys(formData).map(key => (
            key !== "description" ? (
              <input
                key={key}
                placeholder={key.toUpperCase()}
                value={formData[key]}
                onChange={e =>
                  setFormData({ ...formData, [key]: e.target.value })
                }
              />
            ) : (
              <textarea
                key={key}
                placeholder="DESCRIPTION"
                value={formData.description}
                onChange={e =>
                  setFormData({ ...formData, description: e.target.value })
                }
              />
            )
          ))}

          <button className="primary-btn">
            {editingId ? "Update" : "Add"} Product
          </button>
        </form>

        {/* PRODUCTS */}
        <section className="products">
          <div className="filters">
            <input
              placeholder="Search..."
              onChange={e => setSearchTerm(e.target.value)}
            />
            <select onChange={e => setFilterCategory(e.target.value)}>
              <option value="all">All</option>
              <option>T-Shirts</option>
              <option>Jeans</option>
              <option>Jackets</option>
            </select>
          </div>

          {loading ? <p>Loading...</p> : (
            <div className="grid">
              {filteredProducts.map(p => (
                <div className="card" key={p.id}>
                  {p.image ? (
                    <img src={p.image} alt="" />
                  ) : (
                    <div className="no-img"><ImageIcon/></div>
                  )}

                  <h3>{p.name}</h3>
                  <p className="price">Rs {p.price}</p>

                  <div className="actions">
                    <button onClick={() => handleEdit(p)}><Edit2/></button>
                    <button onClick={() => handleDelete(p.id)}><Trash2/></button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
