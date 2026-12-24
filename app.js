/* ============================================================================
   PORTFOLIO DATA & INTERACTIVE ENGINE — ALMIR ZAGIROV
   ============================================================================ */

const PROJECTS = [
  {
    id: "shurale",
    title: "Шурале. «Подарок» — Новогодняя сказка для эфира",
    shortTitle: "Шурале. «Подарок»",
    category: ["tv", "previs"],
    client: "Телеканал ТНВ · Эфир 4K",
    year: "Декабрь 2026",
    specs: "4K · 24 FPS · 00:43",
    badge: "3D → AI · 4K",
    hasPrevis: true,
    poster: "assets/posters/hero_shurale.jpg",
    video: "assets/video/shurale_final.mp4",
    previsVideo: "assets/video/shurale_previs.mp4",
    summary: "Игровое кино-фэнтези для новогоднего эфира ТНВ (русская и татарская версии). Жёсткий контроль геометрии кадра через 3D-превиз в Blender и turnaround-листы персонажей.",
    task: "Создать фотореалистичную 43-секундную игровую межпрограммку для телеэфира с узнаваемым мифическим персонажем (Шурале в костюме Деда Мороза и без маскировки), сохранив лицо, рог, фактуру коры и пальцы-ветки на всех планах.",
    pipeline: [
      "Разработка 16:9 turnaround-листов персонажей и референсов деталей (рука-ветка + конфета, локации зала и коридора в 11K).",
      "Сборка 3D-блокаута и точных пролётов камеры по всем блокам в Blender 5.2 (полный 3D-аниматик).",
      "Генерация игровых шотов в Seedance / Kling 4 по превизам и стартовым кадрам с контролем мимики и света.",
      "Финальный монтаж, цветокоррекция, звук и 4K-мастеринг в Adobe Premiere Pro / After Effects / Topaz."
    ],
    tools: ["Blender 3D Previs", "Seedance", "Kling 4", "Midjourney", "Premiere Pro", "After Effects", "Topaz 4K"],
    gallery: [
      { src: "assets/gallery/shurale_sheet.jpg", caption: "Канонический turnaround-лист Шурале (16:9)" },
      { src: "assets/gallery/shurale_moroz.jpg", caption: "Шурале в шубе Деда Мороза — сохранение лица и деталей" },
      { src: "assets/gallery/shurale_hand_detail.jpg", caption: "Реф-кадр крупного плана: деревянная кисть и конфета" }
    ]
  },
  {
    id: "suanasy",
    title: "Су Анасы — Мифическая новогодняя межпрограммка",
    shortTitle: "Су Анасы",
    category: ["tv", "previs"],
    client: "Телеканал ТНВ · Эфир 4K",
    year: "Декабрь 2026",
    specs: "4K · 24 FPS · 00:43",
    badge: "3D → AI · 4K",
    hasPrevis: true,
    poster: "assets/posters/hero_suanasy.jpg",
    video: "assets/video/suanasy_final.mp4",
    previsVideo: "assets/video/suanasy_previs.mp4",
    summary: "Единая киновселенная с «Шурале»: зимнее озеро, магическое обледенение с золотым татарским орнаментом и дрон-пролёты, поставленные в Blender.",
    task: "Построить сложную VFX-сцену трансформации локации (обледенение воды с золотым светящимся узором) и сохранить единый облик героини от крупного плана до общего пролёта камеры.",
    pipeline: [
      "Концепт-арт состояний локации «До / После» и стартовых/финальных ключевых кадров обледенения.",
      "Полный 34-секундный 3D-превиз в Blender для синхронизации траекторий камеры и ритма.",
      "I2V/V2V генерация в Seedance + Kling с опорой на ключевые кадры и последующим 4K-апскейлом.",
      "Сборка двуязычных эфирных мастеров (RU / TAT) со звуком и титрами."
    ],
    tools: ["Blender 3D Previs", "Seedance", "Kling", "Midjourney", "Premiere Pro", "After Effects"],
    gallery: [
      { src: "assets/gallery/suanasy_sheet.jpg", caption: "Turnaround-лист персонажа Су Анасы" },
      { src: "assets/gallery/suanasy_loc_before.jpg", caption: "Ключевой кадр локации — До трансформации" },
      { src: "assets/gallery/suanasy_loc_after.jpg", caption: "Ключевой кадр локации — После магии" },
      { src: "assets/gallery/suanasy_ice_after.jpg", caption: "Финальный кадр золотого узора на льду" }
    ]
  },
  {
    id: "tnv-meteo",
    title: "ТНВ Метео — Процедурная 3D-заставка + автоскрипт AE",
    shortTitle: "ТНВ Метео 3D & AE",
    category: ["tv", "automation"],
    client: "Телеканал ТНВ · Эфирная графика",
    year: "Декабрь 2026",
    specs: "1080p · 25 FPS · bpy + JSX",
    badge: "BLENDER BPY",
    hasPrevis: false,
    poster: "assets/posters/tnv_meteo_3d.jpg",
    video: "assets/video/tnv_meteo_3d.mp4",
    summary: "Новогодняя 3D-заставка, полностью собранная процедурным скриптом на Blender Python (bpy / EEVEE), плюс автоматизация ежедневных выпусков погоды в After Effects.",
    task: "Обновить эфирное оформление «ТНВ Метео» к Новому году и автоматизировать рутинную сборку ежедневных двуязычных плашек прогноза погоды (русский + татарский).",
    pipeline: [
      "Написание Python-скрипта `build_scene.py` под Blender 5.2 EEVEE: процедурные ленты с татарским орнаментом, контур карты Татарстана из JSON, огни, снег и анимация камеры ровно на 212 кадров (8.48 с, 25 fps).",
      "Автоматическая сборка трёх эфирных мастеров (`assemble_masters.py`: чистая, с динамической датой, аутро) через Pillow + FFmpeg.",
      "Скрипт `Yandex Weather.jsx` (ExtendScript для After Effects): парсинг прогноза, перевод на татарский и автоматическая подстановка иконок и температур в композиции."
    ],
    tools: ["Blender Python (bpy)", "EEVEE", "After Effects ExtendScript (.jsx)", "Python", "FFmpeg"],
    gallery: []
  },
  {
    id: "mothersday",
    title: "День Матери — Возрастная консистентность персонажей",
    shortTitle: "День Матери",
    category: ["vertical", "previs"],
    client: "Телеканал ТНВ · Соцсети и эфир",
    year: "Ноябрь 2026",
    specs: "9:16 · 24 FPS · 00:50",
    badge: "9:16 · 3D → AI",
    hasPrevis: true,
    poster: "assets/posters/md_34.jpg",
    posterPos: "center 22%",
    video: "assets/video/mothersday_final.mp4",
    previsVideo: "assets/video/mothersday_previs.mp4",
    summary: "Трогательный вертикальный ролик, где герои взрослеют сквозь годы (мальчик 7 → 14 → 25 лет, мама 30 → 52 года) при сохранении полной узнаваемости лиц.",
    task: "Провести зрителя через три эпохи жизни одной семьи без потери портретного сходства, с естественной актёрской игрой и мягкой 35mm-картинкой.",
    pipeline: [
      "Проектирование возрастных референс-листов для каждого этапа (7–8 лет, 14 лет, 25 лет; мама 30 и 52 года) и 180° разворотов комнаты.",
      "Сборка 3D-превиза движения камеры в двери/квартире.",
      "Последовательная генерация сцен, цветокоррекция и звуковой дизайн."
    ],
    tools: ["Midjourney", "Kling / Dreamina", "Blender Previs", "Premiere Pro", "After Effects"],
    gallery: [
      { src: "assets/gallery/mom_30.jpg", caption: "Реф-лист: мама (30 лет, сцены 1–2)" },
      { src: "assets/gallery/mom_52.jpg", caption: "Реф-лист: повзрослевшая мама (52 года)" },
      { src: "assets/gallery/son_7.jpg", caption: "Реф-лист: мальчик (7–8 лет)" },
      { src: "assets/gallery/son_25.jpg", caption: "Реф-лист: взрослый сын (25 лет)" }
    ]
  },
  {
    id: "shaymiev-logo",
    title: "2027 — Год М. Ш. Шаймиева: 4K-айдентика и 35mm-ролик",
    shortTitle: "Год Шаймиева 2027 (4K)",
    category: ["tv"],
    client: "Телеканал ТНВ · Спецпроект 4K",
    year: "Декабрь 2026",
    specs: "4K · 30 FPS · 00:33 + 00:08",
    badge: "4K · 35MM",
    hasPrevis: true,
    previsLabel: "4K Лого-заставка (Тёмное золото)",
    finalLabel: "Исторический ролик (35mm AI + хроника)",
    poster: "assets/posters/shaymiev_logo.jpg",
    video: "assets/video/shaymiev_film.mp4",
    previsVideo: "assets/video/shaymiev_logo.mp4",
    summary: "Смешение исторической телехроники с 35mm live-action AI-реконструкциями и премиальной 4K золотой лого-заставкой в духе студийного интро.",
    task: "Органично соединить архивные кадры с современными кинематографическими AI-вставками и закрыть ролик статусной золотой 4K-заставкой на двух языках.",
    pipeline: [
      "Генерация исторических 35mm-сцен в Dreamina с точной стилизацией под реальную киноплёнку.",
      "Анимация и сборка 4K лого-заставки «Тёмное золото» с отражениями и частицами.",
      "Сведение звука, эхо-акценты и 4K-мастеринг."
    ],
    tools: ["Dreamina", "After Effects", "Premiere Pro", "Topaz 4K", "Audition"],
    gallery: []
  },
  {
    id: "kazan-ny-block",
    title: "Новогодние эфирные блоки Казани (4K 60fps)",
    shortTitle: "Новогодние блоки 4K",
    category: ["tv"],
    client: "Телеканал ТНВ · Межпрограммные блоки",
    year: "Декабрь 2026",
    specs: "4K · 60 FPS · 00:15",
    badge: "4K · 60 FPS",
    hasPrevis: false,
    poster: "assets/posters/kazan_ny_block.jpg",
    video: "assets/video/kazan_ny_block.mp4",
    summary: "Миниатюрный парящий зимний остров со знаковыми объектами Казани (Кул-Шариф, Чаша, Дворец земледельцев, театр Камала), выведенный в 4K 60fps через локальный AI-апскейл и RIFE.",
    task: "Создать серию чистых, плавных 4K 60fps эфирных заставок с узнаваемой архитектурой Казани без деформации куполов и фасадов при облёте камеры.",
    pipeline: [
      "Сборка эталонного 8K-арта миниатюрного острова с точной архитектурой достопримечательностей.",
      "Оживление облёта в Kling 4, интерполяция до 60fps через RIFE и 4K-апскейл через Real-ESRGAN Vulkan / Topaz."
    ],
    tools: ["Kling 4", "Real-ESRGAN Vulkan", "RIFE 60fps", "Topaz Video", "Photoshop"],
    gallery: []
  },
  {
    id: "sara-sadykova",
    title: "Сара Садыкова — Поэтический 4K-портрет (9:16)",
    shortTitle: "Сара Садыкова",
    category: ["vertical", "tv"],
    client: "Телеканал ТНВ · Культурный проект",
    year: "Ноябрь 2026",
    specs: "4K 9:16 · 60 FPS · 00:56",
    badge: "9:16 · 4K 60FPS",
    hasPrevis: false,
    poster: "assets/posters/sara_sadykova.jpg",
    posterPos: "center 18%",
    video: "assets/video/sara_sadykova.mp4",
    summary: "Атмосферный биографический вертикальный ролик в 4K 60fps с сохранением исторического портретного образа и мягкой кинематографичной пластикой.",
    task: "Оживить образ композитора Сары Садыковой для молодёжной аудитории соцсетей с деликатной цветокоррекцией, живыми движениями и отсутствием «нейросетевого пластика».",
    pipeline: [
      "Подготовка точного аватара и ключевых образов эпохи.",
      "Генерация длинной серии связных планов, плавный монтаж и апскейл до 2160×3840 60fps."
    ],
    tools: ["Midjourney", "Kling / Seedance", "Premiere Pro", "RIFE / Topaz 4K"],
    gallery: []
  },
  {
    id: "abu-ali-sina",
    title: "Абу Али Сина — Стилизованный 4K-анимационный эпизод",
    shortTitle: "Абу Али Сина (Анимация)",
    category: ["tv"],
    client: "Телеканал ТНВ · Спецпроект",
    year: "Ноябрь 2026",
    specs: "4K · 30 FPS · 02:42 (фрагм. 1:05)",
    badge: "4K · 2D ANIME",
    hasPrevis: false,
    poster: "assets/posters/abu_ali_sina.jpg",
    video: "assets/video/abu_ali_sina.mp4",
    summary: "Стилизованная 2D-анимация с единым дизайном двух братьев-персонажей, профессиональной озвучкой и субтитрами в 4K.",
    task: "Доказать универсальность AI-продакшна не только в фотореализме, но и в полноценной многосценовой 2D-анимации с удержанием стиля костюмов и лиц.",
    pipeline: [
      "Утверждение единого 2D-стиля и персонажей на 5 сюжетных блоков.",
      "Генерация сцен, сведение многоблочной озвучки, саунд-дизайн и сборка 4K-мастера."
    ],
    tools: ["Midjourney", "Kling / Runway", "Premiere Pro", "Audition", "4K Upscale"],
    gallery: []
  },
  {
    id: "chur-i-morok",
    title: "«Чур и Морок» — Документальный YouTube + Vox-графика",
    shortTitle: "Чур и Морок (YouTube / Vox)",
    category: ["youtube", "automation"],
    client: "Собственная AI-студия · YouTube",
    year: "Декабрь 2026",
    specs: "1080p / 4K · 30 FPS · 01:01 Демо",
    badge: "VOX / REM0TION",
    hasPrevis: false,
    poster: "assets/posters/chur_vox_intro.jpg",
    video: "assets/video/chur_vox_intro.mp4",
    summary: "Собственный документальный YouTube-проект (20-минутные выпуски в 4K + Shorts) с кастомным пайплайном программного монтажа в стиле «Чтиво» / Vox.",
    task: "Построить масштабируемый конвейер документальных видеоэссе: от исследования и мультиагентного сценария до анимированных архивных карточек, рваной бумаги, кинетических титров и мастеринга −14 LUFS.",
    pipeline: [
      "Мультиагентная студия (7 ролей: продюсер, ресерчер, сценарист, фактчекер, монтажёр, ОТК) для подготовки выпусков.",
      "Генерация живописного тёмного арта (Midjourney) + оживление ключевых шотов (Veo / Flow).",
      "Программная motion-графика в HTML/CSS/JS, Remotion (React + TypeScript) и Python + FFmpeg с автодакингом музыки и EBU R128 −14 LUFS."
    ],
    tools: ["Python + FFmpeg", "Remotion (React/TS)", "Midjourney", "Veo / Flow", "ElevenLabs", "Audition"],
    gallery: []
  },
  {
    id: "amina-voice",
    title: "Виртуальная ведущая «Амина» — Образ и Voice Cloning R&D",
    shortTitle: "Ведущая «Амина» (Voice R&D)",
    category: ["automation", "tv"],
    client: "Телеканал ТНВ · R&D",
    year: "Декабрь 2026",
    specs: "Python · PyTorch · Local TTS/VC",
    badge: "VOICE AI R&D",
    hasPrevis: false,
    poster: "assets/gallery/amina_portrait.jpg",
    posterPos: "center 12%",
    video: "assets/video/amina_presenter.mp4",
    summary: "Разработка виртуальной телеведущей погоды и локального пайплайна клонирования голоса на GPU (без зависимости от облачных лимитов): BS-RoFormer, F5-TTS Russian, Qwen3-TTS и Seed-VC 44kHz.",
    task: "Добиться естественной дикторской интонации, точных ударений в топонимах Татарстана и стабильного образа ведущей для ежедневного эфира.",
    pipeline: [
      "Очистка вокального датасета через локальный BS-RoFormer и нарезка эмоциональных референсов (приветствие, прогноз, аутро).",
      "Бенчмарк 3 локальных нейросетевых движков: F5-TTS Russian v2 (с разметкой ударений `+`), Qwen3-TTS 0.6B и связка Edge-TTS + Seed-VC 44kHz.",
      "Интеграция с видеообразом и студийными вариантами света/костюмов."
    ],
    tools: ["F5-TTS Russian", "Qwen3-TTS", "Seed-VC 44kHz", "BS-RoFormer", "PyTorch", "ElevenLabs"],
    gallery: [
      { src: "assets/gallery/amina_portrait.jpg", caption: "Студийный образ виртуальной ведущей «Амина»" }
    ]
  },
  {
    id: "train-tnv",
    title: "Новогодний поезд ТНВ — 4K эфирная перебивка",
    shortTitle: "Новогодний поезд ТНВ (4K)",
    category: ["tv"],
    client: "Телеканал ТНВ · Оформление эфира",
    year: "Декабрь 2026",
    specs: "4K · 24 FPS · ID-перебивка",
    badge: "4K BROADCAST ID",
    hasPrevis: false,
    poster: "assets/posters/train_loop.jpg",
    video: "assets/video/train_loop.mp4",
    summary: "Зимняя брендированная 4K-перебивка с объёмными буквами «ТНВ» на ретро-поезде, идущем сквозь заснеженный лес — чистая геометрия логотипа в движении.",
    task: "Интегрировать логотип телеканала в объёмную 3D-подобную зимнюю сцену с паром, снегом и движением камеры без искажения букв.",
    pipeline: [
      "Постановка ключевого кадра с объёмной интеграцией логотипа ТНВ и света.",
      "Анимация движения поезда и дыма в Kling / Dreamina + локальный 4K-апскейл (Real-ESRGAN Vulkan)."
    ],
    tools: ["Kling", "Dreamina", "Real-ESRGAN Vulkan 4K", "Premiere Pro"],
    gallery: []
  },
  {
    id: "frost-glass",
    title: "«Мороз на стекле» — 4K макро-луп для эфира",
    shortTitle: "Мороз на стекле (4K)",
    category: ["tv"],
    client: "Телеканал ТНВ · Эфирные фоны",
    year: "Декабрь 2026",
    specs: "4K · 24 FPS · Макро-луп",
    badge: "4K MACRO LOOP",
    hasPrevis: false,
    poster: "assets/posters/frost_loop.jpg",
    video: "assets/video/frost_loop.mp4",
    summary: "Атмосферный макро-переход с кристаллизацией морозных узоров на стекле — локальный 4K-апскейл на GPU для зимнего пакета оформления эфира.",
    task: "Получить высокую детализацию кристаллов льда и мягкое боке для использования в качестве эфирного фона и перебивок.",
    pipeline: [
      "Генерация макро-роста морозных узоров с сохранением физической фактуры льда.",
      "4K GPU-апскейл через собственный Python-скрипт (`upscale_video_4k.py`, Real-ESRGAN Vulkan)."
    ],
    tools: ["Kling", "Real-ESRGAN Vulkan 4K", "Python", "FFmpeg"],
    gallery: []
  }
];

