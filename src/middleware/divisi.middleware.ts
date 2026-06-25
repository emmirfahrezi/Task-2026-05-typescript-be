import { Request, Response, NextFunction } from 'express';

export const validateDivisi = (req: Request, res: Response, next: NextFunction) => {
  const { nama_divisi } = req.body || {};

  if (!nama_divisi) {
    return res.status(400).json({
      success: false,
      message: "Nama Divisi wajib diisi",
    });
  }

  if (nama_divisi.length < 2) {
    return res.status(400).json({
      success: false,
      message: "Nama Divisi minimal 2 karakter",
    });
  }

  next();
};

