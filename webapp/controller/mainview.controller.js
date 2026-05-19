sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("sapips.training.odata.controller.mainview", {
        onInit() {
        },
        
        formatProductId: function (sLabel, sID) {
          return sLabel + ": " + sID;
        }
    });
});