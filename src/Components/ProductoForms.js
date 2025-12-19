import React, { useState, useEffect } from "react";
import { createProducto, updateProducto } from "../services/ProductService";
import { Save, XCircle, RefreshCw, PlusCircle } from "lucide-react";
import { toast } from "react-toastify";

const ProductoForms = ({ onSave, productoParaEditar, limpiarEdicion }) => {
  const initialState = { nombre: "", precio: "", stock: "" };
  const [producto, setProducto] = useState(initialState);

  useEffect(() => {
    if (productoParaEditar) setProducto(productoParaEditar);
    else setProducto(initialState);
  }, [productoParaEditar]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (producto.id) {
        await updateProducto(producto.id, producto);
        toast.success("Actualizado correctamente");
      } else {
        await createProducto(producto);
        toast.success("Creado con éxito");
      }
      setProducto(initialState);
      limpiarEdicion();
      onSave();
    } catch (error) {
      toast.error("Error al procesar la solicitud");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <div className="form-title-group">
        {producto.id ? <RefreshCw size={20} /> : <PlusCircle size={20} />}
        <h3>{producto.id ? "Editar Producto" : "Agregar Nuevo Producto"}</h3>
      </div>
      
      <div className="input-group">
        <input
          name="nombre"
          placeholder="Nombre del producto"
          value={producto.nombre}
          onChange={(e) => setProducto({...producto, nombre: e.target.value})}
          required
        />
        <input
          name="precio"
          type="number"
          placeholder="Precio ($)"
          value={producto.precio}
          onChange={(e) => setProducto({...producto, precio: e.target.value})}
          required
        />
        <input
          name="stock"
          type="number"
          placeholder="Stock actual"
          value={producto.stock}
          onChange={(e) => setProducto({...producto, stock: e.target.value})}
          required
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-save">
          <Save size={18} style={{ marginRight: '8px' }} />
          {producto.id ? "Actualizar" : "Guardar"}
        </button>
        {producto.id && (
          <button type="button" className="btn-cancel" onClick={() => { setProducto(initialState); limpiarEdicion(); }}>
            <XCircle size={18} style={{ marginRight: '8px' }} />
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
};

export default ProductoForms;