const SHOWREEL_DATA = {
  id: "showreel",
  title: "Шоурил отдела «Центр внедрения ИИ» — Телеканал ТНВ",
  client: "Телеканал ТНВ · Итоги 2025–2026",
  year: "Декабрь 2026",
  specs: "1080p · 25 FPS · 01:58",
  video: "assets/video/showreel_tnv.mp4",
  summary: "Концентрат года работы старшим режиссёром AI-отдела на телеканале: эфирные заставки, новогодние сказки 4K, историческое кино, виртуальные ведущие и коммерческий продакшн.",
  task: "Показать полный спектр задач, которые я закрываю в одиночку или в связке с командой: от идеи, сценария и 3D-превиза до генерации, композитинга, озвучки и сдачи эфирного мастера.",
  pipeline: [
    "Препродакшн: сценарий, раскадровка, 16:9 turnaround-листы персонажей, 3D-блокаут камер в Blender.",
    "Генерация: Kling 4, Seedance, Dreamina, Midjourney, Veo/Flow, ElevenLabs + локальные F5-TTS / Seed-VC.",
    "Постпродакшн: Adobe Premiere Pro, After Effects (вкл. ExtendScript), Audition (−14 LUFS), Real-ESRGAN Vulkan, RIFE, BiRefNet matting, Topaz."
  ],
  tools: ["Kling 4", "Seedance", "Dreamina", "Midjourney", "Veo", "Blender 3D", "After Effects", "Premiere Pro", "ElevenLabs", "Python"],
  gallery: []
};

