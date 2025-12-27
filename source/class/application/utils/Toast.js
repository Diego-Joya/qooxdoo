qx.Class.define("application.utils.Toast", {
  statics: {
    /**
 * Muestra un toast con opciones personalizables
 * @param message {String} Mensaje a mostrar
 * @param durationMs {Number} Duración en milisegundos (default: 3000)
 * @param options {Object} Opciones de personalización
 * @param options.type {String} Tipo: "info", "success", "warning", "error" (default: "info")
 * @param options.backgroundColor {String} Color de fondo personalizado
 * @param options.textColor {String} Color del texto
 * @param options.position {String} Posición: "center", "top", "bottom" (default: "center")
 */
    show(message, durationMs = 3000, options = {}) {
      // Configuración de colores por tipo
      const types = {
        info: {
          backgroundColor: "#333333",
          textColor: "#ffffff",
          borderColor: "#222222"
        },
        success: {
          backgroundColor: "#3fa34d",
          textColor: "#ffffff",
          borderColor: "#2d5016"
        },
        warning: {
          backgroundColor: "#f39c12",
          textColor: "#ffffff",
          borderColor: "#e67e22"
        },
        error: {
          backgroundColor: "#e74c3c",
          textColor: "#ffffff",
          borderColor: "#c0392b"
        }
      };

      // Obtener tipo (default: info)
      const type = options.type || "info";
      const typeConfig = types[type] || types.info;

      // Aplicar configuración (prioridad: options > type > default)
      const bgColor = options.backgroundColor || typeConfig.backgroundColor;
      const txtColor = options.textColor || typeConfig.textColor;
      const borderColor = options.borderColor || typeConfig.borderColor;
      const position = options.position || "center";

      const label = new qx.ui.basic.Label(message).set({
        padding: 10,
        backgroundColor: bgColor,
        textColor: txtColor,
        decorator: new qx.ui.decoration.Decorator().set({
          radius: 8,
          width: 1,
          color: borderColor
        }),
        opacity: 0.9,
        rich: true
      });

      const pop = new qx.ui.popup.Popup(new qx.ui.layout.Grow()).set({
        autoHide: false,
        keepFocus: true
      });
      pop.add(label);

      const root = qx.core.Init.getApplication().getRoot();
      const rootBounds = root.getBounds() || {
        width: root.getWidth(),
        height: root.getHeight()
      };

      // Calcular posición
      let posConfig = {};
      switch (position) {
        case "top":
          posConfig = {
            left: Math.round(rootBounds.width / 2 - 150),
            top: 50
          };
          break;
        case "bottom":
          posConfig = {
            left: Math.round(rootBounds.width / 2 - 150),
            top: rootBounds.height - 100
          };
          break;
        case "center":
        default:
          posConfig = {
            left: Math.round(rootBounds.width / 2 - 150),
            top: Math.round(rootBounds.height / 2 - 25)
          };
          break;
      }

      pop.placeToPoint(posConfig);
      pop.show();

      const timer = new qx.event.Timer(durationMs);
      timer.addListener(
        "interval",
        function () {
          pop.exclude();
          pop.destroy();
          timer.stop();
          timer.dispose();
        },
        this
      );
      timer.start();
    }
  }
});
