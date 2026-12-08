/* FitLife — Interactive Fitness Platform Engine (script.js) */
(() => {
  const STORAGE_KEYS = {
    THEME: "fitlife_theme_v1",
    COMPLETED: "fitlife_completed_workouts_v1",
    SCHEDULE: "fitlife_schedule_v1",
    USER: "fitlife_user_profile_v1",
    CALORIES_CALC: "fitlife_calorie_calc_v1",
    WEEKLY_EXTRA: "fitlife_weekly_extra_v1"
  };

  const WORKOUTS_DATA = [
    {
      id: "w-home-1",
      title: "Uyda 20 daqiqalik full-body mashq",
      category: "home",
      categoryLabel: "Uy sharoiti",
      level: "Boshlang'ich",
      duration: 20,
      calories: 210,
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
      steps: [
        "3 daqiqa yengil qizish va bo'g'imlarni aylantirish.",
        "4 yondashuv x 15 marta o'tirib-turish (squat).",
        "3 yondashuv x 12 marta otjimaniya (push-up).",
        "3 yondashuv x 40 soniya planka holati."
      ]
    },
    {
      id: "w-home-2",
      title: "Press va qorin mushaklari uchun uy kompleksi",
      category: "home",
      categoryLabel: "Uy sharoiti",
      level: "O'rta",
      duration: 18,
      calories: 185,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80",
      steps: [
        "4 yondashuv x 20 marta klassik kranch.",
        "3 yondashuv x 30 soniya velosiped harakati.",
        "3 yondashuv x 15 marta oyoqlarni ko'tarish."
      ]
    },
    {
      id: "w-gym-1",
      title: "Shtanga bilan o'tirib-turish va oyoq kuchi",
      category: "gym",
      categoryLabel: "Zal mashqi",
      level: "O'rta",
      duration: 35,
      calories: 360,
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
      steps: [
        "Bo'sh grif bilan 2 yondashuv isinish mashqi.",
        "4 yondashuv x 10 marta ishchi og'irlikda squat.",
        "3 yondashuv x 12 marta oyoq trenajyorida press."
      ]
    },
    {
      id: "w-gym-2",
      title: "Ko'krak va yelka trenajyorlari sessiyasi",
      category: "gym",
      categoryLabel: "Zal mashqi",
      level: "O'rta",
      duration: 30,
      calories: 310,
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80",
      steps: [
        "4 yondashuv x 10 marta gorizontal skamyada jom.",
        "3 yondashuv x 12 marta gantellar bilan yelka ko'tarish.",
        "3 yondashuv x 12 marta krossoverda ko'krak tortish."
      ]
    },
    {
      id: "w-muscle-1",
      title: "Gipertrofiya: Orqa va bitseps dasturi",
      category: "muscle",
      categoryLabel: "Mushak o'stirish",
      level: "Yuqori",
      duration: 42,
      calories: 390,
      image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80",
      steps: [
        "4 yondashuv x 8–10 marta turnik yoki yuqori tortish.",
        "4 yondashuv x 10 marta shtangani engashib tortish.",
        "3 yondashuv x 12 marta Z-grif bilan bitseps."
      ]
    },
    {
      id: "w-muscle-2",
      title: "Mushak massasi: Full-body kuch bazasi",
      category: "muscle",
      categoryLabel: "Mushak o'stirish",
      level: "Yuqori",
      duration: 45,
      calories: 420,
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80",
      steps: [
        "4 yondashuv x 8 marta stanoviya tyaga (texnika nazorati bilan).",
        "3 yondashuv x 10 marta qiya skamyada gantel jomi.",
        "3 yondashuv x 12 marta triseps bloki."
      ]
    },
    {
      id: "w-cardio-1",
      title: "HIIT interval kardio (Yog' yoqish)",
      category: "cardio",
      categoryLabel: "Kardio",
      level: "O'rta",
      duration: 22,
      calories: 295,
      image: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=800&q=80",
      steps: [
        "8 raund: 30 soniya tez burpi / sakrash, 30 soniya dam olish.",
        "6 raund: 35 soniya yuqori tizza bilan yugurish, 25 soniya dam.",
        "3 daqiqa chuqur nafas bilan sovish."
      ]
    },
    {
      id: "w-cardio-2",
      title: "Yugurish yo'lakchasida chidamlilik sessiyasi",
      category: "cardio",
      categoryLabel: "Kardio",
      level: "Boshlang'ich",
      duration: 28,
      calories: 270,
      image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=800&q=80",
      steps: [
        "5 daqiqa tez yurish (5.5 km/soat).",
        "18 daqiqa barqaror tempda yugurish (8.5–10 km/soat).",
        "5 daqiqa sekinlashish va cho'zilish."
      ]
    }
  ];

  const NUTRITION_PLANS = {
    muscle: [
      {
        mealTime: "Nonushta • 08:00",
        title: "Suli yormasi, tuxum va grek yong'og'i",
        calories: 620,
        protein: "34g",
        fat: "21g",
        carbs: "72g",
        image: "https://images.unsplash.com/photo-1517673151402-aa3e4525c872?auto=format&fit=crop&w=800&q=80"
      },
      {
        mealTime: "Tushlik • 13:00",
        title: "Tovuq filesi, qo'ng'ir guruch va brokkoli",
        calories: 780,
        protein: "56g",
        fat: "16g",
        carbs: "96g",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80"
      },
      {
        mealTime: "Peshindan keyin • 16:30",
        title: "Tvorog, banan va bodom bo'laklari",
        calories: 430,
        protein: "28g",
        fat: "14g",
        carbs: "46g",
        image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80"
      },
      {
        mealTime: "Kechki ovqat • 19:30",
        title: "Losos balig'i, kartoshka pyuresi va sabzavot",
        calories: 690,
        protein: "46g",
        fat: "25g",
        carbs: "64g",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80"
      }
    ],
    weightloss: [
      {
        mealTime: "Nonushta • 08:00",
        title: "Omlet, avokado va ko'katli salat",
        calories: 390,
        protein: "26g",
        fat: "20g",
        carbs: "22g",
        image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80"
      },
      {
        mealTime: "Tushlik • 13:00",
        title: "Pishirilgan kurka go'shti va kinoa salati",
        calories: 480,
        protein: "44g",
        fat: "12g",
        carbs: "45g",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80"
      },
      {
        mealTime: "Peshindan keyin • 16:30",
        title: "Kefir va yashil olma",
        calories: 210,
        protein: "12g",
        fat: "4g",
        carbs: "28g",
        image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=800&q=80"
      },
      {
        mealTime: "Kechki ovqat • 19:00",
        title: "Bug'da pishgan oq baliq va karam-bodring",
        calories: 370,
        protein: "38g",
        fat: "9g",
        carbs: "26g",
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
      }
    ],
    balanced: [
      {
        mealTime: "Nonushta • 08:00",
        title: "Tuxumli tost, pishloq va pomidor",
        calories: 490,
        protein: "27g",
        fat: "18g",
        carbs: "52g",
        image: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=800&q=80"
      },
      {
        mealTime: "Tushlik • 13:00",
        title: "Mol go'shti, grechka va sabzavotli garnir",
        calories: 610,
        protein: "42g",
        fat: "17g",
        carbs: "68g",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
      },
      {
        mealTime: "Peshindan keyin • 16:30",
        title: "Yongoq aralashmasi va rezavor mevalar",
        calories: 310,
        protein: "11g",
        fat: "18g",
        carbs: "26g",
        image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=800&q=80"
      },
      {
        mealTime: "Kechki ovqat • 19:30",
        title: "Tovuq kotleti va bulg'or qalampiri salati",
        calories: 510,
        protein: "39g",
        fat: "15g",
        carbs: "48g",
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80"
      }
    ]
  };

  const DEFAULT_SCHEDULE = {
    Dushanba: [
      { id: "s1", time: "07:30", title: "Shtanga bilan o'tirib-turish va oyoq kuchi", type: "Zal mashqi" },
      { id: "s2", time: "18:30", title: "20 daqiqa yengil kardio va cho'zilish", type: "Kardio" }
    ],
    Seshanba: [
      { id: "s3", time: "08:00", title: "Uyda 20 daqiqalik full-body mashq", type: "Uy mashqi" }
    ],
    Chorshanba: [
      { id: "s4", time: "17:30", title: "Gipertrofiya: Orqa va bitseps dasturi", type: "Mushak dasturi" }
    ],
    Payshanba: [
      { id: "s5", time: "07:45", title: "HIIT interval kardio (Yog' yoqish)", type: "Kardio" }
    ],
    Juma: [
      { id: "s6", time: "18:00", title: "Ko'krak va yelka trenajyorlari sessiyasi", type: "Zal mashqi" }
    ],
    Shanba: [
      { id: "s7", time: "09:00", title: "Press va qorin mushaklari uchun uy kompleksi", type: "Uy mashqi" }
    ],
    Yakshanba: [
      { id: "s8", time: "10:00", title: "Faol dam olish va sayr (6 000 qadam)", type: "Kardio" }
    ]
  };

  const VIDEOS_DATA = [
    {
      id: "v1",
      category: "ZAL MASHQLARI",
      title: "Shtanga bilan o'tirib-turish (Squat) texnikasi",
      durationLabel: "06:40 • Texnika",
      timerSeconds: 45,
      desc: "Tovonni yerdan uzmasdan, belni neytral holatda saqlab chuqur o'tiring.",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1100&q=80",
      tips: [
        "Nafasni pastga tushishda oling, yuqoriga ko'tarilishda chiqaring.",
        "Tizzalar oyoq uchlari yo'nalishida harakatlansin.",
        "Har bir yondashuvda 10–12 marta aniq amplitudada bajaring."
      ]
    },
    {
      id: "v2",
      category: "UY SHAROITIDA",
      title: "Planka va kor mushaklarini mustahkamlash",
      durationLabel: "05:15 • Uy mashqi",
      timerSeconds: 40,
      desc: "Tana bir chiziqda tursin, bel pastga tushib ketmasin va qorin mushaklarini tarang tuting.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1100&q=80",
      tips: [
        "Tirsaklar yelka ostida joylashgan bo'lsin.",
        "Bo'yinni ortiqcha zo'riqtirmang, nigoh pastga qaratilsin.",
        "3–4 yondashuv davomida barqaror nafas oling."
      ]
    },
    {
      id: "v3",
      category: "KARDIO MASHQLARI",
      title: "Interval sakrash va tezlikni oshirish",
      durationLabel: "07:20 • Kardio",
      timerSeconds: 30,
      desc: "Yuqori intensivlikdagi qisqa interval bilan yurak-qon tomir chidamliligini oshiring.",
      image: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1100&q=80",
      tips: [
        "Oyoq uchida yumshoq qo'ning, zarbani kamaytiring.",
        "Qo'llar harakati bilan ritmni ushlab turing.",
        "Interval oralig'ida 20–30 soniya tiklanishga vaqt bering."
      ]
    },
    {
      id: "v4",
      category: "MUSHAK O'STIRISH",
      title: "Gantel bilan yelka va orqa nazorati",
      durationLabel: "08:05 • Mushak",
      timerSeconds: 45,
      desc: "Inersiyasiz, sekin va nazoratli harakat bilan mushak tolasiga maksimal yuklama bering.",
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1100&q=80",
      tips: [
        "Ko'tarishda 1.5 soniya, tushirishda 2.5 soniya nazorat qiling.",
        "Yelkalarni quloqqa tortib yubormang.",
        "Og'irlikni texnika buzilmaydigan darajada tanlang."
      ]
    }
  ];

  // State
  let state = {
    theme: localStorage.getItem(STORAGE_KEYS.THEME) || "dark",
    category: "all",
    level: "all",
    search: "",
    nutritionGoal: "muscle",
    selectedDay: "Dushanba",
    activeVideoId: VIDEOS_DATA[0].id,
    completedIds: JSON.parse(localStorage.getItem(STORAGE_KEYS.COMPLETED) || '["w-home-1"]'),
    schedule: JSON.parse(localStorage.getItem(STORAGE_KEYS.SCHEDULE) || "null") || structuredClone(DEFAULT_SCHEDULE),
    user: JSON.parse(localStorage.getItem(STORAGE_KEYS.USER) || "null") || {
      name: "Azizbek Karimov",
      email: "azizbek@fitlife.uz",
      goal: "Mushak o'stirish",
      weight: 72,
      targetWeight: 76,
      note: "Har kuni kamida 30 daqiqa mashq qilaman!"
    },
    calorieCalc: JSON.parse(localStorage.getItem(STORAGE_KEYS.CALORIES_CALC) || "null") || {
      calories: 2650,
      protein: 165,
      fat: 72,
      carbs: 310
    },
    weeklyExtra: JSON.parse(localStorage.getItem(STORAGE_KEYS.WEEKLY_EXTRA) || "null") || {
      Dushanba: 420,
      Seshanba: 260,
      Chorshanba: 390,
      Payshanba: 310,
      Juma: 350,
      Shanba: 240,
      Yakshanba: 160
    }
  };

  let timerInterval = null;
  let remainingSeconds = VIDEOS_DATA[0].timerSeconds;

  // Helpers
  function saveState() {
    localStorage.setItem(STORAGE_KEYS.THEME, state.theme);
    localStorage.setItem(STORAGE_KEYS.COMPLETED, JSON.stringify(state.completedIds));
    localStorage.setItem(STORAGE_KEYS.SCHEDULE, JSON.stringify(state.schedule));
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(state.user));
    localStorage.setItem(STORAGE_KEYS.CALORIES_CALC, JSON.stringify(state.calorieCalc));
    localStorage.setItem(STORAGE_KEYS.WEEKLY_EXTRA, JSON.stringify(state.weeklyExtra));
  }

  function showToast(message) {
    const container = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = "toast-item";
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3000);
  }

  function applyImageFallbacks() {
    document.querySelectorAll("img").forEach((img) => {
      img.addEventListener("error", () => {
        if (!img.dataset.fallbackApplied) {
          img.dataset.fallbackApplied = "1";
          img.src = "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80";
        }
      });
    });
  }

  // Theme (13)
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const sunIcon = document.getElementById("sunIcon");
    const moonIcon = document.getElementById("moonIcon");
    if (state.theme === "dark") {
      sunIcon.classList.remove("hidden");
      moonIcon.classList.add("hidden");
    } else {
      sunIcon.classList.add("hidden");
      moonIcon.classList.remove("hidden");
    }
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
    saveState();
    showToast(state.theme === "dark" ? "Dark mode yoqildi" : "Light mode yoqildi");
  }

  // Workouts (1-5 & 11)
  function toggleWorkoutCompleted(workoutId) {
    const workout = WORKOUTS_DATA.find((w) => w.id === workoutId);
    if (!workout) return;

    const idx = state.completedIds.indexOf(workoutId);
    if (idx > -1) {
      state.completedIds.splice(idx, 1);
      state.weeklyExtra[state.selectedDay] = Math.max(0, (state.weeklyExtra[state.selectedDay] || 0) - workout.calories);
      showToast(`"${workout.title}" bajarilganlardan olib tashlandi`);
    } else {
      state.completedIds.push(workoutId);
      state.weeklyExtra[state.selectedDay] = (state.weeklyExtra[state.selectedDay] || 0) + workout.calories;
      showToast(`Barakalla! "${workout.title}" bajarildi (+${workout.calories} kkal)`);
    }

    saveState();
    renderWorkouts();
    renderProgressAndStats();
  }

  function openWorkoutDetail(workoutId) {
    const w = WORKOUTS_DATA.find((item) => item.id === workoutId);
    if (!w) return;
    const isDone = state.completedIds.includes(w.id);
    const modal = document.getElementById("workoutDetailModal");
    const body = document.getElementById("workoutDetailBody");
    document.getElementById("detailModalTitle").textContent = w.title;

    body.innerHTML = `
      <img src="${w.image}" alt="${w.title}" class="detail-img" />
      <div class="workout-meta">
        <span><strong>Yo'nalish:</strong> ${w.categoryLabel}</span>
        <span><strong>Daraja:</strong> ${w.level}</span>
        <span><strong>Davomiyligi:</strong> ${w.duration} daq</span>
        <span><strong>Energiya:</strong> ~${w.calories} kkal</span>
      </div>
      <ol class="detail-steps">
        ${w.steps.map((s) => `<li>${s}</li>`).join("")}
      </ol>
      <button type="button" class="btn ${isDone ? "btn-success-soft" : "btn-primary"} btn-block" id="detailToggleCompleteBtn">
        ${isDone ? "✓ Bajarilgan deb belgilangan (Bekor qilish)" : "Mashqni bajarilgan deb belgilash"}
      </button>
    `;

    document.getElementById("detailToggleCompleteBtn").addEventListener("click", () => {
      toggleWorkoutCompleted(w.id);
      closeModal("workoutDetailModal");
    });

    openModal("workoutDetailModal");
  }

  function renderWorkouts() {
    const grid = document.getElementById("workoutsGrid");
    const filtered = WORKOUTS_DATA.filter((w) => {
      const catMatch = state.category === "all" || w.category === state.category;
      const lvlMatch = state.level === "all" || w.level === state.level;
      const searchMatch =
        !state.search.trim() ||
        w.title.toLowerCase().includes(state.search.trim().toLowerCase()) ||
        w.categoryLabel.toLowerCase().includes(state.search.trim().toLowerCase());
      return catMatch && lvlMatch && searchMatch;
    });

    if (!filtered.length) {
      grid.innerHTML = `<p class="muted-text">Tanlangan filtr bo'yicha mashq topilmadi.</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map((w) => {
        const done = state.completedIds.includes(w.id);
        return `
          <article class="workout-card ${done ? "completed-card" : ""}">
            <div class="workout-thumb-wrap">
              <img src="${w.image}" alt="${w.title}" class="workout-thumb" />
              <span class="workout-cat-badge">${w.categoryLabel}</span>
              ${done ? `<span class="completed-badge">✓ Bajarildi</span>` : ""}
            </div>
            <div class="workout-body">
              <h3 class="workout-title">${w.title}</h3>
              <div class="workout-meta">
                <span>${w.level}</span>
                <span>${w.duration} daq • ${w.calories} kkal</span>
              </div>
            </div>
            <div class="workout-card-actions">
              <button
                type="button"
                class="btn btn-sm ${done ? "btn-success-soft" : "btn-primary"} mark-done-btn"
                data-workout-id="${w.id}"
              >
                ${done ? "✓ Bajarilgan" : "Bajarildi"}
              </button>
              <button type="button" class="btn btn-sm btn-secondary detail-btn" data-workout-id="${w.id}">
                Batafsil
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll(".mark-done-btn").forEach((btn) => {
      btn.addEventListener("click", () => toggleWorkoutCompleted(btn.dataset.workoutId));
    });
    grid.querySelectorAll(".detail-btn").forEach((btn) => {
      btn.addEventListener("click", () => openWorkoutDetail(btn.dataset.workoutId));
    });
    applyImageFallbacks();
  }

  // Nutrition (6)
  function renderNutrition() {
    const mealsGrid = document.getElementById("mealsGrid");
    const meals = NUTRITION_PLANS[state.nutritionGoal] || NUTRITION_PLANS.muscle;
    mealsGrid.innerHTML = meals
      .map(
        (m) => `
        <article class="meal-card">
          <img src="${m.image}" alt="${m.title}" class="meal-img" />
          <div class="meal-content">
            <span class="meal-time">${m.mealTime}</span>
            <h4>${m.title}</h4>
            <div class="meal-macros">
              <span><strong>${m.calories}</strong> kkal</span>
              <span>Oqsil: <strong>${m.protein}</strong></span>
              <span>Yog': <strong>${m.fat}</strong></span>
              <span>Uglevod: <strong>${m.carbs}</strong></span>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    document.getElementById("resultCaloriesVal").textContent = `${state.calorieCalc.calories.toLocaleString("uz-UZ")}`;
    document.getElementById("resultProteinVal").textContent = `${state.calorieCalc.protein}g`;
    document.getElementById("resultFatVal").textContent = `${state.calorieCalc.fat}g`;
    document.getElementById("resultCarbsVal").textContent = `${state.calorieCalc.carbs}g`;
    applyImageFallbacks();
  }

  // Schedule (7)
  function renderSchedule() {
    const listEl = document.getElementById("scheduleItemsList");
    const dayTitle = document.getElementById("activeScheduleDayTitle");
    const summaryEl = document.getElementById("scheduleDaySummary");
    const items = state.schedule[state.selectedDay] || [];

    dayTitle.textContent = `${state.selectedDay} mashg'ulotlari`;
    summaryEl.textContent = `${items.length} ta reja`;

    if (!items.length) {
      listEl.innerHTML = `<p class="muted-text">Bu kunga hali mashg'ulot rejalashtirilmagan.</p>`;
      return;
    }

    listEl.innerHTML = items
      .sort((a, b) => a.time.localeCompare(b.time))
      .map(
        (item) => `
        <div class="schedule-item">
          <span class="schedule-time-pill">${item.time}</span>
          <div class="schedule-item-main">
            <h4>${item.title}</h4>
            <span class="muted-text">${item.type}</span>
          </div>
          <div class="schedule-item-actions">
            <button type="button" class="btn btn-sm btn-secondary sched-done-btn" data-title="${item.title}">
              Bajarildi
            </button>
            <button type="button" class="btn-danger-soft sched-del-btn" data-id="${item.id}">
              O'chirish
            </button>
          </div>
        </div>
      `
      )
      .join("");

    listEl.querySelectorAll(".sched-done-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.weeklyExtra[state.selectedDay] = (state.weeklyExtra[state.selectedDay] || 0) + 180;
        saveState();
        renderProgressAndStats();
        showToast(`"${btn.dataset.title}" bajarildi (+180 kkal)`);
      });
    });

    listEl.querySelectorAll(".sched-del-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.schedule[state.selectedDay] = (state.schedule[state.selectedDay] || []).filter(
          (s) => s.id !== btn.dataset.id
        );
        saveState();
        renderSchedule();
        showToast("Reja jadvaldan o'chirildi");
      });
    });
  }

  // Videos & Practice Timer (8)
  function formatTimer(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function stopPracticeTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    document.getElementById("timerBtnLabel").textContent = `Taymerni boshlash (${remainingSeconds}s)`;
  }

  function selectVideo(videoId) {
    const vid = VIDEOS_DATA.find((v) => v.id === videoId) || VIDEOS_DATA[0];
    state.activeVideoId = vid.id;
    stopPracticeTimer();
    remainingSeconds = vid.timerSeconds;

    document.getElementById("activeVideoPoster").src = vid.image;
    document.getElementById("activeVideoCategory").textContent = vid.category;
    document.getElementById("activeVideoTitle").textContent = vid.title;
    document.getElementById("activeVideoDesc").textContent = vid.desc;
    document.getElementById("practiceTimerDisplay").textContent = formatTimer(remainingSeconds);
    document.getElementById("timerBtnLabel").textContent = `Taymerni boshlash (${remainingSeconds}s)`;
    document.getElementById("activeVideoTipsList").innerHTML = vid.tips.map((t) => `<li>${t}</li>`).join("");

    renderVideoPlaylist();
  }

  function renderVideoPlaylist() {
    const playlist = document.getElementById("videoPlaylist");
    playlist.innerHTML = VIDEOS_DATA.map(
      (v) => `
      <button type="button" class="video-queue-item ${v.id === state.activeVideoId ? "active" : ""}" data-video-id="${v.id}">
        <img src="${v.image}" alt="${v.title}" class="video-queue-thumb" />
        <div>
          <h4>${v.title}</h4>
          <span>${v.durationLabel}</span>
        </div>
      </button>
    `
    ).join("");

    playlist.querySelectorAll(".video-queue-item").forEach((btn) => {
      btn.addEventListener("click", () => selectVideo(btn.dataset.videoId));
    });
    applyImageFallbacks();
  }

  // Progress & Statistics (11 & 12)
  function renderProgressAndStats() {
    const completedWorkouts = WORKOUTS_DATA.filter((w) => state.completedIds.includes(w.id));
    const completedCount = completedWorkouts.length;
    const totalCount = WORKOUTS_DATA.length;
    const percent = Math.round((completedCount / totalCount) * 100);

    const workoutCalories = completedWorkouts.reduce((sum, w) => sum + w.calories, 0);
    const totalMinutes = completedWorkouts.reduce((sum, w) => sum + w.duration, 0);
    const weeklyGoalPct = Math.min(100, Math.round((totalMinutes / 180) * 100));

    document.getElementById("heroCompletedCount").textContent = `${completedCount}`;
    document.getElementById("heroCaloriesCount").textContent = `${workoutCalories.toLocaleString("uz-UZ")} kkal`;
    document.getElementById("heroStreakCount").textContent = `${Math.max(1, completedCount + 2)} kun`;
    document.getElementById("heroGoalBar").style.width = `${percent}%`;
    document.getElementById("heroGoalText").textContent = `${percent}% bajarildi`;

    document.getElementById("statCompletedTotal").textContent = `${completedCount} / ${totalCount}`;
    document.getElementById("statCompletionPercent").textContent = `${percent}% dastur yakunlandi`;
    document.getElementById("statTotalCalories").textContent = `${workoutCalories.toLocaleString("uz-UZ")} kkal`;
    document.getElementById("statTotalMinutes").textContent = `${totalMinutes} daq`;
    document.getElementById("statWeeklyGoal").textContent = `${weeklyGoalPct}%`;
    document.getElementById("statWeeklyBar").style.width = `${weeklyGoalPct}%`;
    document.getElementById("completedCountBadge").textContent = `${completedCount} ta`;

    // Completed list
    const logEl = document.getElementById("completedWorkoutsList");
    if (!completedWorkouts.length) {
      logEl.innerHTML = `<p class="muted-text">Hali bajarilgan mashqlar yo'q. Istalgan mashq kartasida "Bajarildi" tugmasini bosing.</p>`;
    } else {
      logEl.innerHTML = completedWorkouts
        .map(
          (w) => `
          <div class="completed-row">
            <div>
              <strong>${w.title}</strong>
              <div class="muted-text">${w.categoryLabel} • ${w.duration} daq</div>
            </div>
            <span class="kpi-trend positive">+${w.calories} kkal</span>
          </div>
        `
        )
        .join("");
    }

    // Weekly Bar Chart
    const days = Object.keys(state.weeklyExtra);
    const values = days.map((d) => state.weeklyExtra[d] || 0);
    const maxVal = Math.max(100, ...values);
    const peakIndex = values.indexOf(Math.max(...values));
    document.getElementById("chartPeakLabel").textContent = `Eng faol: ${days[peakIndex].slice(0, 4)}`;

    const chartEl = document.getElementById("weeklyBarChart");
    chartEl.innerHTML = days
      .map((day, i) => {
        const val = values[i];
        const heightPct = Math.max(8, Math.round((val / maxVal) * 100));
        return `
          <div class="bar-col">
            <span class="bar-val">${val}</span>
            <div class="bar-track">
              <div class="bar-fill" style="height: ${heightPct}%;"></div>
            </div>
            <span class="bar-day">${day.slice(0, 3)}</span>
          </div>
        `;
      })
      .join("");
  }

  // Personal Cabinet & Auth (9 & 10)
  function renderCabinet() {
    const u = state.user;
    const initials = (u.name || "FL")
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");

    document.getElementById("cabinetAvatar").textContent = initials || "FL";
    document.getElementById("cabinetUserName").textContent = u.name;
    document.getElementById("cabinetUserEmail").textContent = u.email;
    document.getElementById("cabinetUserGoal").textContent = `Maqsad: ${u.goal}`;
    document.getElementById("cabinetWeightVal").textContent = `${u.weight} kg`;
    document.getElementById("cabinetTargetWeightVal").textContent = `${u.targetWeight} kg`;
    document.getElementById("cabinetCalorieTarget").textContent = `${state.calorieCalc.calories.toLocaleString("uz-UZ")} kkal`;

    document.getElementById("cabinetGoalSelect").value = u.goal;
    document.getElementById("cabinetTargetWeightInput").value = u.targetWeight;
    document.getElementById("cabinetNoteInput").value = u.note || "";
    document.getElementById("cabinetQuoteDisplay").textContent = `"${u.note || "Intizom — vaqtinchalik ilhomdan kuchliroq."}"`;
    document.getElementById("heroActiveUserBanner").textContent = `${u.name} • ${u.goal}`;
  }

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    }
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }
  }

  function switchAuthTab(mode) {
    const regForm = document.getElementById("registerForm");
    const loginForm = document.getElementById("loginForm");
    const tabReg = document.getElementById("tabRegister");
    const tabLogin = document.getElementById("tabLogin");
    const title = document.getElementById("authModalTitle");

    if (mode === "login") {
      regForm.classList.add("hidden");
      loginForm.classList.remove("hidden");
      tabReg.classList.remove("active");
      tabLogin.classList.add("active");
      title.textContent = "Shaxsiy kabinetga kirish";
    } else {
      loginForm.classList.add("hidden");
      regForm.classList.remove("hidden");
      tabLogin.classList.remove("active");
      tabReg.classList.add("active");
      title.textContent = "Ro'yxatdan o'tish";
    }
  }

  function bindEvents() {
    // Theme toggle
    document.getElementById("themeToggleBtn").addEventListener("click", toggleTheme);

    // Mobile drawer
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const mobileDrawer = document.getElementById("mobileDrawer");
    mobileBtn.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(isOpen));
    });
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Auth buttons
    document.getElementById("openRegisterBtn").addEventListener("click", () => {
      switchAuthTab("register");
      openModal("authModal");
    });
    document.getElementById("openLoginBtn").addEventListener("click", () => {
      switchAuthTab("login");
      openModal("authModal");
    });
    document.getElementById("heroRegisterBtn").addEventListener("click", () => {
      switchAuthTab("register");
      openModal("authModal");
    });
    document.getElementById("mobileRegisterBtn").addEventListener("click", () => {
      mobileDrawer.classList.remove("open");
      switchAuthTab("register");
      openModal("authModal");
    });
    document.getElementById("mobileLoginBtn").addEventListener("click", () => {
      mobileDrawer.classList.remove("open");
      switchAuthTab("login");
      openModal("authModal");
    });
    document.getElementById("cabinetEditProfileBtn").addEventListener("click", () => {
      switchAuthTab("register");
      openModal("authModal");
    });
    document.getElementById("cabinetLogoutBtn").addEventListener("click", () => {
      showToast("Profil sessiyasi yangilandi");
    });

    document.getElementById("tabRegister").addEventListener("click", () => switchAuthTab("register"));
    document.getElementById("tabLogin").addEventListener("click", () => switchAuthTab("login"));
    document.getElementById("closeAuthModalBtn").addEventListener("click", () => closeModal("authModal"));

    document.getElementById("registerForm").addEventListener("submit", (e) => {
      e.preventDefault();
      state.user = {
        name: document.getElementById("regName").value.trim(),
        email: document.getElementById("regEmail").value.trim(),
        goal: document.getElementById("regGoal").value,
        weight: Number(document.getElementById("regWeight").value) || 65,
        targetWeight: Number(document.getElementById("regTargetWeight").value) || 60,
        note: state.user.note
      };
      saveState();
      renderCabinet();
      closeModal("authModal");
      e.target.reset();
      showToast(`Xush kelibsiz, ${state.user.name}! Ro'yxatdan o'tish muvaffaqiyatli yakunlandi.`);
    });

    document.getElementById("loginForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim();
      const derivedName = email.split("@")[0].replace(/[._-]/g, " ");
      state.user.email = email;
      if (derivedName) {
        state.user.name = derivedName.charAt(0).toUpperCase() + derivedName.slice(1);
      }
      saveState();
      renderCabinet();
      closeModal("authModal");
      e.target.reset();
      showToast(`Shaxsiy kabinetga kirdingiz: ${state.user.email}`);
    });

    // Workout filters
    document.querySelectorAll("#workoutCategoryTabs .filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll("#workoutCategoryTabs .filter-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        state.category = tab.dataset.category;
        renderWorkouts();
      });
    });

    document.getElementById("levelFilterSelect").addEventListener("change", (e) => {
      state.level = e.target.value;
      renderWorkouts();
    });

    document.getElementById("workoutSearchInput").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderWorkouts();
    });

    document.getElementById("resetCompletedBtn").addEventListener("click", () => {
      state.completedIds = [];
      saveState();
      renderWorkouts();
      renderProgressAndStats();
      showToast("Bajarilgan mashqlar ro'yxati tozalandi");
    });

    // Nutrition goal tabs & calorie calculator
    document.querySelectorAll("#nutritionGoalTabs .goal-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll("#nutritionGoalTabs .goal-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        state.nutritionGoal = pill.dataset.goal;
        renderNutrition();
      });
    });

    document.getElementById("calorieCalcForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const weight = Number(document.getElementById("calcWeight").value) || 70;
      const height = Number(document.getElementById("calcHeight").value) || 175;
      const age = Number(document.getElementById("calcAge").value) || 25;
      const mult = Number(document.getElementById("calcActivity").value) || 1.55;

      const bmr = 10 * weight + 6.25 * height - 5 * age + 5;
      let tdee = Math.round(bmr * mult);
      if (state.nutritionGoal === "muscle") tdee += 250;
      if (state.nutritionGoal === "weightloss") tdee -= 350;

      const protein = Math.round(weight * 2.1);
      const fat = Math.round((tdee * 0.25) / 9);
      const carbs = Math.max(60, Math.round((tdee - protein * 4 - fat * 9) / 4));

      state.calorieCalc = { calories: tdee, protein, fat, carbs };
      state.user.weight = weight;
      saveState();
      renderNutrition();
      renderCabinet();
      showToast(`Kunlik norma hisoblandi: ${tdee} kkal`);
    });

    // Schedule days & modal
    document.querySelectorAll("#daySelectorStrip .day-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("#daySelectorStrip .day-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        state.selectedDay = chip.dataset.day;
        renderSchedule();
      });
    });

    document.getElementById("openAddScheduleBtn").addEventListener("click", () => {
      document.getElementById("schedDaySelect").value = state.selectedDay;
      openModal("scheduleModal");
    });
    document.getElementById("closeScheduleModalBtn").addEventListener("click", () => closeModal("scheduleModal"));

    document.getElementById("addScheduleForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const day = document.getElementById("schedDaySelect").value;
      const time = document.getElementById("schedTimeInput").value;
      const title = document.getElementById("schedTitleInput").value.trim();
      const type = document.getElementById("schedTypeSelect").value;

      if (!title) return;
      if (!state.schedule[day]) state.schedule[day] = [];
      state.schedule[day].push({
        id: `s-${Date.now()}`,
        time,
        title,
        type
      });

      state.selectedDay = day;
      document.querySelectorAll("#daySelectorStrip .day-chip").forEach((c) => {
        c.classList.toggle("active", c.dataset.day === day);
      });

      saveState();
      renderSchedule();
      closeModal("scheduleModal");
      e.target.reset();
      showToast(`"${title}" ${day} kuniga qo'shildi`);
    });

    // Video practice timer
    document.getElementById("togglePracticeTimerBtn").addEventListener("click", () => {
      if (timerInterval) {
        stopPracticeTimer();
        return;
      }
      document.getElementById("timerBtnLabel").textContent = "To'xtatish (Pause)";
      timerInterval = setInterval(() => {
        remainingSeconds -= 1;
        document.getElementById("practiceTimerDisplay").textContent = formatTimer(Math.max(0, remainingSeconds));
        if (remainingSeconds <= 0) {
          stopPracticeTimer();
          const currentVid = VIDEOS_DATA.find((v) => v.id === state.activeVideoId) || VIDEOS_DATA[0];
          remainingSeconds = currentVid.timerSeconds;
          document.getElementById("practiceTimerDisplay").textContent = formatTimer(remainingSeconds);
          state.weeklyExtra[state.selectedDay] = (state.weeklyExtra[state.selectedDay] || 0) + 120;
          saveState();
          renderProgressAndStats();
          showToast("Mashq raundi yakunlandi! +120 kkal qo'shildi");
        }
      }, 1000);
    });

    document.getElementById("completeActiveVideoBtn").addEventListener("click", () => {
      state.weeklyExtra[state.selectedDay] = (state.weeklyExtra[state.selectedDay] || 0) + 150;
      saveState();
      renderProgressAndStats();
      showToast("Video mashg'uloti bajarildi (+150 kkal)");
    });

    // Quick log & Cabinet form
    document.getElementById("logQuickSessionBtn").addEventListener("click", () => {
      state.weeklyExtra[state.selectedDay] = (state.weeklyExtra[state.selectedDay] || 0) + 150;
      saveState();
      renderProgressAndStats();
      showToast(`${state.selectedDay} kuniga +150 kkal faollik qo'shildi`);
    });

    document.getElementById("cabinetGoalForm").addEventListener("submit", (e) => {
      e.preventDefault();
      state.user.goal = document.getElementById("cabinetGoalSelect").value;
      state.user.targetWeight = Number(document.getElementById("cabinetTargetWeightInput").value) || state.user.targetWeight;
      state.user.note = document.getElementById("cabinetNoteInput").value.trim() || "Har kuni kamida 30 daqiqa mashq qilaman!";
      saveState();
      renderCabinet();
      showToast("Shaxsiy kabinet sozlamalari saqlandi");
    });

    // Detail modal close & backdrop click
    document.getElementById("closeDetailModalBtn").addEventListener("click", () => closeModal("workoutDetailModal"));
    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) {
          closeModal(backdrop.id);
        }
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop.open").forEach((m) => closeModal(m.id));
      }
    });
  }

  function init() {
    applyTheme();
    bindEvents();
    renderWorkouts();
    renderNutrition();
    renderSchedule();
    selectVideo(state.activeVideoId);
    renderProgressAndStats();
    renderCabinet();
    applyImageFallbacks();
  }

  document.addEventListener("DOMContentLoaded", init);
})();