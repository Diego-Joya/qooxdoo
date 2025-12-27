qx.Class.define("application.clientes.lists.ListadoClientes", {
  extend: qx.ui.window.Window,

  construct() {
    this.base(arguments, "Listado de Clientes");

    this.set({
      width: 900,
      height: 600,
      layout: new qx.ui.layout.VBox(10),
      showMinimize: true,
      showMaximize: true
    });

    this._allData = []; // Guardar todos los datos originales
    this._createToolbar();
    this._createTable();
    this._createContextMenu();
    this._loadData();
    // En _createTable(), después de crear la tabla:

    // Hacer que la columna de nombre se vea como link con estilos
    let tcm = this.table.getTableColumnModel();
    // let nameRenderer = new qx.ui.table.cellrenderer.Html();
    // nameRenderer._getCellStyle = function (cellInfo) {
    //   console.log("cellInfo:", cellInfo);
    //   return "background-color: #3e863eff; " +
    //     "color: #0c0c0cff; " +
    //     "cursor: pointer; " +
    //     "text-decoration: underline; " +
    //     "font-weight: 600; " +
    //     "padding: 8px; ";
    // };

    // tcm.setDataCellRenderer(1, nameRenderer);

    let nameRenderer = application.utils.Utils.createClickableRenderer();
    tcm.setDataCellRenderer(1, nameRenderer);



    // // estilos por fila
    // let rowRenderer = tcm.getDataRowRenderer();
    // rowRenderer._getRowStyle = function (rowInfo) {
    //   let style = {}; 
    //   let row = rowInfo.row;
    //   console.log("rowInfo:", row);
    //   let city = row[2];
    //   console.log("city:", city);
    //   if (city === "malaga") {
    //     style.backgroundColor = "#f0f8ff";
    //   }
    //   return style;
    // }
    // Alternar color en filas pares/impares


    // Agregar listener
    this.table.addListener("cellTap", (e) => {
      let row = e.getRow();
      let col = e.getColumn();

      if (col === 1) { // Solo columna Nombre
        let data = this.tableModel.getRowData(row);
        let clienteData = {};
        this._columnIds.forEach((id, index) => {
          clienteData[id] = data[index];
        });

        application.utils.ClienteDetailsModal.show(clienteData, this.getApplicationRoot());
      }
    });
    // this.table.addListener("keypress", (e) => {
    //   let key = e.getKeyIdentifier();
    //   console.log("Key pressed:", key);

    //   let row = this.table.getFocusedRow();
    //   console.log("Focused row:", row);
    //   let col = this.table.getFocusedColumn();
    //   console.log("Focused column:", col);
    //   // Si no hay foco, no sigas
    //   if (row === null || col === null) return;

    //   if (key === "Right") {
    //     this.table.setFocusedCell(col + 1, row, true);
    //   }

    //   if (key === "Left") {
    //     this.table.setFocusedCell(col - 1, row, true);
    //   }
    // }, this);


  },

  members: {
    table: null,
    tableModel: null,
    _allData: null,
    _columnIds: null,
    // ---------------------------------------------------------
    // 🟦 TOOLBAR (botones + buscador global)
    // ---------------------------------------------------------
    _createToolbar() {
      let toolbar = new qx.ui.container.Composite(new qx.ui.layout.HBox(10));
      toolbar.setPadding(10);
      toolbar.setBackgroundColor(null);

      // Botón Nuevo Cliente
      let btnNuevo = new qx.ui.form.Button("➕ Nuevo Cliente");
      btnNuevo.addListener("execute", () => {
        let win = new application.clientes.forms.Clientes();
        this.getApplicationRoot().add(win);
        win.open();
        win.center();

        // Recargar cuando se cierre la ventana
        win.addListener("close", () => {
          this._loadData();
        });
      });

      // Botón actualizar
      let btnActualizar = new qx.ui.form.Button("🔄 Actualizar");
      btnActualizar.addListener("execute", () => this._loadData());

      // Buscador global
      let txtBuscar = new qx.ui.form.TextField();
      txtBuscar.setPlaceholder("Buscar en todos los campos...");
      txtBuscar.setWidth(250);

      txtBuscar.addListener("input", () => {
        this._filterData(txtBuscar.getValue());
      });

      toolbar.add(btnNuevo);
      toolbar.add(btnActualizar);
      toolbar.add(new qx.ui.core.Spacer(), { flex: 1 });
      toolbar.add(txtBuscar);

      this.add(toolbar);

    },

    // ---------------------------------------------------------
    // 🟩 TABLA SIMPLE

    _createTable() {

      // Contenedor principal (filtros + tabla)
      let cont = new qx.ui.container.Composite(new qx.ui.layout.VBox(10));
      cont.setPadding(10);

      //
      // 👉 1. Crear modelo de datos
      //
      this.tableModel = new qx.ui.table.model.Simple();
      this._columnIds = ["id", "nombre", "direccion", "ciudad", "telefono", "fecha_nac"];

      this.tableModel.setColumns(
        ["ID", "Nombre", "Dirección", "Ciudad", "Teléfono", "Fecha Nac."],
        this._columnIds  // ← Usando el array guardado
      );

      //
      // 👉 2. Crear tabla
      //
      this.table = new qx.ui.table.Table(this.tableModel);
      let tcm = this.table.getTableColumnModel();

      // Anchos de columna
      tcm.setColumnWidth(0, 50);
      tcm.setColumnWidth(1, 200);
      tcm.setColumnWidth(2, 200);
      tcm.setColumnWidth(3, 120);
      tcm.setColumnWidth(4, 120);
      tcm.setColumnWidth(5, 100);

      // Config extras
      this.table.setStatusBarVisible(false);
      this.table.setShowCellFocusIndicator(false);
      this.table.setRowHeight(35);

      this.table.getSelectionModel().setSelectionMode(
        qx.ui.table.selection.Model.MULTIPLE_INTERVAL_SELECTION
      );

      cont.add(this.table, { flex: 1 });

      //
      // 👉 3. Crear fila de filtros alineados con columnas
      //
      let filterRow = new qx.ui.container.Composite(
        new qx.ui.layout.HBox(0).set({ alignY: "middle" })
      );

      let columnCount = this.tableModel.getColumnCount();
      this._filters = [];

      for (let i = 0; i < columnCount; i++) {
        let width = tcm.getColumnWidth(i);

        let txt = new qx.ui.form.TextField().set({
          placeholder: this.tableModel.getColumnName(i),
          width: width,
          maxWidth: width
        });

        filterRow.add(txt);
        this._filters.push(txt);

        // Listener: filtra dinámico
        txt.addListener("input", () => this._applyFilters());
      }

      cont.add(filterRow);

      //
      // 👉 4. Función que aplica todos los filtros
      //
      this._applyFilters = function () {
        this.tableModel.setFilter((rowData, rowIndex) => {

          for (let col = 0; col < columnCount; col++) {
            let f = this._filters[col].getValue();

            if (f && f.trim() !== "") {
              let cell = String(rowData[col] || "").toLowerCase();
              let filterText = f.toLowerCase();
              if (!cell.includes(filterText)) return false;
            }
          }
          return true;
        });

        this.tableModel.refresh();
      };
      this.tableModel.setColumnEditable(2, true) // editar campos

      this.tableModel.setColumnEditable(3, true)
      this.table.setFocusCellOnPointerMove(true);

      //
      // 👌 Terminar añadiendo todo
      //
      this.add(cont, { flex: 1 });
    }
    ,
    // ---------------------------------------------------------
    // 🔍 FILTRAR DATOS
    // ---------------------------------------------------------
    _filterData(searchText) {
      if (!searchText || searchText.trim() === "") {
        // Sin búsqueda, mostrar todos
        this.tableModel.setData(this._allData);
        return;
      }

      let search = searchText.toLowerCase().trim();

      // Filtrar todas las filas
      let filtered = this._allData.filter(row => {
        return row.some(cell => {
          if (cell === null || cell === undefined) return false;
          return String(cell).toLowerCase().includes(search);
        });
      });

      this.tableModel.setData(filtered);
    },

    // ---------------------------------------------------------
    // 🟨 CARGAR DATA DESDE BACKEND
    // ---------------------------------------------------------
    _loadData() {
      let req = new qx.io.request.Xhr("http://localhost:3000/clientes", "GET");

      req.addListener("success", e => {
        let resp = e.getTarget().getResponse();
        console.log("Clientes cargados:", resp);

        if (resp && resp.data) {
          let rows = resp.data.map(c => {
            let fecha_nac = c.fecha_nacimiento ? new Date(c.fecha_nacimiento).toISOString().split('T')[0] : "";

            return [
              c.id,
              c.nombre_cliente || "",
              c.direccion || "",
              c.ciudad || "",
              c.telefono || "",
              fecha_nac || ""
            ]
          });

          this._allData = rows;
          this.tableModel.setData(rows);

          console.log(`✅ ${rows.length} clientes cargados`);
        }
      });

      req.addListener("fail", (e) => {
        console.error("Error cargando clientes:", e);
        // this._showMessage("Error al cargar los clientes desde el servidor", "Error");
        application.utils.Toast.show("Error al cargar los clientes desde el servidor", 6000, { type: "error" })
      });

      req.send();
    },

    // ---------------------------------------------------------
    // 🟥 MENÚ DE CLIC DERECHO
    // ---------------------------------------------------------
    _createContextMenu() {
      let menu = new qx.ui.menu.Menu();

      // 📝 Editar
      let itemEditar = new qx.ui.menu.Button("✏️ Editar cliente");
      itemEditar.addListener("execute", () => {
        let rowIndex = this.table.getSelectionModel().getLeadSelectionIndex();
        if (rowIndex >= 0) {
          let data = this.tableModel.getRowData(rowIndex); //obtiene los datos de la fila seleccionada;
          console.log("Editar:", data);

          let rowData = this.tableModel.getRowData(rowIndex);  // Array: [1, "Juan", "Calle 123", ...]
          // let columnIds = this.tableModel.getColumnIds();      // Array: ["id", "nombre", "direccion", ...]

          // // Combinar IDs con valores
          // let clienteData = {};
          // columnIds.forEach((id, index) => {
          //   clienteData[id] = rowData[index];
          // })

          let clienteData = {};
          this._columnIds.forEach((id, index) => {
            clienteData[id] = rowData[index];
          });
          console.log("clienteData:", clienteData);

          let formCliente = new application.clientes.forms.Clientes();
          formCliente.cargarDatos(clienteData);
          // this.getRoot().add(formCliente);
          this.getApplicationRoot().add(formCliente);
          formCliente.open();
          formCliente.center();
          formCliente.addListener("close", () => {
            this._loadData(); // También recargar al cerrar
          });

          // TODO: Abrir formulario de edición
        }
        else {
          this._showMessage("Seleccione un cliente primero");
        }
      });

      // 🗑️ Eliminar
      let itemEliminar = new qx.ui.menu.Button("🗑️ Eliminar cliente");
      itemEliminar.addListener("execute", () => {
        let rowIndex = this.table.getSelectionModel().getLeadSelectionIndex();
        if (rowIndex >= 0) {
          let data = this.tableModel.getRowData(rowIndex);
          console.log("Eliminar:", data);
          let clienteData = {};
          this._columnIds.forEach((id, index) => {
            clienteData[id] = data[index];
          });
          console.log("Eliminar:", clienteData);
          let id = clienteData["id"];
          let nombre = clienteData["nombre"];

          application.utils.Utils.showAdvertencia(
            `¿Está seguro de eliminar al cliente <strong>${nombre}</strong>? Esta acción no se puede deshacer.`,
            () => {
              // Confirmado
              this._deleteCliente(id);
            },
            () => {
              // Cancelado
              console.log("Eliminación cancelada");
            }
          );

        } else {
          this._showMessage("Seleccione un cliente primero");
        }
      });
      //  let misfinanzas = new qx.ui.menu.Button("Mis Finanzas", "application/icons/test.png");
      // let misfinanzas = new qx.ui.menu.Button(
      //   "Mis Finanzas",
      //   "https://cdn-icons-png.flaticon.com/512/2331/2331966.png"
      // );
      let misfinanzas = new qx.ui.menu.Button("💰 Mis Finanzas");
      misfinanzas.addListener("execute", () => {
        this._abrirMisFinanzas("http://misfinanzas.test/");
      });



      // 👁️ Ver detalles
      let itemVer = new qx.ui.menu.Button("👁️ Ver detalles");
      itemVer.addListener("execute", () => {
        let rowIndex = this.table.getSelectionModel().getLeadSelectionIndex();
        if (rowIndex >= 0) {
          let rowData = this.tableModel.getRowData(rowIndex);

          // Construir objeto con los IDs correctos
          let clienteData = {};
          this._columnIds.forEach((id, index) => {
            clienteData[id] = rowData[index];
          });
          console.log("Ver detalles:", clienteData);
          // Mostrar modal moderno desde utils
          application.utils.ClienteDetailsModal.show(
            clienteData,
            this.getApplicationRoot()
          );
        } else {
          application.utils.Toast.show(
            "Seleccione un cliente primero",
            3000,
            { type: "warning" }
          );
        }
      });

      menu.add(itemEditar);
      menu.add(itemEliminar);
      menu.addSeparator();
      menu.add(itemVer);
      menu.add(misfinanzas);

      this.table.setContextMenu(menu);
    },

    // ---------------------------------------------------------
    // 💬 MOSTRAR MENSAJE
    // ---------------------------------------------------------
    _showMessage(message, title) {
      let dialog = new qx.ui.dialog.Dialog(
        title || "Información",
        "icon/48/status/dialog-information.png"
      );
      dialog.setMessage(message);
      dialog.addButton("Aceptar", "icon/16/actions/dialog-ok.png");
      dialog.addListener("buttonPressed", () => dialog.close());
      dialog.open();
    },
    _abrirMisFinanzas(clienteId) {
      let ventana = new qx.ui.window.Window("Mis Finanzas").set({
        width: 800,
        height: 600,
        layout: new qx.ui.layout.Grow(),
        showMaximize: true,
        showMinimize: true

      })


      let iframe = new qx.ui.embed.Iframe(clienteId);
      ventana.add(iframe);

      // this.getRoot().add(ventana);
this.getApplicationRoot().add(ventana);
      ventana.maximize();
      ventana.open();

    },
    // ---------------------------------------------------------
    // 🗑️ ELIMINAR CLIENTE
    // ---------------------------------------------------------
    _deleteCliente(id) {
      let req = new qx.io.request.Xhr(
        `http://localhost:3000/clientes/${id}`,
        "DELETE"
      );

      req.addListener("success", (e) => {
        let response = e.getTarget().getResponse();
        console.log("Cliente eliminado:", response);
        application.utils.Toast.show("Cliente eliminado correctamente", 2000, { type: "error" });
        this._loadData(); // Recargar tabla
      });

      req.addListener("fail", () => {
        this._showMessage("Error al eliminar el cliente", "Error");
      });

      req.send();
    }
  }
});