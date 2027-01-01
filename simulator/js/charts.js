function setupCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const width = rect.width || 600;
  const height = rect.height || 220;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  return { ctx, width, height };
}

function formatShortVal(val, symbol) {
  const abs = Math.abs(val);
  const sign = val < 0 ? '-' : '';
  if (abs >= 1000000) return `${sign}${symbol}${(abs / 1000000).toFixed(1)}M`;
  if (abs >= 1000) return `${sign}${symbol}${(abs / 1000).toFixed(0)}k`;
  return `${sign}${symbol}${Math.round(abs)}`;
}

export function drawCapitalChart(canvas, history, baselineHistory, selectedMonth, currency) {
  if (!canvas || !history.length) return;
  const { ctx, width, height } = setupCanvas(canvas);
  const pad = { top: 20, right: 20, bottom: 28, left: 65 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  ctx.clearRect(0, 0, width, height);

  const rate = currency.rate;
  let maxVal = 1000 * rate;
  history.forEach(d => {
    if (d.totalVessel * rate > maxVal) maxVal = d.totalVessel * rate;
  });
  if (baselineHistory) {
    baselineHistory.forEach(d => {
      if (d.totalVessel * rate > maxVal) maxVal = d.totalVessel * rate;
    });
  }
  maxVal *= 1.1;

  const getX = (idx) => pad.left + (idx / (history.length - 1)) * plotW;
  const getY = (val) => pad.top + plotH - (val / maxVal) * plotH;

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.fillStyle = '#94a3b8';
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i++) {
    const val = (maxVal / 4) * i;
    const y = getY(val);
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
    ctx.fillText(formatShortVal(val, currency.symbol), pad.left - 8, y + 4);
  }

  // Вклад «Обратного наследства»
  ctx.beginPath();
  ctx.moveTo(getX(0), getY(0));
  history.forEach((d, i) => ctx.lineTo(getX(i), getY(d.cumulativeInheritance * rate)));
  ctx.lineTo(getX(history.length - 1), getY(0));
  ctx.closePath();
  ctx.fillStyle = 'rgba(168, 85, 247, 0.25)';
  ctx.fill();

  // Общий «Сосуд жизни»
  ctx.beginPath();
  history.forEach((d, i) => {
    const x = getX(i);
    const y = getY(d.totalVessel * rate);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Линия сравнения «Было / Стало»
  if (baselineHistory && baselineHistory.length === history.length) {
    ctx.beginPath();
    ctx.setLineDash([5, 5]);
    baselineHistory.forEach((d, i) => {
      const x = getX(i);
      const y = getY(d.totalVessel * rate);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Маркер выбранного месяца
  const activeIdx = Math.min(Math.max(selectedMonth - 1, 0), history.length - 1);
  const markerX = getX(activeIdx);
  ctx.beginPath();
  ctx.moveTo(markerX, pad.top);
  ctx.lineTo(markerX, height - pad.bottom);
  ctx.strokeStyle = '#f43f5e';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#94a3b8';
  ctx.textAlign = 'center';
  for (let yr = 0; yr <= 40; yr += 5) {
    const idx = yr === 0 ? 0 : yr * 12 - 1;
    ctx.fillText(`${yr}г`, getX(idx), height - 8);
  }
}

export function drawCashflowChart(canvas, history, selectedMonth, currency) {
  if (!canvas || !history.length) return;
  const { ctx, width, height } = setupCanvas(canvas);
  const pad = { top: 20, right: 20, bottom: 28, left: 65 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  ctx.clearRect(0, 0, width, height);

  const rate = currency.rate;
  let maxVal = 500 * rate;
  history.forEach(d => {
    const m = Math.max(d.grossIncome * rate, d.totalExpenses * rate);
    if (m > maxVal) maxVal = m;
  });
  maxVal *= 1.15;

  const getX = (idx) => pad.left + (idx / (history.length - 1)) * plotW;
  const getY = (val) => pad.top + plotH - (val / maxVal) * plotH;

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.fillStyle = '#94a3b8';
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i++) {
    const val = (maxVal / 4) * i;
    const y = getY(val);
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
    ctx.fillText(formatShortVal(val, currency.symbol), pad.left - 8, y + 4);
  }

  const drawLine = (getter, color, lineWidth = 2) => {
    ctx.beginPath();
    history.forEach((d, i) => {
      const x = getX(i);
      const y = getY(getter(d) * rate);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  };

  drawLine(d => d.grossIncome, '#10b981', 2.2);
  drawLine(d => d.totalExpenses, '#ef4444', 2);
  drawLine(d => d.reverseInheritanceFlow, '#a855f7', 1.8);

  const activeIdx = Math.min(Math.max(selectedMonth - 1, 0), history.length - 1);
  const markerX = getX(activeIdx);
  ctx.beginPath();
  ctx.moveTo(markerX, pad.top);
  ctx.lineTo(markerX, height - pad.bottom);
  ctx.strokeStyle = '#f43f5e';
  ctx.lineWidth = 1.5;
  ctx.stroke();
}
