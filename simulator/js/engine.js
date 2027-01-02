import { CONFIG } from './config.js';

export function runSimulation(state) {
  const {
    members = [],
    calcModeId = 'standard',
    toggles = {
      startupTreats: true,
      spaceContour: true,
      floatingPension: true,
      stressInjury: false,
      stressCrisis: false,
      stressBlackout: false,
      shiftWorkStone: false,
      relocationBridge: false,
      piCasinoBet: false
    },
    selectedMonth = 180
  } = state;

  const mode = CONFIG.calcModes[calcModeId] || CONFIG.calcModes.standard;
  const cal = CONFIG.calibrationV26;
  const wisdomThreshold = toggles.floatingPension ? 75 : 60;

  // Подсчёт количества детей в контуре для демографического ПИД-реостата
  const totalChildrenCount = members.filter(
    p => p.profileId === 'regular_child' || p.profileId === 'special_child'
  ).length;

  const history = [];
  let totalVessel = 0;
  let totalReversePool = 0;

  for (let m = 1; m <= CONFIG.totalMonths; m++) {
    const year = m / 12;
    let grossIncome = 0;
    let kotPhysicalOutput = 0; // Индекс реального сектора (КОТ) для норвежского клапана 3%
    let baseExpenses = 350;    // Базовая коммуналка/жильё на семью
    let monthlyReverse = 0;
    let offlineBuffer = 0;
    let adultChildIndex = 0;

    // Рост технологической ренты ИИ и автоматизации
    const techRentBoost = 1 + (year * 0.024);

    members.forEach(person => {
      const currentAge = person.age + year;
      const role = person.profileId;

      if (role === 'worker_kot') {
        const inc = (currentAge < wisdomThreshold ? 1450 * 1.5 : 1200) * techRentBoost;
        grossIncome += inc;
        kotPhysicalOutput += inc;
        baseExpenses += 480;
        offlineBuffer += 650;
      } else if (role === 'single_breadwinner') {
        const inc = (currentAge < wisdomThreshold ? 1550 * 1.8 : 1300) * techRentBoost;
        grossIncome += inc;
        kotPhysicalOutput += inc;
        baseExpenses += 520;
        offlineBuffer += 700;
      } else if (role === 'disabled_parent') {
        // Принцип «минимума зеркал»: автономная опора без бюрократических потерь
        grossIncome += 1650 * techRentBoost;
        baseExpenses += 620;
        offlineBuffer += 850;
      } else if (role === 'maternity_mom') {
        const inc = (currentAge < wisdomThreshold ? 1300 * 1.4 : 1150) * techRentBoost;
        grossIncome += inc;
        kotPhysicalOutput += inc * 0.85; // Вклад в человеческий капитал КОТ
        baseExpenses += 460;
        offlineBuffer += 650;
      } else if (role === 'digital_specialist') {
        grossIncome += (currentAge < wisdomThreshold ? 1400 : 1150) * techRentBoost;
        baseExpenses += 500;
        offlineBuffer += 650;
      } else if (role === 'laid_off_office') {
        const adaptMult = year <= 2 ? 0.75 : 1.05;
        const inc = 1250 * adaptMult * techRentBoost;
        grossIncome += inc;
        if (year > 2) kotPhysicalOutput += inc * 0.6; // Переход в КОТ после переобучения
        baseExpenses += 470;
        offlineBuffer += 600;
      } else if (role === 'gamer_strategist') {
        const turbineMult = (currentAge >= 18 && currentAge <= 30) ? 1.25 : 1.45;
        grossIncome += 1200 * turbineMult * techRentBoost;
        baseExpenses += 480;
        offlineBuffer += 650;
      } else if (role === 'pensioner_wisdom') {
        grossIncome += 1250 * techRentBoost;
        baseExpenses += 490;
        offlineBuffer += 700;
      } else if (role === 'special_child') {
        // Прямой множитель 3x в источнике без лишних зеркал перераспределения
        grossIncome += 1950 * techRentBoost;
        baseExpenses += 750;
        offlineBuffer += 950;
      } else if (role === 'regular_child') {
        if (currentAge < 18) {
          grossIncome += 480;
          baseExpenses += 380;
          offlineBuffer += 400;
        } else {
          // МОДУЛЬ v2.6: Обратное наследство с кривой насыщения (против «ребёнка-банкомата»)
          adultChildIndex += 1;
          const spaceMult = toggles.spaceContour ? mode.spaceMultiplier : 1.0;
          const rawProduct = 580 * spaceMult * techRentBoost;

          // Логарифмическое насыщение выше медианы КОТ: выжимать сверхприбыль невыгодно
          const ratio = rawProduct / cal.medianKotBase;
          const saturatedProduct = ratio <= 1
            ? rawProduct
            : cal.medianKotBase * (1 + 0.35 * Math.log(ratio));

          // Демографический ПИД-реостат: оптимум на 2-3 детей, плавный хвост Пи дальше
          const orderWeight = adultChildIndex <= 3 ? 1.0 : 0.72;
          const birthLockedFactor = totalChildrenCount >= 2 ? 1.08 : 0.95;

          // Сплит воспитания 85% объективный учёт ухода (КОТ) + 15% квота благодарности
          const effectiveSplit = cal.careTrackingSplit + cal.gratitudeQuotaSplit;
          const childDividend = saturatedProduct * orderWeight * birthLockedFactor * effectiveSplit;

          monthlyReverse += childDividend;
          grossIncome += childDividend;
        }
      }
    });

    // МОДУЛЬ v2.5: Пряники старта (Фаза 0->1, первые 36 мес.) + Норвежский антиинфляционный клапан 3%
    if (toggles.startupTreats && m <= 36) {
      const rawTreats = 550 * members.length;
      const kotAnchor = Math.max(kotPhysicalOutput, 1200 * members.length);
      const norwegianValveLimit = kotAnchor * (0.35 + cal.norwegianInjectionCap * 12);
      grossIncome += Math.min(rawTreats, norwegianValveLimit);
    }

    // Учёт системного трения выбранного режима подсчёта
    grossIncome *= (1 - mode.frictionLoss);

    // Стресс-тест 1: Тяжёлая травма кормильца (годы 5-7, мес. 49-84)
    if (toggles.stressInjury && m >= 49 && m <= 84) {
      grossIncome *= 0.88;
      baseExpenses += 450;
    }

    // Стресс-тест 2: Мировой финансовый кризис на 12-м году (мес. 133-156)
    if (toggles.stressCrisis && m >= 133 && m <= 156) {
      grossIncome *= 0.91;
    }

    // Стресс-тест 3: Вахта на «камне» (годы 2–6, мес. 13–72)
    if (toggles.shiftWorkStone && m >= 13 && m <= 72 && kotPhysicalOutput > 0) {
      const bonus = kotPhysicalOutput * 0.50;
      grossIncome += bonus;
      kotPhysicalOutput += bonus;
      baseExpenses += 250;
    }

    // Стресс-тест 4: Вынужденная смена юрисдикции («Мост на другой берег», 8-й год, мес. 96–98)
    if (toggles.relocationBridge && m >= 96 && m <= 98) {
      grossIncome *= 0.70;
      const bridgeSubsidy = Math.min(totalVessel * mode.ventureRatio * 0.25, 600);
      baseExpenses += (600 - bridgeSubsidy);
    }

    // Стресс-тест 5: Ставка в «Квоту безумия π» (Принцип казино, 10-й год, мес. 120)
    if (toggles.piCasinoBet && m === 120) {
      const ventureStake = totalVessel * mode.ventureRatio * 0.15;
      const isWin = (members.length + totalChildrenCount) % 2 === 1;
      if (isWin) {
        totalVessel += ventureStake * 1.8;
      } else {
        totalVessel = Math.max(0, totalVessel - ventureStake);
      }
    }

    // Непериодическая пульсация числа Пи (защита от мёртвого замка)
    const piWave = 1 + 0.028 * Math.sin(m * 0.314159);
    grossIncome *= piWave;
    monthlyReverse *= piWave;

    const netCashFlow = grossIncome - baseExpenses;
    totalVessel = Math.max(0, totalVessel + netCashFlow);

    if (netCashFlow > 0) {
      totalReversePool += Math.min(monthlyReverse, netCashFlow);
    }

    // Разделение резерва на Щит 80% и Венчурный контур 20%
    const shieldCapital = totalVessel * mode.shieldRatio;
    const ventureCapital = totalVessel * mode.ventureRatio;

    history.push({
      month: m,
      year: Math.floor((m - 1) / 12) + 1,
      monthInYear: ((m - 1) % 12) + 1,
      totalVessel: Math.round(totalVessel),
      shieldCapital: Math.round(shieldCapital),
      ventureCapital: Math.round(ventureCapital),
      cumulativeInheritance: Math.round(totalReversePool),
      grossIncome: Math.round(grossIncome),
      reverseInheritanceFlow: Math.round(monthlyReverse),
      totalExpenses: Math.round(baseExpenses),
      netCashFlow: Math.round(netCashFlow),
      offlineChipBuffer: Math.round(offlineBuffer)
    });
  }

  const activeIndex = Math.min(Math.max(selectedMonth - 1, 0), history.length - 1);
  const currentSnapshot = history[activeIndex];
  const isStable = currentSnapshot.netCashFlow >= 0 && currentSnapshot.totalVessel >= currentSnapshot.totalExpenses;

  return {
    history,
    snapshot: currentSnapshot,
    isStable
  };
}

