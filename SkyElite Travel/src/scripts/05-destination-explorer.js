    // 1. Render Signature Staggered Hero Cards (Reference Image Layout)
    function renderHeroCards() {
      const container = document.getElementById('hero-cards-grid');
      if (!container) return;
      const heroOrder = ['santorini', 'kyoto', 'tokyo', 'dolomites', 'bali'];
      const heroItems = heroOrder.map(id => DESTINATIONS.find(destination => destination.id === id)).filter(Boolean).map(localizeDestination);
      // Staggered heights matching the organic wave in the attached reference image
      const heightClasses = [
        'h-[215px] lg:h-[245px]',
        'h-[250px] lg:h-[290px]',
        'h-[225px] lg:h-[260px]',
        'h-[255px] lg:h-[300px]',
        'h-[220px] lg:h-[250px]'
      ];

      container.innerHTML = heroItems.map((dest, idx) => `
        <div
          onclick="openDestinationById('${dest.id}')"
          onmouseenter="previewHeroBackdrop('${dest.image}')"
          class="travly-card ${heightClasses[idx]} group flex flex-col justify-between p-5"
        >
          <img
            src="${dest.image}"
            alt="${dest.name}, ${dest.country}"
            onerror="this.src='${FALLBACK_IMAGE}'"
            class="absolute inset-0 w-full h-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-b from-ocean-950/65 via-ocean-950/15 to-ocean-950/75"></div>

          <!-- Top Row: Title & Country Left, Circular Glass Arrow Right (Reference Layout) -->
          <div class="relative z-10 flex items-start justify-between gap-2">
            <div>
              <h3 class="text-base sm:text-lg font-bold text-white leading-tight drop-shadow">${dest.name}</h3>
              <p class="text-[11px] text-white/80 font-medium mt-0.5 flex items-center gap-1">
                <i data-lucide="map-pin" class="w-3 h-3 text-turquoise-300"></i>
                ${dest.country}
              </p>
            </div>
            <span class="arrow-circle shrink-0 text-white">
              <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </span>
          </div>

          <!-- Subtle Bottom Glass Pill -->
          <div class="relative z-10 flex items-center justify-between">
            <span class="text-[11px] px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90">
              ${translateCategory(dest.categories[0])}
            </span>
            <span class="inline-flex items-center gap-1 text-[11px] font-semibold text-turquoise-300"><i data-lucide="star" class="w-3 h-3"></i>${dest.rating}</span>
          </div>
        </div>
      `).join('');
      translateTextTree(container);
      translateAttributes(container);
    }

    let heroSwapToggle = false;
    function previewHeroBackdrop(imageUrl) {
      const primary = document.getElementById('hero-bg-primary');
      const secondary = document.getElementById('hero-bg-secondary');
      if (!primary || !secondary) return;

      heroSwapToggle = !heroSwapToggle;
      if (heroSwapToggle) {
        secondary.style.backgroundImage = `url('${imageUrl}')`;
        secondary.classList.remove('opacity-0');
        secondary.classList.add('opacity-100');
        primary.classList.remove('opacity-100');
        primary.classList.add('opacity-0');
      } else {
        primary.style.backgroundImage = `url('${imageUrl}')`;
        primary.classList.remove('opacity-0');
        primary.classList.add('opacity-100');
        secondary.classList.remove('opacity-100');
        secondary.classList.add('opacity-0');
      }
    }

    // 2. Render Destination Explorer Cards
    function getFilteredDestinations() {
      return DESTINATIONS.filter(dest => {
        if (state.onlySaved && !state.savedIds.includes(dest.id)) return false;
        if (state.continent !== 'ALL' && dest.continent !== state.continent) return false;
        if (state.country !== 'ALL' && dest.country !== state.country) return false;
        if (state.category !== 'ALL' && !dest.categories.includes(state.category)) return false;

        if (state.search) {
          const q = state.search.toLowerCase();
          const localized = localizeDestination(dest);
          const matchName = `${dest.name} ${localized.name}`.toLowerCase().includes(q);
          const matchCountry = `${dest.country} ${localized.country}`.toLowerCase().includes(q);
          const matchContinent = `${dest.continent} ${localized.continent}`.toLowerCase().includes(q);
          const matchCat = dest.categories.some(c => `${c} ${translateCategory(c)}`.toLowerCase().includes(q));
          const matchDesc = `${dest.description} ${localized.description}`.toLowerCase().includes(q);
          if (!matchName && !matchCountry && !matchContinent && !matchCat && !matchDesc) return false;
        }
        return true;
      }).sort((a, b) => {
        if (state.sort === 'rating') return b.rating - a.rating;
        if (state.sort === 'alpha') return a.name.localeCompare(b.name);
        return b.popularity - a.popularity;
      });
    }

    function renderExplorer(resetScroll = false) {
      const filtered = getFilteredDestinations();
      const grid = document.getElementById('explorer-grid');
      if (!grid) return;
      const emptyState = document.getElementById('empty-state');
      const resultCount = document.getElementById('result-count');

      resultCount.textContent = filtered.length;
      document.getElementById('result-count-label').textContent = currentLocale === 'en'
        ? (filtered.length === 1 ? 'curated destination' : 'curated destinations')
        : 'კურირებული მიმართულება';

      if (filtered.length === 0) {
        grid.innerHTML = '';
        emptyState.classList.remove('hidden');
        lucide.createIcons();
        return;
      }

      emptyState.classList.add('hidden');
      grid.innerHTML = filtered.map(source => {
        const dest = localizeDestination(source);
        const isSaved = state.savedIds.includes(dest.id);
        const description = state.category === 'After Dark' && dest.nightStory
          ? dest.nightStory
          : dest.description;
        return `
          <article onclick="openDestinationById('${dest.id}')" class="travly-card destination-card ${dest.timeOfDay === 'after-dark' ? 'night-destination-card' : ''} h-[365px] flex flex-col justify-between p-5 group">
            <img
              src="${dest.image}"
              alt="${dest.name}, ${dest.country}"
              onerror="this.src='${FALLBACK_IMAGE}'"
              loading="lazy"
              class="absolute inset-0 w-full h-full object-cover"
            />
            <div class="absolute inset-0 bg-gradient-to-b from-ocean-950/65 via-ocean-950/15 to-ocean-950/85"></div>

            <!-- Top Header: Name + Country Left, Circular Arrow Right -->
            <div class="relative z-10 flex items-start justify-between gap-2">
              <div>
                <h3 class="text-xl font-bold text-white leading-snug drop-shadow">${dest.name}</h3>
                <p class="text-xs text-white/85 font-medium mt-0.5 flex items-center gap-1">
                  <i data-lucide="map-pin" class="w-3.5 h-3.5 text-turquoise-300"></i>
                  ${dest.country}
                </p>
              </div>
              <span class="arrow-circle shrink-0 text-white">
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </span>
            </div>

            <!-- Bottom Metadata Glass Strip -->
            <div class="relative z-10">
              <p class="text-xs text-white/80 line-clamp-2 mb-3 leading-relaxed">${description}</p>
              <div class="flex items-center justify-between pt-3 border-t border-white/15">
                <div class="flex items-center gap-1.5">
                  <span class="px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[11px] text-white/90">
                    ${translateContinent(dest.continent)}
                  </span>
                  <span class="px-2.5 py-1 rounded-full bg-turquoise-400/15 border border-turquoise-300/30 text-[11px] font-semibold text-turquoise-300">
                    <i data-lucide="star" class="inline-block w-3 h-3 align-[-2px]"></i> ${dest.rating}
                  </span>
                </div>

                <button
                  type="button"
                  onclick="event.stopPropagation(); toggleSaveDestination('${dest.id}')"
                  aria-label="${translate('შენახვა')}: ${dest.name}"
                  class="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 border border-white/25 flex items-center justify-center transition"
                >
                  <i data-lucide="heart" class="w-3.5 h-3.5 ${isSaved ? 'fill-rose-400 text-rose-400' : 'text-white'}"></i>
                </button>
              </div>
            </div>
          </article>
        `;
      }).join('');
      translateTextTree(grid);
      translateAttributes(grid);
      if (resetScroll) grid.scrollTo({ left: 0, behavior: 'smooth' });
      lucide.createIcons();
    }

    function scrollRail(id, direction) {
      const rail = document.getElementById(id);
      if (!rail) return;
      const card = rail.querySelector('.travly-card');
      const gap = parseFloat(getComputedStyle(rail).columnGap) || 16;
      const step = card ? card.getBoundingClientRect().width + gap : rail.clientWidth * 0.8;
      rail.scrollBy({ left: direction * step, behavior: 'smooth' });
    }

    function clearSearch() {
      document.getElementById('search-input').value = '';
      state.search = '';
      document.getElementById('clear-search-btn').classList.add('hidden');
      hideSearchSuggestions('search-suggestions', 'search-input');
      renderExplorer(true);
    }

    function resetAllFilters() {
      state.search = '';
      state.continent = 'ALL';
      state.country = 'ALL';
      state.category = 'ALL';
      state.sort = 'popular';
      state.onlySaved = false;

      document.getElementById('search-input').value = '';
      document.getElementById('clear-search-btn').classList.add('hidden');
      document.getElementById('country-select').value = 'ALL';
      document.getElementById('sort-select').value = 'popular';
      updateSavedFilterState();
      hideSearchSuggestions('search-suggestions', 'search-input');

      const defaultCont = document.querySelector('.continent-pill[data-continent="ALL"]');
      if (defaultCont) updatePillStyles('.continent-pill', defaultCont, 'bg-white text-ocean-950 font-semibold', 'bg-white/10 text-white/80 font-medium');

      const defaultCat = document.querySelector('.category-pill[data-category="ALL"]');
      if (defaultCat) updatePillStyles('.category-pill', defaultCat, 'bg-turquoise-400/25 border-turquoise-300/60 text-white', 'bg-white/5 border-white/15 text-white/75');

      renderExplorer(true);
    }

    function quickFilterContinent(continent) {
      resetAllFilters();
      state.continent = continent;
      const pill = document.querySelector(`.continent-pill[data-continent="${continent}"]`);
      if (pill) updatePillStyles('.continent-pill', pill, 'bg-white text-ocean-950 font-semibold', 'bg-white/10 text-white/80 font-medium');
      renderExplorer(true);
      document.getElementById('explorer-grid').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function quickFilterCategory(category) {
      resetAllFilters();
      state.category = category;
      const pill = document.querySelector(`.category-pill[data-category="${category}"]`);
      if (pill) updatePillStyles('.category-pill', pill, 'bg-turquoise-400/25 border-turquoise-300/60 text-white', 'bg-white/5 border-white/15 text-white/75');
      renderExplorer(true);
      document.getElementById('explorer-grid').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

