import { Router, Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { authMiddleware } from '../middleware/auth.js';
import { catchAsync } from '../middleware/errorHandler.js';

const router = Router();

/**
 * POST /api/auth/register
 * Foydalanuvchini ro'yxatdan o'tkazish (Mijoz)
 */
router.post(
  '/register',
  catchAsync(async (req: Request, res: Response) => {
    const { nomi, telefon, password, rol } = req.body;
    const prisma = req.prisma;
    const logger = req.logger;

    // Validatsiya
    if (!nomi || !telefon || !password) {
      return res.status(400).json({
        success: false,
        xato: 'Ism, telefon va parol majburiy'
      });
    }

    // Telefon formati tekshiring (Uzbek: +998XXXXXXXXX)
    if (!telefon.match(/^\+998\d{9}$/)) {
      return res.status(400).json({
        success: false,
        xato: 'Telefon raqami noto\'g\'ri. Format: +998XXXXXXXXX'
      });
    }

    // Parol uzunligi
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        xato: 'Parol kamida 6 belgidan iborat bo\'lishi kerak'
      });
    }

    // Allaqachon mavjudmi
    const existing = await prisma.user.findUnique({
      where: { telefon }
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        xato: 'Bu telefon raqami allaqachon ro\'yxatdan o\'tgan'
      });
    }

    // Parolni xesh qilish
    const hashedPassword = await bcrypt.hash(password, 10);

    // Foydalanuvchini yaratish
    const user = await prisma.user.create({
      data: {
        nomi,
        telefon,
        password: hashedPassword,
        rol: rol || 'MIJOZ'
      },
      select: {
        id: true,
        nomi: true,
        telefon: true,
        rol: true,
        yaratilgan: true
      }
    });

    logger.info(`Yangi foydalanuvchi ro'yxatdan o'tdi: ${user.id}`);

    res.status(201).json({
      success: true,
      xabar: 'Ro\'yxatdan o\'tish muvaffaqiyatli',
      data: user
    });
  })
);

/**
 * POST /api/auth/login
 * Foydalanuvchini kiritish
 */
router.post(
  '/login',
  catchAsync(async (req: Request, res: Response) => {
    const { telefon, password } = req.body;
    const prisma = req.prisma;
    const logger = req.logger;

    // Validatsiya
    if (!telefon || !password) {
      return res.status(400).json({
        success: false,
        xato: 'Telefon va parol majburiy'
      });
    }

    // Foydalanuvchini qidirish
    const user = await prisma.user.findUnique({
      where: { telefon },
      include: {
        haydovchi: true
      }
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        xato: 'Telefon raqami yoki parol noto\'g\'ri'
      });
    }

    // Parolni tekshirish
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        xato: 'Telefon raqami yoki parol noto\'g\'ri'
      });
    }

    // Bloklangan foydalanuvchi
    if (user.bloklangan) {
      return res.status(403).json({
        success: false,
        xato: 'Sizning akkauntingiz bloklangan'
      });
    }

    // JWT token yaratish
    const token = jwt.sign(
      {
        userId: user.id,
        role: user.rol,
        telefon: user.telefon
      },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    logger.info(`Foydalanuvchi kirdi: ${user.id}`);

    res.json({
      success: true,
      xabar: 'Kirish muvaffaqiyatli',
      token,
      user: {
        id: user.id,
        nomi: user.nomi,
        telefon: user.telefon,
        rol: user.rol,
        haydovchi: user.haydovchi
      }
    });
  })
);

/**
 * POST /api/auth/register-driver
 * Haydovchini ro'yxatdan o'tkazish
 */
router.post(
  '/register-driver',
  catchAsync(async (req: Request, res: Response) => {
    const {
      nomi,
      telefon,
      password,
      pasport_raqami,
      guvohnoma_raqami,
      guvohnoma_muddati,
      marka,
      modeli,
      yili,
      rangi,
      raqami
    } = req.body;

    const prisma = req.prisma;
    const logger = req.logger;

    // Validatsiya
    if (!nomi || !telefon || !password || !pasport_raqami || !guvohnoma_raqami) {
      return res.status(400).json({
        success: false,
        xato: 'Barcha majburiy maydonlarni to\'ldiring'
      });
    }

    // Allaqachon mavjudmi
    const existing = await prisma.user.findUnique({
      where: { telefon }
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        xato: 'Bu telefon raqami allaqachon ro\'yxatdan o\'tgan'
      });
    }

    // Parolni xesh qilish
    const hashedPassword = await bcrypt.hash(password, 10);

    // Transaction orqali yaratish
    const user = await prisma.user.create({
      data: {
        nomi,
        telefon,
        password: hashedPassword,
        rol: 'HAYDOVCHI',
        haydovchi: {
          create: {
            pasport_raqami,
            guvohnoma_raqami,
            guvohnoma_muddati: new Date(guvohnoma_muddati),
            avtomobili: {
              create: {
                marka,
                modeli,
                yili,
                rangi,
                raqami
              }
            }
          }
        }
      },
      include: {
        haydovchi: {
          include: {
            avtomobili: true
          }
        }
      }
    });

    logger.info(`Yangi haydovchi ro'yxatdan o'tdi: ${user.id}`);

    res.status(201).json({
      success: true,
      xabar: 'Haydovchi ro\'yxatdan o\'tish muvaffaqiyatli',
      data: user
    });
  })
);

/**
 * POST /api/auth/logout
 * Chiqish
 */
router.post(
  '/logout',
  authMiddleware,
  catchAsync(async (req: Request, res: Response) => {
    // Token invalidate qilish (client tarafida)
    res.json({
      success: true,
      xabar: 'Chiqish muvaffaqiyatli'
    });
  })
);

/**
 * GET /api/auth/me
 * Hozirgi foydalanuvchining ma'lumotlari
 */
router.get(
  '/me',
  authMiddleware,
  catchAsync(async (req: Request, res: Response) => {
    const prisma = req.prisma;
    const userId = req.userId;

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        nomi: true,
        telefon: true,
        email: true,
        rol: true,
        avatar: true,
        haydovchi: {
          select: {
            id: true,
            holati: true,
            umumiy_daromad: true,
            bugungi_daromad: true,
            o_rtacha_reyting: true,
            avtomobili: true
          }
        }
      }
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        xato: 'Foydalanuvchi topilmadi'
      });
    }

    res.json({
      success: true,
      data: user
    });
  })
);

export default router;
