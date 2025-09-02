// Productos.jsx CORREGIDO

import React from "react";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";
import "../styles/Productos.css"; 
import "../styles/Rutas.css"; 
import "../styles/Dashboard.css"; 

// Importa los componentes de layout compartidos
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Encabezado from "../components/productos/Encabezado";
import Tablas from "./Tablas";

// 👇 Nueva estructura de productos con las columnas pedidas
export const productos = [
  { ref: "01", producto: "orem Ipsum", nombreProducto: "orem Ipsum", precio: "$1222" },
  { ref: "02", producto: "orem Ipsum", nombreProducto: "orem Ipsum", precio: "$1222" },
  { ref: "03",  producto: "orem Ipsum", nombreProducto: "orem Ipsum", precio: "$1222" },
  { ref: "04", producto: "orem Ipsum", nombreProducto: "orem Ipsum", precio: "$1222" },
];

export default function Productos() {
  return (
    <div className="layout">
      {/* Sidebar */}
      <div className="sidebar">
        <Sidebar />
      </div>

      {/* Contenido principal */}
      <div className="main">
        <Header />
        
        <div className="container">
          {/* Encabezado de la página de productos */}
          <Encabezado />

          {/* Tabla de Productos */}
          <Tablas />
        </div>
      </div>
    </div>
  );
}
