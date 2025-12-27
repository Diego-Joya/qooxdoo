qx.Class.define("application.utils.ClassPatch", {
  defer() {
    qx.Class.patch(qx.ui.core.LayoutItem, {
      members: {
        addClass(cls) {
          this.getContentElement().addClass(cls);
        },
        removeClass(cls) {
          this.getContentElement().removeClass(cls);
        },
        toggleClass(cls) {
          this.getContentElement().toggleClass(cls);
        }
      }
    });
  }
});
