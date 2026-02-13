import { Router, Request, Response } from 'express';
import { authMiddleware, driverMiddleware } from '../middleware/auth.js';
import { catchAsync } from '../middleware/errorHandler.js';

const router = Router();

/**
 * POST /api/haydovchi/online
 * Online bo'lish
 */
router.post(
  '/online',
  authMiddleware,
  driverMiddleware,
  catchAsync(async (req: Request, res: Response) => {
    const { latitude, longitude } = req.body;
    const prisma = req.prisma;
    const io = req.io;
    const userId = req.userId;
    const logger = req.logger;

    // Haydovchini topish
    const haydovchi = await prisma.haydovchi.findUnique({
      where: { userId }
    });

    if (!haydovchi) {
      return res.status(404).json({
        success: false,
        xato: 'Haydovchi profili topilmadi'
      });
    }

    // Holati online qilish
    const updated = await prisma.haydovchi.update({
      where: { id: haydovchi.id },
      data: {
        holati: 'ONLINE',
        latitude,
        longitude,
        online_qilgan: new Date(),
        oxirgi_yangilandi: new Date()
      },
      include: {
        user: true,
        avtomobili: true
      }
    });

    logger.info(`Haydovchi online: ${haydovchi.id}`);

    // Socket orqali online xabar
    io.emit('haydovchi_online', {
      haydovchiId: haydovchi.id,
      nomi: updated.user.nomi,
      latitude,
      longitude
    });

    res.json({
      success: true,
      xabar: 'Siz online bo\'ldingiz',
      data: updated
    });
  })
);

/**
 * POST /api/haydovchi/offline
 * Offline bo'lish
 */
router.post(
  '/offline',
  authMiddleware,
  driverMiddleware,
  catchAsync(async (req: Request, res: Response) => {
    const prisma = req.prisma;
    const io = req.io;
    const userId = req.userId;
    const logger = req.logger;

    const haydovchi = await prisma.haydovchi.findUnique({
      where: { userId }
    });

    if (!haydovchi) {
      return res.status(404).json({
        success: false,
        xato: 'Haydovchi profili topilmadi'
      });
    }

    const updated = await prisma.haydovchi.update({
      where: { id: haydovchi.id },
      data: {
        holati: 'OFFLINE'
      }
    });

    logger.info(`Haydovchi offline: ${haydovchi.id}`);

    io.emit('haydovchi_offline', {
      haydovchiId: haydovchi.id
    });

    res.json({
      success: true,
      xabar: 'Siz offline bo\'ldingiz'
    });
  })
);

/**
 * POST /api/haydovchi/location
 * Joylashuvni yangilash (Live tracking)
 */
router.post(
  '/location',
  authMiddleware,
  driverMiddleware,
  catchAsync(async (req: Request, res: Response) => {
    const { latitude, longitude } = req.body;
    const prisma = req.prisma;
    const io = req.io;
    const userId = req.userId;

    if (!latitude || !longitude) {
      return res.status(400).json({
        success: false,
        xato: 'Joylashuv majburiy'
      });
    }

    const haydovchi = await prisma.haydovchi.update({
      where: { userId },
      data: {
        latitude,
        longitude,
        oxirgi_yangilandi: new Date()
      }
    });

    // Socket orqali mijozga yuborish (agar safarda bo'lsa)
    const activeBuyurtma = await prisma.buyurtma.findFirst({
      where: {
        haydovchiId: haydovchi.id,
        holati: {
          in: ['BOSHLANDI']
        }
      }
    });

    if (activeBuyurtma) {
      io.to(`ride_${activeBuyurtma.id}`).emit('haydovchi_joylashuvi', {
        latitude,
        longitude,
        timestamp: new Date()
      });
    }

    res.json({
      success: true,
      xabar: 'Joylashuv yangilandi'
    });
  })
);

/**
 * POST /api/haydovchi/buyurtma/:id/accept
 * Buyurtmani qabul qilish
 */
router.post(
  '/buyurtma/:id/accept',
  authMiddleware,
  driverMiddleware,
  catchAsync(async (req: Request, res: Response) => {
    const { buyurtmaId } = req.body;
    const prisma = req.prisma;
    const io = req.io;
    const userId = req.userId;
    const logger = req.logger;

    const buyurtma = await prisma.buyurtma.findUnique({
      where: { id: req.params.id }
    });

    if (!buyurtma) {
      return res.status(404).json({
        success: false,
        xato: 'Buyurtma topilmadi'
      });
    }

    if (buyurtma.holati !== 'AKTIV_QIDIRdI') {
      return res.status(400).json({
        success: false,
        xato: 'Bu buyurtma allaqachon qabul qilingan'
      });
    }

    // Haydovchini topish
    const haydovchi = await prisma.haydovchi.findUnique({
      where: { userId }
    });

    if (!haydovchi) {
      return res.status(404).json({
        success: false,
        xato: 'Haydovchi profili topilmadi'
      });
    }

    // Buyurtmani yangilash
    const updated = await prisma.buyurtma.update({
      where: { id: req.params.id },
      data: {
        haydovchiId: haydovchi.id,
        holati: 'HAYDOVCHI_TOPILDI'
      },
      include: {
        haydovchi: {
          include: {
            user: true,
            avtomobili: true
          }
        }
      }
    });

    logger.info(`Buyurtma qabul qilindi: ${req.params.id} by ${haydovchi.id}`);

    // Socket orqali mijozga yuborish
    io.to(`ride_${buyurtma.id}`).emit('haydovchi_topildi', {
      haydovchi: {
        nomi: updated.haydovchi?.user.nomi,
        telefon: updated.haydovchi?.user.telefon,
        avtomobil: updated.haydovchi?.avtomobili,
        reyting: updated.haydovchi?.o_rtacha_reyting
      }
    });

    res.json({
      success: true,
      xabar: 'Buyurtma qabul qilindi',
      data: updated
    });
  })
);

