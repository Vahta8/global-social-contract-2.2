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
      stressBlackout: false
    },
    selectedMonth = 180
  } = state;

  const mode = CONFIG.calcModes[calcModeId] || CONFIG.calcModes.standard;
  const wisdomThreshold = toggles.floatingPension ? 75 : 60;

  const history = [];
  let totalVessel = 0;
  let totalReversePool = 0;

  for (let m = 1; m <= CONFIG.totalMonths; m++) {
    const year = m / 12;
    let grossIncome = 0;
    let baseExpenses = 350; // Базовая коммуналка/жильё на семью
    let monthlyReverse = 0;
    let offlineBuffer = 0;

    // Рост технологической ренты ИИ и автоматизации
    const techRentBoost = 1 + (year * 0.024);

    members.forEach(person => {
      const currentAge = person.age + year;
      const role = person.profileId;

      if (role === 'worker_kot') {
        grossIncome += (currentAge < wisdomThreshold ? 1450 * 1.5 : 1200) * techRentBoost;
        baseExpenses += 480;
        offlineBuffer += 650;
      } else if (role === 'single_breadwinner') {
        grossIncome += (currentAge < wisdomThreshold ? 1550 * 1.8 : 1300) * techRentBoost;
        baseExpenses += 520;
        offlineBuffer += 700;
      } else if (role === 'disabled_parent') {
        grossIncome += 1650 * techRentBoost;
        baseExpenses += 620;
        offlineBuffer += 850;
      } else if (role === 'maternity_mom') {
        grossIncome += (currentAge < wisdomThreshold ? 1300 * 1.4 : 1150) * techRentBoost;
        baseExpenses += 460;
        offlineBuffer += 650;
      } else if (role === 'digital_specialist') {
        grossIncome += (currentAge < wisdomThreshold ? 1400 : 1150) * techRentBoost;
        baseExpenses += 500;
        offlineBuffer += 650;
      } else if (role === 'laid_off_office') {
        const adaptMult = year <= 2 ? 0.75 : 1.05;
        grossIncome += 1250 * adaptMult * techRentBoost;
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
        grossIncome += 1950 * techRentBoost;
        baseExpenses += 750;
        offlineBuffer += 950;
      } else if (role === 'regular_child') {
        if (currentAge < 18) {
          grossIncome += 480;
          baseExpenses += 380;
          offlineBuffer += 400;
        } else {
          // Ребёнок вырос -> Обратное наследство родителям
          const spaceMult = toggles.spaceContour ? mode.spaceMultiplier : 1.0;
          const childDividend = 580 * spaceMult * techRentBoost;
          monthlyReverse += childDividend;
          grossIncome += childDividend;
        }
      }
    });

    // Пряники старта (Фаза 0->1, первые 36 месяцев)
    if (toggles.startupTreats && m <= 36) {
      grossIncome += 550 * members.length;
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

    // Непериодическая пульсация числа Пи (защита от мёртвого замка)
    const piWave = 1 + 0.028 * Math.sin(m * 0.314159);
    grossIncome *= piWave;
    monthlyReverse *= piWave;

    const netCashFlow = grossIncome - baseExpenses;
    totalVessel = Math.max(0, totalVessel + netCashFlow);

    if (netCashFlow > 0) {
      totalReversePool += Math.min(monthlyReverse, netCashFlow);
    }

    history.push({
      month: m,
      year: Math.floor((m - 1) / 12) + 1,
      monthInYear: ((m - 1) % 12) + 1,
      totalVessel: Math.round(totalVessel),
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
