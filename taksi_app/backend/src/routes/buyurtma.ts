import { Router, Request, Response } from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { catchAsync } from '../middleware/errorHandler.js';
import { calculateDistance, calculatePrice } from '../utils/calculations.js';

const router = Router();

/**
 * POST /api/buyurtma
 * Yangi buyurtma yaratish
 */
router.post(
  '/',
  authMiddleware,
  catchAsync(async (req: Request, res: Response) => {
    const {
      boshlang_lat,
      boshlang_lon,
      boshlang_manzil,
      tugun_lat,
      tugun_lon,
      tugun_manzil,
      shahar
    } = req.body;

    const prisma = req.prisma;
    const io = req.io;
    const logger = req.logger;
    const userId = req.userId;

    // Validatsiya
    if (!boshlang_lat || !boshlang_lon || !tugun_lat || !tugun_lon) {
      return res.status(400).json({
        success: false,
        xato: 'Koordinatalar majburiy'
      });
    }

    // Masofa hisoblash
    const masofa_km = calculateDistance(
      boshlang_lat,
      boshlang_lon,
      tugun_lat,
      tugun_lon
    );

    // Narx hisoblash
    const sozlamalar = await prisma.sozlamalar.findFirst();
    const narx = calculatePrice(masofa_km, sozlamalar);

    // Taxminiy vaqt (4 km/min deb hisoblash)
    const vaqt_minut = Math.ceil(masofa_km / 0.4);

    // Buyurtma yaratish
    const buyurtma = await prisma.buyurtma.create({
      data: {
        mijozId: userId,
        boshlang_lat,
        boshlang_lon,
        boshlang_manzil,
        tugun_lat,
        tugun_lon,
        tugun_manzil,
        masofa_km,
        vaqt_minut,
        narx,
        sharhlar: shahar ? {
          create: { shahar }
        } : undefined
      },
      include: {
        sharhlar: true
      }
    });

    logger.info(`Yangi buyurtma yaratildi: ${buyurtma.id}`);

    // Socket.io orqali eng yaqin haydovchilarga yuborish
    const yaqinHaydovchilar = await prisma.haydovchi.findMany({
      where: {
        holati: 'ONLINE',
        user: {
          bloklangan: false
        }
      },
      include: {
        user: true
      }
    });

    // Har bir haydovchiga masofa hisoblash va sortirovka
    const reyting_data = yaqinHaydovchilar
      .map(h => ({
        ...h,
        masofa: h.latitude && h.longitude 
          ? calculateDistance(
              boshlang_lat,
              boshlang_lon,
              h.latitude,
              h.longitude
            )
          : Infinity
      }))
      .filter(h => h.masofa <= 10) // 10 km ichida
      .sort((a, b) => a.masofa - b.masofa)
      .slice(0, 10); // Top 10

    // Socket orqali buyurtmani yuborish
    reyting_data.forEach(haydovchi => {
      io.to(`driver_${haydovchi.id}`).emit('yangi_buyurtma', {
        id: buyurtma.id,
        mijoz: {
          nomi: null, // Privacy uchun
          reyting: null
        },
        boshlang_manzil,
        tugun_manzil,
        masofa_km,
        narx,
        vaqt_minut,
        sizgacha_masofa: reyting_data.find(h => h.id === haydovchi.id)?.masofa || 0
      });
    });

    res.status(201).json({
      success: true,
      xabar: 'Buyurtma yaratildi',
      data: buyurtma
    });
  })
);

/**
 * GET /api/buyurtma/:id
 * Buyurtmaning tafsilotlari
 */
