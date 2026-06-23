"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const menuController_1 = require("../controllers/menuController");
const auth_1 = require("../middleware/auth");
const router = express_1.default.Router();
router.get("/", menuController_1.getMenu);
router.get("/seed", menuController_1.seedMenu);
router.post("/", auth_1.protect, auth_1.adminOnly, menuController_1.addMenuItem);
router.put("/:id", auth_1.protect, auth_1.adminOnly, menuController_1.updateMenuItem);
router.delete("/:id", auth_1.protect, auth_1.adminOnly, menuController_1.deleteMenuItem);
exports.default = router;
