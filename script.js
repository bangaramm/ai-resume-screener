// DOM Elements
const signinBtn = document.getElementById('signin-btn');
const signupBtn = document.getElementById('signup-btn');
const modal = document.getElementById('auth-modal');
const closeModal = document.getElementById('close-modal');
const modalTitle = document.getElementById('modal-title');
const authForm = document.getElementById('auth-form');
const authSubmit = document.getElementById('auth-submit');
const switchAuth = document.getElementById('switch-auth');
const tryNowBtn = document.getElementById('try-now');
const screenerSection = document.getElementById('screener');
const resumeForm = document.getElementById('resume-form');
const resultsDiv = document.getElementById('results');
const scoreValue = document.getElementById('score-value');
const progressFill = document.getElementById('progress-fill');
const suggestionText = document.getElementById('suggestion-text');
const contactForm = document.getElementById('contact-form');

// Modal Handling
signinBtn.addEventListener('click', () => {
    modal.classList.remove('hidden');
    modalTitle.textContent = 'Sign In';
    authSubmit.textContent = 'Sign In';
});

signupBtn.addEventListener('click', () => {
    modal.classList.remove('hidden');
    modalTitle.textContent = 'Sign Up';
    authSubmit.textContent = 'Sign Up';
});

closeModal.addEventListener('click', () => {
    modal.classList.add('hidden');
});

switchAuth.addEventListener('click', (e) => {
    e.preventDefault();
    if (modalTitle.textContent === 'Sign In') {
        modalTitle.textContent = 'Sign Up';
        authSubmit.textContent = 'Sign Up';
        switchAuth.innerHTML = 'Already have an account? <a href="#">Sign In</a>';
    } else {
        modalTitle.textContent = 'Sign In';
        authSubmit.textContent = 'Sign In';
        switchAuth.innerHTML = 'Don\'t have an account? <a href="#">Sign Up</a>';
    }
});

// Auth Form Submission
authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert(`${modalTitle.textContent} successful!`);
    modal.classList.add('hidden');
});

// Try Now Button
tryNowBtn.addEventListener('click', () => {
    screenerSection.classList.remove('hidden');
    screenerSection.scrollIntoView({ behavior: 'smooth' });
});

// Resume Form Submission (Simulated AI Analysis)
resumeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const resumeText = document.getElementById('resume-text').value;
    const jobDesc = document.getElementById('job-description').value;

    // Simulate analysis
    const matchScore = Math.floor(Math.random() * 100) + 1; // Random score for demo
    scoreValue.textContent = `${matchScore}%`;
    progressFill.style.width = `${matchScore}%`;

    // Sample suggestions
    suggestionText.textContent = 'Add more keywords like "team collaboration" to improve match. Tailor your resume to highlight relevant experience.';

    // Show results with animation
    resultsDiv.classList.remove('hidden');

    // Chart.js for keyword chart
    const ctx = document.getElementById('keyword-chart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Skills Match', 'Experience', 'Education'],
            datasets: [{
                label: 'Match Percentage',
                data: [matchScore, Math.floor(Math.random() * 100), Math.floor(Math.random() * 100)],
                backgroundColor: ['#4CAF50', '#FF9800', '#2196F3'],
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
});

// Contact Form Submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Message sent successfully!');
    contactForm.reset();
});

// Smooth Scrolling for Nav Links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});