const express = require("express");
const router = express.Router();

const DivisiController = require("../controllers/divisi.controller");
const { validateDivisi } = require("../middleware/divisi.middleware");

router.get("/", DivisiController.getAll);
router.post("/", validateDivisi, DivisiController.create);
router.get("/:id", DivisiController.getById);
router.put("/:id", validateDivisi, DivisiController.update);
router.delete("/:id", DivisiController.delete);

module.exports = router;
