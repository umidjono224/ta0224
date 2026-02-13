import { Router, Request, Response } from 'express';
import { catchAsync } from '../middleware/errorHandler.js';

const router = Router();

/**
 * POST /api/sms/send-offline-request
 * Offline rejimda SMS orqali buyurtma yaratish
 * 
 * SMS format:
 * TAKSI BOSHLANG_LAT BOSHLANG_LON TUGUN_LAT TUGUN_LON MANZIL
 * Masalan:
 * TAKSI 41.2775 69.2797 41.3154 69.2864 Chorsu-Komsomol uchun
 */
router.post(
  '/send-offline-request',
  catchAsync(async (req: Request, res: Response) => {
    const {
      telefon,
      xabar
    } = req.body;

    const prisma = req.prisma;
    const logger = req.logger;

    // SMS ni tahlil qilish
    // Format: TAKSI lat lon lat lon manzil
    const parts = xabar.split(' ');

    if (parts[0] !== 'TAKSI' || parts.length < 6) {
      return res.status(400).json({
        success: false,
        xato: 'SMS formati noto\'g\'ri. Format: TAKSI LAT LON LAT LON MANZIL'
      });
    }

    const boshlang_lat = parseFloat(parts[1]);
    const boshlang_lon = parseFloat(parts[2]);
    const tugun_lat = parseFloat(parts[3]);
    const tugun_lon = parseFloat(parts[4]);
    const manzil = parts.slice(5).join(' ');

    // Validatsiya
    if (!boshlang_lat || !boshlang_lon || !tugun_lat || !tugun_lon) {
      return res.status(400).json({
        success: false,
        xato: 'Koordinatalar noto\'g\'ri'
      });
    }

    // Foydalanuvchini topish
    let user = await prisma.user.findUnique({
      where: { telefon }
    });

    // Agar yo'q bo'lsa, yangi foydalanuvchi yaratish (offline registratsiya)
    if (!user) {
      user = await prisma.user.create({
        data: {
          nomi: `Foydalanuvchi_${telefon}`,
          telefon,
          password: 'sms_offline_mode',
          rol: 'MIJOZ'
        }
      });
    }

    // Buyurtma yaratish
    const buyurtma = await prisma.buyurtma.create({
      data: {
        mijozId: user.id,
        boshlang_lat,
        boshlang_lon,
        boshlang_manzil: manzil,
        tugun_lat,
        tugun_lon,
        tugun_manzil: manzil,
        masofa_km: 0, // Hisoblash kerak
        vaqt_minut: 15, // Taxminiy
        narx: 15000, // Standart narx
        holati: 'AKTIV_QIDIRdI'
      }
    });

    // SMS tarixiga yozish
    await prisma.smsLog.create({
      data: {
        telefon,
        xabar: `Buyurtma yaratildi: ${buyurtma.id}`,
        yuborildi: false
      }
    });

    logger.info(`Offline SMS buyurtma yaratildi: ${buyurtma.id}`);

    res.status(201).json({
      success: true,
      xabar: 'Buyurtma SMS orqali qabul qilindi',
      data: {
        buyurtmaId: buyurtma.id,
        telefon,
        sms_response: `TAKSI: Sizning buyurtmangiz qabul qilindi. ID: ${buyurtma.id.substring(0, 6)}`
      }
    });
  })
);

/**
 * GET /api/sms/status/:phoneNumber
 * Buyurtma statusini SMS orqali tekshirish
 */
router.get(
  '/status/:phoneNumber',
  catchAsync(async (req: Request, res: Response) => {
    const { phoneNumber } = req.params;
    const prisma = req.prisma;

    const user = await prisma.user.findUnique({
      where: { telefon: phoneNumber },
      include: {
        buyurtmalar: {
          orderBy: {
            chaqirilgan: 'desc'
          },
          take: 1
        }
      }
    });

    if (!user || user.buyurtmalar.length === 0) {
      return res.status(404).json({
        success: false,
        xato: 'Buyurtma topilmadi'
      });
    }

    const latestRide = user.buyurtmalar[0];

    res.json({
      success: true,
      data: {
        buyurtmaId: latestRide.id,
        holati: latestRide.holati,
        narx: latestRide.narx,
        masofa: latestRide.masofa_km
      }
    });
  })
);

/**
 * POST /api/sms/logs
 * SMS tarixini ko'rish
 */
router.get(
  '/logs',
  catchAsync(async (req: Request, res: Response) => {
    const prisma = req.prisma;
    const limit = parseInt(req.query.limit as string) || 50;

    const logs = await prisma.smsLog.findMany({
      orderBy: {
        yaratilgan: 'desc'
      },
      take: limit
    });

    res.json({
      success: true,
      data: logs
    });
  })
);

export default router;
