qx.Class.define("application.utils.Loading", {
    type: "static",

    statics: {
        __loadingPopup: null,
        __spinner: null,
        __messageLabel: null,

        /**
         * Muestra el loading con mensaje personalizado
         * @param message {String} Mensaje a mostrar (opcional)
         * @param options {Object} Opciones de configuración (opcional)
         */
        show(message, options) {
            // Si ya existe, solo actualizar el mensaje
            if (this.__loadingPopup && this.__loadingPopup.isVisible()) {
                if (message) {
                    this.__messageLabel.setValue(message);
                }
                return;
            }

            // Opciones por defecto
            const opts = qx.lang.Object.mergeWith({
                spinnerColor: "#4CAF50",
                backgroundColor: "rgba(0, 0, 0, 0.8)",
                textColor: "#ffffff",
                spinnerSize: 60,
                message: message || "Cargando...",
                showSpinner: true,
                borderRadius: 10
            }, options || {});

            // Crear el popup
            this.__loadingPopup = new qx.ui.popup.Popup(new qx.ui.layout.VBox(15, "middle"));
            this.__loadingPopup.set({
                autoHide: false,
                backgroundColor: opts.backgroundColor,
                padding: 30,
                decorator: new qx.ui.decoration.Decorator().set({
                    radius: opts.borderRadius,
                    backgroundColor: opts.backgroundColor
                })
            });

            // Crear spinner si está habilitado
            if (opts.showSpinner) {
                this.__spinner = this._createSpinner(opts.spinnerColor, opts.spinnerSize);
                this.__loadingPopup.add(this.__spinner);
            }

            // Crear label del mensaje
            this.__messageLabel = new qx.ui.basic.Label(opts.message);
            this.__messageLabel.set({
                font: qx.bom.Font.fromString("16px sans-serif"),
                textColor: opts.textColor,
                textAlign: "center",
                rich: true,
                wrap: true,
                maxWidth: 300
            });
            this.__loadingPopup.add(this.__messageLabel);

            // Centrar en la pantalla
            const root = qx.core.Init.getApplication().getRoot();
            this.__loadingPopup.placeToElement(root.getContentElement(), true);
            this.__loadingPopup.show();

            // Iniciar animación del spinner
            if (opts.showSpinner) {
                this._startSpinnerAnimation();
            }
        },

        /**
         * Actualiza el mensaje del loading
         * @param message {String} Nuevo mensaje
         */
        updateMessage(message) {
            if (this.__messageLabel) {
                this.__messageLabel.setValue(message);
            }
        },

        /**
         * Oculta el loading
         * @param delay {Number} Delay en milisegundos antes de ocultar (opcional)
         */
        hide(delay) {
            const hideNow = () => {
                if (this.__loadingPopup) {
                    this.__loadingPopup.hide();
                    this.__loadingPopup.destroy();
                    this.__loadingPopup = null;
                    this.__spinner = null;
                    this.__messageLabel = null;
                }
            };

            if (delay && delay > 0) {
                qx.event.Timer.once(hideNow, this, delay);
            } else {
                hideNow();
            }
        },

        /**
         * Muestra loading por un tiempo determinado
         * @param message {String} Mensaje a mostrar
         * @param duration {Number} Duración en milisegundos
         * @param options {Object} Opciones adicionales
         */
        showTimed(message, duration, options) {
            this.show(message, options);
            qx.event.Timer.once(() => {
                this.hide();
            }, this, duration);
        },

        /**
         * Muestra loading de éxito
         * @param message {String} Mensaje de éxito
         * @param duration {Number} Duración en milisegundos (default: 2000)
         */
        showSuccess(message, duration) {
            this.show(message || "¡Operación exitosa!", {
                spinnerColor: "#4CAF50",
                showSpinner: false
            });
            this.hide(duration || 2000);
        },

        /**
         * Muestra loading de error
         * @param message {String} Mensaje de error
         * @param duration {Number} Duración en milisegundos (default: 3000)
         */
        showError(message, duration) {
            this.show(message || "Ha ocurrido un error", {
                spinnerColor: "#f44336",
                showSpinner: false
            });
            this.hide(duration || 3000);
        },

        /**
         * Muestra loading de advertencia
         * @param message {String} Mensaje de advertencia
         * @param duration {Number} Duración en milisegundos (default: 2500)
         */
        showWarning(message, duration) {
            this.show(message || "Advertencia", {
                spinnerColor: "#ff9800",
                showSpinner: false
            });
            this.hide(duration || 2500);
        },

        /**
         * Muestra un loading con progreso
         * @param message {String} Mensaje inicial
         * @param steps {Array} Array de mensajes para cada paso
         * @param stepDelay {Number} Delay entre pasos en ms (default: 1000)
         * @return {Promise} Promise que se resuelve cuando termina
         */
        showProgress(message, steps, stepDelay) {
            return new Promise((resolve) => {
                this.show(message);

                let currentStep = 0;
                const interval = setInterval(() => {
                    if (currentStep < steps.length) {
                        this.updateMessage(steps[currentStep]);
                        currentStep++;
                    } else {
                        clearInterval(interval);
                        this.hide();
                        resolve();
                    }
                }, stepDelay || 1000);
            });
        },

        /**
         * Crea el spinner animado
         * @param color {String} Color del spinner
         * @param size {Number} Tamaño del spinner
         * @return {qx.ui.core.Widget} Widget del spinner
         */
        _createSpinner(color, size) {
            const spinner = new qx.ui.core.Widget();
            spinner.set({
                width: size,
                height: size
            });

            // Crear elemento HTML para el spinner
            spinner.addListenerOnce("appear", () => {
                const element = spinner.getContentElement().getDomElement();
                if (element) {
                    // Agregar el spinner CSS
                    element.innerHTML = `
                        <div class="qx-loading-spinner" style="
                            width: ${size}px;
                            height: ${size}px;
                            border: ${Math.floor(size / 10)}px solid rgba(255, 255, 255, 0.2);
                            border-top: ${Math.floor(size / 10)}px solid ${color};
                            border-radius: 50%;
                            animation: qx-spin 1s linear infinite;
                        "></div>
                    `;

                    // Agregar keyframes si no existen
                    if (!document.getElementById('qx-spinner-styles')) {
                        const style = document.createElement('style');
                        style.id = 'qx-spinner-styles';
                        style.textContent = `
                            @keyframes qx-spin {
                                0% { transform: rotate(0deg); }
                                100% { transform: rotate(360deg); }
                            }
                        `;
                        document.head.appendChild(style);
                    }
                }
            });

            return spinner;
        },

        /**
         * Inicia la animación del spinner
         */
        _startSpinnerAnimation() {
            // La animación ya está manejada por CSS
        },

        /**
         * Verifica si el loading está visible
         * @return {Boolean} true si está visible
         */
        isVisible() {
            return this.__loadingPopup && this.__loadingPopup.isVisible();
        }
    }
});