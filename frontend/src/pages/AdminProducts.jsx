import { useMemo, useState } from "react";
import { completeCategoryDefinitions } from "../data/completeCatalog";
import { getCatalogProducts } from "../data/catalog";

const emptyForm = {
  name: "",
  category: "hand-tools",
  brandName: "",
  price: "",
  discount: "",
  stockQuantity: "",
  sku: "",
  description: "",
  featured: false,
  image: "",
};

export default function AdminProducts() {
  const [form, setForm] = useState(emptyForm);
  const [newCategory, setNewCategory] = useState("");
  const [newBrand, setNewBrand] = useState("");
  const [editingId, setEditingId] = useState("");
  const [message, setMessage] = useState("");
  const [products, setProducts] = useState(() => getCatalogProducts());
  const customProducts = useMemo(
    () => JSON.parse(localStorage.getItem("nguyas-products") || "[]"),
    [editingId, message, products],
  );
  const customCategories = useMemo(
    () => JSON.parse(localStorage.getItem("nguyas-custom-categories") || "[]"),
    [message],
  );

  function saveCustom(next) {
    localStorage.setItem("nguyas-products", JSON.stringify(next));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const priceNumber = Number(String(form.price).replace(/[^\d.]/g, ""));
    const stockNumber = Number(form.stockQuantity);
    if (!form.name.trim() || !form.brandName.trim() || priceNumber <= 0 || !Number.isFinite(stockNumber) || stockNumber < 0) {
      setMessage("Complete all required fields with a valid price and stock quantity.");
      return;
    }

    const category = completeCategoryDefinitions.find((item) => item.id === form.category);
    const id = editingId || `custom-${Date.now()}`;
    const discount = Math.max(0, Math.min(90, Number(form.discount) || 0));
    const oldPrice = discount
      ? Math.round(priceNumber / (1 - discount / 100))
      : "";
    const product = {
      id,
      name: form.name.trim(),
      category: form.category,
      brandName: form.brandName.trim(),
      brandId: form.brandName.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      price: `KSh ${priceNumber.toLocaleString("en-KE")}`,
      oldPrice: oldPrice ? `KSh ${oldPrice.toLocaleString("en-KE")}` : "",
      discount,
      stockQuantity: stockNumber,
      stockStatus: stockNumber > 0 ? "In Stock" : "Out of Stock",
      sku: form.sku.trim(),
      description: form.description.trim(),
      image: form.image.trim() || category?.image || "/images/categories/category_power_tools.jpg",
      rating: 0,
      reviews: 0,
      featured: form.featured,
      bestseller: false,
      newArrival: true,
      specifications: [
        { label: "Brand", value: form.brandName.trim() },
        { label: "SKU", value: form.sku.trim() || "Not provided" },
        { label: "Stock", value: `${stockNumber} units` },
      ],
    };

    const next = editingId
      ? customProducts.map((item) => item.id === editingId ? product : item)
      : [...customProducts, product];
    saveCustom(next);
    setEditingId("");
    setForm(emptyForm);
    setProducts(getCatalogProducts());
    setMessage(editingId ? "Product updated." : "Product added.");
  }

  function editProduct(product) {
    setEditingId(product.id);
    setForm({
      name: product.name || "",
      category: product.category || "hand-tools",
      brandName: product.brandName || "",
      price: String(product.price || "").replace(/[^\d.]/g, ""),
      discount: String(product.discount || ""),
      stockQuantity: String(product.stockQuantity || ""),
      sku: product.sku || "",
      description: product.description || "",
      featured: Boolean(product.featured),
      image: product.image || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function deleteProduct(product) {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) return;
    const next = customProducts.filter((item) => item.id !== product.id);
    saveCustom(next);
    const deleted = JSON.parse(localStorage.getItem("nguyas-deleted-products") || "[]");
    if (!deleted.includes(product.id)) {
      localStorage.setItem(
        "nguyas-deleted-products",
        JSON.stringify([...deleted, product.id]),
      );
    }
    setProducts(getCatalogProducts());
    setMessage("Product deleted.");
  }

  const lowStock = products.filter((product) =>
    Number(product.stockQuantity) > 0 && Number(product.stockQuantity) <= 10,
  );

  return (
    <main className="min-h-screen bg-[#f4f6fa] px-4 py-8 pb-24 sm:px-6">
      <div className="mx-auto max-w-screen-xl">
        <h1 className="text-3xl font-extrabold text-[#071a3a]">Product Administration</h1>
        {message && <p className="mt-3 rounded-md bg-blue-50 px-4 py-3 text-sm font-bold text-[#071a3a]">{message}</p>}

        <section className="mt-6 grid gap-3 rounded-xl bg-white p-5 sm:grid-cols-2">
          <div>
            <label className="text-sm font-bold text-slate-700">
              New category
              <input value={newCategory} onChange={(event) => setNewCategory(event.target.value)} placeholder="e.g. Painting Accessories" className="mt-1 min-h-11 w-full rounded-md border border-slate-300 px-3" />
            </label>
            <button
              type="button"
              onClick={() => {
                const name = newCategory.trim();
                if (!name) return;
                const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
                const stored = JSON.parse(localStorage.getItem("nguyas-custom-categories") || "[]");
                if (!stored.some((item) => item.id === id)) {
                  localStorage.setItem("nguyas-custom-categories", JSON.stringify([...stored, { id, name }]));
                }
                setNewCategory("");
                setMessage("Category created. Reload the page to refresh category navigation.");
              }}
              className="mt-2 min-h-10 rounded-md bg-slate-800 px-4 text-sm font-bold text-white"
            >
              Create category
            </button>
          </div>
          <div>
            <label className="text-sm font-bold text-slate-700">
              Manage brand
              <input value={newBrand} onChange={(event) => setNewBrand(event.target.value)} placeholder="Brand name" className="mt-1 min-h-11 w-full rounded-md border border-slate-300 px-3" />
            </label>
            <button
              type="button"
              onClick={() => {
                const name = newBrand.trim();
                if (!name) return;
                const stored = JSON.parse(localStorage.getItem("nguyas-brands") || "[]");
                if (!stored.includes(name)) {
                  localStorage.setItem("nguyas-brands", JSON.stringify([...stored, name]));
                }
                setNewBrand("");
                setMessage("Brand saved for reuse in product forms.");
              }}
              className="mt-2 min-h-10 rounded-md bg-slate-800 px-4 text-sm font-bold text-white"
            >
              Save brand
            </button>
          </div>
        </section>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-4 rounded-xl bg-white p-5 shadow sm:grid-cols-2">
          <label className="text-sm font-bold text-slate-700">
            Product name *
            <input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} className="mt-1 min-h-11 w-full rounded-md border border-slate-300 px-3" />
          </label>
          <label className="text-sm font-bold text-slate-700">
            Brand *
            <input required value={form.brandName} onChange={(event) => setForm({ ...form, brandName: event.target.value })} className="mt-1 min-h-11 w-full rounded-md border border-slate-300 px-3" />
          </label>
          <label className="text-sm font-bold text-slate-700">
            Category
            <select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} className="mt-1 min-h-11 w-full rounded-md border border-slate-300 px-3">
              {completeCategoryDefinitions.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
              {customCategories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
            </select>
          </label>
          <label className="text-sm font-bold text-slate-700">
            SKU
            <input value={form.sku} onChange={(event) => setForm({ ...form, sku: event.target.value })} className="mt-1 min-h-11 w-full rounded-md border border-slate-300 px-3" />
          </label>
          <label className="text-sm font-bold text-slate-700">
            Price in KES *
            <input required type="number" min="1" value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} className="mt-1 min-h-11 w-full rounded-md border border-slate-300 px-3" />
          </label>
          <label className="text-sm font-bold text-slate-700">
            Discount %
            <input type="number" min="0" max="90" value={form.discount} onChange={(event) => setForm({ ...form, discount: event.target.value })} className="mt-1 min-h-11 w-full rounded-md border border-slate-300 px-3" />
          </label>
          <label className="text-sm font-bold text-slate-700">
            Stock quantity *
            <input required type="number" min="0" value={form.stockQuantity} onChange={(event) => setForm({ ...form, stockQuantity: event.target.value })} className="mt-1 min-h-11 w-full rounded-md border border-slate-300 px-3" />
          </label>
          <label className="text-sm font-bold text-slate-700">
            Image URL or uploaded path
            <input type="text" value={form.image} onChange={(event) => setForm({ ...form, image: event.target.value })} className="mt-1 min-h-11 w-full rounded-md border border-slate-300 px-3" />
            <input
              type="file"
              accept="image/*"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => setForm((current) => ({ ...current, image: String(reader.result || "") }));
                reader.readAsDataURL(file);
              }}
              className="mt-2 block w-full text-xs"
            />
          </label>
          <label className="text-sm font-bold text-slate-700 sm:col-span-2">
            Description
            <textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} className="mt-1 min-h-24 w-full rounded-md border border-slate-300 px-3 py-2" />
          </label>
          <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
            <input type="checkbox" checked={form.featured} onChange={(event) => setForm({ ...form, featured: event.target.checked })} />
            Featured product
          </label>
          <div className="flex gap-2 sm:justify-end">
            {editingId && (
              <button type="button" onClick={() => { setEditingId(""); setForm(emptyForm); }} className="min-h-11 rounded-md border border-slate-300 px-4 font-bold">Cancel</button>
            )}
            <button type="submit" className="min-h-11 rounded-md bg-[#071a3a] px-5 font-bold text-white hover:bg-[#f7941d] hover:text-[#071a3a]">
              {editingId ? "Update product" : "Add product"}
            </button>
          </div>
        </form>

        <section className="mt-8 rounded-xl bg-white p-5">
          <h2 className="text-xl font-extrabold text-[#071a3a]">Low-stock products</h2>
          <p className="mt-2 text-sm text-slate-600">{lowStock.length} products have 10 or fewer units.</p>
        </section>

        <section className="mt-5 overflow-hidden rounded-xl bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 text-slate-700"><tr><th className="p-3">Product</th><th className="p-3">Brand</th><th className="p-3">Price</th><th className="p-3">Stock</th><th className="p-3">Actions</th></tr></thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-t">
                    <td className="p-3 font-bold">{product.name}</td>
                    <td className="p-3">{product.brandName}</td>
                    <td className="p-3">{product.price}</td>
                    <td className="p-3">{product.stockQuantity}</td>
                    <td className="p-3">
                      <button type="button" onClick={() => editProduct(product)} className="mr-3 font-bold text-blue-700">Edit</button>
                      <button type="button" onClick={() => deleteProduct(product)} className="font-bold text-red-700">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