// Эталонный «Норвежский сценарий»: классический суверенный фонд / госпенсия
// Без множителей КОТ, без Обратного наследства и без венчурного буфера 20%
export function runNorwegianBaseline(state) {
  const norwegianState = {
    ...state,
    calcModeId: 'strict',
    toggles: {
      ...state.toggles,
      startupTreats: false,
      spaceContour: false,
      floatingPension: false,
      shiftWorkStone: false,
      relocationBridge: false,
      piCasinoBet: false
    }
  };

  const baseResult = runSimulation(norwegianState);
  const cal = CONFIG.calibrationV26;

  let fundVessel = 0;
  const norwegianHistory = baseResult.history.map((step) => {
    const classicIncome = Math.round((step.grossIncome - step.reverseInheritanceFlow) * 0.65);
    const netFlow = classicIncome - step.totalExpenses;
    fundVessel = Math.max(0, fundVessel * (1 + cal.norwegianInjectionCap / 12) + netFlow);

    return {
      ...step,
      totalVessel: Math.round(fundVessel),
      shieldCapital: Math.round(fundVessel),
      ventureCapital: 0,
      cumulativeInheritance: 0,
      grossIncome: classicIncome,
      reverseInheritanceFlow: 0,
      netCashFlow: Math.round(netFlow)
    };
  });

  const activeIndex = Math.min(Math.max((state.selectedMonth || 180) - 1, 0), norwegianHistory.length - 1);
  return {
    history: norwegianHistory,
    snapshot: norwegianHistory[activeIndex]
  };
}
