import express from 'express';
const router = express.Router();

import UserController from '../controllers/user.controller';
import { validateUser } from "../middleware/user.middleware";

/**
 * Route untuk mendapatkan semua data user.
 * 
 * Mengembalikan array dari semua user yang ada di database.
 */
router.get("/", UserController.getAll);

/**
 * Route untuk membuat user baru.
 * 
 * Menyimpan data user baru ke dalam database setelah
 * memvalidasi input (membutuhkan 'nama').
 */
router.post("/", validateUser, UserController.create);

/**
 * Route untuk mendapatkan detail user.
 * 
 * Mengambil informasi user spesifik berdasarkan parameter ID.
 */
router.get("/:id", UserController.getById);

/**
 * Route untuk mengupdate data user.
 * 
 * Memperbarui data user spesifik berdasarkan parameter ID
 * setelah memvalidasi input.
 */
router.put("/:id", validateUser, UserController.update);

/**
 * Route untuk menghapus user.
 * 
 * Menghapus data user secara permanen dari database
 * berdasarkan parameter ID.
 */
router.delete("/:id", UserController.delete);

export default router;
