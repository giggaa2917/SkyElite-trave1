    // 5. Dedicated Full-Screen Destination Details Page
    function openDestinationById(id) {
      const source = DESTINATIONS.find(d => d.id === id);
      if (!source) {
        if (document.body.dataset.page === 'destination-details') showDestinationUnavailable();
        return;
      }
      if (document.body.dataset.page !== 'destination-details') {
        window.location.href = `destination-details.html?id=${encodeURIComponent(source.id)}`;
        return;
      }

      state.detailId = id;
      const dest = localizeDestination(source);

      const isSaved = state.savedIds.includes(dest.id);
      const modal = document.getElementById('destination-detail-view');

      // Find 3 related destinations in the same continent
      const related = DESTINATIONS.filter(d => d.continent === source.continent && d.id !== source.id).slice(0, 3).map(localizeDestination);

      modal.innerHTML = `
        <div class="min-h-screen pb-24">
          <!-- Cinematic Top Hero Banner -->
          <div class="destination-detail-hero relative h-[62vh] sm:h-[72vh] w-full overflow-hidden">
            <img id="detail-hero-img" src="${dest.image}" alt="${dest.name}" onerror="this.src='${FALLBACK_IMAGE}'" class="w-full h-full object-cover scale-105 transition-all duration-700" />
            <div class="absolute inset-0 bg-gradient-to-t from-ocean-950 via-ocean-950/40 to-ocean-950/55"></div>

            <!-- Top Floating Action Bar -->
            <div class="fixed top-20 left-0 right-0 z-30 px-4 sm:px-8 max-w-7xl mx-auto flex items-center justify-between pointer-events-none">
              <a href="destinations.html" class="pointer-events-auto glass-pill hover:bg-white/20 text-white px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition">
                <i data-lucide="arrow-left" class="w-4 h-4 text-turquoise-300"></i>
                <span>მოძიებაზე დაბრუნება</span>
              </a>

              <button onclick="toggleSaveDestination('${dest.id}', true)" class="pointer-events-auto glass-pill hover:bg-white/20 text-white px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition">
                <i data-lucide="heart" class="w-4 h-4 ${isSaved ? 'fill-rose-400 text-rose-400' : 'text-white'}"></i>
                <span>${isSaved ? 'შენახულია' : 'დანიშნულების შენახვა'}</span>
              </button>
            </div>

            <!-- Hero Destination Title Overlay -->
            <div class="absolute bottom-8 left-0 right-0 px-4 sm:px-8 lg:px-14 max-w-7xl mx-auto">
              <div class="flex flex-wrap items-center gap-2.5 mb-3">
                <span class="px-3.5 py-1 rounded-full glass-pill text-xs font-semibold text-turquoise-300">${translateContinent(dest.continent)}</span>
                <span class="px-3.5 py-1 rounded-full glass-pill text-xs font-medium text-white"><i data-lucide="star" class="inline-block w-3 h-3 align-[-2px]"></i> ${dest.rating} ${currentLocale === 'en' ? 'rating' : 'შეფასება'}</span>
                ${dest.categories.map(c => `<span class="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs text-white/85">${translateCategory(c)}</span>`).join('')}
              </div>

              <h1 class="text-4xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight">${dest.name}</h1>
              <p class="mt-2 text-base sm:text-xl text-white/85 flex items-center gap-2 font-medium">
                <i data-lucide="map-pin" class="w-5 h-5 text-turquoise-300"></i>
                <span>${dest.country}</span>
              </p>
            </div>
          </div>

          <!-- Main Dossier Content -->
          <div class="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 mt-8 space-y-10">
            <!-- Quick Facts Strip -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div class="glass-panel rounded-2xl p-5 flex items-start gap-3.5">
                <div class="w-10 h-10 rounded-xl bg-turquoise-400/15 border border-turquoise-300/30 flex items-center justify-center text-turquoise-300 shrink-0">
                  <i data-lucide="sun" class="w-5 h-5"></i>
                </div>
                <div>
                  <div class="text-[11px] uppercase tracking-wider text-white/55 font-semibold">საუკეთესო პერიოდი</div>
                  <div class="text-sm font-semibold text-white mt-1">${dest.bestTime}</div>
                </div>
              </div>

              <div class="glass-panel rounded-2xl p-5 flex items-start gap-3.5">
                <div class="w-10 h-10 rounded-xl bg-turquoise-400/15 border border-turquoise-300/30 flex items-center justify-center text-turquoise-300 shrink-0">
                  <i data-lucide="wallet" class="w-5 h-5"></i>
                </div>
                <div>
                  <div class="text-[11px] uppercase tracking-wider text-white/55 font-semibold">საშუალო მოგზაურობის ბიუჯეტი</div>
                  <div class="text-sm font-semibold text-white mt-1">${dest.budget}</div>
                </div>
              </div>

              <div class="glass-panel rounded-2xl p-5 flex items-start gap-3.5">
                <div class="w-10 h-10 rounded-xl bg-turquoise-400/15 border border-turquoise-300/30 flex items-center justify-center text-turquoise-300 shrink-0">
                  <i data-lucide="compass" class="w-5 h-5"></i>
                </div>
                <div>
                  <div class="text-[11px] uppercase tracking-wider text-white/55 font-semibold">კოორდინატები</div>
                  <div class="text-sm font-semibold text-white mt-1">${Math.abs(dest.coords[0]).toFixed(2)}° ${dest.coords[0] < 0 ? 'S' : 'N'}, ${Math.abs(dest.coords[1]).toFixed(2)}° ${dest.coords[1] < 0 ? 'W' : 'E'}</div>
                </div>
              </div>
            </div>

            <!-- Overview & Photo Gallery -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div class="lg:col-span-7 glass-panel rounded-3xl p-7 sm:p-9">
                <h2 class="text-2xl font-bold text-white">${currentLocale === 'en' ? `About ${dest.name}` : `${dest.name}-ის შესახებ`}</h2>
                <p class="mt-4 text-white/80 text-sm sm:text-base leading-relaxed">${dest.description}</p>

                <!-- Insider Secret Box -->
                <div class="mt-6 p-5 rounded-2xl bg-gradient-to-r from-turquoise-500/15 to-forest-700/20 border border-turquoise-300/30">
                  <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-turquoise-300">
                    <i data-lucide="gem" class="w-4 h-4"></i> საიდუმლო კუთხე
                  </div>
                  <p class="mt-2 text-sm text-white/90 leading-relaxed">${dest.hiddenGemSpot}</p>
                </div>

                <!-- Traveler Tip -->
                <div class="mt-5 p-5 rounded-2xl bg-white/5 border border-white/15">
                  <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white">
                    <i data-lucide="lightbulb" class="w-4 h-4 text-turquoise-300"></i> SkyElite-ის რჩევა
                  </div>
                  <p class="mt-2 text-sm text-white/75 leading-relaxed">${dest.tips}</p>
                </div>
              </div>

              <!-- Interactive Photo Gallery Switcher -->
              <div class="lg:col-span-5 glass-panel rounded-3xl p-6">
                <h3 class="text-lg font-bold text-white mb-4">ფოტოგალერეა</h3>
                <div class="grid grid-cols-2 gap-3">
                  ${dest.gallery.map((imgUrl, i) => `
                    <button onclick="document.getElementById('detail-hero-img').src='${imgUrl}'" class="relative h-32 rounded-2xl overflow-hidden border border-white/20 hover:border-turquoise-300 transition group ${i === 0 ? 'col-span-2 h-44' : ''}">
                      <img src="${imgUrl}" alt="${currentLocale === 'en' ? `${dest.name} photo ${i + 1}` : `${dest.name} ფოტო ${i + 1}`}" onerror="this.src='${FALLBACK_IMAGE}'" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </button>
                  `).join('')}
                </div>
                <p class="mt-3 text-[11px] text-white/55 text-center">დააწკაპუნეთ ფოტოზე, რომ მთავარი საჩვენებელი შეცვალოს.</p>
              </div>
            </div>

            <!-- Attractions, Best Places & Recommended Activities -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div class="glass-panel rounded-3xl p-6">
                <div class="flex items-center gap-2.5 text-turquoise-300 font-bold text-base mb-4">
                  <i data-lucide="landmark" class="w-5 h-5"></i>
                  <h3>მთავარი ღირსშესანიშნაობები</h3>
                </div>
                <ul class="space-y-3">
                  ${dest.attractions.map(item => `
                    <li class="text-sm text-white/85 flex items-start gap-2.5 bg-white/5 p-3 rounded-xl border border-white/10">
                      <span class="w-1.5 h-1.5 rounded-full bg-turquoise-300 mt-2 shrink-0"></span>
                      <span>${item}</span>
                    </li>
                  `).join('')}
                </ul>
              </div>

              <div class="glass-panel rounded-3xl p-6">
                <div class="flex items-center gap-2.5 text-turquoise-300 font-bold text-base mb-4">
                  <i data-lucide="map" class="w-5 h-5"></i>
                  <h3>საუკეთესო ადგილები</h3>
                </div>
                <ul class="space-y-3">
                  ${dest.bestPlaces.map(place => `
                    <li class="text-sm text-white/85 flex items-start gap-2.5 bg-white/5 p-3 rounded-xl border border-white/10">
                      <span class="w-1.5 h-1.5 rounded-full bg-turquoise-300 mt-2 shrink-0"></span>
                      <span>${place}</span>
                    </li>
                  `).join('')}
                </ul>
              </div>

              <div class="glass-panel rounded-3xl p-6">
                <div class="flex items-center gap-2.5 text-turquoise-300 font-bold text-base mb-4">
                  <i data-lucide="sparkles" class="w-5 h-5"></i>
                  <h3>ადგილობრივი გამოცდილება</h3>
                </div>
                <ul class="space-y-3">
                  ${dest.activities.map(act => `
                    <li class="text-sm text-white/85 flex items-start gap-2.5 bg-white/5 p-3 rounded-xl border border-white/10">
                      <span class="w-1.5 h-1.5 rounded-full bg-turquoise-300 mt-2 shrink-0"></span>
                      <span>${act}</span>
                    </li>
                  `).join('')}
                </ul>
              </div>
            </div>

            <!-- Related Destinations in Same Region -->
            ${related.length > 0 ? `
              <div class="pt-6 border-t border-white/10">
                <h3 class="text-2xl font-bold text-white mb-6">${currentLocale === 'en' ? 'More remarkable places in:' : 'მეტი განსაკუთრებული ადგილი:'} ${translateContinent(dest.continent)}</h3>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  ${related.map(rel => `
                    <div onclick="openDestinationById('${rel.id}')" class="travly-card h-[240px] flex flex-col justify-between p-5">
                      <img src="${rel.image}" alt="${rel.name}" onerror="this.src='${FALLBACK_IMAGE}'" class="absolute inset-0 w-full h-full object-cover" />
                      <div class="absolute inset-0 bg-gradient-to-b from-ocean-950/60 via-transparent to-ocean-950/80"></div>
                      <div class="relative z-10 flex items-start justify-between">
                        <div>
                          <h4 class="text-lg font-bold text-white">${rel.name}</h4>
                          <p class="text-xs text-white/80">${rel.country}</p>
                        </div>
                        <span class="arrow-circle text-white"><i data-lucide="arrow-right" class="w-4 h-4"></i></span>
                      </div>
                      <span class="relative z-10 inline-flex items-center gap-1 text-xs font-semibold text-turquoise-300"><i data-lucide="star" class="w-3 h-3"></i>${rel.rating}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        </div>
      `;

      translateTextTree(modal);
      translateAttributes(modal);
      modal.classList.remove('hidden');
      modal.scrollTop = 0;
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => {
        modal.classList.remove('opacity-0');
      });
      lucide.createIcons();
    }

    function closeDestinationModal() {
      if (document.body.dataset.page === 'destination-details') {
        window.location.href = 'destinations.html';
        return;
      }
      const modal = document.getElementById('destination-detail-view');
      if (!modal || modal.classList.contains('hidden')) return;
      modal.classList.add('opacity-0');
      document.body.style.overflow = '';
      state.detailId = null;
      setTimeout(() => {
        modal.classList.add('hidden');
      }, 450);
    }

    function showDestinationUnavailable() {
      const detailView = document.getElementById('destination-detail-view');
      if (!detailView) return;

      state.detailId = null;
      detailView.innerHTML = `
        <main class="min-h-screen flex items-center justify-center px-4 py-24">
          <div class="glass-panel rounded-3xl p-8 sm:p-12 text-center max-w-lg">
            <h1 class="text-2xl sm:text-3xl font-bold text-white">${translate('შესატყვისი დანიშნულება ვერ მოიძებნა')}</h1>
            <p class="mt-3 text-sm text-white/70">${translate('აირჩიეთ მიმართულება დეტალების სანახავად.')}</p>
            <a href="destinations.html" class="mt-6 glass-btn inline-flex px-6 py-3 rounded-full text-sm font-medium text-white">${translate('ყველა დანიშნულება')}</a>
          </div>
        </main>
      `;
      detailView.classList.remove('hidden', 'opacity-0');
    }

    function openRandomDestination() {
      const randomDest = DESTINATIONS[Math.floor(Math.random() * DESTINATIONS.length)];
      openDestinationById(randomDest.id);
    }

    // Wishlist Save Logic
    function toggleSaveDestination(id, refreshDetail = false) {
      if (state.savedIds.includes(id)) {
        state.savedIds = state.savedIds.filter(item => item !== id);
      } else {
        state.savedIds.push(id);
      }
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(state.savedIds));
      updateSavedBadge();
      renderExplorer(true);
      if (refreshDetail) openDestinationById(id);
    }

    function updateSavedBadge() {
      const badge = document.getElementById('saved-badge');
      if (badge) badge.textContent = state.savedIds.length;
    }

    function updateSavedFilterState() {
      const button = document.getElementById('saved-count-btn');
      if (!button) return;
      button.classList.toggle('is-active', state.onlySaved);
      button.setAttribute('aria-pressed', String(state.onlySaved));
    }

    function filterBySaved() {
      closeDestinationModal();
      state.onlySaved = !state.onlySaved;
      updateSavedFilterState();
      renderExplorer();
      document.getElementById('explorer-grid').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

