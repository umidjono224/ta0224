import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

/**
 * JWT tokenni tekshiradi
 */
export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({
        success: false,
        xato: 'Token topilmadi. Iltimos, kirish qilinng'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.userId = (decoded as any).userId;
    req.userRole = (decoded as any).role;
    
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      xato: 'Token noto\'g\'ri yoki muddati tugagan'
    });
  }
};

/**
 * Faqat haydovchilar uchun
 */
export const driverMiddleware = (req: Request, res: Response, next: NextFunction) => {
  if (req.userRole !== 'HAYDOVCHI') {
    return res.status(403).json({
      success: false,
      xato: 'Faqat haydovchilar kirishga ruxsat'
    });
  }
  next();
};

/**
 * Faqat admin uchun
 */
export const adminMiddleware = (req: Request, res: Response, next: NextFunction) => {
  if (req.userRole !== 'ADMIN') {
    return res.status(403).json({
      success: false,
      xato: 'Faqat admin kirishga ruxsat'
    });
  }
  next();
};
