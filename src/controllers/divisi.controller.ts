import { Request, Response } from 'express';
import DivisiService from '../services/divisi.service';

/**
 * Controller untuk Divisi.
 */
class DivisiController {
  /**
   * Mendapatkan semua data divisi.
   * 
   * Mengembalikan array dari semua divisi yang ada di database.
   * 
   * @param {import('express').Request} req - Objek Request Express
   * @param {import('express').Response} res - Objek Response Express
   * @returns {Promise<void>}
   */
  static async getAll(req: Request, res: Response) {
    try {
      const divisis = await DivisiService.getAll();
      return res.status(200).json({
        success: true,
        data: divisis,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Mendapatkan detail divisi berdasarkan ID.
   * 
   * Mengambil informasi divisi spesifik berdasarkan parameter ID.
   * 
   * @param {import('express').Request} req - Objek Request Express
   * @param {import('express').Response} res - Objek Response Express
   * @returns {Promise<void>}
   */
  static async getById(req: Request, res: Response) {
    try {
      const divisi = await DivisiService.getById(req.params.id as string);
      return res.status(200).json({
        success: true,
        data: divisi,
      });
    } catch (error) {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Membuat divisi baru.
   * 
   * Menyimpan data divisi baru ke dalam database.
   * 
   * @param {import('express').Request} req - Objek Request Express
   * @param {import('express').Response} res - Objek Response Express
   * @returns {Promise<void>}
   */
  static async create(req: Request, res: Response) {
    try {
      const { nama_divisi } = req.body;
      const divisi = await DivisiService.create({ nama_divisi });

      return res.status(201).json({
        success: true,
        message: "Divisi berhasil ditambahkan",
        data: divisi,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Mengupdate divisi berdasarkan ID.
   * 
   * Memperbarui data divisi spesifik berdasarkan parameter ID.
   * 
   * @param {import('express').Request} req - Objek Request Express
   * @param {import('express').Response} res - Objek Response Express
   * @returns {Promise<void>}
   */
  static async update(req: Request, res: Response) {
    try {
      const { nama_divisi } = req.body;
      const { id } = req.params;

      const divisi = await DivisiService.update(id as string, { nama_divisi });

      return res.status(200).json({
        success: true,
        message: "Divisi berhasil diupdate",
        data: divisi,
      });
    } catch (error) {
      const status = error.message === "Divisi tidak ditemukan" ? 404 : 500;
      return res.status(status).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Menghapus divisi berdasarkan ID.
   * 
   * Menghapus data divisi secara permanen berdasarkan parameter ID.
   * 
   * @param {import('express').Request} req - Objek Request Express
   * @param {import('express').Response} res - Objek Response Express
   * @returns {Promise<void>}
   */
  static async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await DivisiService.delete(id as string);
      return res.status(200).json({
        success: true,
        message: "Divisi berhasil dihapus",
      });
    } catch (error) {
      const status = error.message === "Divisi tidak ditemukan" ? 404 : 500;
      return res.status(status).json({
        success: false,
        message: error.message,
      });
    }
  }
}

export default DivisiController;
