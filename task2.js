// DOM Elements
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const contactForm = document.getElementById('contactForm');
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const clearCompletedBtn = document.getElementById('clearCompletedBtn');
const markAllBtn = document.getElementById('markAllBtn');
const filterBtns = document.querySelectorAll('.filter-btn');
const successModal = document.getElementById('successModal');
const modalClose = document.querySelector('.modal-close');
const modalOkBtn = document.getElementById('modalOkBtn');

// To-Do List Implementation
let tasks = JSON.parse(localStorage.getItem('tasks')) || [
    { id: 1, text: 'Complete contact form validation', completed: true, category: 'work' },
    { id: 2, text: 'Implement responsive navigation', completed: true, category: 'work' },
    { id: 3, text: 'Buy groceries', completed: false, category: 'shopping' },
    { id: 4, text: 'Learn CSS Grid', completed: false, category: 'learning' }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initTodoList();
    initContactForm();
    initModal();
    updateFooterYear();
});

// Navigation Functions
function initNavigation() {
    // Mobile menu toggle
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            navMenu.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                navMenu.classList.remove('active');
                menuToggle.querySelector('i').classList.remove('fa-times');
                menuToggle.querySelector('i').classList.add('fa-bars');
                
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Set active nav item based on scroll
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
                const currentId = section.getAttribute('id');
                document.querySelectorAll('.nav-item').forEach(item => {
                    item.classList.remove('active');
                    if (item.querySelector('a').getAttribute('href') === `#${currentId}`) {
                        item.classList.add('active');
                    }
                });
            }
        });
    });
}

// Contact Form Functions
function initContactForm() {
    // Form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Reset previous errors
        clearErrors();
        
        // Validation flags
        let isValid = true;
        
        // Name validation
        if (!name) {
            showError('nameError', 'Name is required');
            isValid = false;
        } else if (name.length < 2) {
            showError('nameError', 'Name must be at least 2 characters');
            isValid = false;
        }
        
        // Email validation
        if (!email) {
            showError('emailError', 'Email is required');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError('emailError', 'Please enter a valid email address');
            isValid = false;
        }
        
        // Message validation
        if (!message) {
            showError('messageError', 'Message is required');
            isValid = false;
        } else if (message.length < 10) {
            showError('messageError', 'Message must be at least 10 characters');
            isValid = false;
        }
        
        if (isValid) {
            // Show success feedback
            showFormFeedback('Form submitted successfully!', 'success');
            
            // Simulate form submission
            console.log('Form Data:', {
                name: name,
                email: email,
                subject: document.getElementById('subject').value,
                message: message,
                newsletter: document.getElementById('newsletter').checked
            });
            
            // Reset form
            contactForm.reset();
            
            // Show success modal
            setTimeout(() => {
                successModal.classList.add('show');
            }, 500);
        } else {
            showFormFeedback('Please fix the errors above', 'error');
        }
    });

    // Real-time form validation
    const formInputs = contactForm.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
}

// Field validation function
function validateField(field) {
    const value = field.value.trim();
    const fieldId = field.id + 'Error';
    
    switch(field.id) {
        case 'name':
            if (!value) {
                showError(fieldId, 'Name is required');
            } else if (value.length < 2) {
                showError(fieldId, 'Name must be at least 2 characters');
            } else {
                clearError(fieldId);
            }
            break;
            
        case 'email':
            if (!value) {
                showError(fieldId, 'Email is required');
            } else if (!isValidEmail(value)) {
                showError(fieldId, 'Please enter a valid email');
            } else {
                clearError(fieldId);
            }
            break;
            
        case 'message':
            if (!value) {
                showError(fieldId, 'Message is required');
            } else if (value.length < 10) {
                showError(fieldId, 'Message must be at least 10 characters');
            } else {
                clearError(fieldId);
            }
            break;
    }
}

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Error handling functions
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        const inputElement = document.getElementById(elementId.replace('Error', ''));
        if (inputElement) {
            inputElement.classList.add('error');
        }
    }
}

function clearError(elementId) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = '';
        const inputElement = document.getElementById(elementId.replace('Error', ''));
        if (inputElement) {
            inputElement.classList.remove('error');
        }
    }
}

function clearErrors() {
    document.querySelectorAll('.error-message').forEach(el => {
        el.textContent = '';
    });
    document.querySelectorAll('.form-group input, .form-group textarea').forEach(el => {
        el.classList.remove('error');
    });
}

function clearFieldError(field) {
    const errorId = field.id + 'Error';
    clearError(errorId);
    field.classList.remove('error');
}

function showFormFeedback(message, type) {
    const feedback = document.getElementById('formFeedback');
    feedback.textContent = message;
    feedback.className = `form-feedback ${type}`;
    feedback.style.display = 'block';
    
    setTimeout(() => {
        feedback.style.display = 'none';
    }, 5000);
}

