const INITIAL_STATE = {
  totalSkuCount: 1248,
  productos: [
    { icono: "⌨️", nombre: "Teclado mecánico MX Keys", sku: "TEC-001", categoria: "Periféricos", stock: 124, max: 150, precio: 490000 },
    { icono: "🖥️", nombre: "Monitor UltraSharp 27\"", sku: "MON-002", categoria: "Monitores", stock: 38, max: 100, precio: 1570000 },
    { icono: "🖱️", nombre: "Mouse inalámbrico MX Master", sku: "MOU-003", categoria: "Periféricos", stock: 64, max: 120, precio: 380000 },
    { icono: "🔌", nombre: "Hub USB-C 7 en 1", sku: "ACC-004", categoria: "Accesorios", stock: 12, max: 80, precio: 210000 },
    { icono: "🎧", nombre: "Audífonos Sony WH-1000XM5", sku: "AUD-005", categoria: "Audio", stock: 29, max: 60, precio: 1390000 },
    { icono: "💻", nombre: "Soporte para laptop ajustable", sku: "ACC-006", categoria: "Accesorios", stock: 45, max: 90, precio: 145000 }
  ],
  movimientos: [
    { tipo: "SALIDA", producto: "Teclado mecánico MX Keys", detalle: "Salida de producto · TEC-001", cantidad: "− 5 uds.", fecha: "2/12/2026" },
    { tipo: "ENTRADA", producto: "Monitor UltraSharp 27\"", detalle: "Entrada de mercancía · MON-002", cantidad: "+ 20 uds.", fecha: "2/12/2026" },
    { tipo: "ENTRADA", producto: "Mouse inalámbrico MX Master", detalle: "Entrada de mercancía · MOU-003", cantidad: "+ 20 uds.", fecha: "2/12/2026" },
    { tipo: "SALIDA", producto: "Hub USB-C 7 en 1", detalle: "Salida de producto · ACC-004", cantidad: "− 5 uds.", fecha: "2/12/2026" },
    { tipo: "ENTRADA", producto: "Audífonos Sony WH-1000XM5", detalle: "Entrada de mercancía · AUD-005", cantidad: "+ 20 uds.", fecha: "2/12/2026" },
    { tipo: "ENTRADA", producto: "Soporte para laptop ajustable", detalle: "Entrada de mercancía · ACC-006", cantidad: "+ 20 uds.", fecha: "2/12/2026" }
  ],
  proveedores: [
    { siglas: "LO", nombre: "Logitech Colombia", correo: "contacto@logitech.com", estado: "Activo" },
    { siglas: "SO", nombre: "Sony Distribución", correo: "contacto@sony.com", estado: "Activo" },
    { siglas: "DE", nombre: "Dell Technologies", correo: "contacto@dell.com", estado: "Activo" },
    { siglas: "AC", nombre: "Accesorios Andinos", correo: "contacto@andinos.com", estado: "Activo" }
  ],
  reportes: [
    { categoria: "Periféricos", valor: "$ 184.860.000", porcentaje: 100 },
    { categoria: "Monitores", valor: "$ 143.660.000", porcentaje: 82 },
    { categoria: "Accesorios", valor: "$ 135.120.000", porcentaje: 76 },
    { categoria: "Audio", valor: "$ 106.350.000", porcentaje: 62 }
  ]
};

const VISTAS_META = {
  dashboard: {
    topbar: "Dashboard",
    crumb: "Dashboard",
    title: "Una mirada a tu negocio",
    sub: "Toda la información que necesitas para tomar mejores decisiones.",
    showHeader: true
  },
  productos: {
    topbar: "Inventario de Productos",
    crumb: "Productos",
    title: "Tu inventario, bajo control",
    sub: "Gestiona tus productos, supervisa el stock y mantén todo en orden.",
    showHeader: true
  },
  movimientos: {
    topbar: "Movimientos",
    crumb: "Movimientos",
    title: "",
    sub: "",
    showHeader: false
  },
  proveedores: {
    topbar: "Proveedores",
    crumb: "Proveedores",
    title: "Tus aliados de negocio",
    sub: "Toda la información que necesitas para tomar mejores decisiones.",
    showHeader: true
  },
  reportes: {
    topbar: "Reportes",
    crumb: "Reportes",
    title: "Los números cuentan tu historia",
    sub: "Toda la información que necesitas para tomar mejores decisiones.",
    showHeader: true
  }
};