    // Initialize Application
    document.addEventListener('DOMContentLoaded', () => {
      document.documentElement.lang = currentLocale;
      document.title = translate(document.title);
      translateTextTree(document.body);
      translateAttributes(document.body);
      updateLanguageSwitch();
      applyTheme();

      const pageQuery = new URLSearchParams(window.location.search);
      if (document.body.dataset.page === 'destinations') {
        const continent = pageQuery.get('continent');
        const category = pageQuery.get('category');
        if (['Asia', 'Europe', 'America', 'Africa'].includes(continent)) state.continent = continent;
        if (['Popular', 'Trending', 'After Dark', 'Nature', 'Beaches', 'Mountains', 'Cities', 'Cultural'].includes(category)) {
          state.category = category;
        }
      }

      populateCountryDropdown();
      renderHeroCards();
      renderExplorer();
      if (state.continent !== 'ALL') {
        const continentButton = document.querySelector(`.continent-pill[data-continent="${state.continent}"]`);
        if (continentButton) updatePillStyles('.continent-pill', continentButton, 'bg-white text-ocean-950 font-semibold', 'bg-white/10 text-white/80 font-medium');
      }
      if (state.category !== 'ALL') {
        const categoryButton = document.querySelector(`.category-pill[data-category="${state.category}"]`);
        if (categoryButton) updatePillStyles('.category-pill', categoryButton, 'bg-turquoise-400/25 border-turquoise-300/60 text-white', 'bg-white/5 border-white/15 text-white/75');
      }

      if (document.body.dataset.page === 'destination-details') {
        const destinationId = pageQuery.get('id');
        if (destinationId) openDestinationById(destinationId);
        else showDestinationUnavailable();
      }

      setupScrollAnimations();
      setupCursorGlow();
      updateSavedBadge();
      updateAuthUI();
      lucide.createIcons();

      document.querySelectorAll('[data-language]').forEach(button => {
        button.addEventListener('click', () => setLanguage(button.dataset.language));
      });
      document.getElementById('theme-toggle').addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        localStorage.setItem('skyelite_theme', currentTheme);
        applyTheme();
      });

      // Hide preloader gracefully
      setTimeout(() => {
        const preloader = document.getElementById('preloader');
        if (preloader) {
          preloader.classList.add('opacity-0');
          setTimeout(() => preloader.remove(), 700);
        }
      }, 450);

      // Event Listeners for Filters
      const searchInput = document.getElementById('search-input');
      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          state.search = e.target.value.trim();
          document.getElementById('clear-search-btn').classList.toggle('hidden', !state.search);
          renderExplorer(true);
        });
        bindSearchSuggestions('search-input', 'search-suggestions');
      }

      document.querySelectorAll('#contact-form input, #contact-form textarea').forEach(field => {
        field.addEventListener('blur', () => validateContactField(field));
        field.addEventListener('input', () => {
          if (field.getAttribute('aria-invalid') === 'true') validateContactField(field);
          const fields = [...document.querySelectorAll('#contact-form input, #contact-form textarea')];
          const feedback = document.getElementById('contact-feedback');
          if (feedback.classList.contains('is-error') && fields.every(input => input.getAttribute('aria-invalid') !== 'true')) {
            feedback.className = 'contact-feedback';
            feedback.textContent = translate('ფორმა გახსნის შენს ელფოსტის აპს გასაგზავნი წერილის მზა მონახაზით.');
          }
        });
      });

      const countrySelect = document.getElementById('country-select');
      if (countrySelect) {
        countrySelect.addEventListener('change', (e) => {
          state.country = e.target.value;
          renderExplorer(true);
        });
      }

      const sortSelect = document.getElementById('sort-select');
      if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
          state.sort = e.target.value;
          renderExplorer(true);
        });
      }

      document.querySelectorAll('.continent-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          state.continent = btn.dataset.continent;
          state.onlySaved = false;
          updateSavedFilterState();
          updatePillStyles('.continent-pill', btn, 'bg-white text-ocean-950 font-semibold', 'bg-white/10 text-white/80 font-medium');
          renderExplorer(true);
        });
      });

      document.querySelectorAll('.category-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          state.category = btn.dataset.category;
          state.onlySaved = false;
          updateSavedFilterState();
          updatePillStyles('.category-pill', btn, 'bg-turquoise-400/25 border-turquoise-300/60 text-white', 'bg-white/5 border-white/15 text-white/75');
          renderExplorer(true);
        });
      });
    });

    function updatePillStyles(selector, activeBtn, activeClasses, inactiveClasses) {
      document.querySelectorAll(selector).forEach(el => {
        el.className = `${selector.replace('.', '')} px-4 py-1.5 rounded-full text-xs border border-white/15 transition ${inactiveClasses}`;
      });
      activeBtn.className = `${selector.replace('.', '')} active px-4 py-1.5 rounded-full text-xs border transition ${activeClasses}`;
    }

    function populateCountryDropdown() {
      const select = document.getElementById('country-select');
      if (!select) return;
      const countries = [...new Set(DESTINATIONS.map(d => d.country))].sort();
      const selectedCountry = state.country;
      select.replaceChildren();
      const allCountries = document.createElement('option');
      allCountries.value = 'ALL';
      allCountries.textContent = translate('ყველა ქვეყანა');
      allCountries.className = 'bg-ocean-900 text-white';
      select.appendChild(allCountries);
      countries.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c;
        const destination = DESTINATIONS.find(item => item.country === c);
        opt.textContent = destination ? localizeDestination(destination).country : c;
        opt.className = 'bg-ocean-900 text-white';
        select.appendChild(opt);
      });
      select.value = selectedCountry;
    }

    function translateContinent(value) {
      return translate(value === 'ALL' ? 'ყველა რეგიონი' : value);
    }

    function translateCategory(value) {
      return translate(value);
    }

    function setLanguage(locale) {
      if (locale !== 'ka' && locale !== 'en') return;
      currentLocale = locale;
      localStorage.setItem('skyelite_locale', locale);
      document.documentElement.lang = locale;
      document.title = translate(document.title);
      translateTextTree(document.body);
      translateAttributes(document.body);
      updateLanguageSwitch();
      applyTheme();
      populateCountryDropdown();
      updateAuthUI();
      renderHeroCards();
      renderExplorer();
      if (document.activeElement.id === 'search-input') {
        renderSearchSuggestions(state.search, 'search-suggestions');
      }
      if (state.detailId) openDestinationById(state.detailId);
      if (!document.getElementById('auth-modal').classList.contains('hidden')) {
        switchAuthMode(state.authMode);
      }
      lucide.createIcons();
    }

    function bindSearchSuggestions(inputId, panelId) {
      const input = document.getElementById(inputId);
      const panel = document.getElementById(panelId);

      input.addEventListener('input', () => {
        renderSearchSuggestions(input.value, panelId);
      });
      input.addEventListener('focus', () => renderSearchSuggestions(input.value, panelId));
      input.addEventListener('blur', () => {
        setTimeout(() => hideSearchSuggestions(panelId, inputId), 160);
      });
      input.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
          hideSearchSuggestions(panelId, inputId);
          return;
        }
        if (event.key === 'ArrowDown') {
          const firstSuggestion = panel.querySelector('.search-suggestion');
          if (firstSuggestion) {
            event.preventDefault();
            firstSuggestion.focus();
          }
          return;
        }
        if (event.key === 'Enter' && !panel.classList.contains('hidden')) {
          const firstSuggestion = panel.querySelector('.search-suggestion');
          if (firstSuggestion) {
            event.preventDefault();
            firstSuggestion.click();
          }
        }
      });
      panel.addEventListener('keydown', event => {
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
        const suggestions = [...panel.querySelectorAll('.search-suggestion')];
        const currentIndex = suggestions.indexOf(document.activeElement);
        const nextIndex = currentIndex + (event.key === 'ArrowDown' ? 1 : -1);
        event.preventDefault();
        if (nextIndex < 0) input.focus();
        else if (suggestions[nextIndex]) suggestions[nextIndex].focus();
      });
    }

    function getSearchSuggestions(query) {
      const normalizedQuery = query.trim().toLocaleLowerCase();
      const candidates = DESTINATIONS.filter(destination => {
        if (!normalizedQuery) return true;
        const localized = localizeDestination(destination);
        const searchableText = [
          destination.name,
          localized.name,
          destination.country,
          localized.country,
          destination.continent,
          localized.continent,
          destination.description,
          localized.description,
          ...destination.categories,
          ...destination.categories.map(translateCategory)
        ].join(' ').toLocaleLowerCase();
        return searchableText.includes(normalizedQuery);
      });
      return candidates
        .sort((a, b) => b.popularity - a.popularity)
        .slice(0, 5);
    }

    function renderSearchSuggestions(query, panelId) {
      const panel = document.getElementById(panelId);
      const inputId = 'search-input';
      const suggestions = getSearchSuggestions(query);
      panel.innerHTML = suggestions.map(destination => {
        const localized = localizeDestination(destination);
        const label = `${translate('მიმართულების ნახვა')}: ${localized.name}`;
        return `
          <button type="button" class="search-suggestion" onclick="selectSearchSuggestion('${destination.id}')"
            aria-label="${label}">
            <img src="${destination.image}" alt="" loading="lazy" />
            <span class="search-suggestion-copy">
              <strong>${localized.name}</strong>
              <small>${localized.country} · ${translateCategory(destination.categories[0])}</small>
            </span>
            <span class="search-suggestion-arrow" aria-hidden="true"><i data-lucide="arrow-up-right" class="w-4 h-4"></i></span>
          </button>
        `;
      }).join('');
      panel.classList.toggle('hidden', suggestions.length === 0);
      document.getElementById(inputId).setAttribute('aria-expanded', String(suggestions.length > 0));
      translateAttributes(panel);
      lucide.createIcons();
    }

    function hideSearchSuggestions(panelId, inputId) {
      const panel = document.getElementById(panelId);
      if (panel) panel.classList.add('hidden');
      const input = document.getElementById(inputId);
      if (input) input.setAttribute('aria-expanded', 'false');
    }

    function selectSearchSuggestion(id) {
      const destination = DESTINATIONS.find(item => item.id === id);
      if (!destination) return;
      const localized = localizeDestination(destination);

      resetAllFilters();
      state.search = localized.name;
      document.getElementById('search-input').value = localized.name;
      document.getElementById('clear-search-btn').classList.remove('hidden');
      hideSearchSuggestions('search-suggestions', 'search-input');
      renderExplorer(true);
      document.getElementById('explorer-grid').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