/* ============================================================================
   RENDER WORKS GRID
   ============================================================================ */
let activeFilter = "all";

function renderWorks(filter = "all") {
  activeFilter = filter;
  const grid = document.getElementById("worksGrid");
  const filtered = filter === "all"
    ? PROJECTS
    : PROJECTS.filter(p => p.category.includes(filter));

  grid.innerHTML = filtered.map(p => `
    <article class="work-card" data-id="${p.id}" tabindex="0" role="button" aria-label="Открыть кейс ${p.shortTitle}">
      <div class="work-thumb">
        <img src="${p.poster}" alt="${p.shortTitle}" loading="lazy" ${p.posterPos ? `style="object-position:${p.posterPos}"` : ""}>
        <video class="hover-vid" muted loop playsinline preload="none" data-src="${p.video}"></video>
        <span class="frame-badge">${p.badge}</span>
        <span class="play-circle" aria-hidden="true">
          <svg viewBox="0 0 16 16"><polygon points="4,2 14,8 4,14"/></svg>
        </span>
      </div>
      <div class="work-kicker">
        <span>${p.client}</span>
        ${p.hasPrevis ? `<span class="previs-flag">● ${p.previsLabel ? '2 ВИДЕО' : '3D ↔ AI'}</span>` : `<span>${p.specs.split('·')[0]}</span>`}
      </div>
      <h3 class="work-title">${p.title}</h3>
      <p class="work-sub">${p.summary}</p>
    </article>
  `).join("");

  // Bind hover preview + click modal
  grid.querySelectorAll(".work-card").forEach(card => {
    const vid = card.querySelector(".hover-vid");
    let hoverTimer = null;

    card.addEventListener("mouseenter", () => {
      hoverTimer = setTimeout(() => {
        if (!vid.src) vid.src = vid.dataset.src;
        vid.play().then(() => card.classList.add("playing-preview")).catch(() => {});
      }, 260);
    });

    card.addEventListener("mouseleave", () => {
      clearTimeout(hoverTimer);
      card.classList.remove("playing-preview");
      vid.pause();
    });

    card.addEventListener("click", () => openCaseModal(card.dataset.id));
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openCaseModal(card.dataset.id); }
    });
  });
}

