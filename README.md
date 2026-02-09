# 🎮 EconQuest

**Master Economics Through Play**

A comprehensive, gamified economics learning platform featuring interactive quests, detailed syllabus with in-depth notes, simulations, calculators, and achievements. Built with modern web technologies for an engaging educational experience.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

### 📚 Comprehensive Economics Syllabus
**15+ detailed lessons covering:**

**Module 1: Introduction to Economics**
- What is Economics? (Scarcity, Choice, Opportunity Cost)
- Production Possibilities Frontier
- Economic Systems (Traditional, Command, Market, Mixed)

**Module 2: Microeconomics - Demand & Supply**
- Understanding Demand (Law of Demand, Determinants)
- Understanding Supply (Law of Supply, Elasticity)
- Market Equilibrium (Price determination, Surplus/Shortage)
- Elasticity of Demand (PED, YED, XED)

**Module 3: Market Structures**
- Perfect Competition
- Monopoly (Natural and Regulated)
- Monopolistic Competition
- Oligopoly (Collusion, Game Theory)

**Module 4: Macroeconomics Fundamentals**
- Measuring Economic Performance (GDP, GNP, NDP)
- Inflation and Price Indices (CPI, PPI)
- Unemployment (Types, Natural Rate)

**Module 5: Economic Policy**
- Fiscal Policy (Government spending, Taxation)
- Monetary Policy (Interest rates, Money supply)

Each lesson includes:
- Detailed explanations with real-world examples
- Kenya-specific case studies (M-Pesa, Kenya Power, Tea Auctions)
- Key points summaries
- Practice quizzes

### 🎯 Core Gamification
- **XP & Leveling System** - Earn experience points for completing quests
- **Daily Streaks** - Maintain study streaks for bonus rewards
- **12 Achievements** - Unlock badges as you master economics
- **Leaderboard** - Compete with other learners
- **Skill Tree** - Visual progression through economic concepts

### 🔬 Interactive Simulations
- **Market Equilibrium Simulator** - Adjust supply/demand curves and see price changes
- **Inflation Impact Calculator** - Visualize how inflation erodes purchasing power

### 🧮 Economic Calculators
- **GDP Calculator** - Calculate using expenditure approach
- **Price Elasticity Calculator** - Determine demand responsiveness
- **Compound Interest Calculator** - Plan your financial future

### 🎨 Modern UI/UX
- **Glassmorphism Design** - Sleek, modern aesthetics
- **Dark/Light Theme** - Toggle between themes
- **Smooth Animations** - Engaging transitions and effects
- **Responsive Layout** - Works on desktop, tablet, and mobile

## 🚀 Quick Start

Simply open `index.html` in your browser:

```bash
# Using Python's built-in server (Port 8080)
python -m http.server 8080

# Or with Node.js
npx serve -p 8080

# Or with PHP
php -S localhost:8080

# Or directly
open index.html
```

Then navigate to `http://localhost:8080`

