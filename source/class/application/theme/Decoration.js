
qx.Theme.define("application.theme.Decoration", {
  extend: qx.theme.indigo.Decoration,
  
  decorations: {
    // VENTANA
    "window-custom": {
      style: {
        width: 1,
        color: "#d4e8d4",  // Borde verde muy claro
        radius: 12,
        shadowLength: 6,
        shadowBlurRadius: 20,
        shadowColor: "rgba(45, 80, 22, 0.12)"  // Sombra verde suave
      }
    },

    // GROUPBOX
    "groupbox-custom": {
      style: {
        width: 2,
        color: "#a8d5a3",  // Verde pastel para el borde
        radius: 10,
        shadowLength: 2,
        shadowBlurRadius: 10,
        shadowColor: "rgba(63, 163, 77, 0.08)"
      }
    },

    // CAMPO DE TEXTO NORMAL
    "textfield-normal": {
      style: {
        width: 1,
        color: "#d1e7dd",  // Verde muy claro
        radius: 6,
        backgroundColor: "#ffffff"
      }
    },

    // CAMPO DE TEXTO CON FOCO
    "textfield-focused": {
      style: {
        width: 2,
        color: "#52c41a",  // Verde vibrante al hacer focus
        radius: 6,
        backgroundColor: "#ffffff",
        shadowLength: 0,
        shadowBlurRadius: 6,
        shadowColor: "rgba(82, 196, 26, 0.25)"
      }
    },

    // BOTÓN
    "button-custom": {
      style: {
        radius: 6,
        width: 0,
        shadowLength: 2,
        shadowBlurRadius: 6,
        shadowColor: "rgba(63, 163, 77, 0.3)"
      }
    },

    // POPUP
    "popup-custom": {
      style: {
        width: 1,
        color: "#d1e7dd",
        radius: 8,
        shadowLength: 4,
        shadowBlurRadius: 16,
        shadowColor: "rgba(0, 0, 0, 0.15)"
      }
    },
    

  }
});
