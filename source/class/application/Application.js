qx.Class.define("application.Application", {
  extend: qx.application.Standalone,

  members: {
    main() {
      application.utils.ClassPatch;
      this.base(arguments);
      // Menú principal
      // qx.Class.include(qx.ui.core.Widget, application.utils.ClassPatch);
      // let menuBar = new qx.ui.menubar.MenuBar();

      // // --- Menú Clientes ---
      // let menuClientes = new qx.ui.menu.Menu();
      // let itemClientes = new qx.ui.menu.Button("Abrir Clientes");
      // itemClientes.addListener("execute", () => {
      //   let win = new application.clientes.forms.Clientes();
      //   console.log(win);
      //   this.getRoot().add(win);
      //   win.open();
      //   win.center();
      // }); // <-- Aquí estaba el error (tenías ;;)
      // menuClientes.add(itemClientes);

      // let btnClientes = new qx.ui.menubar.Button("Clientes", null, menuClientes);
      // menuBar.add(btnClientes);

      // // --- Menú Productos ---
      // let menuProductos = new qx.ui.menu.Menu();
      // let itemProductos = new qx.ui.menu.Button("Abrir Productossss");
      // itemProductos.addListener("execute", () => {
      //   let win = new application.productos.forms.Productos();
      //   console.log(win);
      //   this.getRoot().add(win);
      //   win.open();
      //   win.center();
      // });
      // menuProductos.add(itemProductos);

      // let btnProductos = new qx.ui.menubar.Button("Productos", null, menuProductos);
      // menuBar.add(btnProductos);
      // let itemListado = new qx.ui.menu.Button("Ver Clientes");
      // itemListado.addListener("execute", () => {
      //   let win = new application.clientes.lists.ListadoClientes();
      //   this.getRoot().add(win);
      //   win.open();
      //   win.center();
      // });
      // menuClientes.add(itemListado);


      // // Poner el menú en la pantalla
      
      
      
      let menuBar = new application.layout.MenuBar();
      
      //   let menuBar = new application.layout.MenuBar();
      
      this.getRoot().add(menuBar, { left: 0, top: 0 });
    }
  }
});