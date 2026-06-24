const { Divisi } = require("../db/models");

class DivisiRepository {
  static async findAll() {
    return await Divisi.findAll();
  }

  static async findById(id) {
    return await Divisi.findByPk(id);
  }

  static async create(data) {
    return await Divisi.create(data);
  }

  static async update(id, data) {
    const divisi = await Divisi.findByPk(id);
    if (divisi) {
      return await divisi.update(data);
    }
    return null;
  }

  static async delete(id) {
    const divisi = await Divisi.findByPk(id);
    if (divisi) {
      return await divisi.destroy();
    }
    return null;
  }
}

module.exports = DivisiRepository;
