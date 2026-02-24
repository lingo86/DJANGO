// === STRATEGY ITEM COMPONENT ===

export function renderStrategyItem(strategy, index) {
  const item = document.createElement('div');
  item.className = 'strategy-item reveal';
  item.style.transitionDelay = `${index * 100}ms`;

  item.innerHTML = `
    <div class="strategy-numeral">${strategy.number}</div>
    <div class="strategy-body">
      <div class="strategy-title">${strategy.title}</div>
      <div class="strategy-content">${strategy.content}</div>
      <span class="strategy-emphasis">${strategy.emphasis}</span>
    </div>
  `;

  return item;
}
