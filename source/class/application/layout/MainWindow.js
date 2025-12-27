qx.Class.define("application.layout.MainWindow", {
  extend: qx.ui.container.Composite,

  construct() {
    super(new qx.ui.layout.VBox());

    this._buildUI();
  },

  members: {
    _buildUI() {
      // Menú superior
      let menuBar = new application.layout.MenuBar();
      this.add(menuBar);

      // "Dashboard" o área central
      let mainArea = new qx.ui.container.Composite(new qx.ui.layout.VBox());
      mainArea.set({
        padding: 20,
        backgroundColor: "background"
      });
      this.add(mainArea, {flex: 1});

      // Ejemplo de una tarjeta inicial
      let card = new qx.ui.groupbox.GroupBox("Sistema de Gestión Hotelera");
      card.setLayout(new qx.ui.layout.VBox(10));
      card.add(new qx.ui.basic.Label("Bienvenido al panel del hotel"));
      mainArea.add(card);
    // video equipment
  }
}); 
    });