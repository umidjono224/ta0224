import { Server } from 'socket.io';
import { PrismaClient } from '@prisma/client';
import { Logger } from 'winston';

/**
 * Socket.io event handlerlari
 */
export default function setupSocketHandlers(
  io: Server,
  prisma: PrismaClient,
  logger: Logger
) {
  const driverNamespace = io.of('/drivers');
  const passengerNamespace = io.of('/passengers');

  /**
   * ==================== HAYDOVCHI EVENTS ====================
   */
  driverNamespace.on('connection', (socket) => {
    logger.info(`Haydovchi ulandi: ${socket.id}`);

    // Haydovchini room ga qo'shish
    socket.on('haydovchi_register', (data) => {
      const { driverId } = data;
      socket.join(`driver_${driverId}`);
      logger.info(`Haydovchi roomga qo'shildi: driver_${driverId}`);
    });

    // Haydovchi online bo'ldi
    socket.on('haydovchi_online', async (data) => {
      const { driverId, latitude, longitude } = data;
      
      try {
        await prisma.haydovchi.update({
          where: { id: driverId },
          data: {
            holati: 'ONLINE',
            latitude,
            longitude
          }
        });

        // Barcha clientlarga broadcast qilish
        io.emit('haydovchi_online_status', {
          driverId,
          status: 'ONLINE'
        });

        logger.info(`Haydovchi online: ${driverId}`);
      } catch (err) {
        logger.error(`Error marking driver online: ${err}`);
      }
    });

    // Haydovchi offline bo'ldi
    socket.on('haydovchi_offline', async (data) => {
      const { driverId } = data;

      try {
        await prisma.haydovchi.update({
          where: { id: driverId },
          data: { holati: 'OFFLINE' }
        });

        io.emit('haydovchi_offline_status', {
          driverId,
          status: 'OFFLINE'
        });

        logger.info(`Haydovchi offline: ${driverId}`);
      } catch (err) {
        logger.error(`Error marking driver offline: ${err}`);
      }
    });

    // Joylashuv yangilash
    socket.on('joylashuv_yangilandi', (data) => {
      const { driverId, latitude, longitude } = data;

      // Aktiv buyurtmaga yuborish
      io.to(`ride_active_${driverId}`).emit('haydovchi_joylashuvi', {
        latitude,
        longitude,
        timestamp: new Date()
      });
    });

    socket.on('disconnect', () => {
      logger.info(`Haydovchi uzildi: ${socket.id}`);
    });
  });

  /**
   * ==================== MIJOZ EVENTS ====================
   */
  passengerNamespace.on('connection', (socket) => {
    logger.info(`Mijoz ulandi: ${socket.id}`);

    // Mijozni room ga qo'shish
    socket.on('mijoz_register', (data) => {
      const { passengerId } = data;
      socket.join(`passenger_${passengerId}`);
      logger.info(`Mijoz roomga qo'shildi: passenger_${passengerId}`);
    });

    // Buyurtma qilish
    socket.on('buyurtma_yaratildi', async (data) => {
      const {
        passengerId,
        boshlang_lat,
        boshlang_lon,
        boshlang_manzil,
        tugun_lat,
        tugun_lon,
        tugun_manzil
      } = data;

      try {
        // Eng yaqin haydovchilarni topish
        const availableDrivers = await prisma.haydovchi.findMany({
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

        // Masofani hisoblash va sortirovka
        const nearestDrivers = availableDrivers
          .map(driver => {
            const distance = Math.sqrt(
              Math.pow(driver.latitude! - boshlang_lat, 2) +
              Math.pow(driver.longitude! - boshlang_lon, 2)
            );
            return { ...driver, distance };
          })
          .filter(d => d.distance <= 10)
          .sort((a, b) => a.distance - b.distance)
          .slice(0, 10);

        // Har bir haydovchiga yangi buyurtma haqida yuborish
        nearestDrivers.forEach(driver => {
          io.to(`driver_${driver.id}`).emit('yangi_buyurtma', {
            rideData: data,
            distanceFromDriver: driver.distance
          });
        });

        socket.emit('buyurtma_jamlandi', {
          driverCount: nearestDrivers.length,
          message: `${nearestDrivers.length} ta haydovchiga jo\'natildi`
        });

        logger.info(`Buyurtma yaratildi: ${passengerId}`);
      } catch (err) {
        logger.error(`Error creating ride: ${err}`);
        socket.emit('xato', { message: 'Buyurtma yaratishda xato' });
      }
    });

    socket.on('disconnect', () => {
      logger.info(`Mijoz uzildi: ${socket.id}`);
    });
  });

  /**
   * ==================== GLOBAL EVENTS ====================
   */

  // Real-time reyting isbotlash
  io.on('connection', (socket) => {
    socket.on('reyting_berish', async (data) => {
      const { haydovchiId, ball, sharh } = data;

      try {
        const rating = await prisma.reyting.create({
          data: {
            haydovchiId,
            ball,
            sharh
          }
        });

        // Haydovchining o'rtacha reyting qayta hisoblash
        const ratings = await prisma.reyting.findMany({
          where: { haydovchiId }
        });

        const avgRating = ratings.reduce((sum, r) => sum + r.ball, 0) / ratings.length;

        await prisma.haydovchi.update({
          where: { id: haydovchiId },
          data: {
            o_rtacha_reyting: avgRating,
            reyting_soni: ratings.length
          }
        });

        io.emit('reyting_yangilandi', {
          haydovchiId,
          newAverage: avgRating,
          totalRatings: ratings.length
        });

        logger.info(`Reyting: ${haydovchiId} - ${ball} ball`);
      } catch (err) {
        logger.error(`Error rating driver: ${err}`);
      }
    });
  });
}