**Note:** The application uses ES6 modules and localStorage. Use a local server (not file://) for full functionality.

## 📁 Project Structure

```
econquest/
├── index.html          # Main application entry
├── styles.css          # Styling & animations
├── app.js              # Core application logic
├── data.js             # Quests, achievements & game data
├── syllabus.js         # **Comprehensive economics lessons (80+ KB)**
├── simulations.js      # Interactive simulations
├── calculator.js       # Economic calculators
└── README.md           # This file
```

## 📖 Syllabus Overview

### Module 1: Introduction to Economics (~60 min)
Learn fundamental concepts including scarcity, opportunity cost, and different economic systems. Includes PPF analysis and real-world applications.

### Module 2: Demand & Supply (~110 min)
Master the core mechanics of markets: demand laws, supply determinants, market equilibrium, and elasticity calculations with Kenyan examples.

### Module 3: Market Structures (~90 min)
Understand competition levels from perfect competition to monopoly. Includes case studies of Kenya Power, Safaricom, and banking sector.

### Module 4: Macroeconomics (~90 min)
Learn to measure economic performance through GDP, inflation indices, and unemployment statistics. Compare Kenya with regional economies.

### Module 5: Economic Policy (~70 min)
Explore government and Central Bank tools: fiscal policy (budgets, taxation) and monetary policy (interest rates, CBK operations).

**Total Study Time: ~7 hours of comprehensive content**

## 🎮 How to Play

1. **Read Lessons** - Study the comprehensive syllabus with detailed notes
2. **Complete Quests** - Apply knowledge through interactive challenges
3. **Take Quizzes** - Test understanding at the end of each module
4. **Run Simulations** - Experiment with economic models
5. **Use Calculators** - Practice real economic calculations
6. **Earn XP & Level Up** - Track progress through the skill tree

## 🏆 Achievement System

| Badge | Name | Description | XP |
|-------|------|-------------|-----|
| 🌟 | First Steps | Complete your first quest | 50 |
| 📈 | Supply Master | Complete 5 supply/demand quests | 100 |
| 🎯 | Quiz Whiz | Get 10 quiz answers correct | 150 |
| 🔥 | On Fire | Maintain a 7-day streak | 200 |
| 💰 | Investor | Complete all finance quests | 250 |
| 🌍 | Global Citizen | Complete all trade quests | 250 |
| 🧮 | Calculator | Use tools 10 times | 100 |
| 🔬 | Scientist | Run 5 simulations | 150 |
| 📚 | Scholar | Complete all beginner quests | 300 |
| 🏆 | Economics Champion | Reach Level 5 | 500 |
| 💎 | Economics Expert | Earn 5000 XP | 750 |
| 👑 | Economics Master | Complete all quests | 1000 |

## 🛠️ Technologies

- **Vanilla JavaScript** - No frameworks required
- **Chart.js** - Interactive charts and graphs
- **Canvas Confetti** - Celebration animations
- **CSS3** - Modern styling with variables and animations
- **LocalStorage** - Progress persistence
- **Markdown-style Content** - Rich lesson formatting

## 📝 Quest Categories

### Beginner
- Scarcity & Choice
- Supply & Demand Basics
- Market Equilibrium
- Opportunity Cost

### Intermediate
- Price Elasticity
- Market Structures
- GDP Calculation
- Inflation & Deflation

### Advanced
- Fiscal Policy Deep Dive
- Monetary Policy (CBK)
- International Trade
- Development Economics

## 🔧 Customization

### Adding New Lessons

Edit `syllabus.js` and add to the appropriate module:

```javascript
{
  id: 'm1l4',
  title: 'Your Lesson Title',
  content: `
# Markdown-style content
Use **bold**, *italic*, and other formatting.

## Subsections
- Bullet points
- More content
  `,
  keyPoints: [
    "Key point 1",
    "Key point 2"
  ],
  readingTime: "20 min"
}
```

### Adding New Quests

Edit `data.js` and add to the `quests` array:

```javascript
{
  id: 'your_quest_id',
  title: 'Quest Title',
  description: 'Quest description',
  icon: '🎯',
  category: 'Microeconomics',
  difficulty: 'beginner',
  xp: 100,
  duration: '10 min',
  lessons: [...],
  quiz: [...]
}
```

## 🌟 Future Roadmap

- [ ] Multiplayer challenges
- [ ] AI-powered quiz generation
- [ ] Real-time economic news integration
- [ ] Mobile app (React Native)
- [ ] User accounts & cloud sync
- [ ] Community forums
- [ ] Custom quest creator
- [ ] Video lesson integration
- [ ] Certificate generation

## 📄 License

MIT License - feel free to use for educational purposes!

## 🙏 Credits

- Icons from [Phosphor Icons](https://phosphoricons.com/)
- Charts powered by [Chart.js](https://www.chartjs.org/)
- Confetti effects by [canvas-confetti](https://github.com/catdad/canvas-confetti)

## 🎓 Educational Use

This platform is designed for:
- High school economics students
- Undergraduate economics courses
- Self-learners interested in economics
- Teachers seeking interactive resources

**Suggested Learning Path:**
1. Week 1: Complete Module 1 (Introduction)
2. Week 2: Complete Module 2 (Demand & Supply)
3. Week 3: Complete Module 3 (Market Structures)
4. Week 4: Complete Module 4 (Macroeconomics)
5. Week 5: Complete Module 5 (Economic Policy)
6. Week 6: Review, simulations, and calculators

---

**Happy Learning! 🎓✨**

*"Economics is everywhere, and understanding it makes you a better decision-maker in every aspect of life."*
