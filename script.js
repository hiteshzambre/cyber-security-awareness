// Navigation Functionality
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
    
    // Update active button
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

// Open external links
function openNewsLink(url) {
    window.open(url, '_blank');
}

function openContactLink(url) {
    window.open(url, '_blank');
}

function downloadResource(filename) {
    alert(`Downloading ${filename} - In a real implementation, this would download the file.`);
    // In a real implementation, this would trigger a file download
}

// Common Threats Tab Functionality
document.addEventListener('DOMContentLoaded', function() {
    const threatTabs = document.querySelectorAll('.threat-tab');
    const threatContents = document.querySelectorAll('.threat-content');
    
    threatTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs and contents
            threatTabs.forEach(t => t.classList.remove('active'));
            threatContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab
            tab.classList.add('active');
            
            // Show corresponding content
            const threatType = tab.getAttribute('data-threat');
            document.getElementById(`${threatType}-content`).classList.add('active');
        });
    });
});

// Quiz Data
const quizData = [
    {
        question: "What is the official helpline number for cyber crime complaints in India?",
        options: [
            "100",
            "112",
            "1930",
            "1098"
        ],
        correct: 2,
        explanation: "1930 is the national helpline number for cyber crime complaints in India, operated by the Ministry of Home Affairs."
    },
    {
        question: "Which Indian organization is responsible for responding to computer security incidents?",
        options: [
            "NIC",
            "CERT-In",
            "UIDAI",
            "NPCI"
        ],
        correct: 1,
        explanation: "CERT-In (Indian Computer Emergency Response Team) is the national agency for responding to computer security incidents."
    },
    {
        question: "What should you do if you receive a suspicious UPI payment request?",
        options: [
            "Accept it to see what happens",
            "Share your UPI PIN to verify",
            "Ignore it and report to your bank",
            "Forward it to friends to warn them"
        ],
        correct: 2,
        explanation: "Never accept suspicious UPI requests or share your UPI PIN. Report such incidents to your bank immediately."
    },
    {
        question: "Which of these is a common KYC-related fraud in India?",
        options: [
            "Fake bank representatives asking for documents",
            "Legitimate bank KYC updates",
            "Government tax refund calls",
            "All of the above"
        ],
        correct: 0,
        explanation: "Scammers often impersonate bank representatives to obtain KYC documents. Always verify through official channels."
    },
    {
        question: "What is the recommended way to secure your Aadhaar information?",
        options: [
            "Share it freely for verification",
            "Lock your Aadhaar biometrics when not needed",
            "Post it on social media for convenience",
            "Store it in unencrypted files"
        ],
        correct: 1,
        explanation: "The UIDAI provides the option to lock your Aadhaar biometrics to prevent unauthorized use."
    }
];

// Quiz State
let currentQuestion = 0;
let userScore = 0;
let userAnswers = new Array(quizData.length).fill(null);

// DOM Elements
const quizContent = document.getElementById('quizContent');
const quizProgress = document.getElementById('quizProgress');
const prevQuestionBtn = document.getElementById('prevQuestion');
const nextQuestionBtn = document.getElementById('nextQuestion');
const quizScore = document.getElementById('quizScore');
const quizContainer = document.getElementById('quizContainer');

// Initialize Quiz
function initQuiz() {
    showQuestion();
    updateProgress();
    updateNavigation();
}