/* ============================================================================
   CASE-STUDY CINEMA MODAL (with synced Final <-> 3D Previs toggle!)
   ============================================================================ */
const caseModal = document.getElementById("caseModal");
const modalVideo = document.getElementById("modalVideo");

function openCaseModal(projectId) {
  const p = projectId === "showreel" ? SHOWREEL_DATA : PROJECTS.find(x => x.id === projectId);
  if (!p) return;

  // Pause background sync/audio players
  pauseAllLabMedia();

  document.getElementById("modalClient").textContent = `${p.client} · ${p.specs}`;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalTask").textContent = p.task;
  document.getElementById("modalPipeline").innerHTML = p.pipeline.map(step => `<li>${step}</li>`).join("");
  document.getElementById("modalTools").innerHTML = p.tools.map(t => `<span class="tag gold">${t}</span>`).join("");

  const modeBar = document.getElementById("modalModeBar");
  if (p.hasPrevis && p.previsVideo) {
    const fLbl = p.finalLabel || "Финал 4K (AI-эфир)";
    const pLbl = p.previsLabel || "3D-превиз (Blender)";
    modeBar.style.display = "flex";
    modeBar.innerHTML = `
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="filter-pill active" id="modeFinalBtn">${fLbl}</button>
        <button class="filter-pill" id="modePrevisBtn">${pLbl}</button>
      </div>
      <span style="font-family:var(--mono);font-size:0.7rem;color:var(--soft);">Переключение сохраняет таймкод</span>
    `;

    const switchSrc = (src, activeBtn, otherBtn) => {
      const t = modalVideo.currentTime || 0;
      const wasPlaying = !modalVideo.paused;
      modalVideo.src = src;
      modalVideo.addEventListener("loadedmetadata", function onMeta() {
        modalVideo.removeEventListener("loadedmetadata", onMeta);
        if (t < modalVideo.duration) modalVideo.currentTime = t;
        if (wasPlaying) modalVideo.play().catch(() => {});
      });
      activeBtn.classList.add("active");
      otherBtn.classList.remove("active");
    };

    const fBtn = document.getElementById("modeFinalBtn");
    const pBtn = document.getElementById("modePrevisBtn");
    fBtn.onclick = () => switchSrc(p.video, fBtn, pBtn);
    pBtn.onclick = () => switchSrc(p.previsVideo, pBtn, fBtn);
  } else {
    modeBar.style.display = "none";
  }

  const galWrap = document.getElementById("modalGallery");
  if (p.gallery && p.gallery.length) {
    galWrap.style.display = "block";
    document.getElementById("modalGalleryGrid").innerHTML = p.gallery.map(g => `
      <figure class="modal-gallery-item" data-full="${g.src}">
        <img src="${g.src}" alt="${g.caption}" loading="lazy">
        <figcaption>${g.caption}</figcaption>
      </figure>
    `).join("");
    galWrap.querySelectorAll(".modal-gallery-item").forEach(fig => {
      fig.addEventListener("click", () => openLightbox(fig.dataset.full));
    });
  } else {
    galWrap.style.display = "none";
  }

  modalVideo.src = p.video;
  modalVideo.poster = p.poster || "";
  caseModal.classList.add("open");
  document.body.style.overflow = "hidden";
  modalVideo.play().catch(() => {});
}

