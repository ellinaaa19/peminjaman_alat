const express = require("express");
const router = express.Router();
const alatController = require("../controllers/alatController");

const auth = require("../middleware/auth");
const role = require("../middleware/role");

router.get("/", alatController.index);
router.get("/:id", alatController.show);
router.post("/", auth, role("admin"), alatController.store);
router.put("/:id", auth, role("admin"), alatController.update);
router.delete("/:id", auth, role("admin"), alatController.destroy);

module.exports = router;
