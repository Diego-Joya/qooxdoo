
qx.Theme.define("application.theme.Appearance", {
  extend: qx.theme.indigo.Appearance,
  appearances: {
    // VENTANA PRINCIPAL
    "window": {
      style(states) {
        return {
          decorator: "window-custom",
          backgroundColor: "#f0f4f1"  // Gris verdoso muy claro
        };
      }
    },

    // GROUPBOX (Contenedores de secciones)
    "groupbox": {
      style(states) {
        return {
          decorator: "groupbox-custom",
          padding: 20,
          backgroundColor: "#ffffff",  // Blanco puro para contraste
          margin: 10
        };
      }
    },

    // TÍTULO DEL GROUPBOX
    "groupbox/legend": {
      style(states) {
        return {
          font: "bold",
          textColor: "#2d5016",  // Verde oscuro profesional
          paddingLeft: 5
        };
      }
    },

    // CAMPOS DE TEXTO
    "textfield": {
      style(states) {
        return {
          decorator: states.focused ? "textfield-focused" : "textfield-normal",
          padding: [8, 12],
          textColor: "#2c3e50",  // Gris oscuro para texto
          backgroundColor: states.disabled ? "#f5f5f5" : "#ffffff"
        };
      }
    },

    // BOTONES
    "button": {
      style(states) {
        return {
          decorator: "button-custom",
          padding: [10, 24],
          font: "bold",
          textColor: "#ffffff",
          backgroundColor: states.disabled ? "#95a5a6" :
            states.pressed ? "#27ae60" :
              states.hovered ? "#52c41a" :
                "#3fa34d",  // Verde corporativo
          cursor: states.disabled ? "not-allowed" : "pointer"
        };
      }
    },

    // LABELS
    "label": {
      style(states) {
        return {
          textColor: "#34495e",  // Gris azulado oscuro
          font: "default"
        };
      }
    },

    // COMPOSITES (Contenedores transparentes)
    "composite": {
      style(states) {
        return {
          decorator: null,
          backgroundColor: null
        };
      }
    },

    // POPUP (para el calendario)
    "popup": {
      style(states) {
        return {
          decorator: "popup-custom",
          backgroundColor: "#ffffff",
          padding: 10
        };
      }
    },

    // SELECTBOX
    "selectbox": {
      style(states) {
        return {
          decorator: states.focused ? "textfield-focused" : "textfield-normal",
          padding: [6, 10],
          backgroundColor: "#ffffff"
        };
      }
    },
    "danger-button": {
      style(states) {
        return {
          decorator: "button-custom",
          padding: [10, 24],
          font: "bold",
          textColor: "#ffffff",
          backgroundColor: states.disabled ? "#95a5a6" :
            states.pressed ? "#c0392b" :
              states.hovered ? "#e74c3c" :
                "#e74c3c",  // Rojo para peligro
          cursor: states.disabled ? "not-allowed" : "pointer"
        };
      }
    }
  }
});