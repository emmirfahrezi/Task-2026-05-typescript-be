import express from 'express';
const router = express.Router();

import DivisiController from '../controllers/divisi.controller';
import { validateDivisi } from "../middleware/divisi.middleware";

router.get("/", DivisiController.getAll);
router.post("/", validateDivisi, DivisiController.create);
router.get("/:id", DivisiController.getById);
router.put("/:id", validateDivisi, DivisiController.update);
router.delete("/:id", DivisiController.delete);

export default router;
