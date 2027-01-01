export const PROFILES = [
  {
    id: "worker_kot",
    icon: "🛠️",
    baseIncome: 1800,
    baseExpense: 900,
    medExpense: 100,
    multiplier: 1.5, // КОТ 1.5x
    isChild: false
  },
  {
    id: "single_breadwinner",
    icon: "🏠",
    baseIncome: 2200,
    baseExpense: 1300,
    medExpense: 150,
    multiplier: 1.8, // Один кормилец + тыл семьи ε 1.8x
    isChild: false
  },
  {
    id: "disabled_parent",
    icon: "♿",
    baseIncome: 600,
    baseExpense: 950,
    medExpense: 700, // Покрывается Мед-щитом 80%
    medShieldCoverage: 0.80,
    multiplier: 1.2,
    isChild: false
  },
  {
    id: "maternity_mom",
    icon: "🤱",
    baseIncome: 900,
    baseExpense: 1000,
    medExpense: 200,
    multiplier: 1.4, // Мама в декрете 1.4x
    isChild: false
  },
  {
    id: "digital_specialist",
    icon: "💻",
    baseIncome: 2800,
    baseExpense: 1200,
    medExpense: 100,
    multiplier: 1.3, // ИИ-аудит
    isChild: false
  },
  {
    id: "laid_off_office",
    icon: "📉",
    baseIncome: 400, // На этапе переобучения
    baseExpense: 950,
    medExpense: 100,
    multiplier: 1.0,
    retrainingMonths: 12,
    isChild: false
  },
  {
    id: "gamer_strategist",
    icon: "🎮",
    baseIncome: 1100,
    baseExpense: 750,
    medExpense: 50,
    multiplier: 1.25, // Турбина симуляций
    isChild: false
  },
  {
    id: "regular_child",
    icon: "🎒",
    baseIncome: 0,
    baseExpense: 450,
    medExpense: 80,
    multiplier: 1.0,
    isChild: true,
    adultAgeMonth: 120 // Через 10 лет (в 18 лет) переключается на поток «Обратного наследства»
  },
  {
    id: "special_child",
    icon: "🧩",
    baseIncome: 0,
    baseExpense: 600,
    medExpense: 900,
    multiplier: 3.0, // Щит 3x
    medShieldCoverage: 0.90,
    isChild: true
  },
  {
    id: "pensioner_wisdom",
    icon: "🧓",
    baseIncome: 750,
    baseExpense: 700,
    medExpense: 300,
    multiplier: 1.3, // Ступень мудрости / наставник
    isChild: false
  }
];

// Готовые жизненные сценарии (пресеты)
export const PRESETS = {
  special_family: [
    { profileId: "worker_kot", age: 36 },
    { profileId: "maternity_mom", age: 34 },
    { profileId: "special_child", age: 7 }
  ],
  disabled_mortgage: [
    { profileId: "disabled_parent", age: 40 },
    { profileId: "single_breadwinner", age: 38 },
    { profileId: "regular_child", age: 10 }
  ],
  single_mom_grandma: [
    { profileId: "maternity_mom", age: 29 },
    { profileId: "pensioner_wisdom", age: 66 },
    { profileId: "regular_child", age: 4 }
  ],
  office_and_gamer: [
    { profileId: "laid_off_office", age: 42 },
    { profileId: "gamer_strategist", age: 21 }
  ]
};
