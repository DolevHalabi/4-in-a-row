import view from "./view.js";
import controller from "./controller.js";

const newview = view();
const newcontroller = controller(newview);
newcontroller.init()