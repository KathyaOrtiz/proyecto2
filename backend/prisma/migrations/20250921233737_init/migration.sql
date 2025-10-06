-- CreateTable
CREATE TABLE "public"."Cliente" (
    "id_cliente" SERIAL NOT NULL,
    "nombre" VARCHAR(100) NOT NULL,
    "telefono" VARCHAR(8) NOT NULL,
    "direccion" VARCHAR(150) NOT NULL,
    "correo" VARCHAR(100) NOT NULL,

    CONSTRAINT "Cliente_pkey" PRIMARY KEY ("id_cliente")
);

-- CreateTable
CREATE TABLE "public"."Motocicleta" (
    "id_moto" SERIAL NOT NULL,
    "marca" VARCHAR(50) NOT NULL,
    "modelo" VARCHAR(50) NOT NULL,
    "anio" INTEGER NOT NULL,
    "placa" VARCHAR(6) NOT NULL,
    "id_cliente" INTEGER NOT NULL,

    CONSTRAINT "Motocicleta_pkey" PRIMARY KEY ("id_moto")
);

-- CreateTable
CREATE TABLE "public"."Cita" (
    "id_cita" SERIAL NOT NULL,
    "fecha_cita" TIMESTAMP(3) NOT NULL,
    "hora_cita" TIMESTAMP(3) NOT NULL,
    "motivo" VARCHAR(100) NOT NULL,
    "id_cliente" INTEGER NOT NULL,
    "id_moto" INTEGER NOT NULL,

    CONSTRAINT "Cita_pkey" PRIMARY KEY ("id_cita")
);

-- CreateTable
CREATE TABLE "public"."Servicio" (
    "id_servicio" SERIAL NOT NULL,
    "descripcion" TEXT NOT NULL,
    "tipo_servicio" VARCHAR(50) NOT NULL,
    "fecha_ingreso" TIMESTAMP(3) NOT NULL,
    "fecha_salida" TIMESTAMP(3),
    "estado" VARCHAR(30) NOT NULL,
    "enlace_seguimiento" VARCHAR(255) NOT NULL,
    "id_moto" INTEGER NOT NULL,
    "id_usuario" INTEGER NOT NULL,

    CONSTRAINT "Servicio_pkey" PRIMARY KEY ("id_servicio")
);

-- CreateTable
CREATE TABLE "public"."DetalleServicio" (
    "id_detalle" SERIAL NOT NULL,
    "cantidad" INTEGER NOT NULL,
    "id_servicio" INTEGER NOT NULL,
    "id_repuesto" INTEGER NOT NULL,

    CONSTRAINT "DetalleServicio_pkey" PRIMARY KEY ("id_detalle")
);

-- CreateTable
CREATE TABLE "public"."Repuesto" (
    "id_repuesto" SERIAL NOT NULL,
    "nombre" VARCHAR(100) NOT NULL,
    "descripcion" VARCHAR(150) NOT NULL,
    "stock" INTEGER NOT NULL,
    "precio_unitario" DECIMAL(65,30) NOT NULL,

    CONSTRAINT "Repuesto_pkey" PRIMARY KEY ("id_repuesto")
);

-- CreateTable
CREATE TABLE "public"."Usuario" (
    "id_usuario" SERIAL NOT NULL,
    "nombre_usuario" VARCHAR(50) NOT NULL,
    "contrasena" VARCHAR(100) NOT NULL,
    "rol" VARCHAR(20) NOT NULL,

    CONSTRAINT "Usuario_pkey" PRIMARY KEY ("id_usuario")
);

-- AddForeignKey
ALTER TABLE "public"."Motocicleta" ADD CONSTRAINT "Motocicleta_id_cliente_fkey" FOREIGN KEY ("id_cliente") REFERENCES "public"."Cliente"("id_cliente") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Cita" ADD CONSTRAINT "Cita_id_cliente_fkey" FOREIGN KEY ("id_cliente") REFERENCES "public"."Cliente"("id_cliente") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Cita" ADD CONSTRAINT "Cita_id_moto_fkey" FOREIGN KEY ("id_moto") REFERENCES "public"."Motocicleta"("id_moto") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Servicio" ADD CONSTRAINT "Servicio_id_moto_fkey" FOREIGN KEY ("id_moto") REFERENCES "public"."Motocicleta"("id_moto") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Servicio" ADD CONSTRAINT "Servicio_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "public"."Usuario"("id_usuario") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."DetalleServicio" ADD CONSTRAINT "DetalleServicio_id_servicio_fkey" FOREIGN KEY ("id_servicio") REFERENCES "public"."Servicio"("id_servicio") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."DetalleServicio" ADD CONSTRAINT "DetalleServicio_id_repuesto_fkey" FOREIGN KEY ("id_repuesto") REFERENCES "public"."Repuesto"("id_repuesto") ON DELETE RESTRICT ON UPDATE CASCADE;
