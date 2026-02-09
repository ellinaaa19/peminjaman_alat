const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");
const auth = require("../middleware/auth");
const role = require("../middleware/role");

router.get("/", userController.index);



router.get("/", auth, role("admin"), userController.index);
router.post("/", userController.storeUser);
router.get("/:id", auth, role("admin"), userController.showUser);
router.put("/:id", auth, role("admin"), userController.updateUser);
router.delete("/:id", auth, role("admin"), userController.destroyUser);

module.exports = router;
