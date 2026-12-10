(() => {
  const state = {
    vistaActual: "dashboard",
    textoFiltro: "",
    categoriaFiltro: "",
    estadoFiltro: "",
    totalSkuCount: INITIAL_STATE.totalSkuCount,
    productos: [...INITIAL_STATE.productos],
    movimientos: [...INITIAL_STATE.movimientos],
    proveedores: [...INITIAL_STATE.proveedores],
    reportes: [...INITIAL_STATE.reportes]
  };

  const modalEl = document.getElementById("modal-producto");
  const formProducto = document.getElementById("form-nuevo-producto");

  function formatoCOP(valor) {
    return "$ " + Number(valor).toLocaleString("es-CO");
  }

  function formatoMiles(valor) {
    return Number(valor).toLocaleString("es-CO");
  }

  function escapeHTML(texto) {
    const div = document.createElement("div");
    div.textContent = texto;
    return div.innerHTML;
  }

  function montarBarrasFiltro() {
    const htmlBarra = `
      <div class="search-input-wrap">
        <span aria-hidden="true">🔍</span>
        <input type="search" class="js-filtro-texto" value="${escapeHTML(state.textoFiltro)}" placeholder="Buscar por nombre o SKU..." />
      </div>
      <select class="filter-select js-filtro-categoria" aria-label="Filtrar por categoría">
        <option value="">Todas las categorías</option>
        <option value="Periféricos" ${state.categoriaFiltro === "Periféricos" ? "selected" : ""}>Periféricos</option>
        <option value="Monitores" ${state.categoriaFiltro === "Monitores" ? "selected" : ""}>Monitores</option>
        <option value="Accesorios" ${state.categoriaFiltro === "Accesorios" ? "selected" : ""}>Accesorios</option>
        <option value="Audio" ${state.categoriaFiltro === "Audio" ? "selected" : ""}>Audio</option>
      </select>
      <select class="filter-select js-filtro-estado" aria-label="Filtrar por estado">
        <option value="">Todos los estados</option>
        <option value="En stock" ${state.estadoFiltro === "En stock" ? "selected" : ""}>En stock</option>
        <option value="Stock bajo" ${state.estadoFiltro === "Stock bajo" ? "selected" : ""}>Stock bajo</option>
      </select>
      <button type="button" class="btn-outline">☰ Filtros</button>
      <button type="button" class="btn-outline" data-export-csv>⬇ Exportar</button>
    `;

    document.querySelectorAll("[data-filter-bar]").forEach((bar) => {
      bar.innerHTML = htmlBarra;
    });
  }

  function generarTablaHTML() {
    const filtrados = state.productos.filter((p) => {
      const esBajo = p.stock <= 15;
      const estadoActual = esBajo ? "Stock bajo" : "En stock";

      const coincideTexto =
        !state.textoFiltro ||
        p.nombre.toLowerCase().includes(state.textoFiltro) ||
        p.sku.toLowerCase().includes(state.textoFiltro);

      const coincideCat = !state.categoriaFiltro || p.categoria === state.categoriaFiltro;
      const coincideEstado = !state.estadoFiltro || estadoActual === state.estadoFiltro;

      return coincideTexto && coincideCat && coincideEstado;
    });

    if (filtrados.length === 0) {
      return `<div class="list-row"><span class="prod-meta">No se encontraron productos con los filtros actuales.</span></div>`;
    }

    const filas = filtrados
      .map((p) => {
        const pct = Math.min(100, Math.round((p.stock / Math.max(p.max, 1)) * 100));
        const esBajo = p.stock <= 15;
        const colorBarra = esBajo ? "#f59e0b" : "#10b981";
        const claseBadge = esBajo ? "status-low" : "status-ok";
        const textoEstado = esBajo ? "Stock bajo" : "En stock";

        return `
          <tr>
            <td><input type="checkbox" aria-label="Seleccionar ${escapeHTML(p.nombre)}" /></td>
            <td>
              <div class="prod-cell">
                <div class="prod-thumb" aria-hidden="true">${escapeHTML(p.icono)}</div>
                <div>
                  <div class="prod-name">${escapeHTML(p.nombre)}</div>
                  <div class="prod-sku">${escapeHTML(p.sku)}</div>
                </div>
              </div>
            </td>
            <td>${escapeHTML(p.categoria)}</td>
            <td>
              <div><strong>${p.stock}</strong> <span class="stock-unit">uds.</span></div>
              <div class="stock-bar">
                <div class="stock-bar-fill" style="width: ${pct}%; background: ${colorBarra};"></div>
              </div>
            </td>
            <td>${formatoCOP(p.precio)}</td>
            <td>
              <span class="badge-status ${claseBadge}">● ${textoEstado}</span>
            </td>
            <td class="row-menu" aria-label="Más opciones">•••</td>
          </tr>
        `;
      })
      .join("");

    return `
      <table>
        <thead>
          <tr>
            <th style="width: 40px;"><input type="checkbox" aria-label="Seleccionar todos" /></th>
            <th>Producto / SKU ↕</th>
            <th>Categoría</th>
            <th>Stock actual ↕</th>
            <th>Precio unitario ↕</th>
            <th>Estado</th>
            <th></th>
          </tr>
        </thead>
        <tbody>${filas}</tbody>
      </table>
    `;
  }

  function renderizarContadores() {
    const textoSku = formatoMiles(state.totalSkuCount);
    document.querySelectorAll("[data-sync-sku]").forEach((el) => {
      el.textContent = textoSku;
    });
  }

  function renderizarVistasSecundarias() {
    document.getElementById("lista-movimientos").innerHTML = state.movimientos
      .map((m) => {
        const claseIcono = m.tipo === "SALIDA" ? "mov-out" : "mov-in";
        return `
          <div class="list-row">
            <div class="list-left">
              <div class="mov-icon ${claseIcono}" aria-hidden="true">⇄</div>
              <div>
                <div class="prod-name">${escapeHTML(m.producto)}</div>
                <div class="prod-meta">${escapeHTML(m.detalle)}</div>
              </div>
            </div>
            <div class="list-right">
              <strong>${escapeHTML(m.cantidad)}</strong>
              <span class="prod-meta">${escapeHTML(m.fecha)}</span>
            </div>
          </div>
        `;
      })
      .join("");

    document.getElementById("lista-proveedores").innerHTML = state.proveedores
      .map(
        (pr) => `
          <div class="list-row">
            <div class="list-left">
              <div class="prov-avatar">${escapeHTML(pr.siglas)}</div>
              <div>
                <div class="prod-name">${escapeHTML(pr.nombre)}</div>
                <div class="prod-meta">${escapeHTML(pr.correo)}</div>
              </div>
            </div>
            <span class="badge-status status-ok">${escapeHTML(pr.estado)}</span>
            <button type="button" class="btn-outline" data-ver-proveedor="${escapeHTML(pr.nombre)}">Ver contacto &gt;</button>
          </div>
        `
      )
      .join("");

    document.getElementById("lista-reportes").innerHTML = state.reportes
      .map(
        (r) => `
          <div>
            <div class="report-item-header">
              <span>${escapeHTML(r.categoria)}</span>
              <strong>${escapeHTML(r.valor)}</strong>
            </div>
            <div class="report-bar-track">
              <div class="report-bar-fill" style="width: ${Number(r.porcentaje)}%;"></div>
            </div>
          </div>
        `
      )
      .join("");
  }

  function renderizar() {
    renderizarContadores();
    const tabla = generarTablaHTML();
    document.getElementById("tabla-dashboard-wrap").innerHTML = tabla;
    document.getElementById("tabla-productos-wrap").innerHTML = tabla;
    renderizarVistasSecundarias();
  }

  function cambiarVista(vista) {
    if (!VISTAS_META[vista]) return;
    state.vistaActual = vista;

    document.querySelectorAll(".nav-item[data-view]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === vista);
    });

    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${vista}`);
    });

    const meta = VISTAS_META[vista];
    document.getElementById("topbar-title").textContent = meta.topbar;

    const headerCtx = document.getElementById("header-context");
    if (meta.showHeader) {
      headerCtx.style.display = "block";
      document.getElementById("breadcrumb").innerHTML = `Espacio de trabajo &gt; <span>${escapeHTML(meta.crumb)}</span>`;
      document.getElementById("hero-title").textContent = meta.title;
      document.getElementById("hero-subtitle").textContent = meta.sub;
    } else {
      headerCtx.style.display = "none";
    }
  }

  function abrirModal() {
    modalEl.classList.add("open");
    document.getElementById("inp-nombre").focus();
  }

  function cerrarModal() {
    modalEl.classList.remove("open");
  }

  function exportarCSV() {
    const filas = [["SKU", "Producto", "Categoria", "Stock", "Precio"]];
    state.productos.forEach((p) => {
      filas.push([p.sku, `"${p.nombre.replace(/"/g, '""')}"`, p.categoria, p.stock, p.precio]);
    });
    const csv = filas.map((f) => f.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "inventario_stockly.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  // Eventos globales y delegados
  document.getElementById("nav-menu").addEventListener("click", (e) => {
    const btn = e.target.closest(".nav-item[data-view]");
    if (btn) cambiarVista(btn.dataset.view);
  });

  document.addEventListener("click", (e) => {
    const goView = e.target.closest("[data-go-view]");
    if (goView) cambiarVista(goView.dataset.goView);

    if (e.target.closest("[data-export-csv]")) exportarCSV();

    const provBtn = e.target.closest("[data-ver-proveedor]");
    if (provBtn) {
      const prov = state.proveedores.find((item) => item.nombre === provBtn.dataset.verProveedor);
      if (prov) alert(`${prov.nombre}\nCorreo: ${prov.correo}\nEstado: ${prov.estado}`);
    }
  });

  document.addEventListener("input", (e) => {
    if (e.target.matches(".js-filtro-texto") || e.target.id === "global-search-input") {
      state.textoFiltro = e.target.value.trim().toLowerCase();
      document.querySelectorAll(".js-filtro-texto").forEach((inp) => {
        if (inp !== e.target) inp.value = e.target.value;
      });
      renderizar();
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target.matches(".js-filtro-categoria")) {
      state.categoriaFiltro = e.target.value;
      renderizar();
    }
    if (e.target.matches(".js-filtro-estado")) {
      state.estadoFiltro = e.target.value;
      renderizar();
    }
  });

  document.getElementById("btn-abrir-modal").addEventListener("click", abrirModal);
  document.getElementById("btn-cerrar-modal").addEventListener("click", cerrarModal);

  modalEl.addEventListener("click", (e) => {
    if (e.target === modalEl) cerrarModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalEl.classList.contains("open")) {
      cerrarModal();
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      document.getElementById("global-search-input").focus();
    }
  });

  formProducto.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("inp-nombre").value.trim();
    const sku = document.getElementById("inp-sku").value.trim().toUpperCase();
    const categoria = document.getElementById("inp-categoria").value;
    const stock = parseInt(document.getElementById("inp-stock").value, 10);
    const precio = parseInt(document.getElementById("inp-precio").value, 10);

    if (!nombre || !sku || Number.isNaN(stock) || Number.isNaN(precio)) return;

    state.productos.unshift({
      icono: "📦",
      nombre,
      sku,
      categoria,
      stock,
      max: Math.max(stock, 50),
      precio
    });

    state.movimientos.unshift({
      tipo: "ENTRADA",
      producto: nombre,
      detalle: `Entrada inicial · ${sku}`,
      cantidad: `+ ${stock} uds.`,
      fecha: new Date().toLocaleDateString("es-CO")
    });

    state.totalSkuCount += 1;
    formProducto.reset();
    document.getElementById("inp-stock").value = 15;
    document.getElementById("inp-precio").value = 320000;
    cerrarModal();
    renderizar();
  });

  montarBarrasFiltro();
  renderizar();
})();