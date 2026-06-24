const UserRepository = require("../repositories/user.repository");

/**
 * Service untuk User.
 * Menangani logika bisnis terkait entitas User.
 */
class UserService {
  /**
   * Mengambil semua user.
   * @returns {Promise<Array>}
   */
  static async getAll() {
    return await UserRepository.findAll();
  }

  /**
   * Mengambil user berdasarkan ID.
   * @param {number|string} id - ID User
   * @returns {Promise<Object>}
   * @throws {Error} Jika user tidak ditemukan
   */
  static async getById(id) {
    const user = await UserRepository.findById(id);
    if (!user) {
      throw new Error("User tidak ditemukan");
    }
    return user;
  }

  /**
   * Membuat user baru.
   * @param {Object} data - Data user baru
   * @returns {Promise<Object>}
   */
  static async create(data) {
    return await UserRepository.create(data);
  }

  /**
   * Mengupdate data user.
   * @param {number|string} id - ID User
   * @param {Object} data - Data update
   * @returns {Promise<Object>}
   * @throws {Error} Jika user tidak ditemukan
   */
  static async update(id, data) {
    const user = await UserRepository.update(id, data);
    if (!user) {
      throw new Error("User tidak ditemukan");
    }
    return user;
  }

  /**
   * Menghapus user.
   * @param {number|string} id - ID User
   * @returns {Promise<Object>}
   * @throws {Error} Jika user tidak ditemukan
   */
  static async delete(id) {
    const user = await UserRepository.delete(id);
    if (!user) {
      throw new Error("User tidak ditemukan");
    }
    return user;
  }
}

module.exports = UserService;
