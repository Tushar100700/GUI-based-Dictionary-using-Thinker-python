// Enhanced Dictionary Pro - JavaScript Application
class DictionaryApp {
    constructor() {
        // Dictionary data from the provided JSON
        this.dictionaryData = {
            "serendipity": {
                "word": "serendipity",
                "definitions": [
                    {
                        "definition": "The occurrence and development of events by chance in a happy or beneficial way",
                        "partOfSpeech": "noun",
                        "source": "Oxford"
                    },
                    {
                        "definition": "A pleasant surprise; the faculty of making fortunate discoveries by accident",
                        "partOfSpeech": "noun", 
                        "source": "Webster"
                    }
                ],
                "pronunciation": {
                    "ipa": "/ˌsɛrənˈdɪpɪti/",
                    "phonetic": "ser-uhn-DIP-i-tee"
                },
                "etymology": "Coined by Horace Walpole in 1754, from the Persian fairy tale 'The Three Princes of Serendip', whose heroes 'were always making discoveries, by accidents and sagacity, of things they were not in quest of'",
                "synonyms": ["chance", "fortune", "luck", "happenstance", "providence"],
                "antonyms": ["misfortune", "bad luck", "mishap"],
                "examples": [
                    "It was pure serendipity that they met at the coffee shop.",
                    "Many scientific discoveries happen through serendipity.",
                    "The finding was a wonderful example of serendipity in research."
                ],
                "category": "abstract_concepts",
                "difficulty": "advanced",
                "frequency": "uncommon"
            },
            "algorithm": {
                "word": "algorithm", 
                "definitions": [
                    {
                        "definition": "A process or set of rules to be followed in calculations or other problem-solving operations",
                        "partOfSpeech": "noun",
                        "source": "Technical"
                    },
                    {
                        "definition": "A step-by-step procedure for solving a problem or completing a task",
                        "partOfSpeech": "noun",
                        "source": "Computing"
                    }
                ],
                "pronunciation": {
                    "ipa": "/ˈælɡəˌrɪðəm/",
                    "phonetic": "AL-guh-ri-thuhm"
                },
                "etymology": "From the name of the 9th-century Persian mathematician Muhammad ibn Musa al-Khwarizmi",
                "synonyms": ["procedure", "method", "formula", "process", "system"],
                "antonyms": ["randomness", "chaos", "disorder"],
                "examples": [
                    "The sorting algorithm arranged the data efficiently.",
                    "Machine learning algorithms can recognize patterns.",
                    "GPS uses algorithms to find the shortest route."
                ],
                "category": "technology",
                "difficulty": "intermediate",
                "frequency": "common"
            },
            "metamorphosis": {
                "word": "metamorphosis",
                "definitions": [
                    {
                        "definition": "A change of the form or nature of a thing or person into a completely different one",
                        "partOfSpeech": "noun",
                        "source": "General"
                    },
                    {
                        "definition": "A biological process of transformation from an immature form to an adult form",
                        "partOfSpeech": "noun",
                        "source": "Biology"
                    }
                ],
                "pronunciation": {
                    "ipa": "/ˌmɛtəˈmɔrfəsɪs/",
                    "phonetic": "met-uh-MAWR-fuh-sis"
                },
                "etymology": "From Greek 'metamorphosis', from 'meta-' (change) + 'morphe' (form)",
                "synonyms": ["transformation", "change", "conversion", "evolution"],
                "antonyms": ["stagnation", "constancy", "permanence"],
                "examples": [
                    "The caterpillar undergoes metamorphosis to become a butterfly.",
                    "The city's metamorphosis from industrial to tech hub was remarkable.",
                    "The character's metamorphosis throughout the novel is compelling."
                ],
                "category": "science",
                "difficulty": "advanced", 
                "frequency": "uncommon"
            },
            "ubiquitous": {
                "word": "ubiquitous",
                "definitions": [
                    {
                        "definition": "Present, appearing, or found everywhere",
                        "partOfSpeech": "adjective",
                        "source": "Oxford"
                    },
                    {
                        "definition": "Constantly encountered; widespread",
                        "partOfSpeech": "adjective", 
                        "source": "Webster"
                    }
                ],
                "pronunciation": {
                    "ipa": "/juːˈbɪkwɪtəs/",
                    "phonetic": "yoo-BIK-wi-tuhs"
                },
                "etymology": "From Latin 'ubique' meaning 'everywhere' + '-ous'",
                "synonyms": ["omnipresent", "pervasive", "universal", "widespread"],
                "antonyms": ["rare", "scarce", "absent", "limited"],
                "examples": [
                    "Smartphones have become ubiquitous in modern society.",
                    "The ubiquitous presence of social media affects daily life.",
                    "Coffee shops are ubiquitous in urban areas."
                ],
                "category": "vocabulary",
                "difficulty": "advanced",
                "frequency": "uncommon"
            },
            "paradigm": {
                "word": "paradigm",
                "definitions": [
                    {
                        "definition": "A typical example or pattern of something; a model",
                        "partOfSpeech": "noun",
                        "source": "Academic"
                    },
                    {
                        "definition": "A worldview underlying the theories and methodology of a particular scientific subject",
                        "partOfSpeech": "noun",
                        "source": "Philosophy"
                    }
                ],
                "pronunciation": {
                    "ipa": "/ˈpærəˌdaɪm/",
                    "phonetic": "PAIR-uh-dahym"
                },
                "etymology": "From Greek 'paradeigma' meaning 'pattern, example'",
                "synonyms": ["model", "pattern", "example", "framework", "archetype"],
                "antonyms": ["anomaly", "exception", "deviation"],
                "examples": [
                    "The new research represents a paradigm shift in medicine.",
                    "His work became the paradigm for future studies.",
                    "The current paradigm in physics may need revision."
                ],
                "category": "academic",
                "difficulty": "advanced",
                "frequency": "common"
            }
        };

        // Wikipedia examples data
        this.wikipediaExamples = {
            "serendipity": {
                "title": "Serendipity",
                "summary": "Serendipity is an unplanned fortunate discovery. Serendipity is a common occurrence throughout the history of product invention and scientific discovery. It was coined by Horace Walpole in 1754.",
                "url": "https://en.wikipedia.org/wiki/Serendipity",
                "categories": ["Discovery", "Creativity", "Psychology"]
            },
            "algorithm": {
                "title": "Algorithm", 
                "summary": "An algorithm is a finite sequence of well-defined instructions, typically used to solve a class of specific problems or to perform a computation. Algorithms are used as specifications for performing calculations, data processing, automated reasoning, and other tasks.",
                "url": "https://en.wikipedia.org/wiki/Algorithm",
                "categories": ["Computer science", "Mathematics", "Problem solving"]
            },
            "metamorphosis": {
                "title": "Metamorphosis",
                "summary": "Metamorphosis is a biological process by which an animal physically develops after birth or hatching, involving a conspicuous and relatively abrupt change in the animal's body structure through cell growth and differentiation.",
                "url": "https://en.wikipedia.org/wiki/Metamorphosis",
                "categories": ["Biology", "Development", "Zoology"]
            },
            "ubiquitous": {
                "title": "Ubiquitous computing",
                "summary": "Ubiquitous computing is a concept in software engineering and computer science where computing is made to appear anytime and everywhere. The concept is also referred to as pervasive computing.",
                "url": "https://en.wikipedia.org/wiki/Ubiquitous_computing",
                "categories": ["Computer science", "Technology", "Computing"]
            },
            "paradigm": {
                "title": "Paradigm",
                "summary": "A paradigm is a distinct set of concepts or thought patterns, including theories, research methods, postulates, and standards for what constitutes legitimate contributions to a field.",
                "url": "https://en.wikipedia.org/wiki/Paradigm",
                "categories": ["Philosophy", "Science", "Research"]
            }
        };

        // Application state
        this.currentWord = null;
        this.currentTab = 'definitions';
        this.favorites = new Set();
        this.searchHistory = [];
        this.statistics = {
            totalSearches: 0,
            sessionsStartTime: Date.now(),
            favoriteWords: 0
        };
    }

