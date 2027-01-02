import { CONFIG } from './config.js';
import { PROFILES, PRESETS } from './profiles.js';
import { runSimulation, runNorwegianBaseline } from './engine.js';
import { drawCapitalChart, drawCashflowChart } from './charts.js';
import { ru } from './i18n/ru.js';
import { en } from './i18n/en.js';

const DICTIONARIES = { ru, en };

// Глобальное состояние приложения
const state = {
  lang: 'ru',
  currencyId: 'USD',
  calcModeId: 'standard',
  selectedMonth: CONFIG.defaultMonth,
  members: [...PRESETS.special_family],
  baselineHistory: null, // Для сравнения «Было / Стало» или с Норвежским сценарием
  compareNorwegian: false,
  toggles: {
    startupTreats: true,
    spaceContour: true,
    floatingPension: true,
    stressInjury: false,
    stressCrisis: false,
    stressBlackout: false,
    shiftWorkStone: false,
    relocationBridge: false,
    piCasinoBet: false
  }
};

function t(path) {
  const dict = DICTIONARIES[state.lang] || DICTIONARIES.ru;
  return path.split('.').reduce((acc, part) => acc && acc[part], dict) || path;
}

function formatMoney(usdAmount) {
  const curr = CONFIG.currencies[state.currencyId];
  const converted = Math.round(usdAmount * curr.rate);
  return `${curr.symbol}${converted.toLocaleString('ru-RU')}`;
}

// Открытие модального окна с пояснительной запиской и примером
export function openHelpModal(topicKey) {
  const modal = document.getElementById('help-modal');
  const titleEl = document.getElementById('help-title');
  const descEl = document.getElementById('help-desc');
  const exEl = document.getElementById('help-example');

  const note = t(`notes.${topicKey}`);
  if (!note || typeof note !== 'object') return;

  titleEl.textContent = note.title;
  descEl.textContent = note.desc;
  exEl.textContent = note.example;
  modal.classList.add('open');
}

// Перевод всех текстовых узлов с атрибутом data-i18n
function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  renderMembersList();
  updateSimulation();
}

// Отрисовка списка членов семьи
function renderMembersList() {
  const container = document.getElementById('members-list');
  if (!container) return;
  container.innerHTML = '';

  state.members.forEach((member, idx) => {
    const row = document.createElement('div');
    row.className = 'member-row';

    const ageInput = document.createElement('input');
    ageInput.type = 'number';
    ageInput.min = 0;
    ageInput.max = 90;
    ageInput.value = member.age;
    ageInput.className = 'age-input';
    ageInput.onchange = (e) => {
      state.members[idx].age = Number(e.target.value) || 0;
      updateSimulation();
    };

    const select = document.createElement('select');
    select.className = 'profile-select';
    PROFILES.forEach(p => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = `${p.icon} ${t(`profiles.${p.id}`)}`;
      if (p.id === member.profileId) opt.selected = true;
      select.appendChild(opt);
    });
    select.onchange = (e) => {
      state.members[idx].profileId = e.target.value;
      updateSimulation();
    };

    const helpBtn = document.createElement('button');
    helpBtn.type = 'button';
    helpBtn.className = 'help-btn';
    helpBtn.textContent = '?';
    helpBtn.onclick = () => openHelpModal(`profile_${member.profileId}`);

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'del-btn';
    delBtn.textContent = '×';
    delBtn.onclick = () => {
      state.members.splice(idx, 1);
      renderMembersList();
      updateSimulation();
    };

    row.append(ageInput, select, helpBtn, delBtn);
    container.appendChild(row);
  });
}

// Главный цикл перерасчёта и обновления экрана
function updateSimulation() {
  const result = runSimulation(state);
  const snap = result.snapshot;
  const curr = CONFIG.currencies[state.currencyId];
  const m = state.selectedMonth;

  // Определяем фазу развития цикла
  let phaseKey = 'ui.phase_1';
  if (m > 36 && m <= 180) phaseKey = 'ui.phase_2';
  else if (m > 180 && m <= 360) phaseKey = 'ui.phase_3';
  else if (m > 360) phaseKey = 'ui.phase_4';

  // Обновляем 4 карточки метрик
  document.getElementById('metric-vessel').textContent = formatMoney(snap.totalVessel);
  document.getElementById('metric-net').textContent = state.toggles.stressBlackout
    ? t('ui.offline_mode_badge')
    : `${snap.netCashFlow >= 0 ? '+' : ''}${formatMoney(snap.netCashFlow)}${t('ui.per_month')}`;
  document.getElementById('metric-inheritance').textContent = `${formatMoney(snap.reverseInheritanceFlow)}${t('ui.per_month')}`;
  document.getElementById('metric-chip').textContent = formatMoney(snap.offlineChipBuffer);

  // Заголовок времени + текущая фаза
  const year = Math.floor((m - 1) / 12) + 1;
  const monthInYear = ((m - 1) % 12) + 1;
  document.getElementById('time-header').textContent =
    `${t('ui.family_state')}: ${t('ui.year')} ${year}, ${t('ui.month')} ${monthInYear} (${t(phaseKey)})`;
  document.getElementById('slider-label').textContent =
    `${m} ${t('ui.months_short')} (${t('ui.year')} ${year})`;

  // Динамическая статусная плашка внизу
  const statusEl = document.getElementById('status-banner');
  const activeInjury = state.toggles.stressInjury && m >= 49 && m <= 84;
  const activeCrisis = state.toggles.stressCrisis && m >= 133 && m <= 156;
  const activeShift = state.toggles.shiftWorkStone && m >= 13 && m <= 72;
  const activeRelocation = state.toggles.relocationBridge && m >= 96 && m <= 98;
  const activeCasino = state.toggles.piCasinoBet && m === 120;

  if (state.toggles.stressBlackout) {
    statusEl.className = 'status-banner blackout';
    statusEl.textContent = `${t('ui.status_blackout')} (${formatMoney(snap.offlineChipBuffer)})`;
  } else if (activeInjury) {
    statusEl.className = 'status-banner warning';
    statusEl.textContent = t('ui.status_injury');
  } else if (activeCrisis) {
    statusEl.className = 'status-banner warning';
    statusEl.textContent = t('ui.status_crisis');
  } else if (activeRelocation) {
    statusEl.className = 'status-banner warning';
    statusEl.textContent = t('ui.status_relocation');
  } else if (activeCasino) {
    statusEl.className = 'status-banner stable';
    statusEl.textContent = t('ui.status_casino');
  } else if (activeShift) {
    statusEl.className = 'status-banner stable';
    statusEl.textContent = t('ui.status_shift');
  } else if (result.isStable) {
    statusEl.className = 'status-banner stable';
    statusEl.textContent = t('ui.status_stable');
  } else {
    statusEl.className = 'status-banner warning';
    statusEl.textContent = t('ui.status_warning');
  }

  // Если включено сравнение с Норвежским сценарием — пересчитываем его автоматически
  if (state.compareNorwegian) {
    state.baselineHistory = runNorwegianBaseline(state).history;
  }

  // Отрисовка графиков
  drawCapitalChart(
    document.getElementById('chart-capital'),
    result.history,
    state.baselineHistory,
    state.selectedMonth,
    curr
  );
  drawCashflowChart(
    document.getElementById('chart-cashflow'),
    result.history,
    state.selectedMonth,
    curr
  );

  window.__lastHistory = result.history;
}

