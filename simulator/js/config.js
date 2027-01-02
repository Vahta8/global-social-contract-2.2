export const CONFIG = {
  totalMonths: 480, // Горизонт 40 лет
  defaultMonth: 180, // Точка старта ползунка (15 лет)

  // Валюты отображения и курсы относительно 1 USD
  currencies: {
    USD: { symbol: "$", rate: 1, labelKey: "curr_usd" },
    POINTS: { symbol: "⚡", rate: 10, labelKey: "curr_points" }, // Баллы контура
    RUB: { symbol: "₽", rate: 95, labelKey: "curr_rub" },
    EUR: { symbol: "€", rate: 0.92, labelKey: "curr_eur" },
    CNY: { symbol: "¥", rate: 7.2, labelKey: "curr_cny" }
  },

  // Системы подсчёта (режимы жёсткости модели)
  calcModes: {
    standard: {
      id: "standard",
      shieldRatio: 0.80,      // Консервативный щит 80%
      ventureRatio: 0.20,     // Венчурный контур 20%
      frictionLoss: 0.05,     // Базовое трение системы
      spaceMultiplier: 2.4    // Космический контур x2.4
    },
    strict: {
      id: "strict",
      shieldRatio: 0.85,
      ventureRatio: 0.15,
      frictionLoss: 0.15,     // Повышенное трение / стресс-экономика
      spaceMultiplier: 1.6
    },
    accelerated: {
      id: "accelerated",
      shieldRatio: 0.70,
      ventureRatio: 0.30,
      frictionLoss: 0.02,     // Низкое трение (вязкое скольжение)
      spaceMultiplier: 3.0
    }
  },

  // Калибровка модулей v2.5 (Норвежский клапан) и v2.6 (Демография 85/15 + минимум зеркал)
  calibrationV26: {
    norwegianInjectionCap: 0.03, // Потолок впрыска «пряников» (3% в год относительно базы КОТ)
    careTrackingSplit: 0.85,     // 85% объективный учёт ухода (КОТ)
    gratitudeQuotaSplit: 0.15,   // 15% волевая квота благодарности
    medianKotBase: 1450,         // Медианный ориентир КОТ для кривой насыщения
    replacementTarget: 2.1       // Целевой порог воспроизводства поколений
  },

  // Базовые параметры регуляторов и потрясений
  events: {
    startupTreats: { startMonth: 1, endMonth: 36, bonusRate: 0.25 },
    injuryStress: { startMonth: 60, endMonth: 84, incomeDrop: 0.60, medCostAdd: 800 },
    globalCrisis: { startMonth: 144, endMonth: 168, marketDrop: 0.35 },
    blackout30d: { triggerMonth: 200, offlineBufferDays: 30 },
    // НОВЫЕ СЦЕНАРИИ (v2.7 — 8 предохранителей)
    shiftWorkStone: { startMonth: 13, endMonth: 72, kotBonus: 1.50, expenseAdd: 250 }, // Вахта 5 лет: +50% к КОТ
    relocationBridge: { triggerMonth: 96, bridgeMonths: 3, rentBoost: 600 },           // Смена страны на 8-м году + 90-дневный шлюз
    piCasinoBet: { triggerMonth: 120, stakeRatio: 0.15, winChance: 0.45, rewardMult: 2.8 } // Ставка 15% венчурного контура
  }
};