function closeCaseModal() {
  modalVideo.pause();
  modalVideo.removeAttribute("src");
  modalVideo.load();
  caseModal.classList.remove("open");
  document.body.style.overflow = "";
}

/* ============================================================================
   INTERACTIVE LAB: 1) SYNCED 3D PREVIS <-> FINAL  2) BEFORE/AFTER  3) VOICE AI
   ============================================================================ */
const SYNC_PAIRS = {
  shurale: {
    previs: "assets/video/shurale_previs.mp4",
    final: "assets/video/shurale_final.mp4",
    note: "Шурале «Подарок»: слева — 3D-блокаут камер в Blender 5.2, справа — финальный 4K-эфир (Seedance + Kling 4)."
  },
  suanasy: {
    previs: "assets/video/suanasy_previs.mp4",
    final: "assets/video/suanasy_final.mp4",
    note: "Су Анасы: слева — 34-секундный 3D-аниматик в Blender, справа — финальный 4K-эфир с магией обледенения."
  },
  mothersday: {
    previs: "assets/video/mothersday_previs.mp4",
    final: "assets/video/mothersday_final.mp4",
    note: "День Матери: слева — 3D-превиз движения камеры, справа — готовый ролик с возрастной консистентностью."
  }
};

const syncPrevis = document.getElementById("syncPrevis");
const syncFinal = document.getElementById("syncFinal");
const syncPlayBtn = document.getElementById("syncPlayBtn");
const syncScrubber = document.getElementById("syncScrubber");
const syncTime = document.getElementById("syncTime");
let syncPlaying = false;

