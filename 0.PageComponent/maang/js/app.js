// === MAIN APPLICATION ===

import CONFIG from './config.js';
import { loadContent, getMeta, getPositioning, getRoleProfiles, getSeniorityStructure, getIndustryFootprint, getSalaryLandscape, getBreakingIn } from './api/content-api.js';
import { renderRoleCard, renderAbsenceItem } from './components/role-card.js';
import { renderDiamondRow, renderTrajectoryCard } from './components/diamond-bar.js';
import { renderSalaryCard } from './components/salary-card.js';
import { renderStrategyItem } from './components/strategy-item.js';

// ==================
// RENDER FUNCTIONS
// ==================

function renderHero() {
  const meta = getMeta();
  const pos = getPositioning();

  // Companies
  const companiesEl = document.getElementById('heroCompanies');
  meta.companies.forEach(name => {
    const badge = document.createElement('span');
    badge.className = 'hero-company-badge';
    badge.textContent = name;
    companiesEl.appendChild(badge);
  });

  // Key stats
  const statsEl = document.getElementById('heroStats');
  pos.keyStats.forEach((stat, i) => {
    const card = document.createElement('div');
    card.className = 'stat-card reveal';
    card.style.transitionDelay = `${i * 100}ms`;
    card.innerHTML = `
      <div class="stat-value">${stat.value}</div>
      <div class="stat-label">${stat.label}</div>
      <div class="stat-desc">${stat.description}</div>
    `;
    statsEl.appendChild(card);
  });
}

function renderPositioning() {
  const pos = getPositioning();
  const body = document.getElementById('positioningBody');
  body.innerHTML = `
    <p>${pos.summary}</p>
    <div class="positioning-callout">${pos.hiringCharacter}</div>
    <p>${pos.hiringTrend}</p>
    <p>${pos.geography}</p>
  `;
}

function renderRoles() {
  const data = getRoleProfiles();

  // Role cards grid
  const grid = document.getElementById('rolesGrid');
  data.roles.forEach((role, i) => {
    grid.appendChild(renderRoleCard(role, i));
  });

  // Absences
  const absencesGrid = document.getElementById('absencesGrid');
  data.absences.forEach(absence => {
    absencesGrid.appendChild(renderAbsenceItem(absence));
  });
}

function renderSeniority() {
  const data = getSeniorityStructure();

  // Reorder for diamond shape: Entry, Junior, Mid, Senior, Staff
  const ordered = [
    data.levels.find(l => l.name === 'Entry-Level'),
    data.levels.find(l => l.name === 'Junior'),
    data.levels.find(l => l.name === 'Mid-Level'),
    data.levels.find(l => l.name === 'Senior'),
    data.levels.find(l => l.name === 'Staff')
  ];

  const diamond = document.getElementById('seniorityDiamond');
  ordered.forEach((level, i) => {
    diamond.appendChild(renderDiamondRow(level, i));
  });

  // Trajectories
  const trajGrid = document.getElementById('trajectoryGrid');
  data.trajectories.forEach((traj, i) => {
    trajGrid.appendChild(renderTrajectoryCard(traj, i));
  });
}

function renderIndustry() {
  const data = getIndustryFootprint();

  const bars = document.getElementById('industryBars');
  data.industries.forEach((ind, i) => {
    const row = document.createElement('div');
    row.className = 'industry-row reveal';
    row.style.transitionDelay = `${i * 80}ms`;
    row.innerHTML = `
      <div class="industry-name-col">
        <span class="industry-name">${ind.name}</span>
        <span class="industry-share-label">${ind.share}%</span>
      </div>
      <div class="industry-bar-col">
        <div class="industry-bar-track">
          <div class="industry-bar-fill" style="width: ${ind.share}%"></div>
        </div>
        <div class="industry-description">${ind.description}</div>
      </div>
    `;
    bars.appendChild(row);
  });

  // Absences text
  document.getElementById('industryAbsencesText').textContent = data.absences;
}

function renderSalary() {
  const data = getSalaryLandscape();

  document.getElementById('salaryNote').textContent = data.note;

  const grid = document.getElementById('salaryGrid');
  data.cities.forEach((city, i) => {
    grid.appendChild(renderSalaryCard(city, i));
  });

  document.getElementById('salaryComparisonText').textContent = data.comparison;
}

function renderStrategy() {
  const data = getBreakingIn();

  const list = document.getElementById('strategyList');
  data.strategies.forEach((s, i) => {
    list.appendChild(renderStrategyItem(s, i));
  });
}

// ==================
// TOC SCROLL
// ==================

function initTocScroll() {
  document.querySelectorAll('.toc-item').forEach(item => {
    item.addEventListener('click', () => {
      const target = document.getElementById(item.dataset.target);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ==================
// SCROLL REVEAL
// ==================

function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: CONFIG.scrollRevealThreshold });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ==================
// HEADER SHRINK
// ==================

function initHeaderShrink() {
  window.addEventListener('scroll', () => {
    const header = document.getElementById('siteHeader');
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > CONFIG.headerScrollThreshold);
    }
  });
}

// ==================
// BOOT
// ==================

async function init() {
  try {
    await loadContent();

    renderHero();
    renderPositioning();
    renderRoles();
    renderSeniority();
    renderIndustry();
    renderSalary();
    renderStrategy();

    // Update footer with meta
    const meta = getMeta();
    const footerInfo = document.getElementById('footerInfo');
    if (footerInfo) {
      footerInfo.textContent = `Data derived from ${meta.postingsCount.toLocaleString()}+ postings · Last updated ${meta.lastUpdated}`;
    }

    // Init interactions
    initTocScroll();
    initScrollReveal();
    initHeaderShrink();

  } catch (err) {
    console.error('Failed to load content:', err);
  }
}

document.addEventListener('DOMContentLoaded', init);
