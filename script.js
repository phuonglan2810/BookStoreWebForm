class AuthManager {
    constructor() {
        this.currentUser = null;
        this.users = JSON.parse(localStorage.getItem('users')) || [];
        
        this.initializeAuthElements();
        this.bindAuthEvents();
        this.checkAuthStatus();
    }

    initializeAuthElements() {
        this.authContainer = document.getElementById('authContainer');
        this.appContainer = document.getElementById('appContainer');
        this.loginForm = document.getElementById('loginForm');
        this.registerForm = document.getElementById('registerForm');
        this.showRegisterBtn = document.getElementById('showRegister');
        this.showLoginBtn = document.getElementById('showLogin');
        this.loginFormElement = document.getElementById('loginFormElement');
        this.registerFormElement = document.getElementById('registerFormElement');
        this.logoutBtn = document.getElementById('logoutBtn');
        this.userNameEl = document.getElementById('userName');
        this.userAvatarEl = document.getElementById('userAvatar');
    }

    bindAuthEvents() {
        this.showRegisterBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.showRegisterForm();
        });

        this.showLoginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.showLoginForm();
        });

        this.loginFormElement.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        this.registerFormElement.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleRegister();
        });

        if (this.logoutBtn) {
            this.logoutBtn.addEventListener('click', () => {
                this.handleLogout();
            });
        }
    }

    showRegisterForm() {
        this.loginForm.classList.add('hidden');
        this.registerForm.classList.remove('hidden');
    }

    showLoginForm() {
        this.registerForm.classList.add('hidden');
        this.loginForm.classList.remove('hidden');
    }

    handleLogin() {
        const username = document.getElementById('loginUsername').value.trim();
        const password = document.getElementById('loginPassword').value;

        if (!username || !password) {
            this.showAlert('Vui lòng nhập đầy đủ thông tin!', 'error');
            return;
        }

        const user = this.users.find(u => u.username === username && u.password === password);
        
        if (user) {
            this.currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));
            this.showApp();
            this.showAlert(`Chào mừng ${user.fullName}!`, 'success');
        } else {
            this.showAlert('Tên đăng nhập hoặc mật khẩu không đúng!', 'error');
        }
    }

    handleRegister() {
        const username = document.getElementById('registerUsername').value.trim();
        const email = document.getElementById('registerEmail').value.trim();
        const fullName = document.getElementById('registerFullName').value.trim();
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirmPassword').value;

        // Validation
        if (!username || !email || !fullName || !password || !confirmPassword) {
            this.showAlert('Vui lòng điền đầy đủ thông tin!', 'error');
            return;
        }

        if (password !== confirmPassword) {
            this.showAlert('Mật khẩu xác nhận không khớp!', 'error');
            return;
        }

        if (password.length < 6) {
            this.showAlert('Mật khẩu phải có ít nhất 6 ký tự!', 'error');
            return;
        }

        if (this.users.find(u => u.username === username)) {
            this.showAlert('Tên đăng nhập đã tồn tại!', 'error');
            return;
        }

        if (this.users.find(u => u.email === email)) {
            this.showAlert('Email đã được sử dụng!', 'error');
            return;
        }

        // Create new user
        const newUser = {
            id: Date.now().toString(),
            username,
            email,
            fullName,
            password,
            createdAt: new Date().toISOString(),
            avatar: fullName.charAt(0).toUpperCase()
        };

        this.users.push(newUser);
        localStorage.setItem('users', JSON.stringify(this.users));
        
        this.showAlert('Đăng ký thành công! Vui lòng đăng nhập.', 'success');
        this.showLoginForm();
        this.clearRegisterForm();
    }

    handleLogout() {
        if (confirm('Bạn có chắc chắn muốn đăng xuất?')) {
            this.currentUser = null;
            localStorage.removeItem('currentUser');
            this.showAuth();
            this.showAlert('Đã đăng xuất thành công!', 'success');
        }
    }

    checkAuthStatus() {
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.showApp();
        } else {
            this.showAuth();
        }
    }

    showAuth() {
        this.authContainer.classList.remove('hidden');
        this.appContainer.classList.add('hidden');
        this.clearForms();
    }

    showApp() {
        this.authContainer.classList.add('hidden');
        this.appContainer.classList.remove('hidden');
        this.updateUserProfile();
        
        // Initialize task manager if not already initialized
        if (!window.taskManager) {
            window.taskManager = new TaskManager();
        } else {
            window.taskManager.loadUserTasks();
        }
    }

    updateUserProfile() {
        if (this.currentUser) {
            this.userNameEl.textContent = this.currentUser.fullName;
            this.userAvatarEl.innerHTML = `<span style="font-weight: 600;">${this.currentUser.avatar}</span>`;
        }
    }

    clearForms() {
        this.loginFormElement.reset();
        this.registerFormElement.reset();
    }

    clearRegisterForm() {
        this.registerFormElement.reset();
    }

    showAlert(message, type = 'info') {
        // Create alert element
        const alert = document.createElement('div');
        alert.className = `alert alert-${type}`;
        alert.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;

        // Add styles
        alert.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#48bb78' : type === 'error' ? '#f56565' : '#4299e1'};
            color: white;
            padding: 12px 20px;
            border-radius: 10px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 10px;
            font-weight: 500;
            animation: slideInRight 0.3s ease;
        `;

        document.body.appendChild(alert);

        // Remove after 3 seconds
        setTimeout(() => {
            alert.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (alert.parentNode) {
                    alert.parentNode.removeChild(alert);
                }
            }, 300);
        }, 3000);
    }

    getCurrentUser() {
        return this.currentUser;
    }
}

class TaskManager {
    constructor() {
        this.currentFilter = 'all';
        this.editingTaskId = null;
        
        this.initializeElements();
        this.bindEvents();
        this.loadUserTasks();
        this.renderTasks();
        this.updateStats();
        this.setDefaultDate();
    }

    loadUserTasks() {
        const currentUser = window.authManager.getCurrentUser();
        if (currentUser) {
            const userTasksKey = `tasks_${currentUser.id}`;
            this.tasks = JSON.parse(localStorage.getItem(userTasksKey)) || [];
        } else {
            this.tasks = [];
        }
    }

    initializeElements() {
        this.taskInput = document.getElementById('taskInput');
        this.prioritySelect = document.getElementById('prioritySelect');
        this.dueDateInput = document.getElementById('dueDateInput');
        this.addTaskBtn = document.getElementById('addTaskBtn');
        this.tasksContainer = document.getElementById('tasksContainer');
        this.emptyState = document.getElementById('emptyState');
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.taskTemplate = document.getElementById('taskTemplate');
        
        // Modal elements
        this.editModal = document.getElementById('editModal');
        this.editTaskInput = document.getElementById('editTaskInput');
        this.editPrioritySelect = document.getElementById('editPrioritySelect');
        this.editDueDateInput = document.getElementById('editDueDateInput');
        this.closeModalBtn = document.getElementById('closeModal');
        this.cancelEditBtn = document.getElementById('cancelEdit');
        this.saveEditBtn = document.getElementById('saveEdit');
        
        // Stats elements
        this.totalTasksEl = document.getElementById('totalTasks');
        this.completedTasksEl = document.getElementById('completedTasks');
        this.pendingTasksEl = document.getElementById('pendingTasks');
    }

    bindEvents() {
        // Add task
        this.addTaskBtn.addEventListener('click', () => this.addTask());
        this.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTask();
        });

        // Filter buttons
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setFilter(e.target.dataset.filter);
            });
        });

        // Modal events
        this.closeModalBtn.addEventListener('click', () => this.closeModal());
        this.cancelEditBtn.addEventListener('click', () => this.closeModal());
        this.saveEditBtn.addEventListener('click', () => this.saveEdit());
        
        // Close modal on outside click
        this.editModal.addEventListener('click', (e) => {
            if (e.target === this.editModal) this.closeModal();
        });

        // Close modal on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.editModal.classList.contains('show')) {
                this.closeModal();
            }
        });
    }

    setDefaultDate() {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        this.dueDateInput.value = tomorrow.toISOString().split('T')[0];
    }

    addTask() {
        const text = this.taskInput.value.trim();
        const priority = this.prioritySelect.value;
        const dueDate = this.dueDateInput.value;

        if (!text) {
            this.taskInput.focus();
            return;
        }

        const task = {
            id: Date.now().toString(),
            text,
            priority,
            dueDate,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.tasks.unshift(task);
        this.saveTasks();
        this.renderTasks();
        this.updateStats();
        this.clearForm();
        
        // Add smooth scroll to new task
        setTimeout(() => {
            const newTaskElement = document.querySelector(`[data-task-id="${task.id}"]`);
            if (newTaskElement) {
                newTaskElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }, 100);
    }

    clearForm() {
        this.taskInput.value = '';
        this.prioritySelect.value = 'medium';
        this.setDefaultDate();
        this.taskInput.focus();
    }

    deleteTask(taskId) {
        if (confirm('Bạn có chắc chắn muốn xóa công việc này?')) {
            this.tasks = this.tasks.filter(task => task.id !== taskId);
            this.saveTasks();
            this.renderTasks();
            this.updateStats();
        }
    }

    toggleTask(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            task.completed = !task.completed;
            task.completedAt = task.completed ? new Date().toISOString() : null;
            this.saveTasks();
            this.renderTasks();
            this.updateStats();
        }
    }

    editTask(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            this.editingTaskId = taskId;
            this.editTaskInput.value = task.text;
            this.editPrioritySelect.value = task.priority;
            this.editDueDateInput.value = task.dueDate;
            this.showModal();
        }
    }

    showModal() {
        this.editModal.classList.add('show');
        this.editTaskInput.focus();
        document.body.style.overflow = 'hidden';
    }

    closeModal() {
        this.editModal.classList.remove('show');
        this.editingTaskId = null;
        document.body.style.overflow = '';
    }

    saveEdit() {
        if (!this.editingTaskId) return;

        const text = this.editTaskInput.value.trim();
        const priority = this.editPrioritySelect.value;
        const dueDate = this.editDueDateInput.value;

        if (!text) {
            this.editTaskInput.focus();
            return;
        }

        const task = this.tasks.find(t => t.id === this.editingTaskId);
        if (task) {
            task.text = text;
            task.priority = priority;
            task.dueDate = dueDate;
            task.updatedAt = new Date().toISOString();
            
            this.saveTasks();
            this.renderTasks();
            this.updateStats();
            this.closeModal();
        }
    }

    setFilter(filter) {
        this.currentFilter = filter;
        
        // Update active button
        this.filterBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });
        
        this.renderTasks();
    }

    getFilteredTasks() {
        switch (this.currentFilter) {
            case 'completed':
                return this.tasks.filter(task => task.completed);
            case 'pending':
                return this.tasks.filter(task => !task.completed);
            case 'high':
                return this.tasks.filter(task => task.priority === 'high');
            default:
                return this.tasks;
        }
    }

    renderTasks() {
        const filteredTasks = this.getFilteredTasks();
        
        if (filteredTasks.length === 0) {
            this.tasksContainer.innerHTML = '';
            this.emptyState.classList.remove('hidden');
            return;
        }

        this.emptyState.classList.add('hidden');
        this.tasksContainer.innerHTML = '';

        filteredTasks.forEach(task => {
            const taskElement = this.createTaskElement(task);
            this.tasksContainer.appendChild(taskElement);
        });
    }

    createTaskElement(task) {
        const template = this.taskTemplate.content.cloneNode(true);
        const taskItem = template.querySelector('.task-item');
        
        taskItem.dataset.taskId = task.id;
        taskItem.dataset.priority = task.priority;
        
        // Task content
        const checkbox = template.querySelector('.task-checkbox');
        const taskText = template.querySelector('.task-text');
        const priorityBadge = template.querySelector('.priority-badge');
        const dueDate = template.querySelector('.due-date');
        const editBtn = template.querySelector('.edit-btn');
        const deleteBtn = template.querySelector('.delete-btn');

        checkbox.checked = task.completed;
        if (task.completed) {
            taskItem.classList.add('completed');
        }

        taskText.textContent = task.text;
        
        priorityBadge.textContent = this.getPriorityText(task.priority);
        priorityBadge.className = `priority-badge ${task.priority}`;
        
        if (task.dueDate) {
            const date = new Date(task.dueDate);
            const today = new Date();
            const diffDays = Math.ceil((date - today) / (1000 * 60 * 60 * 24));
            
            let dateText = date.toLocaleDateString('vi-VN');
            if (diffDays === 0) dateText += ' (Hôm nay)';
            else if (diffDays === 1) dateText += ' (Ngày mai)';
            else if (diffDays < 0) dateText += ' (Quá hạn)';
            
            dueDate.textContent = dateText;
            
            if (diffDays < 0 && !task.completed) {
                dueDate.style.color = '#e53e3e';
                dueDate.style.fontWeight = '600';
            }
        } else {
            dueDate.textContent = 'Không có hạn';
        }

        // Event listeners
        checkbox.addEventListener('change', () => this.toggleTask(task.id));
        editBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.editTask(task.id);
        });
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.deleteTask(task.id);
        });

        return template;
    }

    getPriorityText(priority) {
        const priorityMap = {
            'high': 'Cao',
            'medium': 'Trung bình',
            'low': 'Thấp'
        };
        return priorityMap[priority] || priority;
    }

    updateStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(task => task.completed).length;
        const pending = total - completed;

        this.totalTasksEl.textContent = total;
        this.completedTasksEl.textContent = completed;
        this.pendingTasksEl.textContent = pending;

        // Animate stats update
        [this.totalTasksEl, this.completedTasksEl, this.pendingTasksEl].forEach(el => {
            el.style.transform = 'scale(1.1)';
            setTimeout(() => {
                el.style.transform = 'scale(1)';
            }, 200);
        });
    }

    saveTasks() {
        const currentUser = window.authManager.getCurrentUser();
        if (currentUser) {
            const userTasksKey = `tasks_${currentUser.id}`;
            localStorage.setItem(userTasksKey, JSON.stringify(this.tasks));
        }
    }

    // Export/Import functionality (bonus feature)
    exportTasks() {
        const dataStr = JSON.stringify(this.tasks, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'tasks-export.json';
        link.click();
        URL.revokeObjectURL(url);
    }

    importTasks(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const importedTasks = JSON.parse(e.target.result);
                if (Array.isArray(importedTasks)) {
                    this.tasks = importedTasks;
                    this.saveTasks();
                    this.renderTasks();
                    this.updateStats();
                    alert('Đã nhập dữ liệu thành công!');
                } else {
                    throw new Error('Invalid format');
                }
            } catch (error) {
                alert('Lỗi: Định dạng file không hợp lệ!');
            }
        };
        reader.readAsText(file);
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize authentication manager first
    window.authManager = new AuthManager();
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + N to focus on new task input
    if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        document.getElementById('taskInput').focus();
    }
    
    // Ctrl/Cmd + E to export tasks
    if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
        e.preventDefault();
        window.taskManager.exportTasks();
    }
});