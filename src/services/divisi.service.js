const DivisiRepository = require("../repositories/divisi.repository");

/**
 * Service untuk Divisi.
 * Menangani logika bisnis terkait entitas Divisi.
 */
class DivisiService {
  /**
   * Mengambil semua divisi.
   * @returns {Promise<Array>}
   */
  static async getAll() {
    return await DivisiRepository.findAll();
  }

  /**
   * Mengambil divisi berdasarkan ID.
   * @param {number|string} id - ID Divisi
   * @returns {Promise<Object>}
   * @throws {Error} Jika divisi tidak ditemukan
   */
  static async getById(id) {
    const divisi = await DivisiRepository.findById(id);
    if (!divisi) {
      throw new Error("Divisi tidak ditemukan");
    }
    return divisi;
  }

  /**
   * Membuat divisi baru.
   * @param {Object} data - Data divisi baru
   * @returns {Promise<Object>}
   */
  static async create(data) {
    return await DivisiRepository.create(data);
  }

  /**
   * Mengupdate data divisi.
   * @param {number|string} id - ID Divisi
   * @param {Object} data - Data update
   * @returns {Promise<Object>}
   * @throws {Error} Jika divisi tidak ditemukan
   */
  static async update(id, data) {
    const divisi = await DivisiRepository.update(id, data);
    if (!divisi) {
      throw new Error("Divisi tidak ditemukan");
    }
    return divisi;
  }

  /**
   * Menghapus divisi.
   * @param {number|string} id - ID Divisi
   * @returns {Promise<Object>}
   * @throws {Error} Jika divisi tidak ditemukan
   */
  static async delete(id) {
    const divisi = await DivisiRepository.delete(id);
    if (!divisi) {
      throw new Error("Divisi tidak ditemukan");
    }
    return divisi;
  }
}

module.exports = DivisiService;