// Show Current Question
function showQuestion() {
    const question = quizData[currentQuestion];
    
    let optionsHTML = '';
    question.options.forEach((option, index) => {
        const isSelected = userAnswers[currentQuestion] === index;
        const optionClass = isSelected ? 'quiz-option selected' : 'quiz-option';
        
        optionsHTML += `
            <div class="${optionClass}" data-index="${index}">
                <input type="radio" id="option${index}" name="quizOption" ${isSelected ? 'checked' : ''}>
                <label for="option${index}">${option}</label>
            </div>
        `;
    });
    
    quizContent.innerHTML = `
        <div class="quiz-question">${question.question}</div>
        <div class="quiz-options">${optionsHTML}</div>
    `;
    
    // Add event listeners to options
    document.querySelectorAll('.quiz-option').forEach(option => {
        option.addEventListener('click', () => {
            // Remove selected class from all options
            document.querySelectorAll('.quiz-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Add selected class to clicked option
            option.classList.add('selected');
            
            // Store user's answer
            userAnswers[currentQuestion] = parseInt(option.getAttribute('data-index'));
            
            // Update navigation
            updateNavigation();
        });
    });
}

// Update Progress Bar
function updateProgress() {
    const progress = ((currentQuestion + 1) / quizData.length) * 100;
    quizProgress.style.width = `${progress}%`;
}

// Update Navigation Buttons
function updateNavigation() {
    // Previous button
    prevQuestionBtn.disabled = currentQuestion === 0;
    
    // Next button
    if (currentQuestion === quizData.length - 1) {
        nextQuestionBtn.innerHTML = 'Show Results <i class="fas fa-chart-bar"></i>';
    } else {
        nextQuestionBtn.innerHTML = 'Next <i class="fas fa-arrow-right"></i>';
    }
    
    // Update score display
    quizScore.textContent = `Score: ${userScore}/${quizData.length}`;
}

// Show Quiz Results
function showResults() {
    // Calculate final score
    userScore = 0;
    quizData.forEach((question, index) => {
        if (userAnswers[index] === question.correct) {
            userScore++;
        }
    });
    
    const percentage = (userScore / quizData.length) * 100;
    let feedback = '';
    
    if (percentage >= 80) {
        feedback = 'Excellent! You have strong knowledge of cyber security.';
    } else if (percentage >= 60) {
        feedback = 'Good job! You have a solid understanding of cyber security basics.';
    } else if (percentage >= 40) {
        feedback = 'Not bad, but there is room for improvement. Review the security tips above.';
    } else {
        feedback = 'You should learn more about cyber security. Check out the tips above.';
    }
    
    quizContent.innerHTML = `
        <div class="quiz-results">
            <div class="quiz-score-circle">
                <div class="quiz-score-percent">${percentage}%</div>
                <div class="quiz-score-text">${userScore}/${quizData.length}</div>
            </div>
            <div class="quiz-feedback">${feedback}</div>
            <div class="quiz-details">
                <div class="quiz-detail-card">
                    <div class="quiz-detail-number">${userScore}</div>
                    <div>Correct Answers</div>
                </div>
                <div class="quiz-detail-card">
                    <div class="quiz-detail-number">${quizData.length - userScore}</div>
                    <div>Incorrect Answers</div>
                </div>
            </div>
            <div class="btn-container" style="margin-top: 30px;">
                <button class="btn btn-primary" id="restartQuiz">
                    <i class="fas fa-redo"></i> Take Quiz Again
                </button>
            </div>
        </div>
    `;
    
    // Hide navigation
    document.querySelector('.quiz-navigation').style.display = 'none';
    
    // Add event listener to restart button
    document.getElementById('restartQuiz').addEventListener('click', restartQuiz);
}

// Restart Quiz
function restartQuiz() {
    currentQuestion = 0;
    userScore = 0;
    userAnswers = new Array(quizData.length).fill(null);
    
    // Reset UI
    document.querySelector('.quiz-navigation').style.display = 'flex';
    initQuiz();
}

// Event Listeners for Quiz Navigation
prevQuestionBtn.addEventListener('click', () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
        updateProgress();
        updateNavigation();
    }
});

nextQuestionBtn.addEventListener('click', () => {
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        showQuestion();
        updateProgress();
        updateNavigation();
    } else {
        showResults();
    }
});

// Initialize the quiz when page loads
document.addEventListener('DOMContentLoaded', initQuiz);

// Get DOM elements for other modals
const testKnowledgeBtn = document.getElementById('testKnowledgeBtn');

// Button click handlers for other modals
testKnowledgeBtn.addEventListener('click', () => {
    // Scroll to quiz section
    scrollToSection('quiz');
});

// Add animation to cards on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe tip cards
document.querySelectorAll('.tip-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s, transform 0.5s';
    observer.observe(card);
});

// Observe stat cards
document.querySelectorAll('.stat-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s, transform 0.5s';
    observer.observe(card);
});