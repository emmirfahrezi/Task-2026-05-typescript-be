import db from "../db/models";
import { DivisiData } from "../services/divisi.service";

const { Divisi } = db;

class DivisiRepository {
  static async findAll() {
    return await Divisi.findAll();
  }

  static async findById(id: string | number) {
    return await Divisi.findByPk(id);
  }

  static async create(data: DivisiData) {
    return await Divisi.create(data);
  }

  static async update(id: string | number, data: Partial<DivisiData>) {
    const divisi = await Divisi.findByPk(id);
    if (divisi) {
      return await divisi.update(data);
    }
    return null;
  }

  static async delete(id: string | number) {
    const divisi = await Divisi.findByPk(id);
    if (divisi) {
      return await divisi.destroy();
    }
    return null;
  }
}

export default DivisiRepository;
