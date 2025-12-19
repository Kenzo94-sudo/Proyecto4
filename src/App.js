import React, { useEffect, useState } from "react";
import { getProductos, deleteProducto } from "./services/ProductService";
import { ToastContainer, toast } from "react-toastify";
import ProductoForms from "./Components/ProductoForms";
import { PlusCircle, Pencil, Trash2, Package } from "lucide-react"; // Importamos iconos
import "./App.css";

function App() {
  const [productos, setProductos] = useState([]);
  const [productoEditando, setProductoEditando] = useState(null);

  const cargarProductos = async () => {
    try {
      const res = await getProductos();
      setProductos(res.data);
    } catch (error) {
      toast.error("Error cargando productos");
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const eliminar = async (id) => {
    if (!window.confirm("¿Eliminar producto?")) return;
    try {
      await deleteProducto(id);
      toast.success("Producto eliminado");
      cargarProductos();
    } catch {
      toast.error("Error eliminando producto");
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <Package size={40} color="#007bff" />
        <h1 className="app-title">Gestión de Inventario</h1>
      </header>

      <div className="form-container">
        <ProductoForms 
          onSave={cargarProductos} 
          productoParaEditar={productoEditando} 
          limpiarEdicion={() => setProductoEditando(null)}
        />
      </div>

      <div className="products-grid">
        {productos.length === 0 && (
          <div className="no-products">
            <p>No hay productos registrados</p>
          </div>
        )}
        {productos.map((p) => (
          <div key={p.id} className="product-card">
            <div className="card-header">
              <h3 className="product-name">{p.nombre}</h3>
            </div>
            <div className="card-body">
              <p className="product-price">${p.precio}</p>
              <p className="product-stock">Disponibles: {p.stock}</p>
            </div>
            <div className="product-buttons">
              <button
                className="btn-icon btn-edit"
                onClick={() => {
                   setProductoEditando(p);
                   window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                title="Editar producto"
              >
                <Pencil size={18} />
              </button>
              <button
                className="btn-icon btn-delete"
                onClick={() => eliminar(p.id)}
                title="Eliminar producto"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <ToastContainer position="bottom-right" autoClose={3000} />
    </div>
  );
}

export default App;