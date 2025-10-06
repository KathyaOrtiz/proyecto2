// cargarRepuestos.js
const axios = require("axios");

const repuestos = [
  { nombre: "Aceite Castrol 20W50", descripcion: "Aceite multigrado para motor 4T", stock: 12, precio_unitario: 65 },
  { nombre: "Llanta Delantera 90/90-18", descripcion: "Llanta para moto tipo sport", stock: 8, precio_unitario: 350 },
  { nombre: "Llanta Trasera 120/80-17", descripcion: "Llanta para moto touring", stock: 6, precio_unitario: 480 },
  { nombre: "Pastillas de freno", descripcion: "Juego de pastillas delanteras universales", stock: 15, precio_unitario: 95 },
  { nombre: "Disco de freno", descripcion: "Disco delantero ventilado", stock: 5, precio_unitario: 320 },
  { nombre: "Batería Yuasa 12V", descripcion: "Batería libre de mantenimiento", stock: 7, precio_unitario: 420 },
  { nombre: "Bujía NGK CR8E", descripcion: "Bujía de encendido para motor 125-250cc", stock: 20, precio_unitario: 45 },
  { nombre: "Filtro de aire K&N", descripcion: "Filtro lavable de alto flujo", stock: 10, precio_unitario: 280 },
  { nombre: "Kit de transmisión", descripcion: "Cadena + sprockets delantero y trasero", stock: 5, precio_unitario: 600 },
  { nombre: "Amortiguador trasero", descripcion: "Amortiguador ajustable", stock: 4, precio_unitario: 850 },
  { nombre: "Espejos retrovisores", descripcion: "Par de espejos universales cromados", stock: 10, precio_unitario: 150 },
  { nombre: "Manillar deportivo", descripcion: "Manillar estilo naked", stock: 6, precio_unitario: 200 },
  { nombre: "Carburador Mikuni", descripcion: "Carburador universal 26mm", stock: 3, precio_unitario: 950 },
  { nombre: "Cable de embrague", descripcion: "Cable reforzado para 150cc", stock: 12, precio_unitario: 75 },
  { nombre: "Faro LED", descripcion: "Faro delantero LED alta/baja", stock: 8, precio_unitario: 350 },
  { nombre: "Intermitentes LED", descripcion: "Juego de 4 direccionales", stock: 14, precio_unitario: 180 },
  { nombre: "Caja de herramientas", descripcion: "Caja plástica con kit básico", stock: 5, precio_unitario: 220 },
  { nombre: "Guardabarros trasero", descripcion: "Guardabarros plástico negro", stock: 4, precio_unitario: 250 },
  { nombre: "Kit de juntas motor", descripcion: "Juego de juntas para motor 125cc", stock: 9, precio_unitario: 140 },
  { nombre: "Casco integral LS2", descripcion: "Casco certificado DOT/ECE", stock: 3, precio_unitario: 1200 }
];

async function cargar() {
  try {
    for (const repuesto of repuestos) {
      const res = await axios.post("http://localhost:4000/api/repuestos", repuesto);
      console.log("✅ Insertado:", res.data);
    }
    console.log("🚀 Todos los repuestos fueron cargados correctamente.");
  } catch (error) {
    console.error("❌ Error al cargar repuestos:", error.response?.data || error.message);
  }
}

cargar();
