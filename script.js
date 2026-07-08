// Grab all three filter buttons:
const filterBtns = document.querySelectorAll('.filter-btn');

// Grab all six activity cards:
const activityCards = document.querySelectorAll('.activity-card');

// Track which period is currently selected:
let currentPeriod = 'weekly';

// LOAD DATA:
async function loadData() {
  const response = await fetch('data.json');
  const data = await response.json();
  updateCards(data, currentPeriod);
}

// UPDATE CARDS:
function updateCards(data, period) {
  activityCards.forEach(card => {

// Read the data-activity attribute from the card:
    const activityName = card.dataset.activity;

    const match = data.find(item => item.title.toLowerCase().replace(' ', '-') === activityName);

    if (!match) return;

    const current = match.timeframes[period].current;
    const previous = match.timeframes[period].previous;

    const periodLabel = {
      daily: 'Yesterday',
      weekly: 'Last Week',
      monthly: 'Last Month'
    };

    card.querySelector('.activity-card__current').textContent = `${current}hrs`;


    card.querySelector('.activity-card__previous').textContent = `${periodLabel[period]} - ${previous}hrs`;
  });
}

// FILTER BUTTON CLICKS:
  filterBtns.forEach(btn => {
  btn.addEventListener('click', function() {

    filterBtns.forEach(b => b.classList.remove('active'));

    this.classList.add('active');

    currentPeriod = this.dataset.period

    fetch('data.json')
      .then(res => res.json())
      .then(data => updateCards(data, currentPeriod));
  });
});

// KICK EVERYTHING OFF:
// This runs when the page loads and triggers the whole chain.
loadData();