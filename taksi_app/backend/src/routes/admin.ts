import { Router, Request, Response } from 'express';
import { authMiddleware, adminMiddleware } from '../middleware/auth.js';
import { catchAsync } from '../middleware/errorHandler.js';

const router = Router();

/**
 * GET /api/admin/dashboard
 * Admin dashboard statistika
 */
router.get(
  '/dashboard',
  authMiddleware,
  adminMiddleware,
  catchAsync(async (req: Request, res: Response) => {
    const prisma = req.prisma;

    // Bugun
    const bugun_start = new Date();
    bugun_start.setHours(0, 0, 0, 0);

    const bugun_end = new Date();
    bugun_end.setHours(23, 59, 59, 999);

    // Statistika
    const umumiy_haydovchi = await prisma.haydovchi.count();
    const online_haydovchi = await prisma.haydovchi.count({
      where: { holati: 'ONLINE' }
    });

    const umumiy_buyurtma = await prisma.buyurtma.count();
    const bugun_buyurtma = await prisma.buyurtma.count({
      where: {
        chaqirilgan: {
          gte: bugun_start,
          lte: bugun_end
        }
      }
    });

    const bugun_tugagan = await prisma.buyurtma.findMany({
      where: {
        holati: 'TUGADI',
        tugagan: {
          gte: bugun_start,
          lte: bugun_end
        }
      },
      select: { narx: true }
    });

    const bugun_daromad = bugun_tugagan.reduce((sum, r) => sum + r.narx, 0);

    const umumiy_daromad = await prisma.haydovchi.aggregate({
      _sum: {
        umumiy_daromad: true
      }
    });

    res.json({
      success: true,
      data: {
        haydovchilar: {
          umumiy: umumiy_haydovchi,
          online: online_haydovchi,
          offline: umumiy_haydovchi - online_haydovchi
        },
        buyurtmalar: {
          umumiy: umumiy_buyurtma,
          bugun: bugun_buyurtma,
          yakunlangan: await prisma.buyurtma.count({
            where: { holati: 'TUGADI' }
          })
        },
        daromad: {
          bugun: bugun_daromad,
          umumiy: umumiy_daromad._sum.umumiy_daromad || 0
        }
      }
    });
  })
);

/**
 * GET /api/admin/drivers
 * Barcha haydovchilar ro'yxati
 */
router.get(
  '/drivers',
  authMiddleware,
  adminMiddleware,
  catchAsync(async (req: Request, res: Response) => {
    const prisma = req.prisma;
    const limit = parseInt(req.query.limit as string) || 20;
    const offset = parseInt(req.query.offset as string) || 0;

    const haydovchilar = await prisma.haydovchi.findMany({
      include: {
        user: {
          select: {
            nomi: true,
            telefon: true,
            bloklangan: true
          }
        },
        avtomobili: true
      },
      orderBy: {
        yaratilgan: 'desc'
      },
      take: limit,
      skip: offset
    });

    const total = await prisma.haydovchi.count();

    res.json({
      success: true,
      data: haydovchilar,
      pagination: {
        total,
        limit,
        offset,
        pages: Math.ceil(total / limit)
      }
    });
  })
);

/**
 * POST /api/admin/drivers/:id/block
 * Haydovchini bloklash
 */
router.post(
  '/drivers/:id/block',
  authMiddleware,
  adminMiddleware,
  catchAsync(async (req: Request, res: Response) => {
    const { sabab } = req.body;
    const prisma = req.prisma;
    const logger = req.logger;

    const haydovchi = await prisma.haydovchi.findUnique({
      where: { id: req.params.id },
      include: { user: true }
    });

    if (!haydovchi) {
      return res.status(404).json({
        success: false,
        xato: 'Haydovchi topilmadi'
      });
    }

    // User bloklash
    await prisma.user.update({
      where: { id: haydovchi.userId },
      data: { bloklangan: true }
    });

    // Log qilish
    await prisma.adminLog.create({
      data: {
        admin_id: req.userId || '',
        harakat: 'Haydovchini bloklash',
        tafsili: sabab || 'Sabab ko\'rsatilmadi'
      }
    });

    logger.info(`Haydovchi bloklandi: ${haydovchi.id}`);

    res.json({
      success: true,
      xabar: 'Haydovchi bloklandi'
    });
  })
);

