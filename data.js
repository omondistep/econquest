// ============================================
// ECONQUEST - DATA & CONTENT
// Comprehensive Economics Curriculum
// ============================================

const GameData = {
  // User Profile
  user: {
    name: 'Economics Student',
    level: 1,
    xp: 0,
    xpToNextLevel: 100,
    streak: 0,
    questsCompleted: 0,
    studyTime: 0, // minutes
    conceptsMastered: 0,
    achievements: [],
    unlockedSkills: ['supply_demand_basic'],
    darkMode: true // Default to dark mode
  },

  // Levels Configuration
  levels: [
    { level: 1, xpRequired: 0, title: 'Economics Novice', icon: '🌱' },
    { level: 2, xpRequired: 100, title: 'Market Explorer', icon: '🔍' },
    { level: 3, xpRequired: 300, title: 'Price Analyst', icon: '📊' },
    { level: 4, xpRequired: 600, title: 'Trade Specialist', icon: '💱' },
    { level: 5, xpRequired: 1000, title: 'Economic Strategist', icon: '♟️' },
    { level: 6, xpRequired: 1500, title: 'Policy Advisor', icon: '🏛️' },
    { level: 7, xpRequired: 2100, title: 'Macro Master', icon: '🌍' },
    { level: 8, xpRequired: 2800, title: 'Finance Wizard', icon: '💰' },
    { level: 9, xpRequired: 3600, title: 'Development Expert', icon: '🚀' },
    { level: 10, xpRequired: 4500, title: 'Economics Grandmaster', icon: '👑' }
  ],

  // Achievements
  achievements: [
    { id: 'first_quest', name: 'First Steps', description: 'Complete your first quest', icon: '🎯', xp: 50 },
    { id: 'three_day_streak', name: 'On Fire', description: 'Maintain a 3-day streak', icon: '🔥', xp: 100 },
    { id: 'week_warrior', name: 'Week Warrior', description: 'Maintain a 7-day streak', icon: '⚡', xp: 200 },
    { id: 'supply_master', name: 'Supply Sage', description: 'Master Supply & Demand concepts', icon: '📈', xp: 150 },
    { id: 'market_expert', name: 'Market Guru', description: 'Complete all Market Structure quests', icon: '🏪', xp: 300 },
    { id: 'macro_ninja', name: 'Macro Ninja', description: 'Complete all Macroeconomics quests', icon: '🥷', xp: 300 },
    { id: 'trade_tycoon', name: 'Trade Tycoon', description: 'Complete all International Trade quests', icon: '🚢', xp: 250 },
    { id: 'perfect_score', name: 'Perfectionist', description: 'Get 100% on any quiz', icon: '💯', xp: 200 },
    { id: 'speed_demon', name: 'Speed Demon', description: 'Complete a quest in under 5 minutes', icon: '⚡', xp: 100 },
    { id: 'helpful_hand', name: 'Helpful Hand', description: 'Share a quest with a friend', icon: '🤝', xp: 75 },
    { id: 'data_analyst', name: 'Data Analyst', description: 'Complete 5 simulations', icon: '🔬', xp: 150 },
    { id: 'calculator_pro', name: 'Calculator Pro', description: 'Use all calculator tools', icon: '🧮', xp: 100 },
    { id: 'knowledge_seeker', name: 'Knowledge Seeker', description: 'Read 10 lessons', icon: '📚', xp: 200 },
    { id: 'early_bird', name: 'Early Bird', description: 'Complete a quest before 8 AM', icon: '🐦', xp: 75 },
    { id: 'night_owl', name: 'Night Owl', description: 'Complete a quest after 10 PM', icon: '🦉', xp: 75 },
    { id: 'search_expert', name: 'Search Expert', description: 'Use the search function 10 times', icon: '🔍', xp: 50 },
    { id: 'category_explorer', name: 'Category Explorer', description: 'View lessons from 5 different categories', icon: '🗂️', xp: 100 },
    { id: 'dark_mode_user', name: 'Night Economist', description: 'Use dark mode for 5 sessions', icon: '🌙', xp: 50 }
  ],

  // Comprehensive Categories
  categories: [
    {
      id: 'basic',
      name: 'Basic Economic Ideas',
      icon: '🌱',
      color: '#10b981',
      description: 'Scarcity, choice, opportunity cost, and resource allocation',
      topics: ['Scarcity & Choice', 'Opportunity Cost', 'Factors of Production', 'Economic Systems', 'PPF']
    },
    {
      id: 'micro',
      name: 'Price System & Microeconomy',
      icon: '📊',
      color: '#6366f1',
      description: 'Supply, demand, elasticity, and market interactions',
      topics: ['Supply & Demand', 'Price Elasticity', 'Income Elasticity', 'Consumer Surplus', 'Producer Surplus']
    },
    {
      id: 'micro-policy',
      name: 'Government Micro Intervention',
      icon: '⚖️',
      color: '#f59e0b',
      description: 'Market failure, regulation, and labor markets',
      topics: ['Market Failure', 'Government Intervention', 'Income Inequality', 'Labor Markets', 'Minimum Wage']
    },
    {
      id: 'macro',
      name: 'The Macroeconomy',
      icon: '🌍',
      color: '#8b5cf6',
      description: 'National income, growth, inflation, and unemployment',
      topics: ['GDP', 'Circular Flow', 'Aggregate Demand', 'Economic Growth', 'Unemployment', 'Inflation']
    },
    {
      id: 'macro-policy',
      name: 'Government Macro Intervention',
      icon: '🏛️',
      color: '#ec4899',
      description: 'Fiscal policy, monetary policy, and supply-side policies',
      topics: ['Fiscal Policy', 'Monetary Policy', 'Supply-Side Policy', 'Central Banking', 'Government Debt']
    },
    {
      id: 'agriculture',
      name: 'Agricultural Economics',
      icon: '🌾',
      color: '#84cc16',
      description: 'Food production, agricultural markets, and rural development',
      topics: ['Food Markets', 'Agricultural Policy', 'Rural Development', 'Food Security', 'Climate & Agriculture']
    },
    {
      id: 'financial',
      name: 'Financial Markets',
      icon: '💰',
      color: '#eab308',
      description: 'Money, banking, M-Pesa, and financial inclusion',
      topics: ['Money & Banking', 'M-Pesa Revolution', 'Financial Inclusion', 'Interest Rates', 'Investment']
    },
    {
      id: 'behavioral',
      name: 'Behavioral Economics',
      icon: '🧠',
      color: '#f97316',
      description: 'Psychology of economic decisions and informal economy',
      topics: ['Decision Making', 'Cognitive Biases', 'Nudge Theory', 'Informal Economy', 'Social Preferences']
    },
    {
      id: 'environmental',
      name: 'Environmental Economics',
      icon: '🌿',
      color: '#22c55e',
      description: 'Natural resources, climate change, and sustainability',
      topics: ['Externalities', 'Climate Economics', 'Natural Resources', 'Sustainability', 'Green Policy']
    },
    {
      id: 'development',
      name: 'Development Economics',
      icon: '🚀',
      color: '#a855f7',
      description: 'Economic growth, poverty reduction, and globalization',
      topics: ['Poverty & Inequality', 'Economic Growth', 'Globalization', 'Foreign Aid', 'Vision 2030']
    },
    {
      id: 'market-structures',
      name: 'Market Structures',
      icon: '🏪',
      color: '#ef4444',
      description: 'Competition, monopoly, and market regulation in Kenya',
      topics: ['Perfect Competition', 'Monopoly', 'Oligopoly', 'Monopolistic Competition', 'Market Power']
    }
  ],

  // Skill Tree
  skills: [
    {
      id: 'supply_demand_basic',
      name: 'Supply & Demand Basics',
      icon: '📈',
      category: 'micro',
      description: 'Understand how prices are determined in markets',
      unlocked: true,
      prerequisites: [],
      position: { x: 0, y: 0 }
    },
    {
      id: 'elasticity',
      name: 'Price Elasticity',
      icon: '📊',
      category: 'micro',
      description: 'Measure how responsive consumers are to price changes',
      unlocked: false,
      prerequisites: ['supply_demand_basic'],
      position: { x: 1, y: 0 }
    },
    {
      id: 'market_structures',
      name: 'Market Structures',
      icon: '🏪',
      category: 'micro',
      description: 'Perfect competition, monopoly, oligopoly, and more',
      unlocked: false,
      prerequisites: ['elasticity'],
      position: { x: 2, y: 0 }
    },
    {
      id: 'gdp',
      name: 'GDP & National Income',
      icon: '💰',
      category: 'macro',
      description: 'Measure economic output and growth',
      unlocked: false,
      prerequisites: ['supply_demand_basic'],
      position: { x: 0, y: 1 }
    },
    {
      id: 'inflation',
      name: 'Inflation & Prices',
      icon: '🎈',
      category: 'macro',
      description: 'Understand purchasing power and price stability',
      unlocked: false,
      prerequisites: ['gdp'],
      position: { x: 1, y: 1 }
    },
    {
      id: 'unemployment',
      name: 'Unemployment',
      icon: '👷',
      category: 'macro',
      description: 'Types, causes, and solutions to joblessness',
      unlocked: false,
      prerequisites: ['gdp'],
      position: { x: 0, y: 2 }
    },
    {
      id: 'fiscal_policy',
      name: 'Fiscal Policy',
      icon: '🏛️',
      category: 'macro',
      description: 'Government spending and taxation',
      unlocked: false,
      prerequisites: ['inflation'],
      position: { x: 1, y: 2 }
    },
    {
      id: 'monetary_policy',
      name: 'Monetary Policy',
      icon: '🏦',
      category: 'macro',
      description: 'Central bank tools and interest rates',
      unlocked: false,
      prerequisites: ['inflation'],
      position: { x: 2, y: 2 }
    },
    {
      id: 'international_trade',
      name: 'International Trade',
      icon: '🚢',
      category: 'trade',
      description: 'Why countries trade and exchange rates',
      unlocked: false,
      prerequisites: ['supply_demand_basic'],
      position: { x: 3, y: 0 }
    },
    {
      id: 'development',
      name: 'Development Economics',
      icon: '🚀',
      category: 'development',
      description: 'Growth, poverty, and economic transformation',
      unlocked: false,
      prerequisites: ['gdp', 'international_trade'],
      position: { x: 3, y: 1 }
    }
  ],

  // Quests
  quests: [
    {
      id: 'supply_demand_basic',
      title: 'Coffee Market Mystery',
      description: 'Kenyan coffee prices have risen 20% this month. Use supply and demand to explain why.',
      icon: '☕',
      category: 'Supply & Demand',
      difficulty: 'beginner',
      xp: 100,
      duration: '10 min',
      skills: ['supply_demand_basic'],
      scenario: {
        text: 'The Kenya Coffee Traders Association reports that coffee prices at the Nairobi auction have increased from KSh 350/kg to KSh 420/kg. As an economics analyst, investigate the causes.',
        data: {
          supplyChange: -15,
          demandChange: 5,
          weather: 'drought'
        }
      },
      lessons: [
        {
          title: 'The Coffee Crisis',
          content: 'Kenya experienced drought in key coffee-growing regions. This reduced the coffee harvest by 15%. At the same time, global demand for specialty coffee increased. What happens to price when supply decreases and demand increases?'
        }
      ],
      quiz: [
        {
          question: 'What is the primary cause of the price increase?',
          options: ['Increased supply', 'Decreased supply', 'Government intervention', 'Currency depreciation'],
          correct: 1,
          explanation: 'Drought reduced coffee supply by 15%, shifting the supply curve left and increasing price.'
        }
      ]
    },
    {
      id: 'elasticity',
      title: 'Maize Price Panic',
      description: 'Analyze why Kenyans keep buying maize even when prices spike.',
      icon: '🌽',
      category: 'Microeconomics',
      difficulty: 'intermediate',
      xp: 150,
      duration: '15 min',
      skills: ['elasticity'],
      scenario: {
        text: 'When maize prices rose 40% in 2022, consumption only fell by 12%. Explain this using elasticity concepts.',
        data: { ped: -0.3 }
      },
      lessons: [
        {
          title: 'Price Inelastic Demand',
          content: 'Maize (ugali) is a staple food in Kenya. Even when prices rise significantly, families must still feed themselves. This demonstrates price inelastic demand.'
        }
      ],
      quiz: [
        {
          question: 'What is the price elasticity of demand for maize in this case?',
          options: ['-3.33', '-0.3', '-1.0', '-1.5'],
          correct: 1,
          explanation: 'PED = % change in quantity / % change in price = -12% / 40% = -0.3 (inelastic)'
        }
      ]
    },
    {
      id: 'market_structures',
      title: 'Safaricom Dominance',
      description: 'Analyze Kenya\'s telecom giant using monopoly and competition concepts.',
      icon: '📱',
      category: 'Market Structures',
      difficulty: 'advanced',
      xp: 200,
      duration: '20 min',
      skills: ['market_structures'],
      scenario: {
        text: 'Safaricom holds 65% market share in Kenyan telecom. Is this a monopoly? Analyze market power and competition.',
        data: { marketShare: 65, hhi: 4200 }
      },
      lessons: [
        {
          title: 'Understanding Market Power',
          content: 'Safaricom controls 65% of Kenya\'s mobile market. While not a pure monopoly, this dominance gives it significant market power. The company can influence prices and enjoys network effects, making it difficult for competitors to challenge its position.'
        },
        {
          title: 'Competition or Monopoly?',
          content: 'Economists use the Herfindahl-Hirschman Index (HHI) to measure market concentration. With an HHI above 4,000, Kenya\'s telecom market is considered highly concentrated. While Safaricom faces some competition from Airtel and Telkom, its dominance raises concerns about consumer welfare and innovation.'
        }
      ],
      quiz: [
        {
          question: 'What type of market structure best describes Safaricom\'s position?',
          options: ['Pure monopoly', 'Perfect competition', 'Oligopoly with dominant firm', 'Monopolistic competition'],
          correct: 2,
          explanation: 'Safaricom operates in an oligopoly with a dominant firm structure. While competitors exist, Safaricom\'s 65% market share gives it substantial control over pricing and market conditions.'
        }
      ]
    },
    {
      id: 'gdp',
      title: 'Kenya\'s GDP Growth',
      description: 'Calculate and interpret Kenya\'s economic output using GDP components.',
      icon: '📊',
      category: 'Macroeconomics',
      difficulty: 'intermediate',
      xp: 150,
      duration: '15 min',
      skills: ['gdp'],
      scenario: {
        text: 'Kenya\'s economy grew by 5.5% in 2023. Calculate GDP using the expenditure approach: C + I + G + (X - M).',
        data: { consumption: 4500, investment: 1200, government: 800, exports: 600, imports: 900 }
      },
      lessons: [
        {
          title: 'GDP Components',
          content: 'Gross Domestic Product measures the total value of goods and services produced in an economy. The expenditure approach sums four components: Consumption (C) by households, Investment (I) by businesses, Government spending (G), and Net Exports (X - M).'
        },
        {
          title: 'Calculating Kenya\'s GDP',
          content: 'Using 2023 data: Consumption = KSh 4,500B, Investment = KSh 1,200B, Government = KSh 800B, Exports = KSh 600B, Imports = KSh 900B. GDP = 4,500 + 1,200 + 800 + (600 - 900) = KSh 6,200 billion.'
        }
      ],
      quiz: [
        {
          question: 'What is Kenya\'s GDP using the expenditure approach?',
          options: ['KSh 5,200B', 'KSh 6,200B', 'KSh 7,100B', 'KSh 8,000B'],
          correct: 1,
          explanation: 'GDP = C + I + G + (X - M) = 4,500 + 1,200 + 800 + (600 - 900) = 4,500 + 1,200 + 800 - 300 = KSh 6,200 billion.'
        }
      ]
    },
    {
      id: 'inflation',
      title: 'Inflation Shopping Challenge',
      description: 'Experience how inflation erodes purchasing power over time.',
      icon: '🛒',
      category: 'Macroeconomics',
      difficulty: 'beginner',
      xp: 100,
      duration: '10 min',
      skills: ['inflation'],
      scenario: {
        text: 'Your monthly shopping budget is KSh 10,000. With 7% annual inflation, how much can you buy after 5 years?',
        data: { initialAmount: 10000, inflationRate: 7, years: 5 }
      },
      lessons: [
        {
          title: 'Understanding Inflation',
          content: 'Inflation measures the rate at which prices rise over time. At 7% annual inflation, prices double approximately every 10 years (using the Rule of 72: 72 ÷ 7 ≈ 10 years). This means your money buys less and less over time.'
        },
        {
          title: 'Real vs Nominal Value',
          content: 'After 5 years of 7% inflation, what costs KSh 10,000 today will cost about KSh 14,025. Your KSh 10,000 budget will only buy what KSh 7,130 buys today. Inflation has eroded nearly 30% of your purchasing power.'
        }
      ],
      quiz: [
        {
          question: 'How much purchasing power does KSh 10,000 lose after 5 years at 7% inflation?',
          options: ['About 10%', 'About 20%', 'About 30%', 'About 50%'],
          correct: 2,
          explanation: 'After 5 years at 7% inflation, prices increase by (1.07)^5 ≈ 1.40. Your KSh 10,000 can only buy what KSh 7,130 bought before - a loss of about 30% purchasing power.'
        }
      ]
    },
    {
      id: 'unemployment',
      title: 'Youth Unemployment Crisis',
      description: 'Explore causes and solutions to Kenya\'s youth unemployment challenge.',
      icon: '👷',
      category: 'Labor Economics',
      difficulty: 'intermediate',
      xp: 150,
      duration: '15 min',
      skills: ['unemployment'],
      scenario: {
        text: 'Kenya\'s youth unemployment rate is 35%, more than double the national average. As a policy advisor, analyze the causes and propose solutions.',
        data: { youthUnemployment: 35, nationalAverage: 13, laborForceGrowth: 4 }
      },
      lessons: [
        {
          title: 'Understanding Youth Unemployment',
          content: 'Kenya adds approximately 1 million young people to the labor market each year, but the economy only creates about 500,000 formal jobs annually. This mismatch between labor supply and demand drives high youth unemployment.'
        },
        {
          title: 'Structural Factors',
          content: 'Multiple factors contribute: skills mismatch between education and employer needs, insufficient job creation in manufacturing and services, rapid population growth, and barriers to entry in the formal sector. The informal sector absorbs many youth but often with lower productivity and earnings.'
        }
      ],
      quiz: [
        {
          question: 'What is the primary cause of high youth unemployment in Kenya?',
          options: ['Young people don\'t want to work', 'Job creation lags behind labor force growth', 'Minimum wage is too high', 'Trade unions are too powerful'],
          correct: 1,
          explanation: 'The primary cause is that job creation (≈500,000/year) significantly lags behind labor force growth (≈1,000,000/year), creating a structural unemployment problem.'
        }
      ]
    },
    {
      id: 'monetary_policy',
      title: 'CBK Interest Rate Decision',
      description: 'Step into the shoes of the Central Bank of Kenya MPC.',
      icon: '🏦',
      category: 'Monetary Policy',
      difficulty: 'advanced',
      xp: 200,
      duration: '20 min',
      skills: ['monetary_policy'],
      scenario: {
        text: 'As a member of the Monetary Policy Committee, you must vote on the Central Bank Rate. Inflation is 7.8% (above the 2.5-7.5% target), but GDP growth has slowed to 4.2%. What do you recommend?',
        data: { inflation: 7.8, targetInflation: 7.5, gdpGrowth: 4.2, currentCBR: 10.5 }
      },
      lessons: [
        {
          title: 'The Policy Dilemma',
          content: 'You face a classic monetary policy trade-off. Inflation at 7.8% exceeds the target range, suggesting the need for tighter policy (higher rates). However, with GDP growth slowing to 4.2%, raising rates could further dampen economic activity. This requires careful judgment.'
        },
        {
          title: 'Transmission Mechanism',
          content: 'The Central Bank Rate affects the economy through several channels: commercial bank lending rates → borrowing costs → business investment and consumer spending → aggregate demand → inflation and output. A 1% rate increase typically reduces inflation by 0.3-0.5% but also reduces growth by 0.2-0.4%.'
        }
      ],
      quiz: [
        {
          question: 'Given inflation at 7.8% and slowing growth, what is the most appropriate MPC decision?',
          options: ['Raise CBR by 1% to control inflation', 'Lower CBR by 0.5% to stimulate growth', 'Hold rates steady and monitor data', 'Raise CBR by 2% aggressively'],
          correct: 2,
          explanation: 'Given the trade-off between inflation and growth concerns, holding rates steady while monitoring incoming data is prudent. Aggressive tightening could tip the economy into recession, while easing would let inflation rise further.'
        }
      ]
    },
    {
      id: 'fiscal_policy',
      title: 'Budget Allocator Challenge',
      description: 'Allocate Kenya\'s national budget across competing priorities.',
      icon: '💰',
      category: 'Public Policy',
      difficulty: 'advanced',
      xp: 200,
      duration: '20 min',
      skills: ['fiscal_policy'],
      scenario: {
        text: 'As Kenya\'s Finance Minister, you have KSh 3.6 trillion to allocate. Health needs KSh 150B more, education wants KSh 120B for infrastructure, agriculture requests KSh 80B for subsidies, and defense needs KSh 50B modernization. Revenue is only KSh 2.8 trillion. What are your priorities?',
        data: { budget: 3600, revenue: 2800, deficit: 800 }
      },
      lessons: [
        {
          title: 'Fiscal Constraints',
          content: 'Kenya faces a significant budget deficit. With revenue of KSh 2.8 trillion and spending plans exceeding KSh 3.6 trillion, you must either cut spending, raise taxes, or borrow. Each option has trade-offs: spending cuts affect service delivery, higher taxes can discourage investment, and borrowing increases debt service costs.'
        },
        {
          title: 'Priority Setting',
          content: 'Effective budget allocation requires prioritizing based on development goals, equity considerations, and economic impact. Healthcare and education build human capital for long-term growth. Agriculture supports rural livelihoods. Defense ensures security. The challenge is balancing immediate needs with long-term development.'
        }
      ],
      quiz: [
        {
          question: 'What is the most sustainable approach to closing the budget deficit?',
          options: ['Borrow everything needed', 'Cut all spending by 22%', 'Increase taxes on all income levels', 'Mix of spending prioritization, efficiency gains, and targeted revenue measures'],
          correct: 3,
          explanation: 'A balanced approach combining spending prioritization (focusing on high-impact areas), efficiency gains (reducing waste), and targeted revenue measures (broadening tax base without excessive rates) is most sustainable.'
        }
      ]
    },
    {
      id: 'trade',
      title: 'Coffee Export Economics',
      description: 'Analyze Kenya\'s comparative advantage in coffee production.',
      icon: '🚢',
      category: 'International Trade',
      difficulty: 'intermediate',
      xp: 150,
      duration: '15 min',
      skills: ['international_trade'],
      scenario: {
        text: 'Kenya produces high-quality Arabica coffee at KSh 200/kg, while Ethiopia produces similar quality at KSh 180/kg. Brazil produces lower quality Robusta at KSh 120/kg. Should Kenya focus on coffee production or import from Ethiopia?',
        data: { kenyaCost: 200, ethiopiaCost: 180, brazilCost: 120, worldPrice: 250 }
      },
      lessons: [
        {
          title: 'Comparative Advantage',
          content: 'Even though Ethiopia produces coffee more cheaply than Kenya, this doesn\'t mean Kenya should stop producing. Comparative advantage depends on opportunity cost. If Kenya\'s resources (land, labor, capital) generate higher value in coffee than in alternatives, coffee production remains efficient.'
        },
        {
          title: 'Trade Benefits',
          content: 'With a world price of KSh 250/kg, Kenyan coffee farmers earn KSh 50/kg profit. Even though Ethiopia is more efficient, Kenya still gains from trade by exporting high-quality Arabica to premium markets while importing other goods where it has less advantage. Specialization and trade allow both countries to consume beyond their production possibilities.'
        }
      ],
      quiz: [
        {
          question: 'Should Kenya stop producing coffee since Ethiopia has lower production costs?',
          options: ['Yes, always import from Ethiopia', 'No, if coffee provides better returns than alternatives', 'Yes, if world price falls below KSh 200', 'No, never import anything'],
          correct: 1,
          explanation: 'Kenya should continue producing coffee if it provides better returns than alternative uses of resources. Comparative advantage, not absolute advantage, determines efficient specialization.'
        }
      ]
    },
    {
      id: 'development',
      title: 'Vision 2030 Tracker',
      description: 'Evaluate progress toward Kenya\'s development goals.',
      icon: '🎯',
      category: 'Development',
      difficulty: 'intermediate',
      xp: 150,
      duration: '15 min',
      skills: ['development'],
      scenario: {
        text: 'Kenya Vision 2030 aims to transform Kenya into a newly industrializing, middle-income country. Key targets: 10% annual GDP growth, manufacturing share of GDP to 15%, and poverty rate below 10%. Current performance: 5% growth, 8% manufacturing, 36% poverty. Analyze the gaps and recommend interventions.',
        data: { targetGrowth: 10, currentGrowth: 5, targetManufacturing: 15, currentManufacturing: 8, targetPoverty: 10, currentPoverty: 36 }
      },
      lessons: [
        {
          title: 'Vision 2030 Overview',
          content: 'Launched in 2008, Vision 2030 is Kenya\'s long-term development blueprint. It aims to achieve a 10% annual economic growth rate and transform Kenya into a middle-income country with a high quality of life. The plan focuses on three pillars: economic (tourism, agriculture, manufacturing), social (education, health, housing), and political (governance, rule of law).'
        },
        {
          title: 'Progress Assessment',
          content: 'Current performance shows mixed results. GDP growth averages 5% (target 10%), manufacturing is 8% of GDP (target 15%), and poverty remains at 36% (target <10%). Kenya has made progress in infrastructure (SGR, port modernization), financial inclusion (M-Pesa), and education access, but manufacturing growth, job creation, and poverty reduction lag behind targets.'
        }
      ],
      quiz: [
        {
          question: 'What is the biggest gap in Kenya\'s Vision 2030 progress?',
          options: ['Infrastructure development', 'Manufacturing sector growth and job creation', 'Mobile money penetration', 'Primary school enrollment'],
          correct: 1,
          explanation: 'The biggest gap is manufacturing sector growth and job creation. Manufacturing is only 8% of GDP vs 15% target, and with 35% youth unemployment, job creation remains the most significant challenge.'
        }
      ]
    }
  ],

  // Daily Quests
  dailyQuests: [
    {
      id: 'daily_price_tracker',
      title: 'Market Watch',
      description: 'Track prices of 3 commodities in the news',
      xp: 50,
      icon: '📈'
    },
    {
      id: 'daily_news_analysis',
      title: 'Economics in the News',
      description: 'Read one economics article and identify key concepts',
      xp: 75,
      icon: '📰'
    },
    {
      id: 'daily_market_simulation',
      title: 'Market Simulator',
      description: 'Run a supply and demand simulation',
      xp: 60,
      icon: '🔬'
    }
  ],

  // Learning Paths
  learningPaths: [
    {
      id: 'microeconomics_path',
      name: 'Microeconomics Mastery',
      icon: '📊',
      color: '#6366f1',
      description: 'Master individual decision-making and market interactions',
      levels: [
        { name: 'Supply & Demand', quests: ['supply_demand_basic'] },
        { name: 'Elasticity', quests: ['elasticity'] },
        { name: 'Market Structures', quests: ['market_structures'] }
      ]
    },
    {
      id: 'macroeconomics_path',
      name: 'Macroeconomics Expert',
      icon: '🌍',
      color: '#8b5cf6',
      description: 'Understand economy-wide phenomena and policy',
      levels: [
        { name: 'National Income', quests: ['gdp'] },
        { name: 'Inflation & Employment', quests: ['inflation', 'unemployment'] },
        { name: 'Policy', quests: ['monetary_policy', 'fiscal_policy'] }
      ]
    },
    {
      id: 'trade_path',
      name: 'International Trade Specialist',
      icon: '🚢',
      color: '#06b6d4',
      description: 'Explore global markets and trade dynamics',
      levels: [
        { name: 'Trade Basics', quests: ['trade'] },
        { name: 'Exchange Rates', quests: ['exchange_rates'] }
      ]
    },
    {
      id: 'development_path',
      name: 'Development Economist',
      icon: '🚀',
      color: '#10b981',
      description: 'Study growth, poverty, and economic transformation',
      levels: [
        { name: 'Growth Theory', quests: ['development'] },
        { name: 'Policy Applications', quests: ['vision_2030'] }
      ]
    }
  ],

  // Simulations
  simulations: [
    {
      id: 'marketEquilibrium',
      name: 'Market Equilibrium Simulator',
      description: 'Adjust supply and demand curves to see price and quantity changes',
      icon: '📈',
      type: 'interactive',
      category: 'micro'
    },
    {
      id: 'inflationImpact',
      name: 'Inflation Impact Calculator',
      description: 'See how inflation erodes purchasing power over time',
      icon: '🎈',
      type: 'calculator',
      category: 'macro'
    },
    {
      id: 'budget_allocator',
      name: 'Government Budget Allocator',
      description: 'Allocate limited funds across competing priorities',
      icon: '💰',
      type: 'interactive',
      category: 'policy'
    },
    {
      id: 'exchange_simulator',
      name: 'Exchange Rate Simulator',
      description: 'See how currency values affect trade',
      icon: '💱',
      type: 'interactive',
      category: 'trade'
    },
    {
      id: 'central_bank_policy',
      name: 'Central Bank Policy Simulator',
      description: 'Set interest rates to balance inflation and growth',
      icon: '🏦',
      type: 'interactive',
      category: 'macro'
    }
  ],

  // Tools
  tools: [
    {
      id: 'gdp',
      name: 'GDP Calculator',
      description: 'Calculate GDP using expenditure approach: C + I + G + (X - M)',
      icon: '📊',
      category: 'macro'
    },
    {
      id: 'elasticity',
      name: 'Price Elasticity Calculator',
      description: 'Calculate price elasticity of demand and interpret results',
      icon: '📈',
      category: 'micro'
    },
    {
      id: 'compoundInterest',
      name: 'Compound Interest Calculator',
      description: 'Calculate investment growth with compound interest over time',
      icon: '💰',
      category: 'finance'
    }
  ],

  // Leaderboard Data (Mock)
  leaderboard: [
    { rank: 1, name: 'EconMaster_Ke', level: 8, xp: 3200, avatar: '👑' },
    { rank: 2, name: 'PolicyWonk', level: 7, xp: 2850, avatar: '🎓' },
    { rank: 3, name: 'TradeQueen', level: 7, xp: 2700, avatar: '💼' },
    { rank: 4, name: 'MarketMaven', level: 6, xp: 2450, avatar: '📊' },
    { rank: 5, name: 'InflationHawk', level: 6, xp: 2300, avatar: '🦅' },
    { rank: 6, name: 'GDP_Guru', level: 6, xp: 2150, avatar: '🌍' },
    { rank: 7, name: 'FiscalNinja', level: 5, xp: 1900, avatar: '🥷' },
    { rank: 8, name: 'AgriEconomist', level: 5, xp: 1750, avatar: '🌾' },
    { rank: 9, name: 'TradeBalance', level: 4, xp: 1600, avatar: '⚖️' },
    { rank: 10, name: 'DevEconomist', level: 4, xp: 1450, avatar: '🚀' }
  ],

  // Topics covered for search
  topics: [
    'Scarcity', 'Choice', 'Opportunity Cost', 'Factors of Production',
    'Production Possibility Frontier', 'Economic Systems', 'Resource Allocation',
    'Supply and Demand', 'Price Elasticity', 'Income Elasticity', 'Cross Elasticity',
    'Consumer Surplus', 'Producer Surplus', 'Market Efficiency',
    'Perfect Competition', 'Monopoly', 'Oligopoly', 'Monopolistic Competition',
    'Market Failure', 'Externalities', 'Public Goods', 'Government Intervention',
    'Price Controls', 'Taxation', 'Subsidies', 'Regulation',
    'Labor Markets', 'Minimum Wage', 'Unemployment', 'Income Inequality',
    'GDP', 'National Income', 'Circular Flow', 'Aggregate Demand', 'Aggregate Supply',
    'Economic Growth', 'Inflation', 'Deflation', 'Monetary Policy', 'Fiscal Policy',
    'Central Banking', 'Money Supply', 'Interest Rates', 'Exchange Rates',
    'International Trade', 'Comparative Advantage', 'Protectionism', 'Tariffs',
    'Balance of Payments', 'Trade Balance', 'Regional Integration', 'EAC',
    'Economic Development', 'Poverty', 'Globalization', 'Foreign Aid',
    'Agricultural Economics', 'Food Security', 'Rural Development',
    'Behavioral Economics', 'Game Theory', 'Financial Markets', 'M-Pesa',
    'Environmental Economics', 'Climate Change', 'Sustainability'
  ]
};

// Make available globally
if (typeof window !== 'undefined') {
  window.GameData = GameData;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = GameData;
}