// Экспорт расчётов в CSV (для Excel)
function exportToCSV() {
  const history = window.__lastHistory || [];
  const rate = CONFIG.currencies[state.currencyId].rate;
  const headers = ['Month', 'Year', 'TotalVessel', 'Shield80', 'Venture20', 'GrossIncome', 'Expenses', 'NetFlow'];
  const rows = history.map(d => [
    d.month,
    d.year,
    Math.round(d.totalVessel * rate),
    Math.round(d.shieldCapital * rate),
    Math.round(d.ventureCapital * rate),
    Math.round(d.grossIncome * rate),
    Math.round(d.totalExpenses * rate),
    Math.round(d.netCashFlow * rate)
  ].join(','));

  const csvContent = [headers.join(','), ...rows].join('\r\n');
  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `gsc_simulation_${state.currencyId}.csv`;
  link.click();
}

// Инициализация событий при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
  // Переключатель языка
  document.getElementById('select-lang').onchange = (e) => {
    state.lang = e.target.value;
    applyTranslations();
  };

  // Переключатель валюты
  document.getElementById('select-currency').onchange = (e) => {
    state.currencyId = e.target.value;
    updateSimulation();
  };

  // Переключатель режима подсчёта
  document.getElementById('select-mode').onchange = (e) => {
    state.calcModeId = e.target.value;
    updateSimulation();
  };

  // Ползунок времени
  document.getElementById('month-slider').oninput = (e) => {
    state.selectedMonth = Number(e.target.value);
    updateSimulation();
  };

  // Чекбоксы регуляторов и стресс-тестов
  document.querySelectorAll('[data-toggle]').forEach(chk => {
    chk.onchange = (e) => {
      const key = e.target.getAttribute('data-toggle');
      state.toggles[key] = e.target.checked;
      updateSimulation();
    };
  });

  // Пресеты семей
  document.querySelectorAll('[data-preset]').forEach(btn => {
    btn.onclick = () => {
      const presetKey = btn.getAttribute('data-preset');
      state.members = JSON.parse(JSON.stringify(PRESETS[presetKey]));
      renderMembersList();
      updateSimulation();
    };
  });

  // Добавление нового человека
  document.getElementById('btn-add-member').onclick = () => {
    state.members.push({ profileId: 'worker_kot', age: 30 });
    renderMembersList();
    updateSimulation();
  };

  // Фиксация базовой линии для сравнения «Было / Стало»
  document.getElementById('btn-pin-baseline').onclick = (e) => {
    state.compareNorwegian = false;
    const norwBtn = document.getElementById('btn-compare-norwegian');
	if (norwBtn) norwBtn.classList.remove('active');
	if (state.baselineHistory) {
	state.baselineHistory = null;
	e.target.classList.remove('active');
	} else {
	state.baselineHistory = JSON.parse(JSON.stringify(window.__lastHistory));
	e.target.classList.add('active');
	}
	updateSimulation();
	};
	// Кнопка сравнения с Норвежским сценарием
	const btnNorwegian = document.getElementById('btn-compare-norwegian');
	if (btnNorwegian) {
	btnNorwegian.onclick = (e) => {
	state.compareNorwegian = !state.compareNorwegian;
	if (state.compareNorwegian) {
	e.target.classList.add('active');
	const pinBtn = document.getElementById('btn-pin-baseline');
	if (pinBtn) pinBtn.classList.remove('active');
	} else {
	state.baselineHistory = null;
	e.target.classList.remove('active');
	}
	updateSimulation();
	};
	}
	// Кнопка выгрузки CSV
	document.getElementById('btn-export-csv').onclick = exportToCSV;
	// Кнопки пояснительных записок [?]
	document.querySelectorAll('[data-help]').forEach(btn => {
	btn.onclick = () => openHelpModal(btn.getAttribute('data-help'));
	});
	// Закрытие модального окна справки
	document.getElementById('help-close').onclick = () => {
	document.getElementById('help-modal').classList.remove('open');
	};
	window.addEventListener('resize', updateSimulation);
	applyTranslations();
	});