router.get(
  '/:id',
  authMiddleware,
  catchAsync(async (req: Request, res: Response) => {
    const prisma = req.prisma;
    const userId = req.userId;

    const buyurtma = await prisma.buyurtma.findUnique({
      where: { id: req.params.id },
      include: {
        mijoz: {
          select: {
            id: true,
            nomi: true,
            telefon: true,
            avatar: true
          }
        },
        haydovchi: {
          select: {
            id: true,
            user: {
              select: {
                nomi: true,
                telefon: true,
                avatar: true
              }
            },
            latitude: true,
            longitude: true,
            avtomobili: true,
            o_rtacha_reyting: true
          }
        },
        sharhlar: true
      }
    });

    if (!buyurtma) {
      return res.status(404).json({
        success: false,
        xato: 'Buyurtma topilmadi'
      });
    }

    // Ruxsat tekshirish
    if (buyurtma.mijozId !== userId && buyurtma.haydovchiId !== userId) {
      return res.status(403).json({
        success: false,
        xato: 'Sizga bu buyurtmani ko\'rish ruxsati yo\'q'
      });
    }

    res.json({
      success: true,
      data: buyurtma
    });
  })
);

/**
 * GET /api/buyurtma
 * Buyurtma tarixi
 */
router.get(
  '/',
  authMiddleware,
  catchAsync(async (req: Request, res: Response) => {
    const prisma = req.prisma;
    const userId = req.userId;
    const limit = parseInt(req.query.limit as string) || 20;
    const offset = parseInt(req.query.offset as string) || 0;

    const buyurtmalar = await prisma.buyurtma.findMany({
      where: {
        OR: [
          { mijozId: userId },
          { haydovchiId: userId }
        ]
      },
      include: {
        haydovchi: {
          select: {
            user: {
              select: {
                nomi: true
              }
            }
          }
        }
      },
      orderBy: {
        chaqirilgan: 'desc'
      },
      take: limit,
      skip: offset
    });

    const total = await prisma.buyurtma.count({
      where: {
        OR: [
          { mijozId: userId },
          { haydovchiId: userId }
        ]
      }
    });

    res.json({
      success: true,
      data: buyurtmalar,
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
 * POST /api/buyurtma/:id/cancel
 * Buyurtmani bekor qilish
 */
router.post(
  '/:id/cancel',
  authMiddleware,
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

    if (buyurtma.mijozId !== userId) {
      return res.status(403).json({
        success: false,
        xato: 'Siz bu buyurtmani bekor qila olmaysiz'
      });
    }

    if (buyurtma.holati !== 'AKTIV_QIDIRdI' && buyurtma.holati !== 'HAYDOVCHI_TOPILDI') {
      return res.status(400).json({
        success: false,
        xato: 'Bu buyurtmani bekor qila olmaysiz'
      });
    }

    const updated = await prisma.buyurtma.update({
      where: { id: req.params.id },
      data: {
        holati: 'BEKOR_QILINDI'
      }
    });

    // Socket orqali haydovchiga xabar
    if (buyurtma.haydovchiId) {
      io.to(`driver_${buyurtma.haydovchiId}`).emit('buyurtma_bekor_qilindi', {
        buyurtmaId: buyurtma.id
      });
    }

    res.json({
      success: true,
      xabar: 'Buyurtma bekor qilindi',
      data: updated
    });
  })
);

/**
 * GET /api/buyurtma/:id/directions
 * Google Maps uchun yo'nalishlar
 */
router.get(
  '/:id/directions',
  authMiddleware,
  catchAsync(async (req: Request, res: Response) => {
    const prisma = req.prisma;

    const buyurtma = await prisma.buyurtma.findUnique({
      where: { id: req.params.id }
    });

    if (!buyurtma) {
      return res.status(404).json({
        success: false,
        xato: 'Buyurtma topilmadi'
      });
    }

    // Yandex Maps API chaqirish
    // Bu yerda real API chaqiruvi bo'lishi kerak
    res.json({
      success: true,
      data: {
        start: {
          lat: buyurtma.boshlang_lat,
          lng: buyurtma.boshlang_lon
        },
        end: {
          lat: buyurtma.tugun_lat,
          lng: buyurtma.tugun_lon
        },
        distance: buyurtma.masofa_km,
        duration: buyurtma.vaqt_minut
      }
    });
  })
);

export default router;