function loadSyncPair(key) {
  const pair = SYNC_PAIRS[key];
  if (!pair) return;
  syncPlaying = false;
  syncPrevis.pause();
  syncFinal.pause();
  syncPrevis.src = pair.previs;
  syncFinal.src = pair.final;
  syncScrubber.value = 0;
  syncTime.textContent = "00:00 / 00:00";
  syncPlayBtn.textContent = "▶ Запустить синхронно";
  document.getElementById("syncNote").textContent = pair.note;
  document.querySelectorAll("[data-sync-pair]").forEach(b => {
    b.classList.toggle("active", b.dataset.syncPair === key);
  });
}

function fmtTime(sec) {
  if (!isFinite(sec)) return "00:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function toggleSyncPlay() {
  if (syncFinal.paused) {
    syncPrevis.currentTime = Math.min(syncFinal.currentTime, syncPrevis.duration || 999);
    Promise.all([syncPrevis.play().catch(() => {}), syncFinal.play().catch(() => {})]);
    syncPlaying = true;
    syncPlayBtn.textContent = "❚❚ Пауза";
  } else {
    syncPrevis.pause();
    syncFinal.pause();
    syncPlaying = false;
    syncPlayBtn.textContent = "▶ Запустить синхронно";
  }
}

const updateSyncMeta = () => {
  const dur = Math.min(syncFinal.duration || Infinity, syncPrevis.duration || Infinity);
  if (isFinite(dur) && dur > 0) {
    syncTime.textContent = `${fmtTime(syncFinal.currentTime || 0)} / ${fmtTime(dur)}`;
  }
};
syncFinal.addEventListener("loadedmetadata", updateSyncMeta);
syncPrevis.addEventListener("loadedmetadata", updateSyncMeta);

