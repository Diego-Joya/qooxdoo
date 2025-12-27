qx.Class.define("application.utils.Utils", {

    statics: {
        /**
         * Muestra un diálogo de advertencia con confirmación
         * @param msg {String} Mensaje a mostrar
         * @param onConfirm {Function} Callback cuando se confirma
         * @param onCancel {Function} Callback cuando se cancela (opcional)
         */
        showAdvertencia(msg, onConfirm, onCancel) {
            let confirmWindow = new qx.ui.window.Window("Advertencia").set({
                modal: true,
                showMinimize: false,
                showMaximize: false,
                width: 400,
                height: 180,
                layout: new qx.ui.layout.VBox(20),
                contentPadding: 20
            });

            let label = new qx.ui.basic.Label(msg).set({
                rich: true,
                wrap: true
            });
            confirmWindow.add(label, { flex: 1 });

            let btnContainer = new qx.ui.container.Composite(
                new qx.ui.layout.HBox(10).set({ alignX: "center" })
            );

            let btnCancelar = new qx.ui.form.Button("Cancelar");
            btnCancelar.addListener("execute", () => {
                confirmWindow.close();
                if (onCancel) {
                    onCancel();
                }
            });

            let btnEliminar = new qx.ui.form.Button("Aceptar").set({
                appearance: "danger-button"
            });
            btnEliminar.addListener("execute", () => {
                confirmWindow.close();
                if (onConfirm) {
                    onConfirm();
                }
            });

            btnContainer.add(btnEliminar);
            btnContainer.add(btnCancelar);
            confirmWindow.add(btnContainer);

            qx.core.Init.getApplication().getRoot().add(confirmWindow);
            confirmWindow.center();
            confirmWindow.open();
        },

        /**
         * Muestra un diálogo de información simple
         * @param msg {String} Mensaje a mostrar
         * @param title {String} Título del diálogo (opcional)
         */
        showInfo(msg, title) {
            let infoWindow = new qx.ui.window.Window(title || "Información").set({
                modal: true,
                showMinimize: false,
                showMaximize: false,
                width: 350,
                height: 150,
                layout: new qx.ui.layout.VBox(20),
                contentPadding: 20
            });

            let label = new qx.ui.basic.Label(msg).set({
                rich: true,
                wrap: true
            });
            infoWindow.add(label, { flex: 1 });

            let btnContainer = new qx.ui.container.Composite(
                new qx.ui.layout.HBox(10).set({ alignX: "center" })
            );

            let btnAceptar = new qx.ui.form.Button("Aceptar");
            btnAceptar.addListener("execute", () => {
                infoWindow.close();
            });

            btnContainer.add(btnAceptar);
            infoWindow.add(btnContainer);

            qx.core.Init.getApplication().getRoot().add(infoWindow);
            infoWindow.center();
            infoWindow.open();
        },

        createClickableRenderer(options) {
            options = options || {};

            let renderer = new qx.ui.table.cellrenderer.Html();

            renderer._getCellStyle = function (cellInfo) {
                console.log("cellInfo:", cellInfo);
                // Colores por defecto (pueden sobrescribirse con options)
                let bgColor = options.backgroundColor || "#d4e8d4";
                let textColor = options.textColor || "#2d5016";
                let borderColor = options.borderColor || "#3fa34d";

                // Cambiar color si está seleccionada
                if (cellInfo.selected) {
                    bgColor = options.selectedBgColor || "#3fa34d";
                    textColor = options.selectedTextColor || "#ffffff";
                }

                // Alternar color en filas pares/impares si se especifica
                if (options.alternateRows) {
                    bgColor = cellInfo.row % 2 === 0 ? bgColor : options.alternateBgColor || "#f1f8f4";
                }

                return "background-color: " + bgColor + "; " +
                    "color: " + textColor + "; " +
                    "cursor: pointer; " +
                    "text-decoration: underline; " +
                    "font-weight: 600; " +
                    "padding: 8px; " +
                    "border_button: 3px solid " + borderColor + ";";
            };

            return renderer;
        },

    }
}

)