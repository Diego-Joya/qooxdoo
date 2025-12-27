qx.Class.define("application.utils.ClienteDetailsModal", {
    type: "static",

    statics: {
        /**
         * Muestra un modal con los detalles del cliente
         * @param clienteData {Object} Datos del cliente
         * @param parent {qx.ui.core.Widget} Widget padre para agregar el modal
         */
        show(clienteData, parent) {
            let bounds = parent.getBounds() || {
                width: parent.getWidth(),
                height: parent.getHeight()
            };
            let detailsWindow = new qx.ui.window.Window("Detalles del Cliente").set({
                modal: true,
                showMinimize: true,
                showMaximize: true,
                showClose: true,
                width: bounds.width,
                height: bounds.height - 20,
                layout: new qx.ui.layout.VBox(0),
                contentPadding: 0
            });
            console.log("bounds", bounds);
            // Header con avatar y nombre
            this._createHeader(detailsWindow, clienteData);

            // Body con información (scrolleable)
            this._createBody(detailsWindow, clienteData);

            // Footer con botones de acción
            this._createFooter(detailsWindow, clienteData, parent);

            // Agregar y mostrar
            parent.add(detailsWindow);
            detailsWindow.center();
            detailsWindow.open();

            return detailsWindow;
        },

        _createHeader(window, data) {
            let header = new qx.ui.container.Composite(new qx.ui.layout.HBox(15)).set({
                padding: 20,
                backgroundColor: "#3fa34d",
                decorator: new qx.ui.decoration.Decorator().set({
                    radius: [12, 12, 0, 0]
                })
            });

            // Avatar con iniciales
            let iniciales = this._getIniciales(data.nombre);
            let avatar = new qx.ui.basic.Label(iniciales).set({
                font: "bold",
                textColor: "#3fa34d",
                backgroundColor: "#ffffff",
                padding: 20,
                decorator: new qx.ui.decoration.Decorator().set({
                    radius: 50,
                    width: 3,
                    color: "#ffffff"
                }),
                alignX: "center",
                alignY: "middle",
                minWidth: 70,
                minHeight: 70
            });

            // Información principal
            let infoContainer = new qx.ui.container.Composite(new qx.ui.layout.VBox(5)).set({
                padding: [10, 0]
            });

            let nombre = new qx.ui.basic.Label(data.nombre || "Sin nombre").set({
                font: "bold",
                textColor: "#ffffff",
                rich: true,
                wrap: true
            });
            nombre.getContentElement().setStyles({
                "font-size": "20px"
            });

            let id = new qx.ui.basic.Label(`ID: ${data.id}`).set({
                textColor: "rgba(255, 255, 255, 0.8)",
                font: "default"
            });

            infoContainer.add(nombre);
            infoContainer.add(id);

            header.add(avatar);
            header.add(infoContainer, { flex: 1 });

            window.add(header);
        },

        _createBody(window, data) {
            // Contenedor scrolleable
            let scrollContainer = new qx.ui.container.Scroll();

            let body = new qx.ui.container.Composite(new qx.ui.layout.VBox(15)).set({
                padding: 20,
                backgroundColor: "#f8f9fa"
            });

            // Información de contacto
            let contactSection = this._createSection("📞 Información de Contacto", [
                { icon: "📍", label: "Dirección", value: data.direccion || "No especificada" },
                { icon: "🏙️", label: "Ciudad", value: data.ciudad || "No especificada" },
                { icon: "☎️", label: "Teléfono", value: (data.telefono || "").toString() || "No especificado" }
            ]);

            // Información adicional
            let additionalSection = this._createSection("ℹ️ Información Adicional", [
                { icon: "🎂", label: "Fecha de Nacimiento", value: data.fecha_nac || "No especificada" },
                { icon: "📅", label: "Edad", value: this._calcularEdad(data.fecha_nac) }
            ]);

            body.add(contactSection);
            body.add(additionalSection);

            scrollContainer.add(body);
            window.add(scrollContainer, { flex: 1 });
        },

        _createSection(title, items) {
            let section = new qx.ui.container.Composite(new qx.ui.layout.VBox(10)).set({
                padding: 15,
                backgroundColor: "#ffffff",
                decorator: new qx.ui.decoration.Decorator().set({
                    radius: 8,
                    width: 1,
                    color: "#e0e0e0",
                    shadowLength: 1,
                    shadowBlurRadius: 3,
                    shadowColor: "rgba(0, 0, 0, 0.1)"
                })
            });

            // Título de la sección
            let titleLabel = new qx.ui.basic.Label(title).set({
                font: "bold",
                textColor: "#2d5016"
            });
            titleLabel.getContentElement().setStyles({
                "font-size": "14px"
            });
            section.add(titleLabel);

            // Separator
            let separator = new qx.ui.core.Widget().set({
                height: 2,
                backgroundColor: "#3fa34d"
            });
            section.add(separator);

            // Items
            items.forEach(item => {
                let itemContainer = new qx.ui.container.Composite(new qx.ui.layout.HBox(10)).set({
                    padding: [8, 0]
                });

                let iconLabel = new qx.ui.basic.Label(item.icon).set({
                    minWidth: 30,
                    textAlign: "center"
                });
                iconLabel.getContentElement().setStyles({
                    "font-size": "18px"
                });

                let infoContainer = new qx.ui.container.Composite(new qx.ui.layout.VBox(3));

                let labelText = new qx.ui.basic.Label(item.label).set({
                    textColor: "#7f8c8d",
                    font: "default"
                });
                labelText.getContentElement().setStyles({
                    "font-size": "11px",
                    "text-transform": "uppercase",
                    "letter-spacing": "0.5px"
                });

                let valueText = new qx.ui.basic.Label(item.value).set({
                    textColor: "#2c3e50",
                    font: "default",
                    rich: true,
                    wrap: true
                });
                valueText.getContentElement().setStyles({
                    "font-size": "14px",
                    "font-weight": "500"
                });

                infoContainer.add(labelText);
                infoContainer.add(valueText);

                itemContainer.add(iconLabel);
                itemContainer.add(infoContainer, { flex: 1 });

                section.add(itemContainer);
            });

            return section;
        },

        _createFooter(window, data, parent) {
            let footer = new qx.ui.container.Composite(new qx.ui.layout.HBox(10).set({
                alignX: "right"
            })).set({
                padding: 20,
                backgroundColor: "#ffffff",
                decorator: new qx.ui.decoration.Decorator().set({
                    radius: [0, 0, 12, 12],
                    widthTop: 1,
                    colorTop: "#e0e0e0"
                })
            });

            // Botón Editar
            let btnEditar = new qx.ui.form.Button("✏️ Editar").set({
                appearance: "button"
            });
            btnEditar.addListener("execute", () => {
                window.close();

                // Abrir formulario de edición
                let formCliente = new application.clientes.forms.Clientes();
                formCliente.cargarDatos(data);
                parent.add(formCliente);
                formCliente.open();
                formCliente.center();
            });

            // Botón Cerrar
            let btnCerrar = new qx.ui.form.Button("Cerrar");
            btnCerrar.addListener("execute", () => {
                window.close();
            });

            footer.add(btnEditar);
            footer.add(btnCerrar);
            window.add(footer);
        },

        // Utilidades
        _getIniciales(nombre) {
            if (!nombre) return "??";
            let partes = nombre.trim().split(" ");
            if (partes.length === 1) {
                return partes[0].substring(0, 2).toUpperCase();
            }
            return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase();
        },

        _calcularEdad(fechaNac) {
            if (!fechaNac) return "No especificada";

            try {
                let fecha = new Date(fechaNac);
                let hoy = new Date();
                let edad = hoy.getFullYear() - fecha.getFullYear();
                let m = hoy.getMonth() - fecha.getMonth();

                if (m < 0 || (m === 0 && hoy.getDate() < fecha.getDate())) {
                    edad--;
                }

                return edad + " años";
            } catch (e) {
                return "No especificada";
            }
        }
    }
});