const { User, Divisi } = require("../db/models");

class UserRepository {
  static async findAll() {
    return await User.findAll({
      include: [{ model: Divisi, as: 'divisi' }]
    });
  }

  static async findById(id) {
    return await User.findByPk(id, {
      include: [{ model: Divisi, as: 'divisi' }]
    });
  }

  static async create(data) {
    const user = await User.create(data);
    return await this.findById(user.id);
  }

  static async update(id, data) {
    const user = await User.findByPk(id);
    if (!user) return null;
    await user.update(data);
    return await this.findById(id);
  }

  static async delete(id) {
    const user = await User.findByPk(id);
    if (!user) return null;
    await user.destroy();
    return user;
  }
}

module.exports = UserRepository;
