window.addEventListener('DOMContentLoaded', () => {
  // 繪製技能圓弧
  document.querySelectorAll('.skill-item').forEach((item, index) => {
    const percent = Number(item.dataset.percent || 0);
    const canvas = item.querySelector('canvas');
    if (!canvas) return;

    setTimeout(() => {
      drawSkillArc(canvas, percent);
    }, index * 80);
  });

  // 動畫進度條
  document.querySelectorAll('.program-item').forEach((item, index) => {
    const score = Number(item.dataset.score || 0);
    const fill = item.querySelector('.prog-fill');
    if (!fill) return;

    setTimeout(() => {
      fill.style.width = Math.min(100, score) + '%';
    }, 200 + index * 100);
  });
});

function drawSkillArc(canvas, percent) {
  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  const lineWidth = 11;
  const radius = (size - lineWidth) / 2;
  const center = size / 2;

  // 清空 canvas
  ctx.clearRect(0, 0, size, size);

  // 背景圓圈 (淺藍色)
  ctx.beginPath();
  ctx.arc(center, center, radius, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(224, 229, 248, 0.6)';
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.stroke();

  // 進度圓圈主體 (紅色)
  const startAngle = -Math.PI / 2;
  const endAngle = startAngle + (Math.PI * 2 * (percent / 100));

  ctx.beginPath();
  ctx.arc(center, center, radius, startAngle, endAngle);
  ctx.strokeStyle = '#ff595e';
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.stroke();

  // 進度圓圈漸層層 (彩色)
  if (percent > 10) {
    const gradient = ctx.createLinearGradient(0, 0, size, size);
    gradient.addColorStop(0, '#ff595e');
    gradient.addColorStop(0.45, '#ffca3a');
    gradient.addColorStop(1, '#8ac926');

    ctx.beginPath();
    ctx.arc(center, center, radius - lineWidth * 0.3, startAngle, endAngle);
    ctx.strokeStyle = gradient;
    ctx.lineWidth = lineWidth * 0.5;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  // 進度末端高光
  if (percent > 0) {
    const glowAngle = endAngle - 0.1;
    ctx.beginPath();
    ctx.moveTo(
      center + radius * Math.cos(glowAngle - 0.05),
      center + radius * Math.sin(glowAngle - 0.05)
    );
    ctx.lineTo(
      center + radius * Math.cos(glowAngle + 0.05),
      center + radius * Math.sin(glowAngle + 0.05)
    );
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = lineWidth * 0.8;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
}