// To-Do List Functions
function initTodoList() {
    // Add task button event
    addTaskBtn.addEventListener('click', addTask);
    
    // Clear completed button event
    clearCompletedBtn.addEventListener('click', clearCompleted);
    
    // Mark all complete button event
    markAllBtn.addEventListener('click', markAllComplete);
    
    // Add task on Enter key
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });
    
    // Filter buttons
    filterBtns.forEach(btn => {
        if (btn.closest('.todo-filters')) {
            btn.addEventListener('click', function() {
                document.querySelectorAll('.todo-filters .filter-btn').forEach(b => {
                    b.classList.remove('active');
                });
                this.classList.add('active');
                
                const filter = this.dataset.filter;
                renderTasks(filter);
            });
        }
    });
    
    // Initial render
    renderTasks();
    
    // Check if we should show empty state
    if (tasks.length === 0) {
        showEmptyState();
    } else {
        hideEmptyState();
    }
}

// Add task function
function addTask() {
    const taskText = taskInput.value.trim();
    const category = document.getElementById('taskCategory').value;
    
    if (!taskText) {
        alert('Please enter a task');
        return;
    }
    
    const task = {
        id: Date.now(),
        text: taskText,
        completed: false,
        category: category,
        createdAt: new Date().toISOString()
    };
    
    tasks.push(task);
    saveTasks();
    renderTasks(getCurrentFilter());
    taskInput.value = '';
    updateTaskStats();
    
    // Visual feedback
    const originalHtml = addTaskBtn.innerHTML;
    addTaskBtn.innerHTML = '<i class="fas fa-check"></i> Added!';
    addTaskBtn.classList.add('added');
    
    setTimeout(() => {
        addTaskBtn.innerHTML = originalHtml;
        addTaskBtn.classList.remove('added');
    }, 1000);
    
    // Hide empty state
    hideEmptyState();
}

// Render tasks
function renderTasks(filter = 'all') {
    taskList.innerHTML = '';
    
    const filteredTasks = tasks.filter(task => {
        if (filter === 'completed') return task.completed;
        if (filter === 'pending') return !task.completed;
        if (filter === 'work') return task.category === 'work';
        return true;
    });
    
    if (filteredTasks.length === 0) {
        showEmptyState();
        return;
    }
    
    filteredTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = task.completed ? 'completed' : '';
        li.innerHTML = `
            <input type="checkbox" ${task.completed ? 'checked' : ''} 
                   onchange="toggleTask(${task.id})">
            <span class="task-text">${task.text}</span>
            <span class="task-category">${task.category}</span>
            <div class="task-actions">
                <button class="btn-remove" onclick="removeTask(${task.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        taskList.appendChild(li);
    });
    
    hideEmptyState();
}

// Toggle task completion - MUST BE GLOBAL for onclick to work
window.toggleTask = function(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderTasks(getCurrentFilter());
        updateTaskStats();
    }
}

// Remove task - MUST BE GLOBAL for onclick to work
window.removeTask = function(id) {
    if (confirm('Are you sure you want to remove this task?')) {
        tasks = tasks.filter(t => t.id !== id);
        saveTasks();
        renderTasks(getCurrentFilter());
        updateTaskStats();
        
        // Show empty state if no tasks left
        if (tasks.length === 0) {
            showEmptyState();
        }
    }
}

// Clear completed tasks
function clearCompleted() {
    const completedCount = tasks.filter(t => t.completed).length;
    if (completedCount === 0) {
        alert('No completed tasks to clear');
        return;
    }
    
    if (confirm(`Clear ${completedCount} completed tasks?`)) {
        tasks = tasks.filter(t => !t.completed);
        saveTasks();
        renderTasks(getCurrentFilter());
        updateTaskStats();
        
        // Show empty state if no tasks left
        if (tasks.length === 0) {
            showEmptyState();
        }
    }
}

// Mark all tasks as complete
function markAllComplete() {
    if (tasks.length === 0) {
        alert('No tasks to mark complete');
        return;
    }
    
    tasks.forEach(task => task.completed = true);
    saveTasks();
    renderTasks(getCurrentFilter());
    updateTaskStats();
}

// Get current filter
function getCurrentFilter() {
    const activeFilter = document.querySelector('.todo-filters .filter-btn.active');
    return activeFilter ? activeFilter.dataset.filter : 'all';
}

// Update task statistics
function updateTaskStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    
    document.getElementById('totalTasks').textContent = total;
    document.getElementById('completedTasks').textContent = completed;
}

// Show/hide empty state
function showEmptyState() {
    if (emptyState) {
        emptyState.style.display = 'block';
    }
    if (taskList) {
        taskList.style.display = 'none';
    }
}

function hideEmptyState() {
    if (emptyState) {
        emptyState.style.display = 'none';
    }
    if (taskList) {
        taskList.style.display = 'block';
    }
}

// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Modal Functions
function initModal() {
    modalClose.addEventListener('click', () => {
        successModal.classList.remove('show');
    });

    modalOkBtn.addEventListener('click', () => {
        successModal.classList.remove('show');
    });

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === successModal) {
            successModal.classList.remove('show');
        }
    });
}

// Footer Functions
function updateFooterYear() {
    const yearElement = document.querySelector('.footer-bottom p:first-child');
    if (yearElement) {
        yearElement.innerHTML = `&copy; ${new Date().getFullYear()} TaskMaster Pro Challenge. All rights reserved.`;
    }
}

// Add animation for button click
document.addEventListener('DOMContentLoaded', () => {
    // Add click animation to all buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    
    // Add hover effect to cards
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});