/**
 * POST /api/haydovchi/buyurtma/:id/start
 * Safar boshlash
 */
router.post(
  '/buyurtma/:id/start',
  authMiddleware,
  driverMiddleware,
  catchAsync(async (req: Request, res: Response) => {
    const prisma = req.prisma;
    const io = req.io;
    const userId = req.userId;

    const buyurtma = await prisma.buyurtma.findUnique({
      where: { id: req.params.id }
    });

    if (!buyurtma) {
      return res.status(404).json({
        success: false,
        xato: 'Buyurtma topilmadi'
      });
    }

    const updated = await prisma.buyurtma.update({
      where: { id: req.params.id },
      data: {
        holati: 'BOSHLANDI',
        boshlangan: new Date()
      }
    });

    io.to(`ride_${buyurtma.id}`).emit('safar_boshlandi', {
      timestamp: new Date()
    });

    res.json({
      success: true,
      xabar: 'Safar boshlandi',
      data: updated
    });
  })
);

/**
 * POST /api/haydovchi/buyurtma/:id/complete
 * Safar tugashi
 */
router.post(
  '/buyurtma/:id/complete',
  authMiddleware,
  driverMiddleware,
  catchAsync(async (req: Request, res: Response) => {
    const prisma = req.prisma;
    const io = req.io;
    const userId = req.userId;

    const buyurtma = await prisma.buyurtma.findUnique({
      where: { id: req.params.id },
      include: {
        haydovchi: true
      }
    });

    if (!buyurtma) {
      return res.status(404).json({
        success: false,
        xato: 'Buyurtma topilmadi'
      });
    }

    // Daromad qo'shish
    const haydovchi = await prisma.haydovchi.update({
      where: { id: buyurtma.haydovchiId || '' },
      data: {
        umumiy_daromad: {
          increment: buyurtma.narx
        },
        bugungi_daromad: {
          increment: buyurtma.narx
        },
        holati: 'ONLINE' // Yana online
      }
    });

    const updated = await prisma.buyurtma.update({
      where: { id: req.params.id },
      data: {
        holati: 'TUGADI',
        tugagan: new Date(),
        tolandi: true
      }
    });

    io.to(`ride_${buyurtma.id}`).emit('safar_tugadi', {
      narx: buyurtma.narx,
      timestamp: new Date()
    });

    res.json({
      success: true,
      xabar: 'Safar tugadi',
      data: updated
    });
  })
);

/**
 * GET /api/haydovchi/earnings
 * Kunlik daromad
 */
router.get(
  '/earnings',
  authMiddleware,
  driverMiddleware,
  catchAsync(async (req: Request, res: Response) => {
    const prisma = req.prisma;
    const userId = req.userId;

    const haydovchi = await prisma.haydovchi.findUnique({
      where: { userId },
      select: {
        bugungi_daromad: true,
        umumiy_daromad: true,
        buyurtmalar: {
          where: {
            tugagan: {
              gte: new Date(Date.now() - 24 * 60 * 60 * 1000)
            }
          },
          select: {
            narx: true,
            boshlang_manzil: true,
            tugun_manzil: true,
            tugagan: true
          }
        }
      }
    });

    if (!haydovchi) {
      return res.status(404).json({
        success: false,
        xato: 'Haydovchi profili topilmadi'
      });
    }

    res.json({
      success: true,
      data: haydovchi
    });
  })
);

/**
 * GET /api/haydovchi/profile
 * Haydovchi profili
 */
router.get(
  '/profile',
  authMiddleware,
  driverMiddleware,
  catchAsync(async (req: Request, res: Response) => {
    const prisma = req.prisma;
    const userId = req.userId;

    const haydovchi = await prisma.haydovchi.findUnique({
      where: { userId },
      include: {
        user: {
          select: {
            nomi: true,
            telefon: true,
            avatar: true,
            email: true
          }
        },
        avtomobili: true
      }
    });

    if (!haydovchi) {
      return res.status(404).json({
        success: false,
        xato: 'Haydovchi profili topilmadi'
      });
    }

    res.json({
      success: true,
      data: haydovchi
    });
  })
);

export default router;
