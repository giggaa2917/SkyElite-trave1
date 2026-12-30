    function validateContactField(field) {
      const value = field.value.trim();
      let error = '';

      if (field.id === 'contact-name') {
        if (!value) error = translate('გთხოვთ, შეიყვანოთ სახელი.');
        else if (value.length < 2) error = translate('სახელი უნდა შეიცავდეს მინიმუმ 2 სიმბოლოს.');
      } else if (field.id === 'contact-reply') {
        if (!value) error = translate('გთხოვთ, მიუთითოთ ელფოსტის მისამართი.');
        else if (!field.validity.valid) error = translate('გთხოვთ, შეიყვანოთ ვალიდური ელფოსტა.');
      } else if (field.id === 'contact-phone' && value) {
        const digitCount = value.replace(/\D/g, '').length;
        if (!/^\+?[\d\s().-]+$/.test(value) || digitCount < 7 || digitCount > 15) {
          error = translate('ტელეფონის ნომერი უნდა შეიცავდეს 7-დან 15 ციფრამდე.');
        }
      } else if (field.id === 'contact-message') {
        if (!value) error = translate('გთხოვთ, შეიყვანოთ შეტყობინება.');
        else if (value.length < 10) error = translate('შეტყობინება უნდა შეიცავდეს მინიმუმ 10 სიმბოლოს.');
      }

      const errorElement = document.getElementById(`${field.id}-error`);
      errorElement.textContent = error;
      errorElement.hidden = !error;
      field.setAttribute('aria-invalid', String(Boolean(error)));
      return !error;
    }

    function handleContactSubmit(e) {
      e.preventDefault();
      const fields = [...document.querySelectorAll('#contact-form input, #contact-form textarea')];
      const invalidFields = fields.filter(field => !validateContactField(field));
      const feedback = document.getElementById('contact-feedback');

      if (invalidFields.length) {
        feedback.className = 'contact-feedback is-error';
        feedback.textContent = translate('გთხოვთ, შეასწოროთ მონიშნული ველები.');
        invalidFields[0].focus();
        return;
      }

      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-reply').value.trim();
      const phone = document.getElementById('contact-phone').value.trim();
      const message = document.getElementById('contact-message').value.trim();
      const subject = `${translate('სამოგზაურო მოთხოვნა')} ${name}`;
      const body = [
        `${translate('სახელი')}: ${name}`,
        `${translate('ელფოსტა პასუხისთვის')}: ${email}`,
        ...(phone ? [`${translate('ტელეფონი')}: ${phone}`] : []),
        '',
        message
      ].join('\n');

      feedback.className = 'contact-feedback is-success';
      feedback.textContent = translate('ელფოსტის აპი გაიხსნება წერილის მზა მონახაზით.');
      window.location.href = `mailto:contact@skyelite.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    // 7. Authentication Modal Logic
    function openAuthModal() {
      if (state.user) {
        // Sign out flow if already signed in
        state.user = null;
        localStorage.removeItem(USER_STORAGE_KEY);
        localStorage.removeItem('travly_user');
        updateAuthUI();
        return;
      }
      const modal = document.getElementById('auth-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.getElementById('auth-error').textContent = '';
    }

    function closeAuthModal() {
      const modal = document.getElementById('auth-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function switchAuthMode(mode) {
      state.authMode = mode;
      const isReg = mode === 'register';
      document.getElementById('name-field-group').classList.toggle('hidden', !isReg);
      document.getElementById('auth-title').textContent = translate(isReg ? 'მოგზაურის ბარათის შექმნა' : 'კეთილი იყოს თქვენი დაბრუნება');
      document.getElementById('auth-subtitle').textContent = translate(isReg
        ? 'შეუერთდით SkyElite-ს და დააარქივეთ დანიშნულებები.'
        : 'შედით, რათა შენახული დანიშნულებები და მარშრუტები სინქრონიზდეს.');
      document.getElementById('auth-submit-btn').textContent = translate(isReg ? 'დემო ანგარიშის შექმნა' : 'შესვლა SkyElite-ში');

      document.getElementById('tab-login').className = !isReg
        ? 'py-2 rounded-full text-xs font-semibold bg-white text-ocean-950 transition'
        : 'py-2 rounded-full text-xs font-semibold text-white/75 hover:text-white transition';
      document.getElementById('tab-register').className = isReg
        ? 'py-2 rounded-full text-xs font-semibold bg-white text-ocean-950 transition'
        : 'py-2 rounded-full text-xs font-semibold text-white/75 hover:text-white transition';
      document.getElementById('auth-error').textContent = '';
    }

    function togglePasswordVisibility() {
      const pwd = document.getElementById('auth-password');
      const icon = document.getElementById('password-eye-icon');
      const isHidden = pwd.type === 'password';
      pwd.type = isHidden ? 'text' : 'password';
      icon.setAttribute('data-lucide', isHidden ? 'eye-off' : 'eye');
      lucide.createIcons();
    }

    function handleAuthSubmit(e) {
      e.preventDefault();
      const email = document.getElementById('auth-email').value.trim();
      const password = document.getElementById('auth-password').value;
      const name = document.getElementById('auth-name').value.trim();
      const errorEl = document.getElementById('auth-error');

      if (state.authMode === 'register') {
        if (!name) {
          errorEl.textContent = translate('გთხოვთ, შეიყვანოთ თქვენი სახელი.');
          return;
        }
        if (name.length < 2) {
          errorEl.textContent = translate('სახელი უნდა შეიცავდეს მინიმუმ 2 სიმბოლოს.');
          return;
        }
        if (!/^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]*$/u.test(name)) {
          errorEl.textContent = translate('სახელი უნდა შეიცავდეს მხოლოდ ასოებს, გამოტოვებებს, დეფისს ან აპოსტროფს.');
          return;
        }
      }
      if (!email) {
        errorEl.textContent = translate('გთხოვთ, შეიყვანოთ ელფოსტის მისამართი.');
        return;
      }
      if (/\s/.test(email)) {
        errorEl.textContent = translate('ელფოსტა არ უნდა შეიცავდეს გამოტოვებებს.');
        return;
      }
      if (!email.includes('@')) {
        errorEl.textContent = translate('ელფოსტას აკლია @ ნიშანი. მაგალითი: name@gmail.com.');
        return;
      }
      const emailParts = email.split('@');
      if (emailParts.length !== 2 || !emailParts[0]) {
        errorEl.textContent = translate('შეიყვანეთ ერთი სახელი @-მდე. მაგალითი: name@gmail.com.');
        return;
      }
      if (!emailParts[1] || !emailParts[1].includes('.')) {
        errorEl.textContent = translate('@-ის შემდეგ მიუთითეთ სრული დომენი, მაგალითად gmail.com.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errorEl.textContent = translate('ელფოსტის ფორმატი უნდა იყოს name@gmail.com-ის მსგავსი.');
        return;
      }
      if (!password) {
        errorEl.textContent = translate('გთხოვთ, შეიყვანოთ პაროლი.');
        return;
      }
      if (password.length < 6) {
        errorEl.textContent = translate('პაროლი ძალიან მოკლეა. გამოიყენეთ მინიმუმ 6 სიმბოლო.');
        return;
      }

      const displayName = name || email.split('@')[0];
      state.user = { name: displayName, email };
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(state.user));
      updateAuthUI();
      closeAuthModal();
    }

    function updateAuthUI() {
      const labels = document.querySelectorAll('[data-auth-label]');
      labels.forEach(label => {
        label.textContent = state.user
          ? (currentLocale === 'en' ? `Hello, ${state.user.name} (sign out)` : `გამარჯობა, ${state.user.name} (გასვლა)`)
          : translate('შესვლა');
      });
    }

    // Mobile Menu Toggle
    function toggleMobileMenu() {
      const menu = document.getElementById('mobile-menu');
      const button = document.getElementById('mobile-menu-btn');
      const isOpen = menu.classList.contains('hidden');
      menu.classList.toggle('hidden', !isOpen);
      menu.classList.toggle('flex', isOpen);
      button.setAttribute('aria-expanded', String(isOpen));
      button.setAttribute('aria-label', translate(isOpen ? 'მენიუს დახურვა' : 'მენიუს გახსნა'));
      button.innerHTML = `<i data-lucide="${isOpen ? 'x' : 'menu'}" class="w-4 h-4"></i>`;
      lucide.createIcons();
    }

    // Scroll-Triggered Entrance Animations
    function setupScrollAnimations() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      }, { threshold: 0.12 });

      document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));
    }

    // Desktop Ambient Cursor Glow (Respects Reduced Motion)
    function setupCursorGlow() {
      const glow = document.getElementById('cursor-glow');
      if (!glow || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      window.addEventListener('mousemove', (e) => {
        glow.style.opacity = '1';
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
      }, { passive: true });
    }

    // Escape key closes open modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDestinationModal();
        closeAuthModal();
      }
    });
