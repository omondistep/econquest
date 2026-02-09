// ============================================
// ECONQUEST - MAIN APPLICATION
// Harvard Business School Online Inspired Design
// Features: Live Search, Professional UI, Course Catalog
// ============================================

class EconQuestApp {
  constructor() {
    this.currentView = 'dashboard';
    this.user = this.loadUserData();
    this.searchQuery = '';
    this.activeCategory = 'all';
    this.sortMethod = 'default';
    this.filteredLessons = [];
    this.searchResults = [];
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.loadThemePreference();
    this.simulateLoading();
  }

  // Simulate loading screen
  simulateLoading() {
    const loadingScreen = document.getElementById('loadingScreen');
    const app = document.getElementById('app');
    const progress = document.querySelector('.loading-progress');

    let width = 0;
    const interval = setInterval(() => {
      width += Math.random() * 15;
      if (width > 100) width = 100;
      progress.style.width = width + '%';

      if (width === 100) {
        clearInterval(interval);
        setTimeout(() => {
          loadingScreen.classList.add('hidden');
          app.classList.remove('hidden');
          app.classList.add('visible');
          this.renderDashboard();
          this.updateUserInterface();
          this.setupSearchAndFilter();
        }, 500);
      }
    }, 200);
  }

  // Load/Save user data
  loadUserData() {
    const saved = localStorage.getItem('econquest_user');
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      name: 'Economics Student',
      level: 1,
      xp: 0,
      xpToNextLevel: 100,
      streak: 3,
      questsCompleted: 0,
      studyTime: 0,
      conceptsMastered: 5,
      achievements: ['first_quest'],
      dailyQuestsCompleted: 0,
      lastActive: new Date().toISOString(),
      darkMode: true
    };
  }

  saveUserData() {
    localStorage.setItem('econquest_user', JSON.stringify(this.user));
  }

  // Theme Management
  loadThemePreference() {
    const savedTheme = localStorage.getItem('econquest_theme');
    if (savedTheme) {
      document.documentElement.setAttribute('data-theme', savedTheme);
      this.updateThemeButton(savedTheme);
    } else {
      // Default to dark mode
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('econquest_theme', 'dark');
    }
  }

  toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('econquest_theme', newTheme);
    this.updateThemeButton(newTheme);
    
    // Award achievement for using dark mode
    if (newTheme === 'dark' && !this.user.achievements.includes('dark_mode_user')) {
      // Track dark mode usage
    }
  }

  updateThemeButton(theme) {
    const btn = document.getElementById('themeBtn');
    if (btn) {
      const icon = btn.querySelector('.theme-icon');
      const text = btn.querySelector('.theme-text');
      if (theme === 'dark') {
        icon.textContent = '☀️';
        text.textContent = 'Light Mode';
      } else {
        icon.textContent = '🌙';
        text.textContent = 'Dark Mode';
      }
    }
  }

  // XP and Leveling System
  addXP(amount) {
    this.user.xp += amount;
    this.checkLevelUp();
    this.updateUserInterface();
    this.saveUserData();
    this.showXPAnimation(amount);
  }

  checkLevelUp() {
    const currentLevelData = GameData.levels.find(l => l.level === this.user.level);
    const nextLevelData = GameData.levels.find(l => l.level === this.user.level + 1);

    if (nextLevelData && this.user.xp >= nextLevelData.xpRequired) {
      this.user.level++;
      this.user.xpToNextLevel = GameData.levels.find(l => l.level === this.user.level + 1)?.xpRequired || 9999;
      this.showLevelUpAnimation();
    }
  }

  // Event Listeners
  setupEventListeners() {
    // Navigation - Top nav items, hero buttons, and footer links
    document.querySelectorAll('.main-nav .nav-item, .logo, .footer-links a, .hero-actions a, .section-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const view = link.dataset.view;
        if (view) this.switchView(view);
      });
    });

    // Theme Toggle (removed - using light theme as default now)
    // document.getElementById('themeBtn')?.addEventListener('click', () => {
    //   this.toggleTheme();
    // });

    // Modal Close
    document.getElementById('modalClose')?.addEventListener('click', () => {
      this.closeModal();
    });

    // FAB
    document.getElementById('fabBtn')?.addEventListener('click', () => {
      this.showQuickActions();
    });

    // Filter tabs
    document.querySelectorAll('.filter-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        this.filterQuests(tab.dataset.filter);
      });
    });

    // Back button (lesson view)
    document.getElementById('backBtn')?.addEventListener('click', () => {
      this.navigateBack();
    });

    // Close modal when clicking overlay
    document.getElementById('modalOverlay')?.addEventListener('click', (e) => {
      if (e.target === document.getElementById('modalOverlay')) {
        this.closeModal();
      }
    });

    // Help button
    document.getElementById('helpBtn')?.addEventListener('click', () => {
      this.showHelp();
    });

    // Search input with dropdown
    const searchInput = document.getElementById('searchInput');
    const searchDropdown = document.getElementById('searchDropdown');
    
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value;
        this.handleGlobalSearch(e.target.value);
      });
      
      searchInput.addEventListener('focus', () => {
        if (this.searchQuery.length >= 1) {
          this.handleGlobalSearch(this.searchQuery);
        }
      });
    }
    
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
      const searchContainer = document.querySelector('.header-search');
      if (searchContainer && !searchContainer.contains(e.target)) {
        this.closeSearchDropdown();
      }
    });
    
    // Keyboard navigation for search
    if (searchInput) {
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          this.closeSearchDropdown();
          searchInput.blur();
        }
      });
    }
  }

  // Advanced Search & Filter Setup
  setupSearchAndFilter() {
    // Lesson search
    const lessonSearchInput = document.getElementById('lessonSearchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const sortSelect = document.getElementById('sortSelect');
    const clearSearchBtn = document.getElementById('clearSearch');

    if (lessonSearchInput) {
      lessonSearchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.toLowerCase();
        this.applyFilters();
      });
    }

    if (categoryFilter) {
      categoryFilter.addEventListener('change', (e) => {
        this.activeCategory = e.target.value;
        this.applyFilters();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        this.sortMethod = e.target.value;
        this.applyFilters();
      });
    }

    if (clearSearchBtn) {
      clearSearchBtn.addEventListener('click', () => {
        if (lessonSearchInput) lessonSearchInput.value = '';
        this.searchQuery = '';
        this.applyFilters();
      });
    }
  }

  // Apply all filters and sorting
  applyFilters() {
    let lessons = this.getAllLessons();

    // Apply category filter
    if (this.activeCategory !== 'all') {
      lessons = lessons.filter(l => {
        const category = this.getLessonCategory(l);
        return category === this.activeCategory;
      });
    }

    // Apply search filter
    if (this.searchQuery) {
      lessons = lessons.filter(l => {
        const searchable = [
          l.title,
          l.content,
          l.moduleTitle,
          ...(l.keyPoints || [])
        ].join(' ').toLowerCase();
        return searchable.includes(this.searchQuery);
      });
    }

    // Apply sorting
    switch (this.sortMethod) {
      case 'alphabetical':
        lessons.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'category':
        lessons.sort((a, b) => {
          const catA = this.getLessonCategory(a);
          const catB = this.getLessonCategory(b);
          return catA.localeCompare(catB);
        });
        break;
      case 'difficulty':
        const difficultyOrder = { 'beginner': 1, 'intermediate': 2, 'advanced': 3 };
        lessons.sort((a, b) => (difficultyOrder[a.difficulty] || 0) - (difficultyOrder[b.difficulty] || 0));
        break;
    }

    this.filteredLessons = lessons;
    this.renderFilteredLessons();
    this.updateLessonCounter(lessons.length, this.getAllLessons().length);
  }

  getLessonCategory(lesson) {
    if (lesson.id.startsWith('m1')) return 'basic';
    if (lesson.id.startsWith('m2')) return 'micro';
    if (lesson.id.startsWith('m3')) return 'micro-policy';
    if (lesson.id.startsWith('m4')) return 'macro';
    if (lesson.id.startsWith('m5')) return 'macro-policy';
    if (lesson.id.startsWith('m6')) return 'agriculture';
    return 'other';
  }

  getAllLessons() {
    return Syllabus.getAllLessons ? Syllabus.getAllLessons() : [];
  }

  renderFilteredLessons() {
    const container = document.getElementById('lessonsGrid');
    if (!container) return;

    if (this.filteredLessons.length === 0) {
      container.innerHTML = `
        <div class="no-results">
          <div class="no-results-icon">🔍</div>
          <h3>No courses found</h3>
          <p>Try adjusting your search or filters</p>
        </div>
      `;
      return;
    }

    container.innerHTML = this.filteredLessons.map(lesson => {
      const category = (typeof GameData !== 'undefined' && GameData.categories) 
        ? GameData.categories.find(c => c.id === this.getLessonCategory(lesson))
        : null;
      const content = lesson.content?.substring(0, 120).replace(/[#*`]/g, '') || 'Learn key economic concepts.';
      return `
        <div class="course-card" onclick="app.openLesson('${lesson.id}')">
          <div class="course-image">${this.getLessonEmoji(lesson)}</div>
          <div class="course-content">
            <div class="course-category">${category?.name || lesson.moduleTitle || 'Economics'}</div>
            <h3 class="course-title">${lesson.title}</h3>
            <p class="course-description">${content}...</p>
            <div class="course-meta">
              <span>⏰ ${lesson.readingTime || '15 min'}</span>
              <span>📖 ${lesson.keyPoints?.length || 0} key points</span>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  updateLessonCounter(showing, total) {
    const counter = document.getElementById('lessonCounter');
    if (counter) {
      counter.querySelector('#showingCount').textContent = showing;
      counter.querySelector('#totalCount').textContent = total;
    }
  }

  // Global Search
  handleGlobalSearch(query) {
    const dropdown = document.getElementById('searchDropdown');
    if (!dropdown) return;
    
    if (!query || query.length < 1) {
      dropdown.classList.remove('active');
      return;
    }
    
    const results = [];
    const q = query.toLowerCase();
    
    // Search in lessons
    const lessons = this.getAllLessons();
    lessons.forEach(l => {
      const matchInTitle = l.title.toLowerCase().includes(q);
      const matchInContent = l.content && l.content.toLowerCase().includes(q);
      const matchInModule = l.moduleTitle && l.moduleTitle.toLowerCase().includes(q);
      
      if (matchInTitle || matchInContent || matchInModule) {
        results.push({ 
          type: 'lesson', 
          item: l, 
          matchType: matchInTitle ? 'title' : (matchInModule ? 'module' : 'content')
        });
      }
    });
    
    // Search in categories
    if (typeof GameData !== 'undefined' && GameData.categories) {
      GameData.categories.forEach(c => {
        if (c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)) {
          results.push({ type: 'category', item: c, matchType: 'name' });
        }
      });
    }
    
    this.searchResults = results.slice(0, 8); // Limit to 8 results
    this.renderSearchDropdown();
  }

  renderSearchDropdown() {
    const dropdown = document.getElementById('searchDropdown');
    if (!dropdown) return;
    
    if (this.searchResults.length === 0) {
      dropdown.innerHTML = `
        <div class="search-no-results">
          <span class="search-icon-large">🔍</span>
          <p>No results found</p>
          <span class="search-hint">Try different keywords</span>
        </div>
      `;
      dropdown.classList.add('active');
      return;
    }
    
    const lessons = this.searchResults.filter(r => r.type === 'lesson');
    const categories = this.searchResults.filter(r => r.type === 'category');
    
    let html = '';
    
    if (lessons.length > 0) {
      html += `<div class="search-section"><span class="search-section-title">Lessons</span></div>`;
      html += lessons.map(r => `
        <div class="search-result-item" onclick="app.openLesson('${r.item.id}'); app.closeSearchDropdown();">
          <div class="search-result-icon" style="background: var(--primary); color: white; font-size: 0.75rem; font-weight: 600;">LRN</div>
          <div class="search-result-content">
            <div class="search-result-title">${this.highlightMatch(r.item.title)}</div>
            <div class="search-result-subtitle">${r.item.moduleTitle || 'Economics'} • ${r.matchType === 'title' ? 'Title match' : 'Content match'}</div>
          </div>
          <span class="search-result-arrow">→</span>
        </div>
      `).join('');
    }
    
    if (categories.length > 0) {
      html += `<div class="search-section"><span class="search-section-title">Categories</span></div>`;
      html += categories.map(r => `
        <div class="search-result-item" onclick="app.filterByCategory('${r.item.id}'); app.closeSearchDropdown();">
          <div class="search-result-icon">📂</div>
          <div class="search-result-content">
            <div class="search-result-title">${this.highlightMatch(r.item.name)}</div>
            <div class="search-result-subtitle">${r.item.description?.substring(0, 50) || ''}...</div>
          </div>
          <span class="search-result-arrow">→</span>
        </div>
      `).join('');
    }
    
    dropdown.innerHTML = html;
    dropdown.classList.add('active');
  }

  highlightMatch(text) {
    if (!this.searchQuery || !text) return text;
    const regex = new RegExp(`(${this.searchQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
  }

  closeSearchDropdown() {
    const dropdown = document.getElementById('searchDropdown');
    const searchInput = document.getElementById('searchInput');
    if (dropdown) dropdown.classList.remove('active');
    if (searchInput) searchInput.value = '';
    this.searchQuery = '';
  }

  filterByCategory(categoryId) {
    this.activeCategory = categoryId;
    this.navigateToView('learn');
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) categoryFilter.value = categoryId;
    this.applyFilters();
  }

  // View Switching
  switchView(viewName) {
    // Update nav active states
    document.querySelectorAll('.nav-item').forEach(link => {
      link.classList.toggle('active', link.dataset.view === viewName);
    });

    // Hide all views
    document.querySelectorAll('.view').forEach(view => {
      view.classList.remove('active');
    });

    // Show target view
    const targetView = document.getElementById(viewName + 'View');
    if (targetView) {
      targetView.classList.add('active');
      window.scrollTo(0, 0);
    }

    this.currentView = viewName;

    switch(viewName) {
      case 'dashboard':
        this.renderDashboard();
        break;
      case 'learn':
        this.renderLearnView();
        break;
      case 'resources':
        this.renderResources();
        break;
      case 'quests':
        this.renderQuests();
        break;
      case 'simulations':
        this.renderSimulations();
        break;
      case 'calculator':
        this.renderTools();
        break;
      case 'achievements':
        this.renderAchievements();
        break;
      case 'leaderboard':
        this.renderLeaderboard();
        break;
    }
    
    // Scroll to top on view change
    window.scrollTo(0, 0);
  }

  // Dashboard Rendering
  renderDashboard() {
    document.getElementById('welcomeName').textContent = this.user.name;
    document.getElementById('completedQuests').textContent = this.user.questsCompleted;
    document.getElementById('studyTime').textContent = Math.floor(this.user.studyTime / 60) + 'h';
    document.getElementById('conceptsMastered').textContent = this.user.conceptsMastered;

    this.renderCategories();
    this.renderContinueCards();
    this.renderFeaturedCourses();
  }

  renderCategories() {
    const container = document.getElementById('categoriesGrid');
    if (!container || typeof GameData === 'undefined') return;

    const categories = GameData.categories || [];
    container.innerHTML = categories.slice(0, 6).map(cat => `
      <div class="category-card" onclick="app.filterByCategory('${cat.id}')">
        <div class="category-icon">${cat.icon}</div>
        <div class="category-name">${cat.name}</div>
        <div class="category-description">${cat.description?.substring(0, 80) || cat.topics.slice(0, 2).join(', ')}...</div>
        <div class="category-count">${cat.topics.length} topics</div>
      </div>
    `).join('');
  }

  renderFeaturedCourses() {
    const container = document.getElementById('featuredCourses');
    if (!container) return;

    const lessons = this.getAllLessons().slice(0, 3);
    container.innerHTML = lessons.map(lesson => `
      <div class="course-card" onclick="app.openLesson('${lesson.id}')">
        <div class="course-image">${this.getLessonEmoji(lesson)}</div>
        <div class="course-content">
          <div class="course-category">${lesson.moduleTitle || 'Economics'}</div>
          <h3 class="course-title">${lesson.title}</h3>
          <p class="course-description">${lesson.content?.substring(0, 100) || 'Learn key economic concepts and applications.'}...</p>
          <div class="course-meta">
            <span>⏰ ${lesson.readingTime || '15 min'}</span>
            <span>${lesson.keyPoints?.length || 3} key points</span>
          </div>
        </div>
      </div>
    `).join('');
  }

  getLessonEmoji(lesson) {
    // Return a short concept name based on the lesson title
    const title = lesson.title || '';
    
    // Extract key concept from title (before the colon if present)
    if (title.includes(':')) {
      return title.split(':')[0].trim();
    }
    
    // For titles with dashes or other separators, take first part
    if (title.includes(' - ')) {
      return title.split(' - ')[0].trim();
    }
    
    // Otherwise return first 30 chars of title
    return title.length > 30 ? title.substring(0, 30) + '...' : title;
  }

  filterByCategory(categoryId) {
    this.switchView('learn');
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
      categoryFilter.value = categoryId;
      this.activeCategory = categoryId;
      this.applyFilters();
    }
  }

  renderLearnView() {
    this.applyFilters();
  }

  renderResources() {
    const container = document.getElementById('resourcesGrid');
    if (!container) return;

    // Build resources HTML
    let html = '';
    
    Object.entries(EducationalResources).forEach(([key, concept]) => {
      const resourcesList = concept.resources.map(r => {
        const icon = ResourceHelper.getTypeIcon(r.type);
        const label = ResourceHelper.getTypeLabel(r.type);
        const duration = r.duration ? `• ${r.duration}` : '';
        const note = r.note ? `<span class="resource-link-meta">${r.note}</span>` : '';
        
        return `
          <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="resource-link-card" data-type="${r.type}">
            <span class="resource-link-icon">${icon}</span>
            <div class="resource-link-info">
              <div class="resource-link-title">${r.title}</div>
              <div class="resource-link-source">
                <span class="resource-type-badge ${r.type}">${label}</span>
                ${r.source} ${duration}
              </div>
              ${note}
            </div>
            <span class="resource-link-arrow">→</span>
          </a>
        `;
      }).join('');

      html += `
        <div class="resource-concept-card" data-concept="${key}">
          <div class="resource-concept-header">
            <h3 class="resource-concept-title">${concept.concept}</h3>
            <p class="resource-concept-desc">${concept.description}</p>
          </div>
          <div class="resource-concept-items">
            ${resourcesList}
          </div>
        </div>
      `;
    });

    container.innerHTML = html;

    // Setup resource filters
    this.setupResourceFilters();
    this.setupResourceSearch();
  }

  setupResourceFilters() {
    document.querySelectorAll('.resource-filter').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.resource-filter').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        
        const filter = e.target.dataset.filter;
        this.filterResources(filter);
      });
    });
  }

  setupResourceSearch() {
    const searchInput = document.getElementById('resourcesSearch');
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      this.searchResources(query);
    });
  }

  filterResources(type) {
    const cards = document.querySelectorAll('.resource-concept-card');
    
    cards.forEach(card => {
      if (type === 'all') {
        card.style.display = '';
        // Show all links
        card.querySelectorAll('.resource-link-card').forEach(link => {
          link.style.display = 'flex';
        });
      } else {
        // Check if this concept has resources of this type
        const matchingLinks = card.querySelectorAll(`.resource-link-card[data-type="${type}"]`);
        const allLinks = card.querySelectorAll('.resource-link-card');
        
        if (matchingLinks.length > 0) {
          card.style.display = '';
          allLinks.forEach(link => {
            link.style.display = link.dataset.type === type ? 'flex' : 'none';
          });
        } else {
          card.style.display = 'none';
        }
      }
    });
  }

  searchResources(query) {
    const cards = document.querySelectorAll('.resource-concept-card');
    
    cards.forEach(card => {
      const conceptTitle = card.querySelector('.resource-concept-title').textContent.toLowerCase();
      const conceptDesc = card.querySelector('.resource-concept-desc').textContent.toLowerCase();
      const links = card.querySelectorAll('.resource-link-card');
      
      let hasMatch = conceptTitle.includes(query) || conceptDesc.includes(query);
      
      links.forEach(link => {
        const title = link.querySelector('.resource-link-title').textContent.toLowerCase();
        const source = link.querySelector('.resource-link-source').textContent.toLowerCase();
        
        if (title.includes(query) || source.includes(query)) {
          link.style.display = 'flex';
          hasMatch = true;
        } else if (query) {
          link.style.display = 'none';
        } else {
          link.style.display = 'flex';
        }
      });
      
      card.style.display = hasMatch ? '' : 'none';
    });
  }

  // Get related resources for a lesson
  getRelatedResources(lessonId) {
    const mapping = {
      // Module 1: Economic Problem
      'm1l1': ['scarcity', 'opportunity_cost', 'ppf'],
      'm1l2': ['opportunity_cost', 'scarcity'],
      'm1l3': ['ppf', 'scarcity', 'general'],
      
      // Module 2: Supply and Demand
      'm2l1': ['supply_demand', 'elasticity'],
      'm2l2': ['supply_demand', 'market_structures'],
      'm2l3': ['elasticity', 'supply_demand'],
      'm2l4': ['market_structures', 'supply_demand'],
      
      // Module 3: Macroeconomics
      'm3l1': ['gdp', 'general'],
      'm3l2': ['inflation', 'gdp', 'unemployment'],
      
      // Module 4: Money and Banking
      'm4l1': ['monetary_policy', 'inflation'],
      'm4l2': ['fiscal_policy', 'gdp'],
      
      // Module 5: International
      'm5l1': ['international_trade', 'exchange_rates'],
      'm5l2': ['exchange_rates', 'international_trade'],
      
      // Module 6: Development (Agricultural Economics)
      'm6l1': ['agricultural_economics', 'general'],
      'm6l2': ['agricultural_economics', 'gdp'],
      'm6l3': ['agricultural_economics', 'international_trade'],
      'm6l4': ['agricultural_economics', 'general'],
      'm6l5': ['gdp', 'general'],
      'm6l6': ['international_trade', 'exchange_rates'],
      
      // Module 7: Kenyan Context
      'm7l1': ['gdp', 'inflation', 'general'],
      'm7l2': ['agricultural_economics', 'fiscal_policy'],
      'm7l3': ['international_trade', 'exchange_rates']
    };

    const keys = mapping[lessonId] || ['general'];
    const resources = [];
    
    keys.forEach(key => {
      if (EducationalResources[key]) {
        resources.push({
          concept: EducationalResources[key].concept,
          items: EducationalResources[key].resources.slice(0, 3) // Top 3 per concept
        });
      }
    });
    
    return resources;
  }

  openLesson(lessonId) {
    this.renderLesson(lessonId);
  }

  renderLessonContent(lesson) {
    if (!lesson.content) return '';
    
    let content = lesson.content;
    
    // Convert markdown tables FIRST (before other transformations)
    content = this.convertMarkdownTables(content);
    
    // Convert headers and basic formatting (but not if already in HTML)
    content = content
      .replace(/^# (.+)$/gm, '<h1>$1</h1>')
      .replace(/^## (.+)$/gm, '<h2>$1</h2>')
      .replace(/^### (.+)$/gm, '<h3>$1</h3>')
      .replace(/^\>\s*(.+)$/gm, '<blockquote>$1</blockquote>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>');
    
    // Convert bullet points to proper HTML lists
    // Split into lines and process
    const lines = content.split('\n');
    let result = [];
    let inList = false;
    let listType = null;
    
    for (let i = 0; i < lines.length; i++) {
      let line = lines[i].trim();
      
      // Skip empty lines
      if (!line) {
        if (inList) {
          result.push(listType === 'ul' ? '</ul>' : '</ol>');
          inList = false;
          listType = null;
        }
        continue;
      }
      
      // Check if line is already HTML (starts with <)
      if (line.startsWith('<') && !line.startsWith('<li')) {
        if (inList) {
          result.push(listType === 'ul' ? '</ul>' : '</ol>');
          inList = false;
          listType = null;
        }
        result.push(line);
        continue;
      }
      
      // Check for bullet points (- or • or * at start)
      if (/^[-\u2022\*]\s+/.test(line)) {
        if (!inList || listType !== 'ul') {
          if (inList) result.push(listType === 'ul' ? '</ul>' : '</ol>');
          result.push('<ul>');
          inList = true;
          listType = 'ul';
        }
        result.push(`<li>${line.replace(/^[-\u2022\*]\s+/, '')}</li>`);
        continue;
      }
      
      // Check for numbered lists
      if (/^\d+\.\s+/.test(line)) {
        if (!inList || listType !== 'ol') {
          if (inList) result.push(listType === 'ul' ? '</ul>' : '</ol>');
          result.push('<ol>');
          inList = true;
          listType = 'ol';
        }
        result.push(`<li>${line.replace(/^\d+\.\s+/, '')}</li>`);
        continue;
      }
      
      // Regular paragraph
      if (inList) {
        result.push(listType === 'ul' ? '</ul>' : '</ol>');
        inList = false;
        listType = null;
      }
      
      // Wrap in paragraph if not already HTML
      if (!line.startsWith('<')) {
        result.push(`<p>${line}</p>`);
      } else {
        result.push(line);
      }
    }
    
    // Close any open list
    if (inList) {
      result.push(listType === 'ul' ? '</ul>' : '</ol>');
    }
    
    return result.join('\n');
  }

  // Convert markdown tables to HTML tables
  convertMarkdownTables(content) {
    // Match table blocks (header row + separator row + data rows)
    const tableRegex = /\|(.+)\|\n\|[-:\s|]+\|\n((?:\|.+\|\n?)+)/g;
    
    return content.replace(tableRegex, (match, headerRow, bodyRows) => {
      // Parse header
      const headers = headerRow.split('|').map(h => h.trim()).filter(h => h);
      
      // Parse body rows
      const rows = bodyRows.trim().split('\n').map(row => {
        const cells = row.split('|').map(c => c.trim()).filter(c => c);
        return '<tr>' + cells.map(c => `<td>${c}</td>`).join('') + '</tr>';
      }).join('');
      
      // Build HTML table
      const headerHtml = '<thead><tr>' + headers.map(h => `<th>${h}</th>`).join('') + '</tr></thead>';
      const bodyHtml = '<tbody>' + rows + '</tbody>';
      
      return `<div class="table-container"><table class="data-table">${headerHtml}${bodyHtml}</table></div>`;
    });
  }

  renderLesson(lessonId) {
    const lesson = Syllabus.getLesson(lessonId);
    if (!lesson) return;

    this.currentView = 'lesson';
    this.currentLessonId = lessonId;
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById('lessonView').classList.add('active');
    window.scrollTo(0, 0);

    const container = document.getElementById('lessonContent');
    const contentHtml = this.renderLessonContent(lesson);

    // Get module title - handle different property names
    const moduleTitle = lesson.moduleTitle || lesson.module || 'Economics';
    const readingTime = lesson.readingTime || '15 min';

    // Get related resources for this lesson
    const relatedResources = this.getRelatedResources(lessonId);
    const resourcesHtml = relatedResources.length > 0 ? `
      <div class="lesson-resources">
        <h3>📚 Further Learning Resources</h3>
        <div class="resources-list">
          ${relatedResources.map(concept => 
            concept.items.map(r => {
              const icon = ResourceHelper.getTypeIcon(r.type);
              const duration = r.duration ? `• ${r.duration}` : '';
              return `
                <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="resource-item">
                  <span class="resource-icon">${icon}</span>
                  <div class="resource-info">
                    <div class="resource-title">${r.title}</div>
                    <div class="resource-source">${r.source} ${duration}</div>
                    ${r.note ? `<div class="resource-meta">${r.note}</div>` : ''}
                  </div>
                  <span class="resource-link">View ↗</span>
                </a>
              `;
            }).join('')
          ).join('')}
        </div>
        <p style="margin-top: 1rem; font-size: 0.875rem; color: var(--text-tertiary);">
          💡 Explore more resources in the <a href="#resources" data-view="resources" onclick="app.switchView('resources')">Resources section</a>
        </p>
      </div>
    ` : '';

    container.innerHTML = `
      <div class="lesson-hero">
        <div class="lesson-meta">${moduleTitle} • ${readingTime}</div>
      </div>
      ${contentHtml}
      ${lesson.chartData ? `
        <div class="lesson-chart">
          <canvas id="lessonChart"></canvas>
        </div>
      ` : ''}
      ${lesson.keyPoints && lesson.keyPoints.length > 0 ? `
        <div class="key-points">
          <h3>Key Points</h3>
          <ul>
            ${lesson.keyPoints.map(kp => `<li>${kp}</li>`).join('')}
          </ul>
        </div>
      ` : ''}
      ${resourcesHtml}
    `;

    // Render chart if available
    if (lesson.chartData) {
      setTimeout(() => this.renderLessonChart(lesson.chartData), 100);
    }
    
    // Setup progress tracking
    this.setupLessonProgressTracking();
    
    // Award XP for opening lesson
    this.addXP(10);
  }

  setupLessonProgressTracking() {
    // Reset progress
    this.updateLessonProgress(0);
    
    // Track scroll progress
    const lessonView = document.getElementById('lessonView');
    if (!lessonView) return;
    
    // Remove existing listener to avoid duplicates
    if (this._progressHandler) {
      lessonView.removeEventListener('scroll', this._progressHandler);
    }
    
    this._progressHandler = () => {
      const scrollTop = lessonView.scrollTop;
      const scrollHeight = lessonView.scrollHeight - lessonView.clientHeight;
      const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      this.updateLessonProgress(Math.min(100, Math.max(0, progress)));
    };
    
    lessonView.addEventListener('scroll', this._progressHandler);
  }
  
  updateLessonProgress(percentage) {
    const progressBar = document.getElementById('lessonProgress');
    if (progressBar) {
      progressBar.style.width = percentage + '%';
    }
    
    // Store progress for the current lesson
    if (this.currentLessonId) {
      const savedProgress = JSON.parse(localStorage.getItem('econquest_lesson_progress') || '{}');
      savedProgress[this.currentLessonId] = Math.max(savedProgress[this.currentLessonId] || 0, percentage);
      localStorage.setItem('econquest_lesson_progress', JSON.stringify(savedProgress));
      
      // Award XP for completing lesson (100% progress)
      if (percentage >= 95 && !savedProgress[this.currentLessonId + '_completed']) {
        savedProgress[this.currentLessonId + '_completed'] = true;
        localStorage.setItem('econquest_lesson_progress', JSON.stringify(savedProgress));
        this.addXP(25);
        this.showToast('Lesson completed! +25 XP', 'success');
      }
    }
  }

  renderLessonChart(chartData) {
    const ctx = document.getElementById('lessonChart')?.getContext('2d');
    if (!ctx) return;

    new Chart(ctx, {
      type: chartData.type,
      data: {
        labels: chartData.labels,
        datasets: chartData.datasets
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: chartData.title
          }
        },
        scales: chartData.xLabel ? {
          x: { title: { display: true, text: chartData.xLabel } },
          y: { title: { display: true, text: chartData.yLabel } }
        } : {}
      }
    });
  }

  renderContinueCards() {
    const container = document.getElementById('continueCards');
    if (!container) return;

    const lessons = this.getAllLessons().slice(0, 3);
    container.innerHTML = lessons.map(lesson => `
      <div class="course-card-horizontal" onclick="app.openLesson('${lesson.id}')">
        <div class="course-image">${this.getLessonEmoji(lesson)}</div>
        <div class="course-content">
          <div class="course-category">${lesson.moduleTitle || 'Economics'}</div>
          <h3 class="course-title">${lesson.title}</h3>
          <p class="course-description">${lesson.content?.substring(0, 120) || 'Continue your learning journey.'}...</p>
          <div class="course-meta">
            <span>⏰ ${lesson.readingTime || '15 min'}</span>
            <span>${lesson.keyPoints?.length || 0} key points</span>
          </div>
        </div>
      </div>
    `).join('');
  }

  renderSkillTreePreview() {
    const container = document.getElementById('skillTreePreview');
    if (!container) return;

    const skills = GameData.skills.slice(0, 5);
    container.innerHTML = skills.map(skill => `
      <div class="skill-node ${skill.unlocked ? 'unlocked' : 'locked'}">
        ${skill.icon}
      </div>
    `).join('');
  }

  renderQuests(filter = 'all') {
    const container = document.getElementById('questsGrid');
    if (!container) return;
    
    const quests = (typeof GameData !== 'undefined' && GameData.quests) ? GameData.quests : [];
    
    let filteredQuests = quests;
    if (filter !== 'all') {
      filteredQuests = quests.filter(q => q.difficulty === filter);
    }

    if (filteredQuests.length === 0) {
      container.innerHTML = `
        <div class="no-results">
          <div class="no-results-icon">🎯</div>
          <h3>No quests available</h3>
          <p>${filter !== 'all' ? 'No ' + filter + ' quests found. Try another filter.' : 'Quests are being loaded...'}</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filteredQuests.map(quest => `
      <div class="course-card" onclick="app.startQuest('${quest.id}')">
        <div class="course-content">
          <div class="course-category">${quest.difficulty || 'Practice'}</div>
          <h3 class="course-title">${quest.title}</h3>
          <p class="course-description">${quest.description}</p>
          <div class="course-meta">
            <span>⏰ ${quest.duration || '10 min'}</span>
            <span>+${quest.xp || 50} XP</span>
          </div>
        </div>
      </div>
    `).join('');
  }

  filterQuests(filter) {
    this.renderQuests(filter);
  }

  renderSimulations() {
    const container = document.getElementById('simulationsGrid');
    if (!container) return;
    
    const simulations = (typeof GameData !== 'undefined' && GameData.simulations) ? GameData.simulations : [];
    
    if (simulations.length === 0) {
      container.innerHTML = `
        <div class="no-results">
          <div class="no-results-icon">🔬</div>
          <h3>No simulations available</h3>
          <p>Simulations are being updated. Check back soon!</p>
        </div>
      `;
      return;
    }
    
    container.innerHTML = simulations.map(sim => `
      <div class="simulation-card" onclick="app.openSimulation('${sim.id}')">
        <div class="simulation-icon">${sim.icon || '🔬'}</div>
        <h3 class="simulation-title">${sim.name}</h3>
        <p class="simulation-description">${sim.description}</p>
      </div>
    `).join('');
  }

  renderTools() {
    const container = document.getElementById('toolsGrid');
    if (!container) return;
    
    const tools = (typeof GameData !== 'undefined' && GameData.tools) ? GameData.tools : [];
    
    if (tools.length === 0) {
      container.innerHTML = `
        <div class="no-results">
          <div class="no-results-icon">🧮</div>
          <h3>No tools available</h3>
          <p>Tools are being updated. Check back soon!</p>
        </div>
      `;
      return;
    }
    
    container.innerHTML = tools.map(tool => `
      <div class="tool-card" onclick="app.openTool('${tool.id}')">
        <div class="tool-icon">${tool.icon || '🧮'}</div>
        <h3 class="tool-title">${tool.name}</h3>
        <p class="tool-description">${tool.description}</p>
      </div>
    `).join('');
  }

  renderAchievements() {
    const container = document.getElementById('achievementsGrid');
    if (!container || typeof GameData === 'undefined') return;

    const achievements = GameData.achievements || [];
    const unlockedCount = this.user.achievements?.length || 0;
    
    const progressEl = document.getElementById('achievementsProgress');
    if (progressEl) {
      progressEl.textContent = `${unlockedCount} of ${achievements.length} achievements unlocked`;
    }

    container.innerHTML = achievements.map(ach => {
      const unlocked = this.user.achievements?.includes(ach.id);
      return `
        <div class="course-card ${unlocked ? 'unlocked' : 'locked'}">
          <div class="course-content">
            <div class="course-category">${unlocked ? 'Unlocked' : 'Locked'}</div>
            <h3 class="course-title">${ach.name}</h3>
            <p class="course-description">${ach.description}</p>
            <div class="course-meta">
              ${unlocked ? `<span>+${ach.xp} XP earned</span>` : '<span>Complete to unlock</span>'}
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  renderLeaderboard() {
    const container = document.getElementById('leaderboard');
    if (!container || typeof GameData === 'undefined') return;

    const leaderboard = GameData.leaderboard || [];
    container.innerHTML = leaderboard.map((entry, index) => `
      <div class="course-card-horizontal">
        <div class="course-image" style="width: 60px; font-size: 2rem;">
          ${index < 3 ? ['🥇', '🥈', '🥉'][index] : index + 1}
        </div>
        <div class="course-content">
          <div class="course-category">Rank #${index + 1}</div>
          <h3 class="course-title">${entry.name}</h3>
          <div class="course-meta">
            <span>Level ${entry.level}</span>
            <span>${entry.xp?.toLocaleString() || 0} XP</span>
          </div>
        </div>
      </div>
    `).join('');
  }

  // Actions
  startQuest(questId) {
    const quest = GameData.quests?.find(q => q.id === questId);
    if (!quest) {
      this.showToast('Quest not found', 'error');
      return;
    }

    // Set current quest
    this.currentQuest = quest;
    this.currentLessonId = 'quest_' + questId;
    
    // Switch to lesson view with quest content
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById('lessonView').classList.add('active');
    this.currentView = 'lesson';
    window.scrollTo(0, 0);
    
    const container = document.getElementById('lessonContent');
    
    // Build quest content
    let questHTML = `
      <div class="lesson-hero">
        <div class="lesson-meta">Practice Quest • ${quest.duration || '10 min'}</div>
      </div>
      <h1>${quest.title}</h1>
      <p>${quest.description}</p>
    `;
    
    // Add scenario if present
    if (quest.scenario) {
      questHTML += `
        <h2>Scenario</h2>
        <div style="background: var(--bg-secondary); padding: 1.5rem; border-radius: var(--radius-lg); margin: 1.5rem 0;">
          <p style="margin: 0;">${quest.scenario.text}</p>
        </div>
      `;
    }
    
    // Add lessons content if present
    if (quest.lessons && quest.lessons.length > 0) {
      quest.lessons.forEach((lesson, idx) => {
        questHTML += `
          <h2>Part ${idx + 1}: ${lesson.title}</h2>
          <p>${lesson.content}</p>
        `;
      });
    }
    
    // Add quiz if present
    if (quest.quiz && quest.quiz.length > 0) {
      quest.quiz.forEach((q, idx) => {
        questHTML += `
          <h2>Question ${idx + 1}</h2>
          <p>${q.question}</p>
          <div style="margin: 1rem 0;">
        `;
        q.options.forEach((opt, optIdx) => {
          questHTML += `
            <button onclick="app.submitQuestAnswer(${idx}, ${optIdx})" 
                    class="quiz-option" data-question="${idx}" data-option="${optIdx}"
                    style="display: block; width: 100%; text-align: left; padding: 1rem; margin: 0.5rem 0; 
                           background: var(--bg-secondary); border: 2px solid var(--border); 
                           border-radius: var(--radius-md); cursor: pointer; color: var(--text-primary);">
              ${opt}
            </button>
          `;
        });
        questHTML += '</div>';
        questHTML += `<div id="quiz-feedback-${idx}" style="display: none; padding: 1rem; border-radius: var(--radius-md); margin-top: 1rem;"></div>`;
      });
    }
    
    questHTML += `
      <div style="margin-top: 2rem; text-align: center;">
        <button onclick="app.completeQuest('${questId}')" 
                style="padding: 1rem 2rem; background: var(--primary); color: white; 
                       border: none; border-radius: var(--radius-md); font-size: 1rem; cursor: pointer;">
          Complete Quest (+${quest.xp || 50} XP)
        </button>
      </div>
    `;
    
    container.innerHTML = questHTML;
    this.setupLessonProgressTracking();
    this.addXP(5); // XP for starting quest
  }

  submitQuestAnswer(questionIdx, optionIdx) {
    const quest = this.currentQuest;
    if (!quest || !quest.quiz) return;
    
    const question = quest.quiz[questionIdx];
    const isCorrect = optionIdx === question.correct;
    
    // Update button styles
    document.querySelectorAll(`[data-question="${questionIdx}"]`).forEach((btn, idx) => {
      if (idx === question.correct) {
        btn.style.background = 'rgba(16, 185, 129, 0.2)';
        btn.style.borderColor = '#10b981';
      } else if (idx === optionIdx && !isCorrect) {
        btn.style.background = 'rgba(239, 68, 68, 0.2)';
        btn.style.borderColor = '#ef4444';
      }
      btn.disabled = true;
    });
    
    // Show feedback
    const feedbackEl = document.getElementById(`quiz-feedback-${questionIdx}`);
    feedbackEl.style.display = 'block';
    feedbackEl.style.background = isCorrect ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)';
    feedbackEl.style.borderLeft = `4px solid ${isCorrect ? '#10b981' : '#ef4444'}`;
    feedbackEl.innerHTML = `
      <strong>${isCorrect ? '✓ Correct!' : '✗ Incorrect'}</strong>
      <p style="margin: 0.5rem 0 0 0;">${question.explanation}</p>
    `;
    
    if (isCorrect) {
      this.addXP(10);
    }
  }

  completeQuest(questId) {
    const quest = GameData.quests?.find(q => q.id === questId);
    if (quest) {
      this.addXP(quest.xp || 50);
      this.user.questsCompleted = (this.user.questsCompleted || 0) + 1;
      this.saveUserData();
      this.showToast(`Quest completed! +${quest.xp || 50} XP`, 'success');
      
      // Return to quests after delay
      setTimeout(() => {
        this.switchView('quests');
      }, 1500);
    }
  }

  openSimulation(id) {
    this.currentView = 'lesson';
    this.currentLessonId = 'simulation_' + id;
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById('lessonView').classList.add('active');
    window.scrollTo(0, 0);
    
    const container = document.getElementById('lessonContent');
    const simulation = Simulations[id];
    
    if (simulation && simulation.render) {
      container.innerHTML = `
        <div class="lesson-hero">
          <div class="lesson-meta">Simulation • Interactive</div>
        </div>
        <h1>${simulation.name}</h1>
        <p>${simulation.description}</p>
        <div id="simulationContainer"></div>
      `;
      simulation.render(document.getElementById('simulationContainer'));
      this.setupLessonProgressTracking();
      this.addXP(15);
    } else {
      container.innerHTML = '<p>Simulation not found</p>';
    }
  }

  openTool(id) {
    this.currentView = 'lesson';
    this.currentLessonId = 'tool_' + id;
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById('lessonView').classList.add('active');
    window.scrollTo(0, 0);
    
    const container = document.getElementById('lessonContent');
    const calculator = EconomicCalculators[id];
    
    if (calculator && calculator.render) {
      container.innerHTML = `
        <div class="lesson-hero">
          <div class="lesson-meta">Tool • Calculator</div>
        </div>
        <h1>${calculator.name}</h1>
        <p>${calculator.description}</p>
        <div id="calculatorContainer"></div>
      `;
      calculator.render(document.getElementById('calculatorContainer'));
      this.setupLessonProgressTracking();
      this.addXP(10);
    } else {
      container.innerHTML = '<p>Calculator not found</p>';
    }
  }

  // Visual Effects
  showXPAnimation(amount) {
    this.showToast(`+${amount} XP`, 'success');
  }

  showLevelUpAnimation() {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 }
    });
    this.showToast(`Level Up! You're now Level ${this.user.level}`, 'success');
  }

  showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  }

  showModal(content) {
    document.getElementById('modalContent').innerHTML = content;
    document.getElementById('modalOverlay').classList.remove('hidden');
  }

  closeModal() {
    document.getElementById('modalOverlay').classList.add('hidden');
  }

  showHelp() {
    this.showModal(`
      <h2>Help & Support</h2>
      <div style="margin-top: 1.5rem;">
        <h3 style="color: var(--primary); margin-bottom: 0.75rem;">Getting Started</h3>
        <p style="margin-bottom: 1rem; line-height: 1.6;">
          EconQuest is an interactive economics learning platform. Start by exploring 
          <strong>Courses</strong> to learn fundamental concepts, then practice with <strong>Quests</strong> 
          and test your understanding with <strong>Simulations</strong>.
        </p>
        
        <h3 style="color: var(--primary); margin-bottom: 0.75rem;">How to Use</h3>
        <ul style="margin-bottom: 1.5rem; padding-left: 1.5rem; line-height: 1.8;">
          <li><strong>Courses:</strong> Browse and read economics lessons organized by topic</li>
          <li><strong>Practice:</strong> Complete quests to apply your knowledge</li>
          <li><strong>Simulations:</strong> Experiment with economic models interactively</li>
          <li><strong>Tools:</strong> Use calculators for economic calculations</li>
        </ul>
        
        <h3 style="color: var(--primary); margin-bottom: 0.75rem;">XP & Progress</h3>
        <p style="margin-bottom: 1rem; line-height: 1.6;">
          Earn XP by completing lessons, quests, and simulations. Track your progress on the dashboard 
          and unlock achievements as you learn.
        </p>
        
        <div style="background: var(--bg-tertiary); padding: 1rem; border-radius: var(--radius-md); margin-top: 1.5rem;">
          <strong>Tip:</strong> Use the search bar at the top to quickly find specific topics or concepts.
        </div>
      </div>
    `);
  }

  navigateBack() {
    // Go back to the previous view, defaulting to courses/learn view
    if (this.currentView === 'lesson') {
      this.switchView('learn');
    } else {
      this.switchView('learn');
    }
  }

  showQuickActions() {
    this.showModal(`
      <h2>Quick Actions</h2>
      <div class="quick-actions">
        <button onclick="app.switchView('quests'); app.closeModal();">Start a Quest</button>
        <button onclick="app.switchView('simulations'); app.closeModal();">Run Simulation</button>
        <button onclick="app.switchView('calculator'); app.closeModal();">Open Calculator</button>
      </div>
    `);
  }

  updateUserInterface() {
    const userNameEl = document.getElementById('userName');
    if (userNameEl) userNameEl.textContent = this.user.name;
  }
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  window.app = new EconQuestApp();
});
