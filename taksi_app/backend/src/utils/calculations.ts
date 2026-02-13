/**
 * Haversine formula orqali masofa hisoblash
 * @param lat1 Boshlang'ich latitude
 * @param lon1 Boshlang'ich longitude
 * @param lat2 Yakuniy latitude
 * @param lon2 Yakuniy longitude
 * @returns Masofa km cinsida
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Yer radiusi km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return Math.round(distance * 100) / 100;
}

/**
 * Radian o'zgarish
 */
function toRad(value: number): number {
  return (value * Math.PI) / 180;
}

/**
 * Taksi narxini hisoblash
 * @param distance Masofa km cinsida
 * @param settings Sozlamalar
 * @returns Narx sum cinsida
 */
export function calculatePrice(
  distance: number,
  settings: any
): number {
  const boshlang = settings?.boshlang_narx || 5000;
  const kmNarx = settings?.km_narx || 1000;

  // Asosiy narx = boshlang narx + km narx * masofa
  const basePrice = boshlang + kmNarx * distance;

  // Kommissiya
  const commission = settings?.kommissiya_foiz || 20;
  const finalPrice = Math.round(basePrice * (1 - commission / 100));

  return Math.max(finalPrice, boshlang); // Minimum boshlang narx
}

/**
 * Taxminiy vaqt hisoblash (daqiqada)
 * Shaharning tezligi taxminan 30-40 km/h
 */
export function estimateTime(distance: number): number {
  const avgSpeed = 35; // km/h
  const timeMinutes = (distance / avgSpeed) * 60;
  return Math.ceil(timeMinutes);
}

/**
 * Haydovchining kunlik daromadini hisoblash
 */
export function calculateDailyEarnings(rides: any[]): number {
  return rides.reduce((sum, ride) => sum + (ride.narx || 0), 0);
}

/**
 * Reyting orqali haydovchini reytinglash
 * Eng yaxshi haydovchilar top 10 ga tushadi
 */
export function rankDrivers(drivers: any[]): any[] {
  return drivers.sort((a, b) => {
    const aScore = a.o_rtacha_reyting || 0;
    const bScore = b.o_rtacha_reyting || 0;
    return bScore - aScore;
  });
}
