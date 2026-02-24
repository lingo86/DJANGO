// === DIAMOND BAR COMPONENT ===

export function renderDiamondRow(level, index) {
  const row = document.createElement('div');
  row.className = 'diamond-row reveal';
  row.style.transitionDelay = `${index * 100}ms`;

  const barWidth = Math.max(level.share * 1.3, 3); // scale for visual
  const isSmall = level.share <= 5;

  let rolesHtml = '';
  if (level.topRoles && level.topRoles.length > 0) {
    const pills = level.topRoles.map(r =>
      `<span class="diamond-role-pill">${r.name} ${r.share}%</span>`
    ).join('');
    rolesHtml = `<div class="diamond-roles">${pills}</div>`;
  }

  row.innerHTML = `
    <div class="diamond-label">${level.name}</div>
    <div class="diamond-bar-track">
      <div class="diamond-bar-fill" style="width: ${barWidth}%" data-width="${barWidth}">
        ${!isSmall ? `<span class="diamond-percent">${level.share}%</span>` : ''}
      </div>
      ${isSmall ? `<span class="diamond-percent outside" style="position:absolute;left:${barWidth + 2}%;top:50%;transform:translateY(-50%)">${level.share}%</span>` : ''}
    </div>
    <div class="diamond-desc">
      ${level.description}
      ${rolesHtml}
    </div>
  `;

  return row;
}

export function renderTrajectoryCard(trajectory, index) {
  const card = document.createElement('div');
  card.className = 'card-base trajectory-card reveal';
  card.style.transitionDelay = `${index * 100}ms`;

  const levelLabels = ['Entry', 'Jr', 'Mid', 'Sr', 'Staff'];
  const labelsHtml = levelLabels.map(l =>
    `<span class="trajectory-level-label">${l}</span>`
  ).join('');

  // spacers between labels
  const labelsWithSpacers = levelLabels.map((l, i) => {
    let html = `<span class="trajectory-level-label">${l}</span>`;
    if (i < levelLabels.length - 1) html += `<span class="trajectory-arrow" style="width:auto;flex-shrink:0">&nbsp;</span>`;
    return html;
  }).join('');

  const nodesHtml = trajectory.path.map((val, i) => {
    const isLast = i === trajectory.path.length - 1;
    const node = val !== null
      ? `<span class="trajectory-node">${val}%</span>`
      : `<span class="trajectory-node empty">—</span>`;
    const arrow = !isLast ? `<span class="trajectory-arrow">→</span>` : '';
    return node + arrow;
  }).join('');

  card.innerHTML = `
    <div class="trajectory-role-name">${trajectory.role}</div>
    <div class="trajectory-levels-key">${labelsWithSpacers}</div>
    <div class="trajectory-path">${nodesHtml}</div>
    <div class="trajectory-narrative">${trajectory.narrative}</div>
  `;

  return card;
}