/**
 * POST /api/admin/drivers/:id/unblock
 * Haydovchini unblock qilish
 */
router.post(
  '/drivers/:id/unblock',
  authMiddleware,
  adminMiddleware,
  catchAsync(async (req: Request, res: Response) => {
    const prisma = req.prisma;

    const haydovchi = await prisma.haydovchi.findUnique({
      where: { id: req.params.id }
    });

    if (!haydovchi) {
      return res.status(404).json({
        success: false,
        xato: 'Haydovchi topilmadi'
      });
    }

    await prisma.user.update({
      where: { id: haydovchi.userId },
      data: { bloklangan: false }
    });

    res.json({
      success: true,
      xabar: 'Haydovchi unblock qilindi'
    });
  })
);

/**
 * GET /api/admin/earnings
 * Daromad statistikasi
 */
router.get(
  '/earnings',
  authMiddleware,
  adminMiddleware,
  catchAsync(async (req: Request, res: Response) => {
    const prisma = req.prisma;
    const period = req.query.period as string || 'day'; // day, week, month

    let startDate = new Date();
    if (period === 'day') {
      startDate.setHours(0, 0, 0, 0);
    } else if (period === 'week') {
      startDate.setDate(startDate.getDate() - 7);
    } else if (period === 'month') {
      startDate.setMonth(startDate.getMonth() - 1);
    }

    const buyurtmalar = await prisma.buyurtma.findMany({
      where: {
        holati: 'TUGADI',
        tugagan: {
          gte: startDate
        }
      },
      select: {
        narx: true,
        tugagan: true
      },
      orderBy: {
        tugagan: 'desc'
      }
    });

    const total = buyurtmalar.reduce((sum, r) => sum + r.narx, 0);
    const count = buyurtmalar.length;
    const average = count > 0 ? total / count : 0;

    res.json({
      success: true,
      data: {
        period,
        total,
        count,
        average,
        transactions: buyurtmalar
      }
    });
  })
);

/**
 * GET /api/admin/stats
 * Umumiy statistika
 */
router.get(
  '/stats',
  authMiddleware,
  adminMiddleware,
  catchAsync(async (req: Request, res: Response) => {
    const prisma = req.prisma;

    const stats = {
      // Foydalanuvchilar
      total_users: await prisma.user.count(),
      total_drivers: await prisma.haydovchi.count(),

      // Buyurtmalar
      total_rides: await prisma.buyurtma.count(),
      completed_rides: await prisma.buyurtma.count({
        where: { holati: 'TUGADI' }
      }),
      cancelled_rides: await prisma.buyurtma.count({
        where: { holati: 'BEKOR_QILINDI' }
      }),

      // Avtomobillar
      total_cars: await prisma.avtomobil.count(),

      // Reytinglar
      avg_rating: 4.5 // Calculcate from actual
    };

    res.json({
      success: true,
      data: stats
    });
  })
);

/**
 * GET /api/admin/settings
 * Sozlamalar
 */
router.get(
  '/settings',
  authMiddleware,
  adminMiddleware,
  catchAsync(async (req: Request, res: Response) => {
    const prisma = req.prisma;

    const settings = await prisma.sozlamalar.findFirst();

    res.json({
      success: true,
      data: settings
    });
  })
);

/**
 * PUT /api/admin/settings
 * Sozlamalarni yangilash
 */
router.put(
  '/settings',
  authMiddleware,
  adminMiddleware,
  catchAsync(async (req: Request, res: Response) => {
    const {
      boshlang_narx,
      km_narx,
      vaqt_narx,
      kommissiya_foiz,
      max_masofa
    } = req.body;
    const prisma = req.prisma;
    const logger = req.logger;

    const settings = await prisma.sozlamalar.findFirst();

    const updated = await prisma.sozlamalar.update({
      where: { id: settings?.id || '' },
      data: {
        boshlang_narx: boshlang_narx || settings?.boshlang_narx,
        km_narx: km_narx || settings?.km_narx,
        vaqt_narx: vaqt_narx || settings?.vaqt_narx,
        kommissiya_foiz: kommissiya_foiz || settings?.kommissiya_foiz,
        max_masofa: max_masofa || settings?.max_masofa
      }
    });

    logger.info('Admin sozlamalarni yangiladi');

    res.json({
      success: true,
      xabar: 'Sozlamalar yangilandi',
      data: updated
    });
  })
);

export default router;
