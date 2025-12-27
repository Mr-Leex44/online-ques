import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { serveStatic } from 'hono/cloudflare-workers';
import { questions, type Question } from './quizData';

const app = new Hono();

// Enable CORS for API routes
app.use('/api/*', cors());

// Serve static files
app.use('/static/*', serveStatic({ root: './public' }));

// API: Get randomized questions
app.get('/api/questions', (c) => {
  // Shuffle questions using Fisher-Yates algorithm
  const shuffled = [...questions];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  // Return questions without correct answers
  const questionsWithoutAnswers = shuffled.map(({ correctAnswer, ...rest }) => rest);
  return c.json(questionsWithoutAnswers);
});

// API: Submit answer and get result
app.post('/api/check-answer', async (c) => {
  const { questionId, answer } = await c.req.json();
  
  const question = questions.find(q => q.id === questionId);
  if (!question) {
    return c.json({ error: 'Question not found' }, 404);
  }
  
  const isCorrect = question.correctAnswer === answer;
  
  return c.json({
    isCorrect,
    correctAnswer: question.correctAnswer
  });
});

// Main HTML page
app.get('/', (c) => {
  return c.html(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Online Quiz Reviewer</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        
        .container {
            width: 100%;
            max-width: 800px;
        }
        
        .card {
            background: white;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            overflow: hidden;
            animation: fadeInUp 0.5s ease-out;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translateX(-20px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
        }
        
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            text-align: center;
        }
        
        .header h1 {
            font-size: 2rem;
            font-weight: bold;
            margin-bottom: 10px;
        }
        
        .content {
            padding: 40px;
        }
        
        .timer-container {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 30px;
            padding: 20px;
            background: #f7fafc;
            border-radius: 12px;
            border: 2px solid #e2e8f0;
        }
        
        .timer {
            font-size: 2rem;
            font-weight: bold;
            color: #667eea;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .timer.warning {
            color: #f56565;
            animation: pulse 1s infinite;
        }
        
        .progress-info {
            font-size: 1.1rem;
            color: #4a5568;
            font-weight: 600;
        }
        
        .timer-bar-container {
            width: 100%;
            height: 8px;
            background: #e2e8f0;
            border-radius: 4px;
            overflow: hidden;
            margin-top: 15px;
        }
        
        .timer-bar {
            height: 100%;
            background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
            transition: width 1s linear;
            border-radius: 4px;
        }
        
        .timer-bar.warning {
            background: linear-gradient(90deg, #f56565 0%, #ed8936 100%);
        }
        
        .question-card {
            margin-bottom: 30px;
            animation: slideIn 0.4s ease-out;
        }
        
        .question-text {
            font-size: 1.25rem;
            color: #2d3748;
            margin-bottom: 25px;
            line-height: 1.6;
            font-weight: 500;
        }
        
        .options {
            display: grid;
            gap: 15px;
        }
        
        .option-btn {
            width: 100%;
            padding: 18px 20px;
            text-align: left;
            background: #f7fafc;
            border: 2px solid #e2e8f0;
            border-radius: 12px;
            font-size: 1rem;
            color: #2d3748;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 15px;
        }
        
        .option-btn:hover:not(:disabled) {
            background: #edf2f7;
            border-color: #667eea;
            transform: translateX(5px);
            box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
        }
        
        .option-btn:active:not(:disabled) {
            transform: translateX(5px) scale(0.98);
        }
        
        .option-btn:disabled {
            cursor: not-allowed;
            opacity: 0.6;
        }
        
        .option-btn.correct {
            background: #c6f6d5;
            border-color: #48bb78;
            color: #22543d;
            font-weight: 600;
        }
        
        .option-btn.wrong {
            background: #fed7d7;
            border-color: #f56565;
            color: #742a2a;
            animation: shake 0.5s ease;
        }
        
        .option-label {
            width: 35px;
            height: 35px;
            border-radius: 50%;
            background: #667eea;
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            flex-shrink: 0;
        }
        
        .option-btn.correct .option-label {
            background: #48bb78;
        }
        
        .option-btn.wrong .option-label {
            background: #f56565;
        }
        
        .feedback {
            margin-top: 20px;
            padding: 20px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            gap: 15px;
            font-weight: 600;
            animation: slideIn 0.4s ease-out;
        }
        
        .feedback.correct {
            background: #c6f6d5;
            color: #22543d;
            border: 2px solid #48bb78;
        }
        
        .feedback.wrong {
            background: #fed7d7;
            color: #742a2a;
            border: 2px solid #f56565;
        }
        
        .feedback i {
            font-size: 1.5rem;
        }
        
        .btn {
            padding: 15px 30px;
            border: none;
            border-radius: 12px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            display: inline-flex;
            align-items: center;
            gap: 10px;
        }
        
        .btn-primary {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
        }
        
        .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
        }
        
        .btn-primary:active {
            transform: translateY(0);
        }
        
        .btn-secondary {
            background: #edf2f7;
            color: #2d3748;
            border: 2px solid #cbd5e0;
        }
        
        .btn-secondary:hover {
            background: #e2e8f0;
            border-color: #a0aec0;
        }
        
        .start-screen, .result-screen {
            text-align: center;
            padding: 40px 20px;
        }
        
        .start-screen h2 {
            font-size: 2rem;
            color: #2d3748;
            margin-bottom: 20px;
            font-weight: bold;
        }
        
        .start-screen p {
            font-size: 1.1rem;
            color: #4a5568;
            margin-bottom: 30px;
            line-height: 1.6;
        }
        
        .features {
            display: grid;
            gap: 15px;
            margin: 30px 0;
            text-align: left;
        }
        
        .feature-item {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 15px;
            background: #f7fafc;
            border-radius: 10px;
            border: 1px solid #e2e8f0;
        }
        
        .feature-item i {
            color: #667eea;
            font-size: 1.3rem;
            width: 30px;
            text-align: center;
        }
        
        .result-screen h2 {
            font-size: 2.5rem;
            margin-bottom: 20px;
            font-weight: bold;
        }
        
        .result-screen.pass h2 {
            color: #48bb78;
        }
        
        .result-screen.fail h2 {
            color: #f56565;
        }
        
        .score-display {
            font-size: 4rem;
            font-weight: bold;
            margin: 30px 0;
            color: #667eea;
        }
        
        .result-screen.pass .score-display {
            color: #48bb78;
        }
        
        .result-screen.fail .score-display {
            color: #f56565;
        }
        
        .score-message {
            font-size: 1.2rem;
            color: #4a5568;
            margin-bottom: 30px;
        }
        
        .hidden {
            display: none !important;
        }
        
        .buttons {
            display: flex;
            gap: 15px;
            justify-content: center;
            flex-wrap: wrap;
            margin-top: 30px;
        }
        
        @media (max-width: 640px) {
            .header h1 {
                font-size: 1.5rem;
            }
            
            .timer {
                font-size: 1.5rem;
            }
            
            .question-text {
                font-size: 1.1rem;
            }
            
            .option-btn {
                padding: 15px;
                font-size: 0.95rem;
            }
            
            .score-display {
                font-size: 3rem;
            }
            
            .buttons {
                flex-direction: column;
            }
            
            .btn {
                width: 100%;
                justify-content: center;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="card">
            <div class="header">
                <h1><i class="fas fa-graduation-cap"></i> Online Quiz Reviewer</h1>
                <p>Test Your Knowledge - Police Examination Review</p>
            </div>
            
            <div class="content">
                <!-- Start Screen -->
                <div id="startScreen" class="start-screen">
                    <h2>Welcome to the Quiz!</h2>
                    <p>This quiz contains 50 questions covering various topics in law enforcement and criminal justice. Each question is worth 1 point.</p>
                    
                    <div class="features">
                        <div class="feature-item">
                            <i class="fas fa-random"></i>
                            <span>Questions are randomized every attempt</span>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-clock"></i>
                            <span>30 seconds per question with countdown timer</span>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-times-circle"></i>
                            <span>Timeout results in automatic wrong answer</span>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-check-circle"></i>
                            <span>Instant feedback after each answer</span>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-chart-line"></i>
                            <span>View your final score at the end</span>
                        </div>
                    </div>
                    
                    <button class="btn btn-primary" onclick="startQuiz()">
                        <i class="fas fa-play"></i> Start Quiz
                    </button>
                </div>
                
                <!-- Quiz Screen -->
                <div id="quizScreen" class="hidden">
                    <div class="timer-container">
                        <div class="timer" id="timer">
                            <i class="fas fa-clock"></i>
                            <span id="timerText">30</span>
                        </div>
                        <div class="progress-info">
                            Question <span id="currentQuestion">1</span> / <span id="totalQuestions">50</span>
                        </div>
                    </div>
                    <div class="timer-bar-container">
                        <div class="timer-bar" id="timerBar"></div>
                    </div>
                    
                    <div class="question-card">
                        <div class="question-text" id="questionText"></div>
                        <div class="options" id="optionsContainer"></div>
                        <div id="feedback" class="feedback hidden"></div>
                    </div>
                    
                    <div class="buttons">
                        <button class="btn btn-primary hidden" id="nextBtn" onclick="nextQuestion()">
                            Next Question <i class="fas fa-arrow-right"></i>
                        </button>
                    </div>
                </div>
                
                <!-- Result Screen -->
                <div id="resultScreen" class="result-screen hidden">
                    <h2 id="resultTitle"></h2>
                    <div class="score-display" id="scoreDisplay"></div>
                    <div class="score-message" id="scoreMessage"></div>
                    
                    <div class="buttons">
                        <button class="btn btn-primary" onclick="restartQuiz()">
                            <i class="fas fa-redo"></i> Take Quiz Again
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <script src="https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js"></script>
    <script>
        let questions = [];
        let currentQuestionIndex = 0;
        let score = 0;
        let timeLeft = 30;
        let timerInterval = null;
        let answered = false;
        
        const QUESTION_TIME = 30; // seconds per question
        
        async function startQuiz() {
            document.getElementById('startScreen').classList.add('hidden');
            document.getElementById('quizScreen').classList.remove('hidden');
            
            // Fetch randomized questions
            try {
                const response = await axios.get('/api/questions');
                questions = response.data;
                document.getElementById('totalQuestions').textContent = questions.length;
                currentQuestionIndex = 0;
                score = 0;
                showQuestion();
            } catch (error) {
                alert('Error loading questions. Please try again.');
                console.error(error);
            }
        }
        
        function showQuestion() {
            if (currentQuestionIndex >= questions.length) {
                showResults();
                return;
            }
            
            answered = false;
            timeLeft = QUESTION_TIME;
            
            const question = questions[currentQuestionIndex];
            
            document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
            document.getElementById('questionText').textContent = question.question;
            
            const optionsContainer = document.getElementById('optionsContainer');
            optionsContainer.innerHTML = '';
            
            ['a', 'b', 'c', 'd'].forEach(key => {
                const btn = document.createElement('button');
                btn.className = 'option-btn';
                btn.onclick = () => checkAnswer(key, question.id);
                btn.innerHTML = \`
                    <div class="option-label">\${key.toUpperCase()}</div>
                    <div>\${question.options[key]}</div>
                \`;
                optionsContainer.appendChild(btn);
            });
            
            document.getElementById('feedback').classList.add('hidden');
            document.getElementById('nextBtn').classList.add('hidden');
            
            startTimer();
        }
        
        function startTimer() {
            updateTimerDisplay();
            
            timerInterval = setInterval(() => {
                timeLeft--;
                updateTimerDisplay();
                
                if (timeLeft <= 0) {
                    clearInterval(timerInterval);
                    if (!answered) {
                        handleTimeout();
                    }
                }
            }, 1000);
        }
        
        function updateTimerDisplay() {
            const timerText = document.getElementById('timerText');
            const timerElement = document.getElementById('timer');
            const timerBar = document.getElementById('timerBar');
            
            timerText.textContent = timeLeft;
            
            const percentage = (timeLeft / QUESTION_TIME) * 100;
            timerBar.style.width = percentage + '%';
            
            if (timeLeft <= 10) {
                timerElement.classList.add('warning');
                timerBar.classList.add('warning');
            } else {
                timerElement.classList.remove('warning');
                timerBar.classList.remove('warning');
            }
        }
        
        async function checkAnswer(selectedAnswer, questionId) {
            if (answered) return;
            
            answered = true;
            clearInterval(timerInterval);
            
            // Disable all option buttons
            const buttons = document.querySelectorAll('.option-btn');
            buttons.forEach(btn => btn.disabled = true);
            
            try {
                const response = await axios.post('/api/check-answer', {
                    questionId,
                    answer: selectedAnswer
                });
                
                const { isCorrect, correctAnswer } = response.data;
                
                // Highlight correct and wrong answers
                buttons.forEach((btn, index) => {
                    const optionKey = ['a', 'b', 'c', 'd'][index];
                    if (optionKey === correctAnswer) {
                        btn.classList.add('correct');
                    }
                    if (optionKey === selectedAnswer && !isCorrect) {
                        btn.classList.add('wrong');
                    }
                });
                
                // Show feedback
                const feedback = document.getElementById('feedback');
                feedback.classList.remove('hidden', 'correct', 'wrong');
                
                if (isCorrect) {
                    score++;
                    feedback.classList.add('correct');
                    feedback.innerHTML = '<i class="fas fa-check-circle"></i> <span>Correct! Well done!</span>';
                } else {
                    feedback.classList.add('wrong');
                    feedback.innerHTML = '<i class="fas fa-times-circle"></i> <span>Wrong answer. The correct answer is highlighted.</span>';
                }
                
                document.getElementById('nextBtn').classList.remove('hidden');
            } catch (error) {
                alert('Error checking answer. Please try again.');
                console.error(error);
            }
        }
        
        function handleTimeout() {
            answered = true;
            
            // Disable all option buttons
            const buttons = document.querySelectorAll('.option-btn');
            buttons.forEach(btn => btn.disabled = true);
            
            // Show feedback
            const feedback = document.getElementById('feedback');
            feedback.classList.remove('hidden', 'correct', 'wrong');
            feedback.classList.add('wrong');
            feedback.innerHTML = '<i class="fas fa-hourglass-end"></i> <span>Time\\'s up! No answer was selected.</span>';
            
            document.getElementById('nextBtn').classList.remove('hidden');
        }
        
        function nextQuestion() {
            currentQuestionIndex++;
            showQuestion();
        }
        
        function showResults() {
            clearInterval(timerInterval);
            
            document.getElementById('quizScreen').classList.add('hidden');
            document.getElementById('resultScreen').classList.remove('hidden');
            
            const resultScreen = document.getElementById('resultScreen');
            const percentage = Math.round((score / questions.length) * 100);
            const passed = percentage >= 75;
            
            resultScreen.classList.remove('pass', 'fail');
            resultScreen.classList.add(passed ? 'pass' : 'fail');
            
            document.getElementById('resultTitle').textContent = passed ? 
                '🎉 Congratulations!' : '📚 Keep Studying!';
            
            document.getElementById('scoreDisplay').textContent = 
                \`\${score} / \${questions.length}\`;
            
            document.getElementById('scoreMessage').textContent = 
                \`You scored \${percentage}%. \` + 
                (passed ? 
                    'Excellent work! You passed the quiz!' : 
                    'You need 75% to pass. Review the material and try again!');
        }
        
        function restartQuiz() {
            document.getElementById('resultScreen').classList.add('hidden');
            document.getElementById('startScreen').classList.remove('hidden');
            currentQuestionIndex = 0;
            score = 0;
        }
    </script>
</body>
</html>
  `);
});

export default app;
