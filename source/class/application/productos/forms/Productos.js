qx.Class.define("application.productos.forms.Productos", {
  extend: qx.ui.window.Window,

  construct() {
    this.base(arguments, "Productos");

    application.utils.Toast.show(`
  <div style="
    background-color: #28a745;
    color: white;
    padding: 12px 20px;
    border-radius: 8px;
    text-align: center;
    font-weight: bold;
    box-shadow: 0 2px 6px rgba(0,0,0,0.3);
  ">
    ✅Bienvenido al gestor de productos!
  </div>
`);
    this.set({
      width: 300,
      height: 200,
      layout: new qx.ui.layout.VBox(10),
      showMinimize: false,
      showMaximize: false
    });

    let txtProducto = new qx.ui.form.TextField().set({
      placeholder: "Nombre del producto"
    });
    this.add(txtProducto);

    let btnGuardar = new qx.ui.form.Button("Guardar Producto");
    btnGuardar.addListener("execute", () => {
      // qxl.dialog.Alert.show(`Producto guardado: ${txtProducto.getValue()}`);
      // application.utils.Toast.show("Producto guardado con éxito!");
      application.utils.Toast.show("<b>¡Guardado!</b><br>El producto fue creado.");


      this.close();

    });
    this.add(btnGuardar);
  }
});
