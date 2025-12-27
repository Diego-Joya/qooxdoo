

qx.Class.define("application.clientes.forms.Clientes", {
  extend: qx.ui.window.Window,

  construct() {
    this.base(arguments, "Clientes");

    this.set({
      width: 900,
      height: 600,
      layout: new qx.ui.layout.VBox(20),
      showMinimize: true,
      showMaximize: true
    });
    let form = new qx.ui.form.Form()

    let id = new qx.ui.form.TextField();
    id.setOpacity(0);   // invisible
    id.setWidth(0);
    id.setHeight(0);

    let txtNombre = new qx.ui.form.TextField().set({
      placeholder: "Nombre del cliente"
    });
    let txtDireccion = new qx.ui.form.TextField().set({
      placeholder: "dirección del cliente"
    });
    let row1 = new qx.ui.groupbox.GroupBox("Datos Personales");
    row1.setLayout(new qx.ui.layout.VBox(20));
    let fila = new qx.ui.container.Composite(new qx.ui.layout.HBox(20));
    fila.getContentElement().addClass("mi-container");

    fila.setBackgroundColor(null);
    let col1 = new qx.ui.container.Composite(new qx.ui.layout.VBox(5));
    col1.setBackgroundColor(null)
    col1.add(new qx.ui.basic.Label("Nombre del cliente"));
    col1.add(txtNombre);
    col1.setBackgroundColor(null);
    let col2 = new qx.ui.container.Composite(new qx.ui.layout.VBox(5));
    col2.setBackgroundColor(null);
    col2.add(new qx.ui.basic.Label("Dirección del cliente"));
    col2.add(txtDireccion);
    col2.add(id);

    fila.add(col1, { flex: 1 });
    fila.add(col2, { flex: 1 });
    row1.add(fila);

    let fila2 = new qx.ui.container.Composite(new qx.ui.layout.HBox(20));
    fila2.setBackgroundColor(null);
    let col3 = new qx.ui.container.Composite(new qx.ui.layout.VBox(5));
    col3.setBackgroundColor(null);
    let txtTelefono = new qx.ui.form.TextField().set({
      placeholder: "Teléfono del cliente"
    });
    col3.add(new qx.ui.basic.Label("Teléfono del cliente"));
    col3.add(txtTelefono);

    let col4 = new qx.ui.container.Composite(new qx.ui.layout.VBox(5));
    col4.setBackgroundColor(null)
    let txtCiudad = new qx.ui.form.TextField().set({
      placeholder: "Ciudad del cliente"

    });
    col4.add(new qx.ui.basic.Label("Ciudad del cliente"));

    col4.add(txtCiudad);
    fila2.add(col3, { flex: 1 });
    fila2.add(col4, { flex: 1 });

    row1.add(fila2);

    let txtFechaNac = new qx.ui.form.TextField().set({
      readOnly: true,
      placeholder: "Seleccione fecha"
    });

    // Popup donde estará el calendario y los selectbox
    let popup = new qx.ui.popup.Popup(new qx.ui.layout.VBox(10)).set({
      padding: 10,
      backgroundColor: "white"
    });

    // SelectBox de año
    let selYear = new qx.ui.form.SelectBox();
    for (let y = 1970; y <= 2030; y++) {
      selYear.add(new qx.ui.form.ListItem(String(y), null, y));
    }

    // SelectBox de mes
    let selMonth = new qx.ui.form.SelectBox();
    [
      "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
      "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
    ].forEach((m, i) => {
      selMonth.add(new qx.ui.form.ListItem(m, null, i));
    });

    // Calendar normal
    let calendar = new qx.ui.control.DateChooser();

    // Cuando cambian año o mes, actualizar calendario
    selYear.addListener("changeSelection", () => {
      let year = selYear.getSelection()[0].getModel();
      let month = selMonth.getSelection()[0].getModel();
      let date = calendar.getValue() || new Date();
      date.setFullYear(year);
      date.setMonth(month);
      calendar.setValue(date);
    });

    selMonth.addListener("changeSelection", () => {
      let year = selYear.getSelection()[0].getModel();
      let month = selMonth.getSelection()[0].getModel();
      let date = calendar.getValue() || new Date();
      date.setFullYear(year);
      date.setMonth(month);
      calendar.setValue(date);
    });

    // Al seleccionar fecha → guardar y cerrar popup
    calendar.addListener("changeValue", () => {
      let d = calendar.getValue();
      if (d) {
        // txtFechaNac.setValue(qx.util.format.DateFormat.getDateInstance().format(d));
        let formatter = new qx.util.format.DateFormat("yyyy-MM-dd");
        txtFechaNac.setValue(formatter.format(d));
        popup.hide();
      }
    });

    // Armar popup
    popup.add(selYear);
    popup.add(selMonth);
    popup.add(calendar);

    // Abrir popup al hacer click en el campo
    txtFechaNac.addListener("click", () => {
      popup.placeToWidget(txtFechaNac);
      popup.show();
    });

    // Hasta aquí el datefield con selects de mes y año
    col4.add(new qx.ui.basic.Label("Fecha de Nacimiento"));
    col4.add(txtFechaNac);
    this.add(row1);
    form.add(id, "", null, "id");
    form.add(txtNombre, "Nombre del cliente", null, "nombre");
    form.add(txtDireccion, "Dirección del cliente", null, "direccion");
    form.add(txtTelefono, "Teléfono del cliente", null, "telefono");
    form.add(txtCiudad, "Ciudad del cliente", null, "ciudad");
    form.add(txtFechaNac, "Fecha de Nacimiento", null, "fecha_nacimiento");
    let formRenderer = new qx.ui.form.renderer.Single(form);
    let contenedor = new qx.ui.container.Composite(new qx.ui.layout.HBox(20));
    let tableModel = new qx.ui.table.model.Simple();
    tableModel.setColumns(["ID", "Nombre"]);
    tableModel.setData([[1, "Ana"], [2, "Juan"]]);

    let table = new qx.ui.table.Table(tableModel);
    tableModel.setColumnEditable(1, true)

    contenedor.add(formRenderer, { flex: 1 });
    contenedor.add(table, { flex: 2 });
    this.add(contenedor, { flex: 1 });


    let btnGuardar = new qx.ui.form.Button("Guardar Cliente");
    let filaBoton = new qx.ui.container.Composite(new qx.ui.layout.HBox());
    filaBoton.set({ alignX: "left" });  // o "right"

    filaBoton.add(btnGuardar);
    row1.add(filaBoton);

    this.nombre = txtNombre;
    this.direccion = txtDireccion;
    this.telefono = txtTelefono;
    this.ciudad = txtCiudad;
    this.fecha_nacimiento = txtFechaNac;
    this.id = id;


    btnGuardar.addListener("execute", () => {
      let self = this;  // ← Guardar referencia a 'this'

      let data = {};
      for (let item in form.getItems()) {
        let field = form.getItems()[item];
        data[item] = field.getValue();
      }

      console.log("Cliente data:", data);
      let url = "http://localhost:3000/clientes";
      let message = "Cliente guardado: ";
      let metodo = "POST";

      if (data.id != "" && data.id != null) {
        url = "http://localhost:3000/clientes/" + data.id;
        metodo = "PATCH";
        message = "Cliente actualizado: ";
      }

      let req = new qx.io.request.Xhr(url, metodo);
      req.setRequestHeader("Content-Type", "application/json");
      req.setRequestData(JSON.stringify(data));

      req.addListener("success", (e) => {
        let response = e.getTarget().getResponse();
        console.log("Respuesta del backend:", response);
        application.utils.Toast.show(message + response.message, 2000, { type: "success" });
        self.close();  // ← Usar 'self' en lugar de 'this'
      });

      req.addListener("fail", (e) => {
        console.error("Error:", e);
        application.utils.Toast.show("Error al guardar el cliente", 3000, { type: "error" });
      });

      req.send();
    });
    btnGuardar.set({
      width: 220,
      minWidth: 100,
      maxWidth: 300
    });

  },
  members: {
    cargarDatos(cliente) {
      console.log("Cargando datos del cliente:", cliente);
      // Suponiendo que 'cliente' es un objeto con las propiedades correspondientes
      let formItems = this.getChildren()[0];
      console.log("valores de formItems:", formItems);
      this.id.setValue(cliente.id.toString());
      this.nombre.setValue(cliente.nombre);
      this.direccion.setValue(cliente.direccion);
      this.telefono.setValue(cliente.telefono.toString());
      this.ciudad.setValue(cliente.ciudad);
      // this.fecha_nacimiento.setValue(cliente.fecha_nacimiento);
    }
  }
});
