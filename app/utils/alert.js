import * as dialogsModule from "ui/dialogs";

export default function alert(message) {
    return dialogsModule.alert({
        title: "Urban Sketch",
        okButtonText: "OK",
        message: message
    });
}