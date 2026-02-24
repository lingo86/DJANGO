// === ROLE CARD COMPONENT ===

export function renderRoleCard(role, index) {
  const card = document.createElement('div');
  card.className = 'card-base role-card reveal';
  card.style.transitionDelay = `${index * 100}ms`;

  let seniorityHtml = '';
  if (role.seniorityNote) {
    seniorityHtml = `<div class="role-card-seniority">${role.seniorityNote}</div>`;
  }

  card.innerHTML = `
    <div class="role-card-header">
      <span class="role-card-rank">Rank ${role.rank}</span>
      <span class="role-card-share">~${role.share}%</span>
    </div>
    <div class="role-card-name">${role.name}</div>
    <div class="role-card-description">${role.description}</div>
    ${seniorityHtml}
    <div class="role-card-bar" style="width: ${role.share * 3}%"></div>
  `;

  return card;
}

export function renderAbsenceItem(absence) {
  const item = document.createElement('div');
  item.className = 'absence-item reveal';
  item.innerHTML = `
    <div class="absence-name">${absence.name}</div>
    <div class="absence-share">${absence.share}</div>
    <div class="absence-note">${absence.note}</div>
  `;
  return item;
}
