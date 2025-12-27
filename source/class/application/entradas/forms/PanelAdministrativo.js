qx.Class.define("application.entradas.forms.PanelAdministrativo", {
    extend: qx.ui.window.Window,

    construct() {
        this.base(arguments, "Sistema de Entradas - Neon Club");

        this.set({
            width: 1200,
            height: 700,
            showMinimize: false,
            showMaximize: true,
            showClose: true,
            contentPadding: 0
        });
        // Variables para almacenar referencias
        this.__statsCards = [];
        this.__cardsContainer = null;

        // Datos de ejemplo (en producción vendrían de la base de datos)
        this.__data = {
            ingresosTotal: 1250000,
            entradasVendidas: 87,
            personasDentro: 45,
            ultimasVentas: [
                { tipo: "Entrada VIP", precio: 50000, hora: "22:15", vendedor: "Juan P." },
                { tipo: "Mesa VIP", precio: 150000, hora: "21:45", vendedor: "María G." },
                { tipo: "Entrada General", precio: 25000, hora: "21:30", vendedor: "Carlos R." },
                { tipo: "Entrada VIP", precio: 50000, hora: "21:20", vendedor: "Ana M." }
            ],
            estadoEntradas: [
                { tipo: "General", vendidas: 45, total: 100, color: "#4CAF50" },
                { tipo: "VIP", vendidas: 32, total: 50, color: "#FF9800" },
                { tipo: "Mesa VIP", vendidas: 10, total: 20, color: "#9C27B0" }
            ]
        };

        // Crear contenido
        this._createContent();

        // Escuchar cambios de tamaño
        const root = qx.core.Init.getApplication().getRoot();
        root.addListener("resize", this._onResize, this);

        // Actualizar datos cada 5 segundos (simulación)
        this.__timer = qx.event.Timer.once(() => {
            this._startDataRefresh();
        }, this, 100);
    },

    members: {
        __data: null,
        __statsCards: null,
        __cardsContainer: null,
        __timer: null,
        __ventasTable: null,
        __estadoContainer: null,

        _createContent() {
            // Contenedor con scroll
            const scrollContainer = new qx.ui.container.Scroll();

            const mainContainer = new qx.ui.container.Composite(new qx.ui.layout.VBox(30));
            mainContainer.setDecorator(new qx.ui.decoration.Decorator().set({
                backgroundColor: "#1a0a2e",
                backgroundImage: "linear-gradient(135deg, #2d1430 0%, #3d2520 100%)"
            }));
            mainContainer.setPadding([30, 20]);

            // Header
            const header = this._createHeader();
            mainContainer.add(header);

            // Subtítulo
            const subtitle = new qx.ui.basic.Label("Monitoreo en tiempo real");
            subtitle.set({
                font: qx.bom.Font.fromString("16px sans-serif"),
                textColor: "#e0e0e0",
                textAlign: "center"
            });
            mainContainer.add(subtitle);

            // Tarjetas de estadísticas
            this.__cardsContainer = this._createStatsCards();
            mainContainer.add(this.__cardsContainer);

            // Contenedor de secciones inferiores
            const bottomContainer = new qx.ui.container.Composite(new qx.ui.layout.HBox(20));

            // Últimas Ventas
            const ventasSection = this._createVentasSection();
            bottomContainer.add(ventasSection, { flex: 1 });

            // Estado de Entradas
            const estadoSection = this._createEstadoSection();
            bottomContainer.add(estadoSection, { flex: 1 });

            mainContainer.add(bottomContainer, { flex: 1 });

            // Botón Volver
            const volverBtn = this._createVolverButton();
            mainContainer.add(volverBtn);

            scrollContainer.add(mainContainer);
            this.add(scrollContainer, { flex: 1 });
        },

        _createHeader() {
            const header = new qx.ui.container.Composite(new qx.ui.layout.VBox(10));
            header.setAlignX("center");

            // Icono
            const icon = new qx.ui.basic.Label("🛡️");
            icon.set({
                font: qx.bom.Font.fromString("50px sans-serif"),
                textAlign: "center"
            });

            // Título
            const title = new qx.ui.basic.Label("Panel Administrativo");
            title.set({
                font: qx.bom.Font.fromString("bold 42px sans-serif"),
                textColor: "#ffffff",
                textAlign: "center"
            });

            header.add(icon);
            header.add(title);

            return header;
        },

        _createStatsCards() {
            const container = new qx.ui.container.Composite(new qx.ui.layout.Flow(20, 20));
            container.setAlignX("center");

            // Tarjeta 1: Ingresos Totales
            const ingresosCard = this._createStatCard(
                "Ingresos Totales",
                "$" + this._formatNumber(this.__data.ingresosTotal),
                "#2e7d32",
                "💲"
            );

            // Tarjeta 2: Entradas Vendidas
            const entradasCard = this._createStatCard(
                "Entradas Vendidas",
                this.__data.entradasVendidas.toString(),
                "#1565c0",
                "💳"
            );

            // Tarjeta 3: Personas Dentro
            const personasCard = this._createStatCard(
                "Personas Dentro",
                this.__data.personasDentro.toString(),
                "#7b1fa2",
                "👥"
            );

            this.__statsCards = [ingresosCard, entradasCard, personasCard];

            container.add(ingresosCard);
            container.add(entradasCard);
            container.add(personasCard);

            return container;
        },

        _createStatCard(title, value, bgColor, emoji) {
            const card = new qx.ui.container.Composite(new qx.ui.layout.VBox(15));

            card.set({
                decorator: new qx.ui.decoration.Decorator().set({
                    backgroundColor: bgColor,
                    radius: 15,
                    shadowLength: 2,
                    shadowBlurRadius: 15,
                    shadowColor: "rgba(0, 0, 0, 0.3)"
                }),
                padding: 25,
                minWidth: 250,
                maxWidth: 350,
                minHeight: 120
            });

            // Contenedor horizontal para título e icono
            const topContainer = new qx.ui.container.Composite(new qx.ui.layout.HBox(10));

            const titleLabel = new qx.ui.basic.Label(title);
            titleLabel.set({
                font: qx.bom.Font.fromString("16px sans-serif"),
                textColor: "#ffffff",
                opacity: 0.9
            });

            const iconLabel = new qx.ui.basic.Label(emoji);
            iconLabel.set({
                font: qx.bom.Font.fromString("30px sans-serif")
            });

            topContainer.add(titleLabel, { flex: 1 });
            topContainer.add(iconLabel);

            // Valor
            const valueLabel = new qx.ui.basic.Label(value);
            valueLabel.set({
                font: qx.bom.Font.fromString("bold 36px sans-serif"),
                textColor: "#ffffff"
            });

            card.add(topContainer);
            card.add(valueLabel);

            // Guardar referencia al label de valor
            card.setUserData("valueLabel", valueLabel);
            card.setUserData("title", title);

            return card;
        },

        _createVentasSection() {
            const section = new qx.ui.container.Composite(new qx.ui.layout.VBox(15));
            section.set({
                decorator: new qx.ui.decoration.Decorator().set({
                    backgroundColor: "#2d2d3d",
                    radius: 12,
                    shadowLength: 1,
                    shadowBlurRadius: 10,
                    shadowColor: "rgba(0, 0, 0, 0.5)"
                }),
                padding: 20,
                minHeight: 250
            });

            // Título
            const title = new qx.ui.basic.Label("Últimas Ventas");
            title.set({
                font: qx.bom.Font.fromString("bold 20px sans-serif"),
                textColor: "#ffffff"
            });
            section.add(title);

            // Contenedor de ventas
            const ventasContainer = new qx.ui.container.Composite(new qx.ui.layout.VBox(10));

            this.__data.ultimasVentas.forEach(venta => {
                const ventaItem = this._createVentaItem(venta);
                ventasContainer.add(ventaItem);
            });

            section.add(ventasContainer, { flex: 1 });

            return section;
        },

        _createVentaItem(venta) {
            const item = new qx.ui.container.Composite(new qx.ui.layout.HBox(10));
            item.set({
                decorator: new qx.ui.decoration.Decorator().set({
                    backgroundColor: "#3d3d4d",
                    radius: 8
                }),
                padding: 12
            });

            // Tipo y hora
            const leftContainer = new qx.ui.container.Composite(new qx.ui.layout.VBox(5));

            const tipoLabel = new qx.ui.basic.Label(venta.tipo);
            tipoLabel.set({
                font: qx.bom.Font.fromString("bold 14px sans-serif"),
                textColor: "#ffffff"
            });

            const horaLabel = new qx.ui.basic.Label(venta.hora + " • " + venta.vendedor);
            horaLabel.set({
                font: qx.bom.Font.fromString("12px sans-serif"),
                textColor: "#aaaaaa"
            });

            leftContainer.add(tipoLabel);
            leftContainer.add(horaLabel);

            // Precio
            const precioLabel = new qx.ui.basic.Label("$" + this._formatNumber(venta.precio));
            precioLabel.set({
                font: qx.bom.Font.fromString("bold 16px sans-serif"),
                textColor: "#4CAF50"
            });

            item.add(leftContainer, { flex: 1 });
            item.add(precioLabel);

            return item;
        },

        _createEstadoSection() {
            const section = new qx.ui.container.Composite(new qx.ui.layout.VBox(15));
            section.set({
                decorator: new qx.ui.decoration.Decorator().set({
                    backgroundColor: "#2d2d3d",
                    radius: 12,
                    shadowLength: 1,
                    shadowBlurRadius: 10,
                    shadowColor: "rgba(0, 0, 0, 0.5)"
                }),
                padding: 20,
                minHeight: 250
            });

            // Título
            const title = new qx.ui.basic.Label("Estado de Entradas");
            title.set({
                font: qx.bom.Font.fromString("bold 20px sans-serif"),
                textColor: "#ffffff"
            });
            section.add(title);

            // Contenedor de barras
            this.__estadoContainer = new qx.ui.container.Composite(new qx.ui.layout.VBox(15));

            this.__data.estadoEntradas.forEach(entrada => {
                const barraItem = this._createBarraEstado(entrada);
                this.__estadoContainer.add(barraItem);
            });

            section.add(this.__estadoContainer, { flex: 1 });

            return section;
        },

        _createBarraEstado(entrada) {
            const container = new qx.ui.container.Composite(new qx.ui.layout.VBox(8));

            // Info superior
            const infoContainer = new qx.ui.container.Composite(new qx.ui.layout.HBox());

            const tipoLabel = new qx.ui.basic.Label(entrada.tipo);
            tipoLabel.set({
                font: qx.bom.Font.fromString("bold 14px sans-serif"),
                textColor: "#ffffff"
            });

            const countLabel = new qx.ui.basic.Label(`${entrada.vendidas}/${entrada.total}`);
            countLabel.set({
                font: qx.bom.Font.fromString("14px sans-serif"),
                textColor: "#aaaaaa"
            });

            infoContainer.add(tipoLabel, { flex: 1 });
            infoContainer.add(countLabel);

            // Barra de progreso
            const progressBar = new qx.ui.container.Composite(new qx.ui.layout.Canvas());
            progressBar.set({
                decorator: new qx.ui.decoration.Decorator().set({
                    backgroundColor: "#1a1a2a",
                    radius: 10
                }),
                height: 20,
                minWidth: 200
            });

            const progress = new qx.ui.core.Widget();
            const percentage = (entrada.vendidas / entrada.total) * 100;
            progress.set({
                decorator: new qx.ui.decoration.Decorator().set({
                    backgroundColor: entrada.color,
                    radius: 10
                }),
                width: Math.round(percentage) + "%"
            });

            progressBar.add(progress, { left: 0, top: 0, bottom: 0 });

            container.add(infoContainer);
            container.add(progressBar);

            return container;
        },

        _createVolverButton() {
            const btnContainer = new qx.ui.container.Composite(new qx.ui.layout.HBox());
            btnContainer.setAlignX("center");
            btnContainer.setPadding([20, 0]);

            const button = new qx.ui.form.Button("💳 Volver a Caja");
            button.set({
                decorator: new qx.ui.decoration.Decorator().set({
                    backgroundColor: "#d84315",
                    backgroundImage: "linear-gradient(45deg, #d84315 0%, #ff5722 100%)",
                    radius: 10
                }),
                font: qx.bom.Font.fromString("bold 18px sans-serif"),
                textColor: "#ffffff",
                padding: [15, 50],
                cursor: "pointer"
            });

            button.addListener("execute", () => {
                this._volverACaja();
            });

            btnContainer.add(button);

            return btnContainer;
        },

        _formatNumber(num) {
            return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        },

        _startDataRefresh() {
            // Simular actualización de datos en tiempo real
            qx.event.Timer.once(() => {
                this._updateData();
                this._startDataRefresh(); // Volver a programar
            }, this, 5000); // Cada 5 segundos
        },

        _updateData() {
            // Simular cambios en los datos
            this.__data.ingresosTotal += Math.floor(Math.random() * 50000);
            this.__data.entradasVendidas += Math.floor(Math.random() * 3);
            this.__data.personasDentro += Math.floor(Math.random() * 5) - 2;

            if (this.__data.personasDentro < 0) {
                this.__data.personasDentro = 0;
            }

            // Actualizar tarjetas
            this._updateStatsCards();

            console.log("📊 Datos actualizados en tiempo real");
        },

        _updateStatsCards() {
            this.__statsCards.forEach(card => {
                const title = card.getUserData("title");
                const valueLabel = card.getUserData("valueLabel");

                if (title === "Ingresos Totales") {
                    valueLabel.setValue("$" + this._formatNumber(this.__data.ingresosTotal));
                } else if (title === "Entradas Vendidas") {
                    valueLabel.setValue(this.__data.entradasVendidas.toString());
                } else if (title === "Personas Dentro") {
                    valueLabel.setValue(this.__data.personasDentro.toString());
                }
            });
        },

        _onResize() {
            const root = qx.core.Init.getApplication().getRoot();
            const bounds = root.getBounds();

            if (!bounds) return;

            const width = bounds.width;
            console.log(`📊 Panel Admin - Viewport: ${width}px`);

            // Aquí puedes agregar ajustes responsive si lo necesitas
        },

        _volverACaja() {
            qx.core.Init.getApplication().showNotification("🔙 Volviendo al sistema de caja...", "info");

            // Aquí puedes implementar la navegación
            // Por ejemplo, cerrar este panel y abrir el de entradas
        },

        // Destructor para limpiar el timer
        destruct() {
            if (this.__timer) {
                this.__timer.stop();
            }
        }
    }
});