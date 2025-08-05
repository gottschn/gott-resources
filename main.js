// Carga y renderiza los menús desde cardsData.json
fetch('cardsData.json')
  .then(res => res.json())
  .then(data => {
    const cards = data.cardsData;
    const categories = {};
    cards.forEach(card => {
      if (!categories[card.category]) categories[card.category] = [];
      categories[card.category].push(card);
    });
    const container = document.getElementById('menu-container');
    container.innerHTML = '';
    Object.entries(categories).forEach(([cat, items]) => {
      const section = document.createElement('div');
      section.className = 'section';
      section.id = `section-${cat}`;
      section.innerHTML = `
        <div class="section-header" onclick="toggleSection('section-${cat}')">
          <div class="section-title">${getIcon(cat)} ${capitalize(cat)}</div>
          <div>▼</div>
        </div>
        <div class="section-content">
          <table class="menu-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Tags</th>
                <th>Descripción</th>
                <th>Link</th>
              </tr>
            </thead>
            <tbody>
              ${items.map(card => `
                <tr>
                  <td>${card.title}</td>
                  <td><span class="tag ${card.badge}">${card.badge}</span></td>
                  <td>${card.desc}</td>
                  <td><a href="${card.url}" target="_blank">Visitar</a></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      container.appendChild(section);
    });
  });

function toggleSection(id) {
  const section = document.getElementById(id);
  section.classList.toggle('open');
}
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
function getIcon(cat) {
  const icons = {
    extensions: '🧩',
    frontend: '⚛️',
    ui: '🎨',
    design: '✏️',
    backend: '🖥️',
    frameworks: '🧱',
    mobile: '📱',
    management: '📋',
    forums: '💬'
  };
  return icons[cat] || '📦';
}
