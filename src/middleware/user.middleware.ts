import { Request, Response, NextFunction } from 'express';

export const validateUser = (req: Request, res: Response, next: NextFunction) => {
  const { nama } = req.body || {};

  if (!nama) {
    return res.status(400).json({
      success: false,
      message: "Nama wajib diisi",
    });
  }

  if (nama.length < 3) {
    return res.status(400).json({
      success: false,
      message: "Nama minimal 3 karakter",
    });
  }

  const { divisi_id } = req.body || {};
  if (!divisi_id) {
    return res.status(400).json({
      success: false,
      message: "divisi_id wajib diisi",
    });
  }

  next();
};

