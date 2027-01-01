export const en = {
  title: "Global Social Contract 2.4 — Realistic Family Simulator",
  subtitle: "Modular Simulator: Physical/Digital Roles, 80/20 Shield, Stress Tests & Offline Buffer",
  ui: {
	slider_start: "0 mo.",
    slider_end: "480 mo. (40 yrs)",
    leg_vessel: "Vessel of Life (80/20)",
    leg_inheritance: "Reverse Inheritance",
    leg_baseline: "Baseline (Pinned)",
    leg_inflow: "Gross Inflow",
    leg_expense: "Expenses & Meds",
    leg_rev_flow: "Dividend from Kids",
    phase_1: "Phase 0→1: Startup Treats Boost",
    phase_2: "Phase 1→2: Economic Magnet Growth",
    phase_3: "Phase 2→3: Viscous π Resonance",
    phase_4: "Phase 3→Ø: Relay Handover",
    offline_mode_badge: "OFFLINE BUFFER",
    status_blackout: "⚡ 30-DAY BLACKOUT ACTIVE: Grid disconnected. Family autonomously pays for food and medicine via local crypto-chip (NFC/Bluetooth) from reserve",
    status_injury: "🏥 STRESS TEST (Years 5–7): Breadwinner injury. Medical costs spiked, but the 80% conservative shield kept the family solvent without debt.",
    status_crisis: "📉 STRESS TEST (Year 12): Global market crash. Viscous π damping absorbed the shock — instead of a -50% wipeout, inflow dipped only ~9%.",
    lang_label: "Language",
    curr_label: "Currency",
    mode_label: "Calculation Mode",
    mode_standard: "Standard (80/20)",
    mode_strict: "Stress Economy (85/15)",
    mode_accelerated: "Viscous Glide (70/30)",
    presets_title: "Life Scenarios:",
    preset_special: "👨‍👩‍👧‍👦 Family with Special Needs Child",
    preset_disabled: "♿ Disabled Parent + Mortgage",
    preset_mom: "👩‍👦 Single Mom + Grandma",
    preset_office: "🤖 Laid-off Worker + Gamer",
    sec_family: "1. Family Composition (Real Profiles)",
    btn_add_member: "+ Add Person to Contour",
    sec_controls: "2. Regulators & Life Shocks",
    tog_treats: "🍬 Startup Treats (Phase 0→1, Years 1–3)",
    tog_space: "🚀 Space Contour (2.4x from Grown Kids)",
    tog_pension: "🧬 Floating Wisdom Tier (Shift to 75 yrs)",
    tog_injury: "🏥 Stress: Breadwinner Injury (Years 5–7)",
    tog_crisis: "📉 Stress: Global Market Crash (Year 12)",
    tog_blackout: "⚡ Stress: 30-Day Grid Blackout",
    family_state: "Family Status",
    year: "Year",
    month: "Month",
    per_month: "/mo",
    months_short: "mo.",
    m_vessel: "Accumulated in Vessel of Life",
    m_net: "Net Cash Flow (After Expenses)",
    m_inheritance: "Reverse Inheritance Flow",
    m_chip: "30-Day Offline Chip Buffer",
    chart_a_title: "Chart A: Cumulative Capital in Vessel of Life",
    chart_b_title: "Chart B: Gross Inflow vs Mandatory Expenses",
    btn_pin: "📌 Pin Baseline (Compare Before / After)",
    btn_csv: "📥 Export Table (CSV)",
    status_stable: "Contour Stable: 80% conservative shield covers basic family expenses.",
    status_warning: "Warning: High load on contour — check reserves or enable dampers."
  },
  profiles: {
    worker_kot: "Physical Labor Worker (1.5x)",
    single_breadwinner: "Single Breadwinner + Home Support (ε 1.8x)",
    disabled_parent: "Disabled Parent (80% Med-Shield)",
    maternity_mom: "Maternity / Childcare Mom (1.4x)",
    digital_specialist: "Digital Specialist / AI Audit (⊖ A)",
    laid_off_office: "AI-Displaced Office Worker (Retraining)",
    gamer_strategist: "Young Gamer-Strategist (Sim Turbine)",
    regular_child: "Regular Child / Student (Flow after 18)",
    special_child: "Special Needs Child (3x Shield)",
    pensioner_wisdom: "Retiree / Wisdom Tier Mentor"
  },
  notes: {
	profile_worker_kot: {
      title: "Profile: Physical Labor Worker (1.5x)",
      desc: "Grounding in real-world infrastructure (construction, repair, energy, farming) grants a 1.5x output multiplier.",
      example: "Example: Base rate $1,450 × 1.5 = $2,175/mo gross inflow plus tech-rent indexing."
    },
    profile_single_breadwinner: {
      title: "Profile: Single Breadwinner + Home Support (ε 1.8x)",
      desc: "Recognizes unpaid domestic care and child-rearing: one working spouse receives a 1.8x multiplier.",
      example: "Example: $1,550 × 1.8 = $2,790/mo, enabling a sustainable single-income family model."
    },
    profile_disabled_parent: {
      title: "Profile: Disabled Parent (80% Med-Shield)",
      desc: "Unconditional protection for basic living and medical needs backed by the conservative shield plus care quota.",
      example: "Example: Medication and rehabilitation expenses are absorbed by the contour without driving the family into poverty."
    },
    profile_maternity_mom: {
      title: "Profile: Maternity / Childcare Mom (1.4x)",
      desc: "Childcare is credited as vital physical foundation labor with a 1.4x multiplier and zero pension penalty.",
      example: "Example: Base $1,300 × 1.4 = $1,820/mo during active parenting years."
    },
    profile_digital_specialist: {
      title: "Profile: Digital Specialist / AI Audit (⊖ A)",
      desc: "Engineers, developers, and analysts earning Action Points through open-source AI auditing and data verification.",
      example: "Example: Steady $1,400/mo baseline scaled upward by planetary tech-rent dividends."
    },
    profile_laid_off_office: {
      title: "Profile: AI-Displaced Office Worker (Retraining)",
      desc: "Transition buffer during reskilling: 0.75x adaptation rate for the first 2 years, rising to 1.05x afterward.",
      example: "Example: Prevents sudden destitution from AI automation while funding practical retraining."
    },
    profile_gamer_strategist: {
      title: "Profile: Young Gamer-Strategist (Sim Turbine)",
      desc: "Channels competitive strategy gaming into hardcore stress-testing of engineering and economic models (1.25x under 30, 1.45x after).",
      example: "Example: At age 22, earns $1,500/mo running disaster simulations before transitioning into frontier engineering."
    },
    profile_regular_child: {
      title: "Profile: Regular Child (Reverse Inheritance after 18)",
      desc: "Protected by a childhood safety allowance until 18, then switches to an independent account streaming micro-dividends to parents.",
      example: "Example: After age 18, generates $580/mo (or $1,392/mo in the Space Contour) directly to those who raised them."
    },
    profile_special_child: {
      title: "Profile: Special Needs Child (3x Shield)",
      desc: "Triple protective dome (3x) and full coverage of specialized therapy and medical expenses.",
      example: "Example: High rehabilitation costs ($750/mo) are completely offset by the $1,950/mo dedicated shield inflow."
    },
    profile_pensioner_wisdom: {
      title: "Profile: Retiree / Wisdom Tier Mentor",
      desc: "Waives mandatory work quotas, activates anti-fraud biometric domes, and pays mentorship dividends.",
      example: "Example: Guaranteed $1,250/mo indexed to tech-rent comfortably covers living and senior healthcare."
    },  
    calc_mode: {
      title: "Calculation Modes (Damping Regimes)",
      desc: "Sets the split between the 80% conservative shield and 20% venture contour, as well as systemic friction loss.",
      example: "Example: In 'Stress Economy', 85% goes to the protective shield while friction loss rises from 5% to 15%."
    },
    startupTreats: {
      title: "Startup Treats (Phase 0→1)",
      desc: "Venture onboarding bonus during the first 36 months to offset initial friction and build an early safety cushion.",
      example: "Example: On a $2,000/mo family inflow, the system adds +25% ($500/mo) during years 1–3."
    },
    spaceContour: {
      title: "Space Contour & Reverse Inheritance",
      desc: "After age 18, grown children stream a micro-dividend to those who raised them. Orbital and frontier engineering multiplies this flow by 2.4x.",
      example: "Example: Instead of $220/mo, a grown space engineer generates $528/mo directly to their parents' personal account."
    },
    floatingPension: {
      title: "Floating Wisdom Tier (Age 75)",
      desc: "Adjusts active contribution thresholds toward age 75 as healthy longevity increases, while preserving unconditional basic security.",
      example: "Example: Full work multipliers remain active until 75, transitioning smoothly into mentorship dividends afterward."
    },
    stressInjury: {
      title: "Stress Test: Breadwinner Injury",
      desc: "From Year 5 to 7 (months 60–84), primary earner income drops by 60%, while the Med-Shield automatically covers 75% of emergency medical bills.",
      example: "Example: Out of $800/mo extra medical costs, the family pays only $200/mo while the 80% shield absorbs income loss."
    },
    stressCrisis: {
      title: "Stress Test: Global Market Crash (Year 12)",
      desc: "At month 144, the venture contour drops by 35%, while the 80% hard-asset shield dips only 2% due to viscous damping.",
      example: "Example: On a $100,000 Vessel ($80k shield / $20k venture), total drawdown is ~$8,600 instead of a 50% wipeout."
    },
    stressBlackout: {
      title: "Stress Test: 30-Day Grid Blackout",
      desc: "Simulates total power and network loss at month 200. Activates the hardware 30-day offline chip buffer (NFC/Bluetooth).",
      example: "Example: The family continues paying for food and medicine offline using 1 month of pre-reserved shield funds."
    }
  }
};
