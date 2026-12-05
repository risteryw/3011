const workshops = [
    { id: 1, title: 'Скетчинг', places: 3, category: 'Творчество', description: 'Нарисуем городской пейзаж маркерами.' },
    { id: 2, title: 'Керамика', places: 0, category: 'Творчество', description: 'Сделаем небольшую чашку из глины.' },
    { id: 3, title: 'Робототехника', places: 4, category: 'Техника', description: 'Соберём робота, который объезжает препятствия.' },
    { id: 4, title: '3D-печать', places: 0, category: 'Техника', description: 'Подготовим модель и посмотрим, как её печатает принтер.' },
    { id: 5, title: 'Леттеринг', places: 2, category: 'Творчество', description: 'Сделаем открытку с надписью от руки.' },
];

const categorySelect = document.getElementById('category-select');
const availableCheckbox = document.getElementById('available-checkbox');
const searchInput = document.getElementById('search-input');
const workshopsList = document.getElementById('workshops-list');
const descriptionBox = document.getElementById('description-box');
const showTitlesBtn = document.getElementById('show-titles-btn');
const shortListOutput = document.getElementById('short-list-output');

function getFilteredWorkshops() {
    const selectedCategory = categorySelect.value;
    const onlyAvailable = availableCheckbox.checked;

    return workshops.filter((workshop) => {
        const matchesCategory = selectedCategory === '' || workshop.category === selectedCategory;
        const hasPlaces = !onlyAvailable || workshop.places > 0;
        return matchesCategory && hasPlaces;
    });
}

function renderWorkshops() {
    const filtered = getFilteredWorkshops();
    workshopsList.innerHTML = '';

    if (filtered.length === 0) {
        workshopsList.innerHTML = '<li>Мастер-классы не найдены</li>';
        return;
    }

    filtered.forEach((workshop) => {
        const li = document.createElement('li');

        const text = document.createElement('span');
        text.textContent = `${workshop.title} (${workshop.category}) — Свободных мест: ${workshop.places} `;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = 'Подробнее';
        btn.addEventListener('click', () => showDescription(workshop.id));
        li.appendChild(text);
        li.appendChild(btn);
        workshopsList.appendChild(li);
    });
}

categorySelect.addEventListener('change', renderWorkshops);
availableCheckbox.addEventListener('change', renderWorkshops);

if (showTitlesBtn) {
    showTitlesBtn.addEventListener('click', () => {
        const filtered = getFilteredWorkshops();

        if (filtered.length === 0) {
            shortListOutput.textContent = 'Мастер-классы не найдены';
            return;
        }

        const titles = filtered.map((workshop) => workshop.title);
        shortListOutput.textContent = titles.join(', ');
    });
}

renderWorkshops();