syncFinal.addEventListener("timeupdate", () => {
  const dur = Math.min(syncFinal.duration || 0, syncPrevis.duration || syncFinal.duration || 0);
  if (dur > 0) {
    syncScrubber.value = (syncFinal.currentTime / dur) * 100;
    syncTime.textContent = `${fmtTime(syncFinal.currentTime)} / ${fmtTime(dur)}`;
    if (Math.abs(syncPrevis.currentTime - syncFinal.currentTime) > 0.25 && syncFinal.currentTime < (syncPrevis.duration || 0)) {
      syncPrevis.currentTime = syncFinal.currentTime;
    }
  }
});

syncFinal.addEventListener("ended", () => {
  syncPrevis.pause();
  syncPlayBtn.textContent = "▶ Повторить синхронно";
});

syncScrubber.addEventListener("input", () => {
  const dur = Math.min(syncFinal.duration || 0, syncPrevis.duration || syncFinal.duration || 0);
  if (dur > 0) {
    const t = (syncScrubber.value / 100) * dur;
    syncFinal.currentTime = t;
    syncPrevis.currentTime = Math.min(t, syncPrevis.duration || t);
  }
});

// Before / After Draggable Slider
const BA_SETS = {
  location: {
    before: "assets/gallery/suanasy_loc_before.jpg",
    after: "assets/gallery/suanasy_loc_after.jpg",
    leftLbl: "ДО · Исходная локация",
    rightLbl: "ПОСЛЕ · Магическая трансформация",
    title: "Су Анасы — Трансформация локации «До / После»",
    desc: "Потяни золотой ползунок влево/вправо: единая перспектива, свет и геометрия берега сохраняются при полной перестройке атмосферы и появлении волшебного сияния."
  },
  ice: {
    before: "assets/gallery/suanasy_ice_before.jpg",
    after: "assets/gallery/suanasy_ice_after.jpg",
    leftLbl: "СТАРТ · Вода до обледенения",
    rightLbl: "ФИНАЛ · Золотой орнамент во льду",
    title: "Су Анасы — Ключевые кадры обледенения озера",
    desc: "Стартовый и финальный ключевые кадры для I2V-генерации (Seedance / Kling): точное удержание композиции позволяет нейросети бесшовно вырастить золотой узор прямо на воде."
  }
};

function initBeforeAfter() {
  const stage = document.getElementById("baStage");
  const clip = document.getElementById("baClip");
  const handle = document.getElementById("baHandle");
  const beforeImg = document.getElementById("baBeforeImg");
  let dragging = false;

  const syncWidth = () => {
    beforeImg.style.width = `${stage.clientWidth}px`;
  };
  window.addEventListener("resize", syncWidth);
  syncWidth();

  const updatePos = (clientX) => {
    const rect = stage.getBoundingClientRect();
    const pct = Math.max(4, Math.min(96, ((clientX - rect.left) / rect.width) * 100));
    clip.style.width = `${pct}%`;
    handle.style.left = `${pct}%`;
  };

  stage.addEventListener("pointerdown", e => {
    dragging = true;
    stage.setPointerCapture(e.pointerId);
    updatePos(e.clientX);
  });
  stage.addEventListener("pointermove", e => { if (dragging) updatePos(e.clientX); });
  stage.addEventListener("pointerup", () => { dragging = false; });

  document.querySelectorAll("[data-ba-set]").forEach(btn => {
    btn.addEventListener("click", () => {
      const s = BA_SETS[btn.dataset.baSet];
      document.getElementById("baBeforeImg").src = s.before;
      document.getElementById("baAfterImg").src = s.after;
      document.getElementById("baLeftLbl").textContent = s.leftLbl;
      document.getElementById("baRightLbl").textContent = s.rightLbl;
      document.getElementById("baTitle").textContent = s.title;
      document.getElementById("baDesc").textContent = s.desc;
      document.querySelectorAll("[data-ba-set]").forEach(b => b.classList.toggle("active", b === btn));
      setTimeout(syncWidth, 40);
    });
  });
}

// Voice AI Cloning Audio Deck
const voiceAudio = new Audio();
let activeVoiceBtn = null;

function initVoiceDeck() {
  document.querySelectorAll(".voice-track").forEach(track => {
    track.addEventListener("click", () => {
      const src = track.dataset.audio;
      if (activeVoiceBtn === track && !voiceAudio.paused) {
        voiceAudio.pause();
        track.classList.remove("active");
        track.querySelector(".voice-play").textContent = "▶";
        return;
      }
      document.querySelectorAll(".voice-track").forEach(t => {
        t.classList.remove("active");
        t.querySelector(".voice-play").textContent = "▶";
      });
      voiceAudio.src = src;
      voiceAudio.play().catch(() => {});
      track.classList.add("active");
      track.querySelector(".voice-play").textContent = "❚❚";
      activeVoiceBtn = track;
    });
  });

  voiceAudio.addEventListener("ended", () => {
    if (activeVoiceBtn) {
      activeVoiceBtn.classList.remove("active");
      activeVoiceBtn.querySelector(".voice-play").textContent = "▶";
    }
  });
}

function pauseAllLabMedia() {
  syncPrevis.pause();
  syncFinal.pause();
  syncPlayBtn.textContent = "▶ Запустить синхронно";
  voiceAudio.pause();
  if (activeVoiceBtn) {
    activeVoiceBtn.classList.remove("active");
    activeVoiceBtn.querySelector(".voice-play").textContent = "▶";
  }
}

