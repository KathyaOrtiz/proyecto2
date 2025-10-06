const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {

  console.log('🌱 Iniciando carga de datos de ejemplo...');

  // --- USUARIOS ---
  await prisma.usuario.createMany({
    data: [
      { nombre_usuario: 'admin', contrasena: '12345', rol: 'admin' },
      { nombre_usuario: 'mecanico1', contrasena: '12345', rol: 'mecanico' }
    ],
  });

  // --- CLIENTES ---
  await prisma.cliente.createMany({
    data: [
      { nombre: 'Carlos López', telefono: '5551234', direccion: 'Barrio Tecún, Agua Blanca', correo: 'carlos@gmail.com' },
      { nombre: 'Ana Pérez', telefono: '5552345', direccion: 'Colonia El Centro, Jutiapa', correo: 'ana@gmail.com' },
      { nombre: 'Luis García', telefono: '5553456', direccion: 'Zona 1, Jutiapa', correo: 'luis@gmail.com' },
    ],
  });

  // --- MOTOCICLETAS ---
  await prisma.motocicleta.createMany({
    data: [
      { marca: 'Yamaha', modelo: 'FZ 2.0', anio: 2019, placa: 'M123AB', id_cliente: 1 },
      { marca: 'Honda', modelo: 'CBR 150', anio: 2020, placa: 'M234BC', id_cliente: 2 },
      { marca: 'Suzuki', modelo: 'AX100', anio: 2018, placa: 'M345CD', id_cliente: 3 },
    ],
  });

  // --- REPUESTOS ---
  await prisma.repuesto.createMany({
    data: [
      { nombre: 'Filtro de aceite', descripcion: 'Filtro de aceite original Yamaha', stock: 10, precio_unitario: 35 },
      { nombre: 'Bujía NGK', descripcion: 'Bujía de alto rendimiento NGK', stock: 15, precio_unitario: 25 },
      { nombre: 'Aceite 4T 20W50', descripcion: 'Aceite lubricante de motor 4T', stock: 20, precio_unitario: 60 },
      { nombre: 'Pastillas de freno', descripcion: 'Juego de pastillas delanteras', stock: 12, precio_unitario: 40 },
      { nombre: 'Cadena de transmisión', descripcion: 'Cadena reforzada 428H', stock: 8, precio_unitario: 120 },
      { nombre: 'Llanta delantera', descripcion: 'Llanta 90/80-17', stock: 5, precio_unitario: 300 },
      { nombre: 'Llanta trasera', descripcion: 'Llanta 120/80-17', stock: 4, precio_unitario: 350 },
      { nombre: 'Filtro de aire', descripcion: 'Filtro lavable universal', stock: 10, precio_unitario: 45 },
      { nombre: 'Manubrio', descripcion: 'Manubrio deportivo negro', stock: 6, precio_unitario: 80 },
      { nombre: 'Espejo retrovisor', descripcion: 'Par de espejos cromados', stock: 10, precio_unitario: 25 },
    ],
  });

  // --- SERVICIOS ---
  await prisma.servicio.createMany({
    data: [
      { descripcion: 'Cambio de aceite y filtro', tipo_servicio: 'Mantenimiento', fecha_ingreso: new Date('2025-10-01'), estado: 'Finalizado', enlace_seguimiento: 'http://localhost:5173/seguimiento/servicio1', id_moto: 1, id_usuario: 2 },
      { descripcion: 'Ajuste de frenos y limpieza', tipo_servicio: 'Reparación', fecha_ingreso: new Date('2025-10-02'), estado: 'En proceso', enlace_seguimiento: 'http://localhost:5173/seguimiento/servicio2', id_moto: 2, id_usuario: 2 },
      { descripcion: 'Cambio de bujía y carburador', tipo_servicio: 'Diagnóstico', fecha_ingreso: new Date('2025-10-03'), estado: 'Pendiente', enlace_seguimiento: 'http://localhost:5173/seguimiento/servicio3', id_moto: 3, id_usuario: 2 },
    ],
  });

  // --- DETALLES DE SERVICIO ---
  await prisma.detalleServicio.createMany({
    data: [
      { id_servicio: 1, id_repuesto: 1, cantidad: 1 },
      { id_servicio: 1, id_repuesto: 3, cantidad: 1 },
      { id_servicio: 2, id_repuesto: 4, cantidad: 1 },
      { id_servicio: 3, id_repuesto: 2, cantidad: 2 },
    ],
  });

  // --- CITAS ---
  await prisma.cita.createMany({
    data: [
      { fecha_cita: new Date('2025-10-06'), hora_cita: new Date('2025-10-06T09:00:00'), motivo: 'Mantenimiento general', id_cliente: 1, id_moto: 1 },
      { fecha_cita: new Date('2025-10-07'), hora_cita: new Date('2025-10-07T14:00:00'), motivo: 'Cambio de llantas', id_cliente: 2, id_moto: 2 },
      { fecha_cita: new Date('2025-10-08'), hora_cita: new Date('2025-10-08T10:30:00'), motivo: 'Revisión de carburador', id_cliente: 3, id_moto: 3 },
    ],
  });

  console.log('✅ Base de datos inicializada con éxito.');
}

main()
  .then(async () => await prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
