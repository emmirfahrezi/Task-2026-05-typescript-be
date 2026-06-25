import db from "../db/models";
import { UserData } from "../services/user.service";

const { User, Divisi } = db;

class UserRepository {
  static async findAll() {
    return await User.findAll({
      include: [{ model: Divisi, as: 'divisi' }]
    });
  }

  static async findById(id: string | number) {
    return await User.findByPk(id, {
      include: [{ model: Divisi, as: 'divisi' }]
    });
  }

  static async create(data: UserData) {
    const user = await User.create(data);
    return await User.findOne({
      where: { id: user.id || user.getDataValue('id') },
      include: [{ model: Divisi, as: 'divisi' }]
    });
  }

  static async update(id: string | number, data: Partial<UserData>) {
    const user = await User.findByPk(id);
    if (!user) return null;
    await user.update(data);
    return await this.findById(id);
  }

  static async delete(id: string | number) {
    const user = await User.findByPk(id);
    if (!user) return null;
    await user.destroy();
    return user;
  }
}

export default UserRepository;