    init() {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.bindEvents();
                this.startSessionTimer();
                this.updateStatistics();
            });
        } else {
            this.bindEvents();
            this.startSessionTimer();
            this.updateStatistics();
        }
    }

    bindEvents() {
        // Search functionality
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');
        const suggestions = document.getElementById('suggestions');

        if (searchInput) {
            searchInput.addEventListener('input', (e) => this.handleSearchInput(e));
            searchInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.performSearch(e.target.value.trim());
                }
                if (e.key === 'Escape') {
                    suggestions.classList.add('hidden');
                }
            });
        }

        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                const query = searchInput ? searchInput.value.trim() : '';
                this.performSearch(query);
            });
        }

        // Tab navigation
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.switchTab(e.target.dataset.tab);
            });
        });

        // Word chips in welcome state
        document.querySelectorAll('.word-chip').forEach(chip => {
            chip.addEventListener('click', (e) => {
                e.preventDefault();
                const word = e.target.dataset.word;
                if (searchInput) {
                    searchInput.value = word;
                }
                this.performSearch(word);
            });
        });

        // Favorite button
        const favoriteBtn = document.getElementById('favoriteBtn');
        if (favoriteBtn) {
            favoriteBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleFavorite();
            });
        }

        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleTheme();
            });
        }

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
                e.preventDefault();
                if (searchInput) {
                    searchInput.focus();
                }
            }
        });

        // Close suggestions when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.search-container') && suggestions) {
                suggestions.classList.add('hidden');
            }
        });
    }

    handleSearchInput(e) {
        const query = e.target.value.trim().toLowerCase();
        const suggestions = document.getElementById('suggestions');
        
        if (!suggestions || query.length < 2) {
            if (suggestions) suggestions.classList.add('hidden');
            return;
        }

        const matches = Object.keys(this.dictionaryData).filter(word => 
            word.toLowerCase().includes(query)
        ).slice(0, 5);

        if (matches.length > 0) {
            this.showSuggestions(matches);
        } else {
            suggestions.classList.add('hidden');
        }
    }

    showSuggestions(matches) {
        const suggestions = document.getElementById('suggestions');
        if (!suggestions) return;
        
        suggestions.innerHTML = matches.map(word => 
            `<div class="suggestion-item" data-word="${word}">${word}</div>`
        ).join('');
        
        // Add click events to suggestion items
        suggestions.querySelectorAll('.suggestion-item').forEach(item => {
            item.addEventListener('click', () => {
                this.selectSuggestion(item.dataset.word);
            });
        });
        
        suggestions.classList.remove('hidden');
    }

    selectSuggestion(word) {
        const searchInput = document.getElementById('searchInput');
        const suggestions = document.getElementById('suggestions');
        
        if (searchInput) searchInput.value = word;
        if (suggestions) suggestions.classList.add('hidden');
        this.performSearch(word);
    }

    performSearch(query) {
        if (!query) return;

        this.showLoading();
        
        // Simulate search delay for better UX
        setTimeout(() => {
            const wordData = this.dictionaryData[query.toLowerCase()];
            
            if (wordData) {
                this.displayWordData(wordData);
                this.addToSearchHistory(query);
                this.statistics.totalSearches++;
                this.updateStatistics();
            } else {
                this.showError();
            }
        }, 300);
    }

    showLoading() {
        this.hideAllStates();
        const loadingState = document.getElementById('loadingState');
        if (loadingState) loadingState.classList.remove('hidden');
    }

    showError() {
        this.hideAllStates();
        const errorState = document.getElementById('errorState');
        if (errorState) errorState.classList.remove('hidden');
    }

    hideAllStates() {
        const states = ['welcomeState', 'loadingState', 'errorState', 'tabContent'];
        states.forEach(stateId => {
            const element = document.getElementById(stateId);
            if (element) element.classList.add('hidden');
        });
    }

    displayWordData(wordData) {
        this.currentWord = wordData;
        this.hideAllStates();
        
        const tabContent = document.getElementById('tabContent');
        if (tabContent) tabContent.classList.remove('hidden');
        
        this.updateWordHeader(wordData);
        this.updateTabContent(wordData);
        this.switchTab(this.currentTab);
    }

    updateWordHeader(wordData) {
        const wordTitle = document.getElementById('wordTitle');
        if (wordTitle) wordTitle.textContent = wordData.word;
        
        // Update meta information
        const difficultyEl = document.getElementById('wordDifficulty');
        const frequencyEl = document.getElementById('wordFrequency');
        const categoryEl = document.getElementById('wordCategory');
        
        if (difficultyEl) {
            difficultyEl.textContent = wordData.difficulty;
            difficultyEl.className = `status status--${this.getStatusClass(wordData.difficulty)}`;
        }
        
        if (frequencyEl) {
            frequencyEl.textContent = wordData.frequency;
            frequencyEl.className = `status status--${this.getStatusClass(wordData.frequency)}`;
        }
        
        if (categoryEl) {
            categoryEl.textContent = wordData.category.replace('_', ' ');
            categoryEl.className = 'status status--info';
        }

        // Update favorite button
        const favoriteBtn = document.getElementById('favoriteBtn');
        if (favoriteBtn) {
            if (this.favorites.has(wordData.word)) {
                favoriteBtn.classList.add('active');
            } else {
                favoriteBtn.classList.remove('active');
            }
        }
    }

    getStatusClass(value) {
        const statusMap = {
            'advanced': 'error',
            'intermediate': 'warning',
            'basic': 'success',
            'common': 'success',
            'uncommon': 'warning',
            'rare': 'error'
        };
        return statusMap[value] || 'info';
    }

    updateTabContent(wordData) {
        this.updateDefinitionsTab(wordData);
        this.updatePronunciationsTab(wordData);
        this.updateWikipediaTab(wordData);
        this.updateEtymologyTab(wordData);
    }

    updateDefinitionsTab(wordData) {
        const content = document.getElementById('definitionsContent');
        if (!content) return;
        
        let html = '<div class="definition-group">';
        
        // Definitions
        wordData.definitions.forEach(def => {
            html += `
                <div class="definition-item">
                    <div class="definition-header">
                        <span class="part-of-speech">${def.partOfSpeech}</span>
                        <span class="definition-source">${def.source}</span>
                    </div>
                    <div class="definition-text">${def.definition}</div>
                </div>
            `;
        });

        html += '</div>';

        // Synonyms and Antonyms
        html += '<div class="word-lists">';
        
        if (wordData.synonyms && wordData.synonyms.length > 0) {
            html += `
                <div class="word-list">
                    <h4>Synonyms</h4>
                    <div class="word-list-items">
                        ${wordData.synonyms.map(word => `<span class="word-tag">${word}</span>`).join('')}
                    </div>
                </div>
            `;
        }

        if (wordData.antonyms && wordData.antonyms.length > 0) {
            html += `
                <div class="word-list">
                    <h4>Antonyms</h4>
                    <div class="word-list-items">
                        ${wordData.antonyms.map(word => `<span class="word-tag">${word}</span>`).join('')}
                    </div>
                </div>
            `;
        }

        html += '</div>';

        // Examples
        if (wordData.examples && wordData.examples.length > 0) {
            html += `
                <div class="examples-section">
                    <h4>Usage Examples</h4>
                    ${wordData.examples.map(example => `<div class="example-item">${example}</div>`).join('')}
                </div>
            `;
        }

        content.innerHTML = html;
    }

    updatePronunciationsTab(wordData) {
        const content = document.getElementById('pronunciationDetails');
        if (!content) return;
        
        let html = '';
        
        if (wordData.pronunciation) {
            html = `
                <div class="pronunciation-item">
                    <div class="pronunciation-ipa">${wordData.pronunciation.ipa}</div>
                    <div class="pronunciation-phonetic">${wordData.pronunciation.phonetic}</div>
                </div>
            `;
        } else {
            html = '<p>Pronunciation information not available for this word.</p>';
        }

        content.innerHTML = html;
    }

    updateWikipediaTab(wordData) {
        const content = document.getElementById('wikipediaDetails');
        if (!content) return;
        
        const wikipediaData = this.wikipediaExamples[wordData.word.toLowerCase()];
        
        let html = '';
        
        if (wikipediaData) {
            html = `
                <div class="wikipedia-item">
                    <h3 class="wikipedia-title">${wikipediaData.title}</h3>
                    <p class="wikipedia-summary">${wikipediaData.summary}</p>
                    <a href="${wikipediaData.url}" target="_blank" class="wikipedia-link">Read more on Wikipedia →</a>
                    <div class="wikipedia-categories">
                        ${wikipediaData.categories.map(cat => `<span class="word-tag">${cat}</span>`).join('')}
                    </div>
                </div>
            `;
        } else {
            html = '<p>Wikipedia information not available for this word.</p>';
        }

        content.innerHTML = html;
    }

    updateEtymologyTab(wordData) {
        const content = document.getElementById('etymologyDetails');
        if (!content) return;
        
        if (wordData.etymology) {
            content.innerHTML = `<p>${wordData.etymology}</p>`;
        } else {
            content.innerHTML = '<p>Etymology information not available for this word.</p>';
        }
    }

    switchTab(tabName) {
        this.currentTab = tabName;
        
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        const activeTab = document.querySelector(`[data-tab="${tabName}"]`);
        if (activeTab) activeTab.classList.add('active');
        
        // Update tab panels
        document.querySelectorAll('.tab-panel').forEach(panel => {
            panel.classList.add('hidden');
        });
        const activePanel = document.getElementById(`${tabName}Tab`);
        if (activePanel) activePanel.classList.remove('hidden');

        // Load tab-specific content
        if (tabName === 'favorites') {
            this.updateFavoritesTab();
        } else if (tabName === 'statistics') {
            this.updateStatisticsTab();
        }
    }

    toggleFavorite() {
        if (!this.currentWord) return;
        
        const word = this.currentWord.word;
        const favoriteBtn = document.getElementById('favoriteBtn');
        
        if (this.favorites.has(word)) {
            this.favorites.delete(word);
            if (favoriteBtn) favoriteBtn.classList.remove('active');
        } else {
            this.favorites.add(word);
            if (favoriteBtn) favoriteBtn.classList.add('active');
        }
        
        this.statistics.favoriteWords = this.favorites.size;
        this.updateStatistics();
        
        if (this.currentTab === 'favorites') {
            this.updateFavoritesTab();
        }
    }

    updateFavoritesTab() {
        const content = document.getElementById('favoritesList');
        if (!content) return;
        
        if (this.favorites.size === 0) {
            content.innerHTML = '<div class="favorites-empty">No favorite words yet. Star some words to add them here!</div>';
            return;
        }
        
        let html = '';
        this.favorites.forEach(word => {
            html += `
                <div class="favorite-item">
                    <span class="favorite-word" data-word="${word}">${word}</span>
                    <button class="remove-favorite" data-word="${word}" title="Remove from favorites">✕</button>
                </div>
            `;
        });
        
        content.innerHTML = html;
        
        // Add event listeners to favorite items
        content.querySelectorAll('.favorite-word').forEach(item => {
            item.addEventListener('click', () => {
                this.searchFromFavorites(item.dataset.word);
            });
        });
        
        content.querySelectorAll('.remove-favorite').forEach(btn => {
            btn.addEventListener('click', () => {
                this.removeFavorite(btn.dataset.word);
            });
        });
    }

    searchFromFavorites(word) {
        const searchInput = document.getElementById('searchInput');
        if (searchInput) searchInput.value = word;
        this.performSearch(word);
        this.switchTab('definitions');
    }

    removeFavorite(word) {
        this.favorites.delete(word);
        this.statistics.favoriteWords = this.favorites.size;
        this.updateStatistics();
        this.updateFavoritesTab();
        
        // Update favorite button if this word is currently displayed
        if (this.currentWord && this.currentWord.word === word) {
            const favoriteBtn = document.getElementById('favoriteBtn');
            if (favoriteBtn) favoriteBtn.classList.remove('active');
        }
    }

    updateStatisticsTab() {
        const content = document.getElementById('statisticsDetails');
        if (!content) return;
        
        const sessionTime = Math.floor((Date.now() - this.statistics.sessionsStartTime) / 1000);
        const sessionMinutes = Math.floor(sessionTime / 60);
        const sessionSeconds = sessionTime % 60;
        
        const html = `
            <div class="stat-card">
                <h3>Search Statistics</h3>
                <div class="stat-grid">
                    <div class="stat-box">
                        <span class="stat-number">${this.statistics.totalSearches}</span>
                        <span class="stat-label">Total Searches</span>
                    </div>
                    <div class="stat-box">
                        <span class="stat-number">${this.favorites.size}</span>
                        <span class="stat-label">Favorite Words</span>
                    </div>
                    <div class="stat-box">
                        <span class="stat-number">${this.searchHistory.length}</span>
                        <span class="stat-label">Unique Words</span>
                    </div>
                    <div class="stat-box">
                        <span class="stat-number">${sessionMinutes}:${sessionSeconds.toString().padStart(2, '0')}</span>
                        <span class="stat-label">Session Time</span>
                    </div>
                </div>
            </div>
            
            <div class="stat-card">
                <h3>Recent Searches</h3>
                <div class="recent-searches">
                    ${this.searchHistory.slice(-5).reverse().map(word => 
                        `<div class="recent-search-item" data-word="${word}">${word}</div>`
                    ).join('') || '<p class="sidebar-empty">No recent searches</p>'}
                </div>
            </div>
        `;
        
        content.innerHTML = html;
        
        // Add event listeners to recent search items
        content.querySelectorAll('.recent-search-item').forEach(item => {
            item.addEventListener('click', () => {
                this.searchFromFavorites(item.dataset.word);
            });
        });
    }

    addToSearchHistory(word) {
        const lowerWord = word.toLowerCase();
        if (!this.searchHistory.includes(lowerWord)) {
            this.searchHistory.push(lowerWord);
        }
        this.updateRecentSearches();
    }

    updateRecentSearches() {
        const container = document.getElementById('recentSearches');
        if (!container) return;
        
        if (this.searchHistory.length === 0) {
            container.innerHTML = '<p class="sidebar-empty">No recent searches</p>';
            return;
        }
        
        const html = this.searchHistory.slice(-5).reverse().map(word => 
            `<div class="recent-search-item" data-word="${word}">${word}</div>`
        ).join('');
        
        container.innerHTML = html;
        
        // Add event listeners
        container.querySelectorAll('.recent-search-item').forEach(item => {
            item.addEventListener('click', () => {
                this.searchFromFavorites(item.dataset.word);
            });
        });
    }

    updateStatistics() {
        const totalSearchesEl = document.getElementById('totalSearches');
        const totalFavoritesEl = document.getElementById('totalFavorites');
        
        if (totalSearchesEl) totalSearchesEl.textContent = this.statistics.totalSearches;
        if (totalFavoritesEl) totalFavoritesEl.textContent = this.favorites.size;
    }

    startSessionTimer() {
        setInterval(() => {
            const sessionTime = Math.floor((Date.now() - this.statistics.sessionsStartTime) / 1000);
            const minutes = Math.floor(sessionTime / 60);
            const seconds = sessionTime % 60;
            const sessionTimeEl = document.getElementById('sessionTime');
            if (sessionTimeEl) {
                sessionTimeEl.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
            }
        }, 1000);
    }

    toggleTheme() {
        const body = document.body;
        const themeIcon = document.getElementById('themeIcon');
        const currentScheme = body.dataset.colorScheme;
        
        if (currentScheme === 'dark') {
            body.dataset.colorScheme = 'light';
            if (themeIcon) themeIcon.textContent = '🌙';
        } else {
            body.dataset.colorScheme = 'dark';
            if (themeIcon) themeIcon.textContent = '☀️';
        }
    }
}

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    window.app = new DictionaryApp();
    window.app.init();
});

// Fallback initialization if DOMContentLoaded already fired
if (document.readyState === 'complete' || document.readyState === 'interactive') {
    window.app = new DictionaryApp();
    window.app.init();
}