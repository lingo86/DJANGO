// === SALARY CARD COMPONENT ===

import CONFIG from '../config.js';

export function renderSalaryCard(city, index) {
  const card = document.createElement('div');
  card.className = `card-base salary-card reveal ${city.isPrimary ? 'primary-city' : ''}`;
  card.style.transitionDelay = `${index * 100}ms`;

  if (city.median === null) {
    card.innerHTML = `
      <div class="salary-city-header">
        <span class="salary-city-name">${city.name}</span>
        <span class="salary-posting-share">${city.postingShare}% of postings</span>
      </div>
      <div class="salary-no-data">Negligible presence</div>
      <div class="salary-description">${city.description}</div>
    `;
    return card;
  }

  const maxSalary = CONFIG.maxSalary;
  const barStart = (city.min / maxSalary) * 100;
  const barWidth = ((city.max - city.min) / maxSalary) * 100;
  const medianPos = ((city.median - city.min) / (city.max - city.min)) * 100;

  card.innerHTML = `
    <div class="salary-city-header">
      <span class="salary-city-name">${city.name}</span>
      <span class="salary-posting-share">${city.postingShare}% of postings</span>
    </div>
    <div class="salary-median-row">
      <span class="salary-median-value">₹${city.median}L</span>
      <span class="salary-median-unit">median / annum</span>
    </div>
    <div class="salary-range">₹${city.min}L – ₹${city.max}L</div>
    <div class="salary-range-bar">
      <div class="salary-range-fill" style="left: ${barStart}%; width: ${barWidth}%"></div>
      <div class="salary-range-median-marker" style="left: ${barStart + (barWidth * medianPos / 100)}%"></div>
    </div>
    <div class="salary-description">${city.description}</div>
  `;

  return card;
}
