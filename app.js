// ===== Data Management =====
class LifeTracker {
    constructor() {
        this.data = this.loadData();
        this.currentTab = 'dashboard';
        this.charts = {};
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadTheme();
        this.renderAll();
    }

    // Local Storage Management
    loadData() {
        const defaultData = {
            habits: [],
            goals: [],
            moods: [],
            journal: [],
            settings: {
                theme: 'light'
            }
        };

        const stored = localStorage.getItem('lifeTrackerData');
        return stored ? JSON.parse(stored) : defaultData;
    }

    saveData() {
        localStorage.setItem('lifeTrackerData', JSON.stringify(this.data));
        this.renderAll();
    }

    // ===== Event Listeners =====
    setupEventListeners() {
        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => this.toggleTheme());

        // Tab navigation
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tab = e.currentTarget.dataset.tab;
                this.switchTab(tab);
            });
        });

        // Import/Export
        document.getElementById('importBtn').addEventListener('click', () => this.importExcel());
        document.getElementById('exportBtn').addEventListener('click', () => this.exportExcel());

        // Add item buttons
        document.getElementById('addHabitBtn').addEventListener('click', () => this.showAddHabitModal());
        document.getElementById('addGoalBtn').addEventListener('click', () => this.showAddGoalModal());
        document.getElementById('addMoodBtn').addEventListener('click', () => this.showAddMoodModal());
        document.getElementById('addJournalBtn').addEventListener('click', () => this.showAddJournalModal());

        // Modal close
        document.getElementById('modalClose').addEventListener('click', () => this.closeModal());
        document.getElementById('modal').addEventListener('click', (e) => {
            if (e.target.id === 'modal') this.closeModal();
        });
    }

    // ===== Theme Management =====
    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        this.data.settings.theme = newTheme;
        localStorage.setItem('lifeTrackerData', JSON.stringify(this.data));

        const icon = document.querySelector('.theme-icon');
        icon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
    }

    loadTheme() {
        const theme = this.data.settings.theme || 'light';
        document.documentElement.setAttribute('data-theme', theme);
        const icon = document.querySelector('.theme-icon');
        icon.textContent = theme === 'dark' ? '☀️' : '🌙';
    }

    // ===== Tab Management =====
    switchTab(tab) {
        this.currentTab = tab;

        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tab}"]`).classList.add('active');

        // Update content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(tab).classList.add('active');

        // Render specific content
        if (tab === 'analytics') {
            this.renderAnalytics();
        }
    }

    // ===== Render Functions =====
    renderAll() {
        this.renderDashboard();
        this.renderHabits();
        this.renderGoals();
        this.renderMoods();
        this.renderJournal();
        this.renderAnalytics();
    }

    renderDashboard() {
        // Update stats
        document.getElementById('statHabits').textContent = this.data.habits.length;
        document.getElementById('statGoals').textContent = this.data.goals.filter(g => g.progress < 100).length;
        document.getElementById('statJournals').textContent = this.data.journal.length;

        // Calculate streak
        const streak = this.calculateStreak();
        document.getElementById('statStreak').textContent = streak;

        // Render recent activity
        this.renderRecentActivity();

        // Render weekly chart
        this.renderWeeklyChart();
    }

    calculateStreak() {
        if (this.data.habits.length === 0) return 0;

        let streak = 0;
        const today = new Date();

        for (let i = 0; i < 30; i++) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = this.formatDate(date);

            const hasActivity = this.data.habits.some(habit =>
                habit.completedDates && habit.completedDates.includes(dateStr)
            );

            if (hasActivity) {
                streak++;
            } else if (i > 0) {
                break;
            }
        }

        return streak;
    }

    renderRecentActivity() {
        const container = document.getElementById('recentActivity');
        const activities = [];

        // Gather activities
        this.data.habits.forEach(habit => {
            if (habit.completedDates) {
                habit.completedDates.forEach(date => {
                    activities.push({
                        type: 'habit',
                        text: `Completed habit: ${habit.name}`,
                        date: new Date(date)
                    });
                });
            }
        });

        this.data.journal.forEach(entry => {
            activities.push({
                type: 'journal',
                text: `New journal entry: ${entry.title}`,
                date: new Date(entry.date)
            });
        });

        this.data.moods.forEach(mood => {
            activities.push({
                type: 'mood',
                text: `Logged mood: ${mood.emoji}`,
                date: new Date(mood.date)
            });
        });

        // Sort by date
        activities.sort((a, b) => b.date - a.date);

        if (activities.length === 0) {
            container.innerHTML = '<p class="empty-state">No recent activity. Start tracking!</p>';
            return;
        }

        container.innerHTML = activities.slice(0, 10).map(activity => `
            <div class="activity-item">
                <div class="activity-time">${this.formatDateTime(activity.date)}</div>
                <div class="activity-text">${activity.text}</div>
            </div>
        `).join('');
    }

    renderWeeklyChart() {
        const ctx = document.getElementById('weeklyChart');
        if (!ctx) return;

        // Destroy existing chart
        if (this.charts.weekly) {
            this.charts.weekly.destroy();
        }

        const days = [];
        const counts = [];

        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            days.push(this.formatDateShort(date));

            const dateStr = this.formatDate(date);
            const count = this.data.habits.reduce((sum, habit) => {
                return sum + (habit.completedDates?.includes(dateStr) ? 1 : 0);
            }, 0);
            counts.push(count);
        }

        this.charts.weekly = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: days,
                datasets: [{
                    label: 'Completed Habits',
                    data: counts,
                    backgroundColor: 'rgba(99, 102, 241, 0.5)',
                    borderColor: 'rgba(99, 102, 241, 1)',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        }
                    }
                }
            }
        });
    }

    renderHabits() {
        const container = document.getElementById('habitsList');

        if (this.data.habits.length === 0) {
            container.innerHTML = '<p class="empty-state">No habits yet. Click "Add Habit" to start tracking!</p>';
            return;
        }

        container.innerHTML = this.data.habits.map((habit, index) => {
            const streak = this.calculateHabitStreak(habit);
            const last7Days = this.getLast7Days();

            return `
                <div class="habit-card">
                    <div class="habit-header">
                        <div class="habit-name">${habit.name}</div>
                        <div class="habit-actions">
                            <button class="btn btn-danger btn-small" onclick="app.deleteHabit(${index})">Delete</button>
                        </div>
                    </div>
                    <div class="habit-streak">
                        <span>🔥 Streak:</span>
                        <span class="streak-number">${streak} days</span>
                    </div>
                    <div class="habit-days">
                        ${last7Days.map(date => {
                            const dateStr = this.formatDate(date);
                            const completed = habit.completedDates?.includes(dateStr);
                            return `
                                <div class="day-dot ${completed ? 'completed' : ''}"
                                     onclick="app.toggleHabitDay(${index}, '${dateStr}')"
                                     title="${this.formatDateShort(date)}">
                                    ${completed ? '✓' : ''}
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        }).join('');
    }

    calculateHabitStreak(habit) {
        if (!habit.completedDates || habit.completedDates.length === 0) return 0;

        let streak = 0;
        const today = new Date();

        for (let i = 0; i < 365; i++) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = this.formatDate(date);

            if (habit.completedDates.includes(dateStr)) {
                streak++;
            } else if (i > 0) {
                break;
            }
        }

        return streak;
    }

    getLast7Days() {
        const days = [];
        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            days.push(date);
        }
        return days;
    }

    toggleHabitDay(index, dateStr) {
        const habit = this.data.habits[index];
        if (!habit.completedDates) {
            habit.completedDates = [];
        }

        const dateIndex = habit.completedDates.indexOf(dateStr);
        if (dateIndex > -1) {
            habit.completedDates.splice(dateIndex, 1);
        } else {
            habit.completedDates.push(dateStr);
        }

        this.saveData();
    }

    deleteHabit(index) {
        if (confirm('Are you sure you want to delete this habit?')) {
            this.data.habits.splice(index, 1);
            this.saveData();
        }
    }

    renderGoals() {
        const container = document.getElementById('goalsList');

        if (this.data.goals.length === 0) {
            container.innerHTML = '<p class="empty-state">No goals set. Define your goals to track progress!</p>';
            return;
        }

        container.innerHTML = this.data.goals.map((goal, index) => `
            <div class="goal-card">
                <div class="goal-header">
                    <div>
                        <div class="goal-title">${goal.title}</div>
                        <div class="goal-description">${goal.description}</div>
                    </div>
                    <button class="btn btn-danger btn-small" onclick="app.deleteGoal(${index})">Delete</button>
                </div>
                <div class="goal-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${goal.progress}%"></div>
                    </div>
                    <div class="progress-text">
                        <span>${goal.progress}% complete</span>
                        <span>Target: ${goal.targetDate}</span>
                    </div>
                </div>
                <div class="mt-1">
                    <input type="range" min="0" max="100" value="${goal.progress}"
                           class="form-input"
                           onchange="app.updateGoalProgress(${index}, this.value)"
                           style="width: 100%">
                </div>
            </div>
        `).join('');
    }

    updateGoalProgress(index, value) {
        this.data.goals[index].progress = parseInt(value);
        this.saveData();
    }

    deleteGoal(index) {
        if (confirm('Are you sure you want to delete this goal?')) {
            this.data.goals.splice(index, 1);
            this.saveData();
        }
    }

    renderMoods() {
        const container = document.getElementById('moodList');

        if (this.data.moods.length === 0) {
            container.innerHTML = '<p class="empty-state">No mood entries. Start logging your mood!</p>';
            return;
        }

        container.innerHTML = this.data.moods.slice().reverse().map((mood, index) => `
            <div class="mood-entry">
                <div class="mood-header">
                    <div class="mood-emoji">${mood.emoji}</div>
                    <div>
                        <div class="mood-date">${this.formatDateTime(new Date(mood.date))}</div>
                        <button class="btn btn-danger btn-small"
                                onclick="app.deleteMood(${this.data.moods.length - 1 - index})">
                            Delete
                        </button>
                    </div>
                </div>
                ${mood.note ? `<div class="mood-note">${mood.note}</div>` : ''}
            </div>
        `).join('');

        this.renderMoodChart();
    }

    renderMoodChart() {
        const ctx = document.getElementById('moodChart');
        if (!ctx) return;

        if (this.charts.mood) {
            this.charts.mood.destroy();
        }

        const moodValues = {
            '😄': 5,
            '😊': 4,
            '😐': 3,
            '😔': 2,
            '😢': 1
        };

        const last7Days = this.getLast7Days();
        const labels = last7Days.map(d => this.formatDateShort(d));
        const data = last7Days.map(date => {
            const dateStr = this.formatDate(date);
            const mood = this.data.moods.find(m => this.formatDate(new Date(m.date)) === dateStr);
            return mood ? moodValues[mood.emoji] : null;
        });

        this.charts.mood = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Mood',
                    data: data,
                    borderColor: 'rgba(139, 92, 246, 1)',
                    backgroundColor: 'rgba(139, 92, 246, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 5,
                        ticks: {
                            stepSize: 1,
                            callback: function(value) {
                                const moods = ['', '😢', '😔', '😐', '😊', '😄'];
                                return moods[value];
                            }
                        }
                    }
                }
            }
        });
    }

    deleteMood(index) {
        if (confirm('Are you sure you want to delete this mood entry?')) {
            this.data.moods.splice(index, 1);
            this.saveData();
        }
    }

    renderJournal() {
        const container = document.getElementById('journalList');

        if (this.data.journal.length === 0) {
            container.innerHTML = '<p class="empty-state">No journal entries. Start documenting your journey!</p>';
            return;
        }

        container.innerHTML = this.data.journal.slice().reverse().map((entry, index) => `
            <div class="journal-entry">
                <div class="journal-header">
                    <div>
                        <div class="journal-date">${this.formatDateTime(new Date(entry.date))}</div>
                        <div class="journal-title">${entry.title}</div>
                    </div>
                    <button class="btn btn-danger btn-small"
                            onclick="app.deleteJournal(${this.data.journal.length - 1 - index})">
                        Delete
                    </button>
                </div>
                <div class="journal-content">${entry.content}</div>
            </div>
        `).join('');
    }

    deleteJournal(index) {
        if (confirm('Are you sure you want to delete this journal entry?')) {
            this.data.journal.splice(index, 1);
            this.saveData();
        }
    }

    renderAnalytics() {
        this.renderHabitsChart();
        this.renderGoalsChart();
        this.renderActivityCalendar();
    }

    renderHabitsChart() {
        const ctx = document.getElementById('habitsChart');
        if (!ctx) return;

        if (this.charts.habits) {
            this.charts.habits.destroy();
        }

        const labels = this.data.habits.map(h => h.name);
        const data = this.data.habits.map(h => {
            const last30Days = 30;
            const completed = h.completedDates?.length || 0;
            return Math.round((completed / last30Days) * 100);
        });

        this.charts.habits = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: labels,
                datasets: [{
                    data: data,
                    backgroundColor: [
                        'rgba(99, 102, 241, 0.8)',
                        'rgba(139, 92, 246, 0.8)',
                        'rgba(59, 130, 246, 0.8)',
                        'rgba(16, 185, 129, 0.8)',
                        'rgba(245, 158, 11, 0.8)'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    renderGoalsChart() {
        const ctx = document.getElementById('goalsChart');
        if (!ctx) return;

        if (this.charts.goals) {
            this.charts.goals.destroy();
        }

        const labels = this.data.goals.map(g => g.title);
        const data = this.data.goals.map(g => g.progress);

        this.charts.goals = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Progress %',
                    data: data,
                    backgroundColor: 'rgba(16, 185, 129, 0.5)',
                    borderColor: 'rgba(16, 185, 129, 1)',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });
    }

    renderActivityCalendar() {
        const container = document.getElementById('activityCalendar');
        if (!container) return;

        const days = [];
        for (let i = 41; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            const dateStr = this.formatDate(date);

            const hasActivity = this.data.habits.some(habit =>
                habit.completedDates?.includes(dateStr)
            );

            days.push(`
                <div class="calendar-day ${hasActivity ? 'active' : ''}"
                     title="${this.formatDateShort(date)}">
                </div>
            `);
        }

        container.innerHTML = days.join('');
    }

    // ===== Modal Functions =====
    showModal(title, content) {
        document.getElementById('modalTitle').textContent = title;
        document.getElementById('modalBody').innerHTML = content;
        document.getElementById('modal').classList.add('active');
    }

    closeModal() {
        document.getElementById('modal').classList.remove('active');
    }

    showAddHabitModal() {
        const content = `
            <form onsubmit="app.addHabit(event)">
                <div class="form-group">
                    <label class="form-label">Habit Name</label>
                    <input type="text" class="form-input" id="habitName" required>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%">Add Habit</button>
            </form>
        `;
        this.showModal('Add New Habit', content);
    }

    addHabit(event) {
        event.preventDefault();
        const name = document.getElementById('habitName').value;

        this.data.habits.push({
            name: name,
            completedDates: [],
            createdAt: new Date().toISOString()
        });

        this.saveData();
        this.closeModal();
    }

    showAddGoalModal() {
        const content = `
            <form onsubmit="app.addGoal(event)">
                <div class="form-group">
                    <label class="form-label">Goal Title</label>
                    <input type="text" class="form-input" id="goalTitle" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Description</label>
                    <textarea class="form-textarea" id="goalDescription"></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Target Date</label>
                    <input type="date" class="form-input" id="goalTargetDate" required>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%">Add Goal</button>
            </form>
        `;
        this.showModal('Add New Goal', content);
    }

    addGoal(event) {
        event.preventDefault();
        const title = document.getElementById('goalTitle').value;
        const description = document.getElementById('goalDescription').value;
        const targetDate = document.getElementById('goalTargetDate').value;

        this.data.goals.push({
            title: title,
            description: description,
            targetDate: targetDate,
            progress: 0,
            createdAt: new Date().toISOString()
        });

        this.saveData();
        this.closeModal();
    }

    showAddMoodModal() {
        const content = `
            <form onsubmit="app.addMood(event)">
                <div class="form-group">
                    <label class="form-label">How are you feeling?</label>
                    <div class="mood-options">
                        <span class="mood-option" data-mood="😄" onclick="app.selectMood('😄')">😄</span>
                        <span class="mood-option" data-mood="😊" onclick="app.selectMood('😊')">😊</span>
                        <span class="mood-option" data-mood="😐" onclick="app.selectMood('😐')">😐</span>
                        <span class="mood-option" data-mood="😔" onclick="app.selectMood('😔')">😔</span>
                        <span class="mood-option" data-mood="😢" onclick="app.selectMood('😢')">😢</span>
                    </div>
                    <input type="hidden" id="selectedMood" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Note (Optional)</label>
                    <textarea class="form-textarea" id="moodNote" placeholder="What's on your mind?"></textarea>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%">Log Mood</button>
            </form>
        `;
        this.showModal('Log Your Mood', content);
    }

    selectMood(emoji) {
        document.querySelectorAll('.mood-option').forEach(el => {
            el.classList.remove('selected');
        });
        document.querySelector(`[data-mood="${emoji}"]`).classList.add('selected');
        document.getElementById('selectedMood').value = emoji;
    }

    addMood(event) {
        event.preventDefault();
        const emoji = document.getElementById('selectedMood').value;
        const note = document.getElementById('moodNote').value;

        this.data.moods.push({
            emoji: emoji,
            note: note,
            date: new Date().toISOString()
        });

        this.saveData();
        this.closeModal();
    }

    showAddJournalModal() {
        const content = `
            <form onsubmit="app.addJournal(event)">
                <div class="form-group">
                    <label class="form-label">Title</label>
                    <input type="text" class="form-input" id="journalTitle" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Entry</label>
                    <textarea class="form-textarea" id="journalContent"
                              style="min-height: 200px" required></textarea>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%">Save Entry</button>
            </form>
        `;
        this.showModal('New Journal Entry', content);
    }

    addJournal(event) {
        event.preventDefault();
        const title = document.getElementById('journalTitle').value;
        const content = document.getElementById('journalContent').value;

        this.data.journal.push({
            title: title,
            content: content,
            date: new Date().toISOString()
        });

        this.saveData();
        this.closeModal();
    }

    // ===== Excel Import/Export =====
    importExcel() {
        const input = document.getElementById('fileInput');
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const data = new Uint8Array(event.target.result);
                    const workbook = XLSX.read(data, { type: 'array' });

                    // Import Habits
                    if (workbook.SheetNames.includes('Habits')) {
                        const habitSheet = workbook.Sheets['Habits'];
                        const habits = XLSX.utils.sheet_to_json(habitSheet);
                        habits.forEach(h => {
                            this.data.habits.push({
                                name: h.Name || h.name,
                                completedDates: [],
                                createdAt: new Date().toISOString()
                            });
                        });
                    }

                    // Import Goals
                    if (workbook.SheetNames.includes('Goals')) {
                        const goalSheet = workbook.Sheets['Goals'];
                        const goals = XLSX.utils.sheet_to_json(goalSheet);
                        goals.forEach(g => {
                            this.data.goals.push({
                                title: g.Title || g.title,
                                description: g.Description || g.description || '',
                                targetDate: g.TargetDate || g.targetDate || '',
                                progress: parseInt(g.Progress || g.progress || 0),
                                createdAt: new Date().toISOString()
                            });
                        });
                    }

                    // Import Journal
                    if (workbook.SheetNames.includes('Journal')) {
                        const journalSheet = workbook.Sheets['Journal'];
                        const entries = XLSX.utils.sheet_to_json(journalSheet);
                        entries.forEach(e => {
                            this.data.journal.push({
                                title: e.Title || e.title,
                                content: e.Content || e.content || '',
                                date: e.Date || new Date().toISOString()
                            });
                        });
                    }

                    this.saveData();
                    alert('Data imported successfully!');
                } catch (error) {
                    alert('Error importing file: ' + error.message);
                }
            };
            reader.readAsArrayBuffer(file);
        };
        input.click();
    }

    exportExcel() {
        const wb = XLSX.utils.book_new();

        // Export Habits
        const habitsData = this.data.habits.map(h => ({
            Name: h.name,
            Streak: this.calculateHabitStreak(h),
            TotalCompletions: h.completedDates?.length || 0
        }));
        const habitsSheet = XLSX.utils.json_to_sheet(habitsData);
        XLSX.utils.book_append_sheet(wb, habitsSheet, 'Habits');

        // Export Goals
        const goalsData = this.data.goals.map(g => ({
            Title: g.title,
            Description: g.description,
            Progress: g.progress,
            TargetDate: g.targetDate
        }));
        const goalsSheet = XLSX.utils.json_to_sheet(goalsData);
        XLSX.utils.book_append_sheet(wb, goalsSheet, 'Goals');

        // Export Moods
        const moodsData = this.data.moods.map(m => ({
            Date: this.formatDateTime(new Date(m.date)),
            Mood: m.emoji,
            Note: m.note
        }));
        const moodsSheet = XLSX.utils.json_to_sheet(moodsData);
        XLSX.utils.book_append_sheet(wb, moodsSheet, 'Moods');

        // Export Journal
        const journalData = this.data.journal.map(j => ({
            Date: this.formatDateTime(new Date(j.date)),
            Title: j.title,
            Content: j.content
        }));
        const journalSheet = XLSX.utils.json_to_sheet(journalData);
        XLSX.utils.book_append_sheet(wb, journalSheet, 'Journal');

        // Save file
        const filename = `life-tracker-export-${this.formatDate(new Date())}.xlsx`;
        XLSX.writeFile(wb, filename);
    }

    // ===== Utility Functions =====
    formatDate(date) {
        return date.toISOString().split('T')[0];
    }

    formatDateShort(date) {
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }

    formatDateTime(date) {
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }
}

// Initialize app
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new LifeTracker();
});
