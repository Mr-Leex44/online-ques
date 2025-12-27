# Online Quiz Reviewer

A production-ready, animated, mobile-friendly online quiz application for police examination review with 50 questions covering law enforcement and criminal justice topics.

## 🌐 Live Demo

**Production URL**: https://3000-ifu68zll76qqxiufrltiy-8f57ffe2.sandbox.novita.ai

## ✨ Features Implemented

### Core Functionality
✅ **Random question order** - Questions are shuffled every attempt using Fisher-Yates algorithm  
✅ **Countdown timer** - 30 seconds per question with visual countdown  
✅ **Auto-fail on timeout** - Unanswered questions automatically marked wrong  
✅ **Instant feedback** - Immediate visual feedback showing correct/wrong answers  
✅ **Final score** - Complete score summary with pass/fail indication (75% passing)  
✅ **Restart with reshuffle** - Fresh randomized quiz on every restart

### Animations & Effects
✅ **Smooth fade & slide** - Card entrance animations and transitions  
✅ **Button hover & click effects** - Interactive button states with transform effects  
✅ **Animated timer bar** - Visual progress bar showing remaining time  
✅ **Correct/wrong color feedback** - Green for correct, red for wrong answers  
✅ **Shake animation** - Wrong answers shake for emphasis  
✅ **Pulse animation** - Timer pulses when time is running out

### Design & UX
✅ **Card-style layout** - Modern, clean card-based interface  
✅ **Mobile-friendly** - Fully responsive design for all screen sizes  
✅ **Professional exam-app UI** - Real exam application aesthetic  
✅ **Production-ready MVP** - Complete, polished, deployable application

## 📊 Quiz Content

- **50 Questions** covering:
  - Criminal law and procedures
  - Police operations and patrol methods
  - Evidence handling and investigation
  - Constitutional rights and legal terms
  - Police organization and management
  - Criminal justice system

## 🎯 Quiz Flow

1. **Welcome Screen** - Shows quiz features and instructions
2. **Question Display** - One question at a time with 4 options (A, B, C, D)
3. **Timer** - 30-second countdown with visual progress bar
4. **Answer Selection** - Click to select answer
5. **Instant Feedback** - Correct answer highlighted, wrong answer shown
6. **Progress Tracking** - Shows current question number out of total
7. **Results Screen** - Final score with pass/fail status
8. **Restart Option** - Take quiz again with reshuffled questions

## 🛠️ Tech Stack

- **Backend**: Hono (lightweight web framework)
- **Frontend**: Vanilla JavaScript + TailwindCSS
- **Icons**: Font Awesome
- **HTTP Client**: Axios
- **Deployment**: Cloudflare Pages/Workers
- **Process Manager**: PM2

## 📁 Project Structure

```
webapp/
├── src/
│   ├── index.tsx          # Main Hono application with frontend
│   └── quizData.ts        # Quiz questions and answers (50 questions)
├── dist/                  # Built application
├── public/static/         # Static assets
├── ecosystem.config.cjs   # PM2 configuration
├── package.json          # Dependencies and scripts
├── vite.config.ts        # Vite build configuration
└── wrangler.jsonc        # Cloudflare configuration
```

## 🚀 Local Development

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Start development server with PM2
pm2 start ecosystem.config.cjs

# Test the application
curl http://localhost:3000

# View logs
pm2 logs quiz-app --nostream

# Stop the server
pm2 delete quiz-app
```

## 🎨 Key Features Detail

### Timer System
- 30-second countdown per question
- Visual progress bar showing remaining time
- Color change to red when ≤10 seconds remain
- Pulse animation for urgency
- Auto-submit on timeout

### Feedback System
- Correct answers highlighted in green
- Wrong answers highlighted in red with shake animation
- Correct answer always shown after submission
- Icon-based feedback (✓ for correct, ✗ for wrong)

### Scoring System
- 1 point per question (50 points total)
- Pass threshold: 75% (38/50 correct)
- Real-time progress tracking
- Detailed final score display

### Responsive Design
- Desktop: Full card layout with spacious design
- Tablet: Optimized layout for medium screens
- Mobile: Stacked layout, touch-friendly buttons
- All animations work smoothly on mobile

## 📱 API Endpoints

- `GET /` - Main application page
- `GET /api/questions` - Get randomized questions (no answers)
- `POST /api/check-answer` - Check answer and get result

## 🎓 Passing Score

- **Minimum**: 75% (38 out of 50 questions)
- **Display**: Shows score as fraction and percentage
- **Feedback**: Congratulations message for pass, encouragement for fail

## 🔄 Question Randomization

Questions are randomized server-side on each quiz start using Fisher-Yates shuffle algorithm, ensuring:
- Different order every time
- No pattern recognition
- Fair testing experience

## 📝 Answer Key

All 50 questions have verified correct answers based on the source material (QuizApp25.docx), covering topics:
- Foot patrol advantages
- Criminal investigation procedures
- Legal terminology and definitions
- Evidence handling protocols
- Constitutional rights
- Police organization structure

## 🎯 Production Status

✅ **Production Ready**
- Complete feature implementation
- Error handling
- Mobile responsive
- Cross-browser compatible
- Performance optimized
- Professional UI/UX

## 📦 Deployment

### Cloudflare Pages (Production)
```bash
# Build for production
npm run build

# Deploy to Cloudflare Pages
npm run deploy
```

### PM2 (Development)
```bash
# Start with PM2
pm2 start ecosystem.config.cjs

# Monitor
pm2 monit
```

## 🔧 Configuration

### package.json Scripts
```json
{
  "dev": "vite",
  "build": "vite build",
  "preview": "wrangler pages dev dist",
  "deploy": "npm run build && wrangler pages deploy dist"
}
```

### Environment
- Node.js 18+
- Port: 3000 (configurable)
- No database required (stateless)

## 🎉 Success Metrics

- ✅ All 50 questions loaded and functional
- ✅ Timer works perfectly (30s per question)
- ✅ Auto-fail on timeout implemented
- ✅ Instant feedback operational
- ✅ Score calculation accurate
- ✅ Random order on each restart
- ✅ All animations working smoothly
- ✅ Mobile responsive confirmed
- ✅ Production deployed and accessible

## 📄 License

This quiz application is based on educational materials from QuizApp25.docx and is designed for police examination review purposes.

---

**Created**: 2025-12-27  
**Status**: ✅ Production Ready  
**Version**: 1.0.0