/* ============================================================================
   SEARCH OVERLAY MODAL (inspired by mysteriesofmythology.com)
   ============================================================================ */
const searchModal = document.getElementById("searchModal");
const searchInput = document.getElementById("searchInput");

function openSearchModal() {
  searchModal.classList.add("open");
  document.body.style.overflow = "hidden";
  renderSearchResults("");
  setTimeout(() => searchInput.focus(), 80);
}

function closeSearchModal() {
  searchModal.classList.remove("open");
  document.body.style.overflow = "";
}

function renderSearchResults(q) {
  const term = q.trim().toLowerCase();
  const list = [SHOWREEL_DATA, ...PROJECTS].filter(item => {
    if (!term) return true;
    const hay = `${item.title} ${item.client} ${item.summary} ${(item.tools || []).join(" ")}`.toLowerCase();
    return hay.includes(term);
  });

  const container = document.getElementById("searchResults");
  if (!list.length) {
    container.innerHTML = `<p style="color:var(--soft);grid-column:1/-1;margin:8px 0;">По запросу «${q}» ничего не найдено. Попробуйте: <em>Blender, Kling, Seedance, 4K, Voice, After Effects</em>.</p>`;
    return;
  }

  container.innerHTML = list.slice(0, 8).map(item => `
    <div class="search-item" data-open="${item.id}">
      <img src="${item.poster || 'assets/posters/showreel_tnv.jpg'}" alt="${item.title}">
      <div>
        <div style="font-family:var(--mono);font-size:0.65rem;color:var(--gold);text-transform:uppercase;">${item.client}</div>
        <div style="font-family:var(--serif);font-size:1.12rem;line-height:1.2;margin:2px 0 4px;">${item.shortTitle || item.title}</div>
        <div style="font-size:0.74rem;color:var(--muted);">${(item.tools || []).slice(0, 3).join(" · ")}</div>
      </div>
    </div>
  `).join("");

  container.querySelectorAll(".search-item").forEach(el => {
    el.addEventListener("click", () => {
      closeSearchModal();
      openCaseModal(el.dataset.open);
    });
  });
}

/* ============================================================================
   LIGHTBOX, TOAST, SCROLL & INIT
   ============================================================================ */
const lightbox = document.getElementById("lightbox");
function openLightbox(src) {
  document.getElementById("lightboxImg").src = src;
  lightbox.classList.add("open");
}
lightbox.addEventListener("click", () => lightbox.classList.remove("open"));

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => t.classList.remove("show"), 2600);
}

document.addEventListener("DOMContentLoaded", () => {
  renderWorks("all");
  loadSyncPair("shurale");
  initBeforeAfter();
  initVoiceDeck();

  // Category filters
  document.querySelectorAll("#worksFilters .filter-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#worksFilters .filter-pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderWorks(btn.dataset.filter);
    });
  });

  // Lab tabs
  document.querySelectorAll(".lab-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      pauseAllLabMedia();
      document.querySelectorAll(".lab-tab").forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".lab-pane").forEach(p => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(tab.dataset.tab).classList.add("active");
      window.dispatchEvent(new Event("resize"));
    });
  });

  // Sync switcher & play
  document.querySelectorAll("[data-sync-pair]").forEach(btn => {
    btn.addEventListener("click", () => loadSyncPair(btn.dataset.syncPair));
  });
  syncPlayBtn.addEventListener("click", toggleSyncPlay);

  // Showreel openers
  document.querySelectorAll("[data-open-showreel]").forEach(el => {
    el.addEventListener("click", () => openCaseModal("showreel"));
  });

  // Modals close
  document.getElementById("closeCaseModal").addEventListener("click", closeCaseModal);
  caseModal.addEventListener("click", e => { if (e.target === caseModal) closeCaseModal(); });

  document.getElementById("openSearchBtn").addEventListener("click", openSearchModal);
  document.getElementById("closeSearchModal").addEventListener("click", closeSearchModal);
  searchModal.addEventListener("click", e => { if (e.target === searchModal) closeSearchModal(); });
  searchInput.addEventListener("input", e => renderSearchResults(e.target.value));

  // Keyboard shortcuts
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      lightbox.classList.remove("open");
      if (caseModal.classList.contains("open")) closeCaseModal();
      if (searchModal.classList.contains("open")) closeSearchModal();
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearchModal();
    }
  });

  // Copy buttons
  document.querySelectorAll("[data-copy]").forEach(el => {
    el.addEventListener("click", () => {
      navigator.clipboard?.writeText(el.dataset.copy).catch(() => {});
      showToast(`Скопировано: ${el.dataset.copy}`);
    });
  });

  // Scroll progress & header state
  const bar = document.getElementById("scrollProgress");
  const header = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    header.classList.toggle("scrolled", h.scrollTop > 24);
  }, { passive: true });

  // Scroll reveal observer
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add("visible");
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
});
