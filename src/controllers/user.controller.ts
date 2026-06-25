import { Request, Response } from 'express';
import UserService from '../services/user.service';

/**
 * Controller untuk user.
 */

class UserController {
  /**
   * Mendapatkan semua data user.
   * 
   * Mengembalikan array dari semua user yang ada di database.
   * 
   * @param {import('express').Request} req - Objek Request Express
   * @param {import('express').Response} res - Objek Response Express
   * @returns {Promise<void>}
   */
  static async getAll(req: Request, res: Response) {
    try {
      const users = await UserService.getAll();
      return res.status(200).json({
        success: true,
        data: users,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Mendapatkan detail user berdasarkan ID.
   * 
   * Mengambil informasi user spesifik berdasarkan parameter ID.
   * 
   * @param {import('express').Request} req - Objek Request Express
   * @param {import('express').Response} res - Objek Response Express
   * @returns {Promise<void>}
   */
  static async getById(req: Request, res: Response) {
    try {
      const user = await UserService.getById(req.params.id as string);
      return res.status(200).json({
        success: true,
        data: user,
      });
    } catch (error) {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Membuat user baru.
   * 
   * Menyimpan data user baru ke dalam database setelah divalidasi.
   * 
   * @param {import('express').Request} req - Objek Request Express
   * @param {import('express').Response} res - Objek Response Express
   * @returns {Promise<void>}
   */
  static async create(req: Request, res: Response) {
    try {
      const { nama, divisi_id } = req.body;

      const user = await UserService.create({ nama, divisi_id });

      return res.status(201).json({
        success: true,
        message: "User berhasil ditambahkan",
        data: user,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Mengupdate user berdasarkan ID.
   * 
   * Memperbarui data user spesifik berdasarkan parameter ID
   * setelah memvalidasi input.
   * 
   * @param {import('express').Request} req - Objek Request Express
   * @param {import('express').Response} res - Objek Response Express
   * @returns {Promise<void>}
   */
  static async update(req: Request, res: Response) {
    try {
      const { nama, divisi_id } = req.body;
      const { id } = req.params;

      const user = await UserService.update(id as string, { nama, divisi_id });

      return res.status(200).json({
        success: true,
        message: "User berhasil diupdate",
        data: user,
      });
    } catch (error) {
      const status = error.message === "User tidak ditemukan" ? 404 : 500;
      return res.status(status).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Menghapus user berdasarkan ID.
   * 
   * Menghapus data user spesifik berdasarkan parameter ID.
   * 
   * @param {import('express').Request} req - Objek Request Express
   * @param {import('express').Response} res - Objek Response Express
   * @returns {Promise<void>}
   */
  static async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await UserService.delete(id as string);
      return res.status(200).json({
        success: true,
        message: "User berhasil dihapus",
      });
    } catch (error) {
      const status = error.message === "User tidak ditemukan" ? 404 : 500;
      return res.status(status).json({
        success: false,
        message: error.message,
      });
    }
  }
}

export default UserController;
