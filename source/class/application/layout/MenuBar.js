qx.Class.define("application.layout.MenuBar", {
  extend: qx.ui.menubar.MenuBar,

  construct() {
    this.base(arguments);   
    this._applyStyle();
    this._buildMenu();
  },

  members: {
    _applyStyle() {
      this.set({
        decorator: "main",
        padding: 10,
        backgroundColor: "#4bf0abff"
      });

      this.getChildren().forEach(btn => {
        btn.set({
          padding: [6, 12],
          textColor: "white",
          font: "bold",
          backgroundColor: "transparent"
        });
      });
    },

    _buildMenu() {
      /*
      ============================================================
      MENÚ CLIENTES
      ============================================================
      */
      let menuClientes = new qx.ui.menu.Menu();

      let btnAbrirClientes = new qx.ui.menu.Button("Abrir Clientes", "icon/22/apps/utilities-users.png");
      btnAbrirClientes.addListener("execute", () => {
        this._openWindow(new application.clientes.forms.Clientes());
      });
      menuClientes.add(btnAbrirClientes);
      let btnAbrirVentas = new qx.ui.menu.Button("Abrir Entradas", "icon/22/apps/utilities-users.png");
      btnAbrirVentas.addListener("execute", () => {
        this._openWindow(new application.entradas.forms.Entradas());
      });
      menuClientes.add(btnAbrirVentas);
      menuClientes.addSeparator();

      let itemListado = new qx.ui.menu.Button("Listado de Clientes", "icon/22/mimetypes/text-x-generic.png");
      itemListado.addListener("execute", () => {
        this._openWindow(new application.clientes.lists.ListadoClientes());
      });
      menuClientes.add(itemListado);

      let botonClientes = new qx.ui.menubar.Button("Clientes", "icon/22/apps/utilities-users.png", menuClientes);
      this.add(botonClientes);


      /*
      ============================================================
      MENÚ PRODUCTOS
      ============================================================
      */
      let menuProductos = new qx.ui.menu.Menu();

      let btnProductos = new qx.ui.menu.Button("Abrir Productos", "icon/22/apps/office-database.png");
      btnProductos.addListener("execute", () => {
        this._openWindow(new application.productos.forms.Productos());
      });
      menuProductos.add(btnProductos);

      let botonProductos = new qx.ui.menubar.Button("Productos", "icon/22/actions/list-add.png", menuProductos);
      this.add(botonProductos);
    },


    /**
     * Abre ventanas con comportamiento estándar
     */
    _openWindow(win) {
      let root = qx.core.Init.getApplication().getRoot();
      root.add(win);
      win.open();
      win.center();
    }
  }
});
