const habitInput = document.getElementById('habit-input');
const addBtn = document.getElementById('add-btn');
const habitList = document.getElementById('habit-list');
const totalCount = document.getElementById('total-count');
const clearAll = document.getElementById('clear-all');

// Load habits from LocalStorage on startup
let habits = JSON.parse(localStorage.getItem('myHabits')) || [];

function updateUI() {
    habitList.innerHTML = '';
    habits.forEach((habit, index) => {
        const li = document.createElement('li');
        li.className = `habit-item ${habit.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <span>${habit.text}</span>
            <input type="checkbox" ${habit.completed ? 'checked' : ''} onclick="toggleHabit(${index})">
        `;
        habitList.appendChild(li);
    });
    totalCount.innerText = habits.length;
    localStorage.setItem('myHabits', JSON.stringify(habits));
}

function addHabit() {
    const text = habitInput.value.trim();
    if (text) {
        habits.push({ text, completed: false });
        habitInput.value = '';
        updateUI();
    }
}

function toggleHabit(index) {
    habits[index].completed = !habits[index].completed;
    updateUI();
}

clearAll.onclick = () => {
    habits = [];
    updateUI();
};

addBtn.onclick = addHabit;
updateUI(); // Initial render