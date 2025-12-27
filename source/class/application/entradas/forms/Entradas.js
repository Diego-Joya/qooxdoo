qx.Class.define("application.entradas.forms.Entradas", {
    extend: qx.ui.window.Window,

    construct() {
        this.base(arguments, "Sistema de Entradas - Neon Club");

        // Configuración de la ventana
        this.set({
            width: 1200,
            height: 700,
            showMinimize: false,
            showMaximize: true,
            showClose: true,
            contentPadding: 0
        });

        this.setLayout(new qx.ui.layout.VBox());

        // Crear el contenido principal
        const mainContainer = this._createMainContent();
        this.add(mainContainer, { flex: 1 });

        // Escuchar cambios de tamaño de la ventana
        this.addListener("resize", this._onResize, this);

        // Centrar ventana
        this.center();
    },

    members: {
        // Guardar referencias a elementos que cambiarán
        __cardsContainer: null,
        __buttonsContainer: null,
        __header: null,
        __cards: null,

        _createMainContent() {
            // Contenedor con scroll para pantallas pequeñas
            const scrollContainer = new qx.ui.container.Scroll();

            const mainContainer = new qx.ui.container.Composite(new qx.ui.layout.VBox(30));
            mainContainer.setDecorator(new qx.ui.decoration.Decorator().set({
                backgroundColor: "#1a0a2e",
                backgroundImage: "linear-gradient(135deg, #2d1b4e 0%, #1a3a3a 100%)"
            }));
            mainContainer.setPadding(30); // Reducido para móviles

            // Encabezado
            this.__header = this._createHeader();
            mainContainer.add(this.__header);

            // Subtítulo
            const subtitle = new qx.ui.basic.Label("Sistema de Caja - Selecciona tu entrada");
            subtitle.set({
                font: qx.bom.Font.fromString("16px sans-serif"), // Reducido
                textColor: "#e0e0e0",
                textAlign: "center",
                rich: true,
                wrap: true // Permite que el texto se ajuste
            });
            mainContainer.add(subtitle);

            // Contenedor de tarjetas - CLAVE PARA RESPONSIVE
            // Usamos Flow layout que automáticamente reorganiza los elementos
            this.__cardsContainer = new qx.ui.container.Composite(new qx.ui.layout.Flow(20, 20));
            this.__cardsContainer.setAlignX("center");

            // Crear las tres tarjetas y guardar referencias
            this.__cards = [
                this._createTicketCard("Entrada General", "$25.000", "#3a2a5a"),
                this._createTicketCard("Entrada VIP", "$50.000", "#4a3a3a"),
                this._createTicketCard("Mesa VIP", "$150.000", "#2a4a4a")
            ];

            this.__cards.forEach(card => {
                this.__cardsContainer.add(card);
            });

            mainContainer.add(this.__cardsContainer, { flex: 1 });

            // Botones inferiores - También responsive
            this.__buttonsContainer = new qx.ui.container.Composite(new qx.ui.layout.Flow(15, 15));
            this.__buttonsContainer.setAlignX("center");

            const scannerBtn = this._createButton("📱 Scanner", "#16a085");
            const adminBtn = this._createButton("🛡️ Admin", "#d35400");

            scannerBtn.addListener("execute", () => {
                this._openScanner();
            });

            adminBtn.addListener("execute", () => {
                this._openAdmin();
            });

            this.__buttonsContainer.add(scannerBtn);
            this.__buttonsContainer.add(adminBtn);

            mainContainer.add(this.__buttonsContainer);

            // Marca de agua
            const watermark = new qx.ui.basic.Label("⚡ Made in Bolt");
            watermark.set({
                font: qx.bom.Font.fromString("10px sans-serif"),
                textColor: "#666",
                textAlign: "right"
            });
            mainContainer.add(watermark);

            scrollContainer.add(mainContainer);
            return scrollContainer;
        },

        _createHeader() {
            const header = new qx.ui.container.Composite(new qx.ui.layout.HBox(10));
            header.setAlignX("center");

            const musicIcon = new qx.ui.basic.Label("🎵");
            musicIcon.set({
                font: qx.bom.Font.fromString("32px sans-serif") // Tamaño inicial
            });

            const title = new qx.ui.basic.Label("NEON CLUB");
            title.set({
                font: qx.bom.Font.fromString("bold 36px sans-serif"), // Tamaño inicial
                textColor: "#ffffff"
            });

            const boltIcon = new qx.ui.basic.Label("⚡");
            boltIcon.set({
                font: qx.bom.Font.fromString("32px sans-serif"),
                textColor: "#ff1493"
            });

            // Guardar referencias para ajustar tamaños
            musicIcon.setUserData("type", "icon");
            title.setUserData("type", "title");
            boltIcon.setUserData("type", "icon");

            header.add(musicIcon);
            header.add(title);
            header.add(boltIcon);

            return header;
        },

        _createTicketCard(title, price, bgColor) {
            const card = new qx.ui.container.Composite(new qx.ui.layout.VBox(15));

            // IMPORTANTE: Usar minWidth/maxWidth para responsive
            card.set({
                decorator: new qx.ui.decoration.Decorator().set({
                    backgroundColor: bgColor,
                    radius: 15,
                    shadowLength: 2,
                    shadowBlurRadius: 20,
                    shadowColor: "rgba(138, 43, 226, 0.3)"
                }),
                padding: 30,
                minWidth: 220,  // Ancho mínimo
                maxWidth: 320,  // Ancho máximo
                minHeight: 280,
                alignX: "center"
            });

            // Icono de tarjeta
            const cardIcon = new qx.ui.basic.Label("💳");
            cardIcon.set({
                font: qx.bom.Font.fromString("48px sans-serif"),
                textAlign: "center"
            });

            // Título
            const titleLabel = new qx.ui.basic.Label(title);
            titleLabel.set({
                font: qx.bom.Font.fromString("bold 20px sans-serif"),
                textColor: "#ffffff",
                textAlign: "center",
                wrap: true // Permite ajuste de texto
            });

            // Precio
            const priceLabel = new qx.ui.basic.Label(price);
            priceLabel.set({
                font: qx.bom.Font.fromString("bold 28px sans-serif"),
                textColor: "#ff69b4",
                textAlign: "center"
            });

            // Botón
            const button = new qx.ui.form.Button("Pagar Ahora");
            button.set({
                decorator: new qx.ui.decoration.Decorator().set({
                    backgroundColor: "#d946ef",
                    radius: 8
                }),
                font: qx.bom.Font.fromString("bold 14px sans-serif"),
                textColor: "#ffffff",
                padding: [10, 25],
                cursor: "pointer",
                minWidth: 150
            });

            button.addListener("execute", () => {
                this._procesarPago(title, price);
            });

            card.add(cardIcon);
            card.add(titleLabel);
            card.add(priceLabel);
            card.add(button);

            return card;
        },

        _createButton(label, bgColor) {
            const button = new qx.ui.form.Button(label);
            button.set({
                decorator: new qx.ui.decoration.Decorator().set({
                    backgroundColor: bgColor,
                    radius: 8
                }),
                font: qx.bom.Font.fromString("bold 14px sans-serif"),
                textColor: "#ffffff",
                padding: [12, 30],
                cursor: "pointer",
                minWidth: 150
            });

            return button;
        },

        /**
         * MÉTODO CLAVE: Maneja el redimensionamiento
         * Este método se ejecuta cada vez que la ventana cambia de tamaño
         */
        _onResize(e) {
            const data = e.getData();
            console.log("data resize:", data);
            const width = data.width;
            const height = data.height;

            // Definir breakpoints (puntos de quiebre)
            const isMobile = width < 600;
            const isTablet = width >= 600 && width < 900;
            const isDesktop = width >= 900;

            // Ajustar header según tamaño
            this._adjustHeader(width);

            // Ajustar tarjetas según tamaño
            this._adjustCards(width);

            // Ajustar botones según tamaño
            this._adjustButtons(width);

            console.log(`Ventana redimensionada: ${width}x${height}`);
            console.log(`Modo: ${isMobile ? 'Móvil' : isTablet ? 'Tablet' : 'Desktop'}`);
        },

        /**
         * Ajusta el tamaño del header según el ancho
         */
        _adjustHeader(width) {
            if (!this.__header) return;

            const children = this.__header.getChildren();

            children.forEach(child => {
                const type = child.getUserData("type");

                if (type === "icon") {
                    // Ajustar tamaño de iconos
                    if (width < 600) {
                        child.setFont(qx.bom.Font.fromString("24px sans-serif"));
                    } else if (width < 900) {
                        child.setFont(qx.bom.Font.fromString("32px sans-serif"));
                    } else {
                        child.setFont(qx.bom.Font.fromString("40px sans-serif"));
                    }
                } else if (type === "title") {
                    // Ajustar tamaño del título
                    if (width < 600) {
                        child.setFont(qx.bom.Font.fromString("bold 24px sans-serif"));
                    } else if (width < 900) {
                        child.setFont(qx.bom.Font.fromString("bold 32px sans-serif"));
                    } else {
                        child.setFont(qx.bom.Font.fromString("bold 48px sans-serif"));
                    }
                }
            });
        },

        /**
         * Ajusta las tarjetas según el ancho
         */
        _adjustCards(width) {
            console.log("Ajustando tarjetas...");
            if (!this.__cards) return;

            this.__cards.forEach(card => {
                if (width < 600) {
                    // Modo móvil: tarjetas más pequeñas
                    card.set({
                        padding: 20,
                        minWidth: 180,
                        maxWidth: 250
                    });
                } else if (width < 900) {
                    // Modo tablet: tamaño medio
                    card.set({
                        padding: 25,
                        minWidth: 200,
                        maxWidth: 280
                    });
                } else {
                    // Modo desktop: tamaño completo
                    card.set({
                        padding: 40,
                        minWidth: 220,
                        maxWidth: 320
                    });
                }
            });
        },

        /**
         * Ajusta los botones según el ancho
         */
        _adjustButtons(width) {
            console.log("Ajustando botones...");
            if (!this.__buttonsContainer) return;

            const children = this.__buttonsContainer.getChildren();

            children.forEach(button => {
                if (width < 600) {
                    // Móvil: botones más pequeños
                    button.set({
                        padding: [10, 20],
                        minWidth: 120
                    });
                } else {
                    // Tablet/Desktop: botones normales
                    button.set({
                        padding: [15, 40],
                        minWidth: 150
                    });
                }
            });
        },

        _procesarPago(tipoEntrada, precio) {
            const msg = `Procesando pago de ${precio} para ${tipoEntrada}`;
            application.utils.Toast.show(`<b>¡Pago Procesado!</b><br>Has comprado: ${tipoEntrada} por ${precio}.`);
            console.log(msg);
        },

        _openScanner() {
            qx.core.Init.getApplication().showNotification("Abriendo Scanner de Entrada...", "info");
            application.utils.Toast.show(`Abriendo Scanner de Entrada...`);
        },

        _openAdmin() {
            application.utils.Toast.show(`Accediendo a Administración...`, 3000, { type: "info" });
            // application.utils.Loading.show(`Accediendo a Administración...`, 3000, { type: "info" });
            let win = new application.entradas.forms.PanelAdministrativo();
            this.getApplication().getRoot().add(win);
            win.center();
            win.open();

        }
    }
});