/**
 * 달콤오븐 - 홈베이킹 레시피 사전 웹 앱 로직 (app.js)
 */

document.addEventListener('DOMContentLoaded', () => {
  // State variables
  let currentRecipes = window.recipesData || [];
  let favorites = JSON.parse(localStorage.getItem('sweet_oven_favorites')) || [];
  let activeCategory = 'all';
  let searchQuery = '';
  let activeRecipe = null;
  let activeServings = 1;
  
  // Timer State
  let timerInterval = null;
  let timerSecondsLeft = 0;
  let timerIsRunning = false;
  let timerLabel = '';

  // Emojis for recipe cards
  const recipeEmojis = {
    'salt-bread': '🥖',
    'chocolate-chip-cookie': '🍪',
    'egg-tart': '🥧',
    'financier': '🧈',
    'scone': '🥮',
    'basque-cheesecake': '🍰',
    'soboro-bread': '🍞',
    'croissant': '🥐',
    'focaccia': '🫓',
    'macaron': '🍬',
    'cinnamon-roll': '🥯',
    'pretzel': '🥨',
    'pineapple-cake': '🍍',
    'melon-bread': '🍈'
  };

  // Emojis for categories
  const categoryEmojis = {
    'bread': '🍞',
    'cookie': '🍪',
    'dessert': '🍰'
  };

  // Emojis for difficulties
  const difficultyEmojis = {
    '쉬움': '🥚',
    '보통': '🥣',
    '어려움': '👩‍🍳'
  };

  // DOM Elements
  const recipeGrid = document.getElementById('recipe-grid');
  const searchInput = document.getElementById('search-input');
  const clearSearchBtn = document.getElementById('clear-search-btn');
  const filterTabs = document.getElementById('filter-tabs');
  const sectionTitle = document.getElementById('section-title');
  const themeToggleBtn = document.getElementById('theme-toggle');
  const favoritesToggleBtn = document.getElementById('favorites-toggle');
  const favCountBadge = document.getElementById('fav-count');
  const favoritesPanel = document.getElementById('favorites-panel');
  const favPanelClose = document.getElementById('fav-panel-close');
  const favListContainer = document.getElementById('fav-list');
  const logoBtn = document.getElementById('logo-btn');
  
  // Modal DOM Elements
  const recipeModal = document.getElementById('recipe-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalHeaderImg = document.getElementById('modal-header-img');
  const modalBody = document.getElementById('modal-body');

  // Timer Widget DOM Elements
  const timerWidget = document.getElementById('timer-widget');
  const timerDisplay = document.getElementById('timer-display');
  const timerLabelEl = document.getElementById('timer-label');
  const timerPlayPauseBtn = document.getElementById('timer-play-pause');
  const timerStopBtn = document.getElementById('timer-stop');
  const timerCloseBtn = document.getElementById('timer-close-btn');
  const alarmSound = document.getElementById('timer-alarm');

  /* ==========================================================================
     Theme Configuration (Dark/Light mode)
     ========================================================================== */
  const initTheme = () => {
    const savedTheme = localStorage.getItem('sweet_oven_theme') || 'light';
    if (savedTheme === 'dark') {
      document.body.classList.add('dark-theme');
      themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
      document.body.classList.remove('dark-theme');
      themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
  };

  themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    localStorage.setItem('sweet_oven_theme', isDark ? 'dark' : 'light');
    themeToggleBtn.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    
    // Add subtle scale animation on click
    themeToggleBtn.style.transform = 'scale(0.9)';
    setTimeout(() => {
      themeToggleBtn.style.transform = '';
    }, 150);
  });

  /* ==========================================================================
     Favorites Logic
     ========================================================================== */
  const updateFavoritesUI = () => {
    favCountBadge.textContent = favorites.length;
    
    if (favorites.length === 0) {
      favListContainer.innerHTML = `
        <div class="fav-empty-state">
          <div class="fav-empty-icon">❤️</div>
          <p>보관함이 비어 있습니다.<br>마음에 드는 레시피에 하트를 눌러보세요!</p>
        </div>
      `;
      return;
    }

    favListContainer.innerHTML = '';
    favorites.forEach(id => {
      const recipe = currentRecipes.find(r => r.id === id);
      if (!recipe) return;

      const emoji = recipeEmojis[recipe.id] || '👩‍🍳';
      const itemEl = document.createElement('div');
      itemEl.className = 'fav-item';
      itemEl.dataset.id = recipe.id;
      itemEl.innerHTML = `
        <div class="fav-item-emoji">${emoji}</div>
        <div class="fav-item-details">
          <div class="fav-item-title">${recipe.name}</div>
          <div class="fav-item-meta">⏱️ ${recipe.prepTime + recipe.bakeTime}분 | ${recipe.difficulty}</div>
        </div>
        <button class="fav-item-remove" data-id="${recipe.id}" title="삭제">
          <i class="fa-regular fa-trash-can"></i>
        </button>
      `;

      // Click on favorite item details opens the modal
      itemEl.addEventListener('click', (e) => {
        if (e.target.closest('.fav-item-remove')) return;
        openRecipeModal(recipe.id);
        favoritesPanel.classList.remove('active');
      });

      // Remove from favorites click handler
      itemEl.querySelector('.fav-item-remove').addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(recipe.id);
      });

      favListContainer.appendChild(itemEl);
    });
  };

  const toggleFavorite = (id) => {
    const index = favorites.indexOf(id);
    if (index > -1) {
      favorites.splice(index, 1);
    } else {
      favorites.push(id);
    }
    localStorage.setItem('sweet_oven_favorites', JSON.stringify(favorites));
    updateFavoritesUI();
    renderRecipeCards();
    
    // If modal is open, we can update any favorite button inside it if present
    const modalFavBtn = document.querySelector(`.card-favorite-btn[data-id="${id}"]`);
    if (modalFavBtn) {
      modalFavBtn.classList.toggle('favorited');
    }
  };

  favoritesToggleBtn.addEventListener('click', () => {
    favoritesPanel.classList.toggle('active');
  });

  favPanelClose.addEventListener('click', () => {
    favoritesPanel.classList.remove('active');
  });

  /* ==========================================================================
     Recipe Grid Renderer
     ========================================================================== */
  const renderRecipeCards = () => {
    recipeGrid.innerHTML = '';
    
    // Filter recipes by category and search query
    const filteredRecipes = currentRecipes.filter(recipe => {
      const matchesCategory = activeCategory === 'all' || recipe.category === activeCategory;
      
      const lowerQuery = searchQuery.toLowerCase().trim();
      const matchesSearch = !lowerQuery || 
        recipe.name.toLowerCase().includes(lowerQuery) || 
        recipe.englishName.toLowerCase().includes(lowerQuery) ||
        recipe.description.toLowerCase().includes(lowerQuery) ||
        recipe.ingredients.some(ing => ing.name.toLowerCase().includes(lowerQuery));
        
      return matchesCategory && matchesSearch;
    });

    if (filteredRecipes.length === 0) {
      recipeGrid.innerHTML = `
        <div class="no-results">
          <div class="no-results-icon">🧐</div>
          <h3>원하시는 레시피를 찾지 못했습니다</h3>
          <p>다른 이름이나 재료(예: 버터, 초콜릿)로 검색해 보세요!</p>
        </div>
      `;
      return;
    }

    filteredRecipes.forEach(recipe => {
      const isFav = favorites.includes(recipe.id);
      const emoji = recipeEmojis[recipe.id] || '👩‍🍳';
      const categoryLabel = recipe.category === 'bread' ? '빵 🍞' : (recipe.category === 'cookie' ? '쿠키 🍪' : '디저트 🍰');
      
      // Determine difficulty css class
      let diffClass = 'difficulty-easy';
      if (recipe.difficulty === '보통') diffClass = 'difficulty-medium';
      if (recipe.difficulty === '어려움') diffClass = 'difficulty-hard';

      const card = document.createElement('div');
      card.className = 'recipe-card';
      card.innerHTML = `
        <div class="card-img-placeholder">
          ${emoji}
          <span class="card-category-badge">${categoryLabel}</span>
          <button class="card-favorite-btn ${isFav ? 'favorited' : ''}" data-id="${recipe.id}">
            <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>
        </div>
        <div class="card-content">
          <div class="card-title-row">
            <h3 class="card-title">${recipe.name}</h3>
            <span class="card-difficulty ${diffClass}">${difficultyEmojis[recipe.difficulty]} ${recipe.difficulty}</span>
          </div>
          <p class="card-description">${recipe.description}</p>
          <div class="card-meta">
            <span class="meta-item"><i class="fa-regular fa-clock"></i> 총 ${recipe.prepTime + recipe.bakeTime}분</span>
            <span class="meta-item"><i class="fa-solid fa-circle-info"></i> ${recipe.yield}인분 기준</span>
          </div>
        </div>
      `;

      // Event listener to open modal when card is clicked
      card.addEventListener('click', (e) => {
        // Prevent opening modal if user clicked favorite heart button
        if (e.target.closest('.card-favorite-btn')) return;
        openRecipeModal(recipe.id);
      });

      // Favorite toggle button click inside card
      card.querySelector('.card-favorite-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(recipe.id);
      });

      recipeGrid.appendChild(card);
    });
  };

  /* ==========================================================================
     Search & Category Filter Event Handlers
     ========================================================================== */
  const handleSearchInput = (e) => {
    searchQuery = e.target.value;
    renderRecipeCards();
  };

  searchInput.addEventListener('input', handleSearchInput);

  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    renderRecipeCards();
    searchInput.focus();
  });

  filterTabs.addEventListener('click', (e) => {
    const tab = e.target.closest('.filter-tab');
    if (!tab) return;

    // Remove active class from all tabs, add to current
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    activeCategory = tab.dataset.category;
    
    // Update Section Title Label
    const catLabel = tab.textContent;
    sectionTitle.innerHTML = `<i class="fa-solid fa-cookie-bite"></i> ${catLabel} 레시피`;

    renderRecipeCards();
  });

  logoBtn.addEventListener('click', () => {
    // Reset filters and search to show all
    searchInput.value = '';
    searchQuery = '';
    activeCategory = 'all';
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    document.querySelector('.filter-tab[data-category="all"]').classList.add('active');
    sectionTitle.innerHTML = `<i class="fa-solid fa-cookie-bite"></i> 전체보기 ✨ 레시피`;
    renderRecipeCards();
  });

  /* ==========================================================================
     Recipe Details Modal Render & Calculations
     ========================================================================== */
  const openRecipeModal = (id) => {
    const recipe = currentRecipes.find(r => r.id === id);
    if (!recipe) return;

    activeRecipe = recipe;
    activeServings = recipe.yield; // default yield serving count

    renderModalContent();
    recipeModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // block body scroll
  };

  const closeRecipeModal = () => {
    recipeModal.classList.remove('active');
    document.body.style.overflow = ''; // restore body scroll
    activeRecipe = null;
  };

  modalCloseBtn.addEventListener('click', closeRecipeModal);
  recipeModal.addEventListener('click', (e) => {
    if (e.target === recipeModal) {
      closeRecipeModal();
    }
  });

  // Scale ingredient amounts dynamically based on servings count
  const renderModalContent = () => {
    if (!activeRecipe) return;

    const emoji = recipeEmojis[activeRecipe.id] || '👩‍🍳';
    const categoryLabel = activeRecipe.category === 'bread' ? '빵 🍞' : (activeRecipe.category === 'cookie' ? '쿠키 🍪' : '디저트 🍰');
    
    // Header banner emoji
    modalHeaderImg.innerHTML = `
      ${emoji}
      <button class="modal-close-btn" id="modal-close" title="닫기"><i class="fa-solid fa-xmark"></i></button>
    `;
    
    // Rebind close button click
    document.getElementById('modal-close').addEventListener('click', closeRecipeModal);

    // Render detailed contents
    modalBody.innerHTML = `
      <div class="modal-recipe-title">${activeRecipe.name}</div>
      <div class="modal-recipe-sub">${activeRecipe.englishName} | ${categoryLabel}</div>
      
      <div class="modal-recipe-intro">
        ${activeRecipe.description}
      </div>

      <!-- Quick stats box -->
      <div class="modal-recipe-quick-info">
        <div class="quick-info-box">
          <div class="quick-info-label">난이도</div>
          <div class="quick-info-val">${difficultyEmojis[activeRecipe.difficulty]} ${activeRecipe.difficulty}</div>
        </div>
        <div class="quick-info-box">
          <div class="quick-info-label">준비 시간</div>
          <div class="quick-info-val"><i class="fa-regular fa-clock"></i> ${activeRecipe.prepTime}분</div>
        </div>
        <div class="quick-info-box">
          <div class="quick-info-label">오븐 굽기 시간</div>
          <div class="quick-info-val"><i class="fa-solid fa-fire"></i> ${activeRecipe.bakeTime}분</div>
        </div>
      </div>

      <!-- Servings Modifier Calculator -->
      <div class="servings-section">
        <div class="servings-label">
          <i class="fa-solid fa-calculator"></i> 레시피 분량 조절 (계산기)
        </div>
        <div class="servings-control">
          <button class="servings-btn" id="servings-decrease" title="줄이기"><i class="fa-solid fa-minus"></i></button>
          <span class="servings-count" id="servings-count-val">${activeServings}인분</span>
          <button class="servings-btn" id="servings-increase" title="늘리기"><i class="fa-solid fa-plus"></i></button>
        </div>
      </div>

      <!-- Recipe details grid -->
      <div class="recipe-details-grid">
        <!-- Ingredients and Tools Column -->
        <div>
          <h3 class="section-subtitle"><i class="fa-solid fa-basket-shopping"></i> 재료 목록</h3>
          <ul class="ingredients-list" id="ingredients-list">
            <!-- Will render dynamically below -->
          </ul>

          <h3 class="section-subtitle" style="margin-top: 30px;"><i class="fa-solid fa-screwdriver-wrench"></i> 필수 도구</h3>
          <ul class="tools-list">
            ${activeRecipe.tools.map(tool => `<li>${tool}</li>`).join('')}
          </ul>
        </div>

        <!-- Preparation Steps Column -->
        <div>
          <h3 class="section-subtitle"><i class="fa-solid fa-list-ol"></i> 만드는 법 (단계별)</h3>
          <div class="steps-list">
            ${activeRecipe.steps.map(step => {
              const timerBtnHtml = step.time 
                ? `<button class="step-timer-btn" data-step="${step.step}" data-time="${step.time}" data-title="${step.title}">
                    <i class="fa-solid fa-hourglass-start"></i> ${step.time}분 타이머
                   </button>` 
                : '';
                
              return `
                <div class="step-card">
                  <div class="step-num">${step.step}</div>
                  <div class="step-content">
                    <div class="step-title">
                      <span>${step.title}</span>
                      ${timerBtnHtml}
                    </div>
                    <p class="step-desc">${step.description}</p>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <!-- Baking Tips section -->
          <div class="tips-section">
            <div class="tips-title">
              <i class="fa-regular fa-lightbulb"></i> 💡 베이커의 특급 팁 (Tips)
            </div>
            <ul class="tips-list">
              ${activeRecipe.tips.map(tip => `<li>${tip}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    `;

    // Calculate and render scaled ingredients
    renderIngredients();

    // Bind event listeners for Serving buttons
    document.getElementById('servings-increase').addEventListener('click', () => {
      activeServings += 1;
      document.getElementById('servings-count-val').textContent = `${activeServings}인분`;
      renderIngredients();
    });

    document.getElementById('servings-decrease').addEventListener('click', () => {
      if (activeServings > 1) {
        activeServings -= 1;
        document.getElementById('servings-count-val').textContent = `${activeServings}인분`;
        renderIngredients();
      }
    });

    // Bind event listeners for timer buttons
    modalBody.querySelectorAll('.step-timer-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const step = parseInt(btn.dataset.step);
        const timeMinutes = parseInt(btn.dataset.time);
        const stepTitle = btn.dataset.title;
        startBakingTimer(activeRecipe.name, step, stepTitle, timeMinutes);
      });
    });
  };

  const renderIngredients = () => {
    const listEl = document.getElementById('ingredients-list');
    if (!listEl || !activeRecipe) return;

    listEl.innerHTML = '';
    const originalYield = activeRecipe.yield;
    const multiplier = activeServings / originalYield;

    activeRecipe.ingredients.forEach((ing, index) => {
      let displayAmount = '';
      if (typeof ing.amount === 'number') {
        const scaled = ing.amount * multiplier;
        // Format decimal numbers nicely
        displayAmount = Number(scaled.toFixed(1)).toString();
      } else {
        displayAmount = ing.amount; // for items like "1개", "적당량"
      }

      const noteText = ing.note ? `<span class="ingredient-note">* ${ing.note}</span>` : '';

      const li = document.createElement('li');
      li.dataset.index = index;
      li.innerHTML = `
        <div class="ingredient-name-wrapper">
          <div class="ingredient-check"><i class="fa-solid fa-check"></i></div>
          <div>
            <span class="ingredient-name">${ing.name}</span>
            ${noteText}
          </div>
        </div>
        <div class="ingredient-qty-box">
          <span class="ingredient-amount">${displayAmount}</span>
          <span class="ingredient-unit">${ing.unit}</span>
        </div>
      `;

      // Toggle checked status for ingredients shopping-list feel
      li.addEventListener('click', () => {
        li.classList.toggle('checked');
      });

      listEl.appendChild(li);
    });
  };

  /* ==========================================================================
     Baking Timer Subsystem
     ========================================================================== */
  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startBakingTimer = (recipeName, stepNum, stepTitle, durationMinutes) => {
    // Clear existing timer if running
    if (timerInterval) {
      clearInterval(timerInterval);
    }

    timerSecondsLeft = durationMinutes * 60;
    timerLabel = `${recipeName} - ${stepNum}단계 [${stepTitle}]`;
    timerIsRunning = true;

    timerLabelEl.textContent = timerLabel;
    timerDisplay.textContent = formatTime(timerSecondsLeft);
    timerPlayPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    
    // Slide in the timer widget
    timerWidget.classList.add('active');

    timerInterval = setInterval(() => {
      if (timerIsRunning) {
        timerSecondsLeft--;
        timerDisplay.textContent = formatTime(timerSecondsLeft);

        if (timerSecondsLeft <= 0) {
          clearInterval(timerInterval);
          timerInterval = null;
          timerIsRunning = false;
          
          // Play Alarm sound
          try {
            alarmSound.play();
          } catch(err) {
            console.log('Audio playback prevented by browser autoplay policy.');
          }

          // Show browser alert & highlight timer widget
          timerDisplay.textContent = "⏱️ 완료!";
          timerPlayPauseBtn.innerHTML = '<i class="fa-solid fa-arrow-rotate-left"></i>';
          
          // Push simple desktop notification if permission is allowed
          if (Notification.permission === "granted") {
            new Notification("베이킹 타이머 완료!", {
              body: `[${timerLabel}] 작업이 끝났습니다. 오븐이나 반죽을 확인하세요!`,
              icon: "👩‍🍳"
            });
          } else {
            alert(`📢 베이킹 알림!\n[${timerLabel}] 작업이 완료되었습니다!`);
          }
        }
      }
    }, 1000);

    // Request Notification permission
    if (Notification.permission !== "granted" && Notification.permission !== "denied") {
      Notification.requestPermission();
    }
  };

  timerPlayPauseBtn.addEventListener('click', () => {
    if (timerSecondsLeft <= 0) {
      // If timer is already finished, clicking play restarts it to default 10 minutes or last state
      // (Let's keep it simple: if done, clicking resets to 0 or we can ignore)
      return;
    }
    
    timerIsRunning = !timerIsRunning;
    if (timerIsRunning) {
      timerPlayPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    } else {
      timerPlayPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    }
  });

  timerStopBtn.addEventListener('click', () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timerSecondsLeft = 0;
    timerIsRunning = false;
    timerDisplay.textContent = '00:00';
    timerPlayPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
  });

  timerCloseBtn.addEventListener('click', () => {
    // Stop and hide
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timerSecondsLeft = 0;
    timerIsRunning = false;
    timerWidget.classList.remove('active');
    alarmSound.pause();
    alarmSound.currentTime = 0;
  });

  /* ==========================================================================
     Initialize Application
     ========================================================================== */
  initTheme();
  updateFavoritesUI();
  renderRecipeCards();
});
