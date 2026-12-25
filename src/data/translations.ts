import { Language } from '../context/LanguageContext';

export interface LocalizedPaint {
  name: string;
  finishType: string;
}

export interface LocalizedVehicle {
  shortName: string;
  category: string;
  tagline: string;
  powertrain: string;
  highlights: string[];
  telemetry: {
    torque: string;
    range: string;
    clearance: string;
    cabinRating: string;
  };
}

export interface LocalizedCampaign {
  partner: string;
  category: string;
  title: string;
  subtitle: string;
  offerHeadline: string;
  terms: string;
  ctaLabel: string;
}

export interface LocalizedVideo {
  reelLabel: string;
  title: string;
  directorNote: string;
  durationLabel: string;
  campaignTag: string;
}

export interface LocalizedGalleryItem {
  indexLabel: string;
  title: string;
  caption: string;
  category: string;
}

export interface UIStrings {
  promo: {
    tag: string;
    text: string;
    dismissAria: string;
  };
  nav: {
    showcase: string;
    campaigns: string;
    spotlights: string;
    gallery: string;
    configurator: string;
    bookTestDrive: string;
    openMenuAria: string;
    closeMenuAria: string;
    primaryNavAria: string;
    langSwitchAria: string;
  };
  hero: {
    kickerLeft: string;
    kickerRight: string;
    headline: string;
    description: string;
    ctaConfigure: string;
    ctaCampaigns: string;
    imageAlt: string;
    metrics: Array<{
      label: string;
      suffix: string;
      detail: string;
    }>;
    certifiedNote: string;
    allocationBadge: string;
  };
  campaigns: {
    kicker: string;
    heading: string;
    description: string;
    timerUnits: { d: string; h: string; m: string; s: string };
    timerAria: (d: number, h: number, m: number, s: number) => string;
    sponsorKicker: string;
    sponsorHeading: string;
    sponsorDescription: string;
    sponsorCta: string;
    sponsorImageAlt: string;
  };
  videos: {
    kicker: string;
    heading: string;
    description: string;
    defaultSource: string;
    customUrlPrefix: string;
    localFilePrefix: string;
    streamUnavailable: string;
    streamFallbackHint: string;
    attachToggle: string;
    inquireFeatured: string;
    resetDefault: string;
    loadUrl: string;
    chooseLocalMp4: string;
    urlPlaceholder: string;
    errEmptyUrl: string;
    errProtocol: string;
    errInvalidUrl: string;
    errVideoFile: string;
    msgUpdated: string;
    msgLoadedFile: (name: string) => string;
    msgRestored: string;
    playAria: string;
    pauseAria: string;
    muteAria: string;
    unmuteAria: string;
    fullscreenAria: string;
    seekAria: (title: string) => string;
  };
  gallery: {
    kicker: string;
    heading: string;
    description: string;
    viewFullFrame: string;
    inquire: string;
    imageUnavailable: string;
    imageUnavailableLarge: string;
    inspectAria: (title: string) => string;
    closeAria: string;
    prevAria: string;
    nextAria: string;
    bookTestDrive: string;
  };
  configurator: {
    kicker: string;
    heading: string;
    description: string;
    tabListAria: string;
    configuredTotal: string;
    included: string;
    includedShort: string;
    exteriorPaint: string;
    torqueLabel: string;
    rangeLabel: string;
    clearanceLabel: string;
    bars: {
      comfort: string;
      offRoad: string;
      technology: string;
      touring: string;
    };
    estimatorTitle: string;
    cabinSuffix: string;
    financeTab: string;
    leaseTab: string;
    estPaymentLabel: (mode: 'finance' | 'lease') => string;
    perMonth: string;
    termSummary: (term: number, paintName: string) => string;
    termLength: string;
    monthsShort: string;
    monthsFull: string;
    downPayment: string;
    tradeInValue: string;
    baseMsrp: string;
    exteriorFinishRow: (paintName: string) => string;
    netBalance: string;
    estApr: string;
    totalInterest: string;
    residualValue: string;
    impliedRate: string;
    reserveCta: string;
  };
  modal: {
    closeAria: string;
    headings: {
      testDrive: string;
      build: string;
      sponsor: string;
    };
    kickers: {
      testDrive: string;
      sponsor: string;
      buildEstimate: (paintName: string, payment: string) => string;
    };
    submitLabels: {
      testDrive: string;
      build: string;
      sponsor: string;
    };
    buildSummary: {
      vehicleAndPaint: string;
      total: string;
      structure: string;
      estPayment: string;
      financeLabel: string;
      leaseLabel: string;
    };
    fields: {
      fullName: string;
      fullNamePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      vehicle: string;
      date: string;
      handover: string;
      concierge: string;
      showroom: string;
      notes: string;
      notesPlaceholder: string;
    };
    validation: {
      name: string;
      email: string;
      phone: string;
    };
    confirmation: {
      referencePrefix: string;
      title: string;
      body: (name: string, email: string, vehicle: string) => string;
      returnBtn: string;
    };
  };
  footer: {
    description: string;
    showroomHeading: string;
    loungesHeading: string;
    privateDeskHeading: string;
    links: {
      overview: string;
      campaigns: string;
      reels: string;
      gallery: string;
      configurator: string;
    };
    cities: string[];
    scheduleCta: string;
    deliveryCta: string;
    copyright: (year: number) => string;
    disclaimer: string;
  };
  paints: Record<string, LocalizedPaint>;
  vehicles: Record<string, LocalizedVehicle>;
  campaignsData: Record<string, LocalizedCampaign>;
  videosData: Record<string, LocalizedVideo>;
  galleryData: Record<string, LocalizedGalleryItem>;
}

export const TRANSLATIONS: Record<Language, UIStrings> = {
  ru: {
    promo: {
      tag: 'Зимняя программа',
      text: 'Рассрочка 0% годовых на оставшиеся квоты 2027 года',
      dismissAria: 'Закрыть баннер акции',
    },
    nav: {
      showcase: 'Обзор',
      campaigns: 'Акции',
      spotlights: 'Видео',
      gallery: 'Галерея',
      configurator: 'Конфигуратор',
      bookTestDrive: 'VIP тест-драйв',
      openMenuAria: 'Открыть меню навигации',
      closeMenuAria: 'Закрыть меню навигации',
      primaryNavAria: 'Основная навигация',
      langSwitchAria: 'Переключить язык интерфейса',
    },
    hero: {
      kickerLeft: 'Флагманская коллекция 2027',
      kickerRight: 'Внедорожники и представительские туреры',
      headline: 'Создан для бездорожья. Настроен на безупречную тишину.',
      description:
        'Откройте для себя рамные внедорожники класса люкс и флагманские гран-туреры — в наличии по закрытым партнёрским квотам с прозрачными условиями финансирования.',
      ctaConfigure: 'Собрать и рассчитать',
      ctaCampaigns: 'Спецпредложения',
      imageAlt:
        'Люксовый внедорожник в цвете обсидиановый чёрный на базальтовом плато на фоне альпийских вершин в сумерках',
      metrics: [
        {
          label: 'Крутящий момент',
          suffix: ' Н·м',
          detail: 'Отдача битурбо V8 с мягким гибридом',
        },
        {
          label: 'Запас хода гибрида',
          suffix: ' км',
          detail: 'Суммарная автономность в дальних поездках',
        },
        {
          label: 'Тишина в салоне',
          suffix: ' дБА',
          detail: 'При крейсерской скорости 110 км/ч',
        },
        {
          label: 'Дорожный просвет',
          suffix: ' мм',
          detail: 'Регулируемая экспедиционная пневмоподвеска',
        },
      ],
      certifiedNote:
        'Подтверждённые характеристики шоурума для линеек Monolith, Sovereign и Aurelia 2027',
      allocationBadge: 'Зимняя квота 2027',
    },
    campaigns: {
      kicker: 'Партнёрские кампании и закрытые квоты',
      heading: 'Избранные акции дилеров и программы финансирования',
      description:
        'Прямые условия от наших финансовых партнёров и флагманских автосалонов. Выберите предложение, чтобы зафиксировать приоритетную квоту.',
      timerUnits: { d: 'д', h: 'ч', m: 'м', s: 'с' },
      timerAria: (d, h, m, s) =>
        `Предложение истекает через ${d} дн., ${h} ч., ${m} мин., ${s} сек.`,
      sponsorKicker: 'Совместно с Alpine Bespoke Mobility',
      sponsorHeading:
        'Бесплатная закрытая доставка по Европе и Северной Америке',
      sponsorDescription:
        'Каждое бронирование зимней квоты включает доставку на закрытом автовозе, персональный инструктаж при передаче и 4-летнюю программу обслуживания.',
      sponsorCta: 'Запросить расчёт доставки',
      sponsorImageAlt:
        'Люксовый внедорожник на горном прибрежном серпантине в сумерках при тёплом свете горизонта',
    },
    videos: {
      kicker: 'Коммерческий кинозал',
      heading: 'Бренд-фильмы и рекламные ролики',
      description:
        'Автозапускаемые рекламные ролики с удобными элементами управления. На любой карточке можно прикрепить собственную ссылку или локальный MP4-файл.',
      defaultSource: 'Стандартный поток ролика',
      customUrlPrefix: 'Своя ссылка · ',
      localFilePrefix: 'Локальный файл · ',
      streamUnavailable: 'Видеопоток сейчас недоступен',
      streamFallbackHint:
        'Укажите прямую ссылку на MP4 или выберите локальный файл ниже для предпросмотра ролика.',
      attachToggle: 'Своя ссылка / локальный MP4',
      inquireFeatured: 'Узнать об автомобиле',
      resetDefault: 'Сбросить',
      loadUrl: 'Загрузить',
      chooseLocalMp4: 'Выбрать локальный MP4',
      urlPlaceholder: 'https://example.com/commercial.mp4',
      errEmptyUrl: 'Введите прямую ссылку на MP4 или WebM видео.',
      errProtocol: 'Поддерживаются только ссылки http:// или https://',
      errInvalidUrl: 'Введите полную ссылку, начинающуюся с https://',
      errVideoFile: 'Выберите видеофайл формата MP4, WebM или MOV.',
      msgUpdated: 'Поток обновлён.',
      msgLoadedFile: (name) => `Загружен файл ${name}`,
      msgRestored: 'Восстановлен стандартный ролик.',
      playAria: 'Воспроизвести видео',
      pauseAria: 'Поставить на паузу',
      muteAria: 'Выключить звук',
      unmuteAria: 'Включить звук',
      fullscreenAria: 'На весь экран',
      seekAria: (title) => `Перемотать ${title}`,
    },
    gallery: {
      kicker: 'Фотогалерея и кадры кампании',
      heading: 'Галерея шоурума и избранные кадры',
      description:
        'Фирменные кадры высокого разрешения из актуального показа Meridian. Нажмите на любое фото для полноэкранного просмотра.',
      viewFullFrame: 'Открыть полностью',
      inquire: 'Запросить',
      imageUnavailable: 'Изображение недоступно',
      imageUnavailableLarge: 'Не удалось загрузить этот кадр',
      inspectAria: (title) => `Открыть «${title}» на весь экран`,
      closeAria: 'Закрыть галерею',
      prevAria: 'Предыдущий кадр',
      nextAria: 'Следующий кадр',
      bookTestDrive: 'VIP тест-драйв',
    },
    configurator: {
      kicker: 'Студия конфигурации и расчёт',
      heading: 'Соберите автомобиль и рассчитайте платёж',
      description:
        'Сравните акустический комфорт, проходимость и реальные условия кредита или лизинга по всем четырём флагманским моделям.',
      tabListAria: 'Выбор модели автомобиля',
      configuredTotal: 'Итоговая стоимость',
      included: 'Включено',
      includedShort: 'Вкл.',
      exteriorPaint: 'Оттенок кузова',
      torqueLabel: 'Момент',
      rangeLabel: 'Запас хода',
      clearanceLabel: 'Клиренс',
      bars: {
        comfort: 'Комфорт и шумоизоляция',
        offRoad: 'Внедорожный потенциал',
        technology: 'Технологии и ассистенты',
        touring: 'Дальние путешествия',
      },
      estimatorTitle: 'Калькулятор платежей',
      cabinSuffix: 'Салон',
      financeTab: 'Автокредит',
      leaseTab: 'VIP лизинг',
      estPaymentLabel: (mode) =>
        mode === 'finance'
          ? 'Расчётный ежемесячный платёж (кредит)'
          : 'Расчётный ежемесячный платёж (лизинг)',
      perMonth: '/ мес.',
      termSummary: (term, paintName) =>
        `${term} мес. · ${paintName} · без учёта налогов и регистрации`,
      termLength: 'Срок договора',
      monthsShort: 'мес.',
      monthsFull: 'мес.',
      downPayment: 'Первоначальный взнос',
      tradeInValue: 'Оценка трейд-ин',
      baseMsrp: 'Базовая цена автомобиля',
      exteriorFinishRow: (paintName) => `Окраска кузова (${paintName})`,
      netBalance: 'Сумма финансирования',
      estApr: 'Расчётная ставка',
      totalInterest: 'Переплата за весь срок',
      residualValue: 'Остаточная стоимость',
      impliedRate: 'Эффективная ставка',
      reserveCta: 'Зафиксировать сборку и оставить заявку',
    },
    modal: {
      closeAria: 'Закрыть окно',
      headings: {
        testDrive: 'Запись на VIP тест-драйв',
        build: 'Бронирование вашей сборки',
        sponsor: 'Запрос на закрытую доставку',
      },
      kickers: {
        testDrive: 'Приватный шоурум или подача к дому',
        sponsor: 'Alpine Bespoke Mobility',
        buildEstimate: (paintName, payment) => `${paintName} · от ${payment}/мес.`,
      },
      submitLabels: {
        testDrive: 'Подтвердить запись',
        build: 'Отправить заявку на сборку',
        sponsor: 'Запросить расчёт доставки',
      },
      buildSummary: {
        vehicleAndPaint: 'Автомобиль и цвет',
        total: 'Итоговая цена',
        structure: 'Условия',
        estPayment: 'Платёж в месяц',
        financeLabel: 'Автокредит',
        leaseLabel: 'VIP лизинг',
      },
      fields: {
        fullName: 'Имя и фамилия',
        fullNamePlaceholder: 'Алексей Соколов',
        phone: 'Телефон',
        phonePlaceholder: '+7 (999) 555-01-94',
        email: 'Электронная почта',
        emailPlaceholder: 'name@domain.com',
        vehicle: 'Интересующая модель',
        date: 'Желаемая дата',
        handover: 'Формат встречи',
        concierge: 'Подача к дому (консьерж)',
        showroom: 'В лаунж-зоне шоурума',
        notes: 'Комментарий или авто в трейд-ин (необязательно)',
        notesPlaceholder:
          'Укажите желаемый салон, город доставки или автомобиль для оценки.',
      },
      validation: {
        name: 'Пожалуйста, укажите имя и фамилию.',
        email: 'Пожалуйста, введите корректный адрес почты.',
        phone: 'Пожалуйста, укажите корректный номер телефона.',
      },
      confirmation: {
        referencePrefix: 'Номер заявки',
        title: 'Заявка принята',
        body: (name, email, vehicle) =>
          `Спасибо, ${name}. Персональный специалист консьерж-службы свяжется с вами по адресу ${email} в течение часа для подтверждения деталей по ${vehicle}.`,
        returnBtn: 'Вернуться в шоурум',
      },
    },
    footer: {
      description:
        'Приватный цифровой шоурум рамных люксовых внедорожников, представительских гран-туреров и прямых партнёрских квот в Цюрихе, Лос-Анджелесе и Токио.',
      showroomHeading: 'Шоурум',
      loungesHeading: 'Лаунжи',
      privateDeskHeading: 'Консьерж-служба',
      links: {
        overview: 'Обзор',
        campaigns: 'Спецпредложения',
        reels: 'Видеоролики',
        gallery: 'Галерея',
        configurator: 'Конфигуратор',
      },
      cities: [
        'Беверли-Хиллз',
        'Цюрих, Парадеплац',
        'Женева, набережная',
        'Токио, Минами-Аояма',
      ],
      scheduleCta: 'Записаться на VIP тест-драйв',
      deliveryCta: 'Расчёт закрытой доставки',
      copyright: (year) => `© ${year} Meridian Motor House. Все права защищены.`,
      disclaimer:
        'Ежемесячные платежи по кредиту и лизингу носят ориентировочный характер и не включают налоги, сборы и стоимость регистрации. Финальные условия зависят от одобрения финансовых партнёров.',
    },
    paints: {
      obsidian: {
        name: 'Обсидиановый чёрный',
        finishType: 'Глубокий металлик',
      },
      champagne: {
        name: 'Шампань золото',
        finishType: 'Сатиновый металлик',
      },
      alpine: {
        name: 'Альпийский белый',
        finishType: 'Перламутровый многослойный',
      },
      forest: {
        name: 'Хвойный матовый',
        finishType: 'Экспедиционное покрытие',
      },
    },
    vehicles: {
      'rugged-suv': {
        shortName: 'Рамный внедорожник',
        category: 'Люксовый внедорожник',
        tagline:
          'Рамная конструкция, три блокировки дифференциалов, экспедиционная геометрия и ручная отделка анилиновой кожей в абсолютной тишине.',
        powertrain: '4.0L битурбо V8 (мягкий гибрид)',
        highlights: [
          'Три электромеханические блокировки дифференциалов',
          'Адаптивная пневмогидравлическая подвеска',
          'Двойное ламинированное акустическое остекление',
        ],
        telemetry: {
          torque: '850 Н·м',
          range: '870 км',
          clearance: '270 мм',
          cabinRating: '58 дБА',
        },
      },
      'flagship-suv': {
        shortName: 'Флагманский SUV',
        category: 'Представительский внедорожник',
        tagline:
          'Безупречный уровень комфорта с полноуправляемым шасси, задним представительским рядом и бесшумной тягой гибридного V8.',
        powertrain: '4.4L подзаряжаемый гибрид V8',
        highlights: [
          'Аудиосистема на 35 динамиков с шумоподавлением',
          'Задний лаунж-ряд с откидным столиком и вентиляцией',
          'Предиктивная двухкамерная пневмоподвеска',
        ],
        telemetry: {
          torque: '750 Н·м',
          range: '980 км',
          clearance: '250 мм',
          cabinRating: '54 дБА',
        },
      },
      'executive-gt': {
        shortName: 'Представительский GT',
        category: 'Флагманский седан',
        tagline:
          'Создан для спокойных трансконтинентальных переездов, а не гоночных трасс: плавная рядная «шестёрка» и эталонная шумоизоляция.',
        powertrain: '3.0L рядная «шестёрка» гибрид',
        highlights: [
          'Эталонная тишина салона 51 дБА на скорости 110 км/ч',
          'Подруливающая задняя ось на угол до 4,5°',
          'Подогрев подлокотников и отделка ореховым шпоном',
        ],
        telemetry: {
          torque: '700 Н·м',
          range: '1 090 км',
          clearance: '155 мм',
          cabinRating: '51 дБА',
        },
      },
      'hybrid-crossover': {
        shortName: 'Гибридный кроссовер',
        category: 'Люксовый кроссовер PHEV',
        tagline:
          'Городская лёгкость в сочетании с уверенным полным приводом, быстрой зарядкой и скандинавской чистотой интерьера.',
        powertrain: '2.5L двухмоторный полный привод PHEV',
        highlights: [
          '84 км хода на чистой электротяге без выбросов',
          'Векторизация тяги с режимами «Снег» и «Гравий»',
          'Панорамная крыша с электрохромным затемнением',
        ],
        telemetry: {
          torque: '560 Н·м',
          range: '950 км',
          clearance: '215 мм',
          cabinRating: '56 дБА',
        },
      },
    },
    campaignsData: {
      'winter-apr': {
        partner: 'Meridian Financial Services',
        category: 'Зимняя квота',
        title: 'Рассрочка 0% на представительские гран-туреры',
        subtitle:
          'Нулевая переплата на 60 месяцев для оставшихся седанов 2027 года плюс бесплатная закрытая доставка.',
        offerHeadline: '0.0% годовых / 60 мес.',
        terms: 'При одобрении класса Tier-1 · до окончания квоты',
        ctaLabel: 'Зафиксировать ставку',
      },
      'vip-lease': {
        partner: 'Geneva Private Leasing',
        category: 'Корпоративный флот',
        title: 'Привилегии VIP-лизинга',
        subtitle:
          'Гибкая программа на 36 месяцев с первым платежом в подарок и подменным авто в аэропорту для Sovereign LWB.',
        offerHeadline: '$1,499 / мес.',
        terms: '36 мес. · взнос $8,500 · пробег 20 тыс. км/год',
        ctaLabel: 'Забронировать лизинг',
      },
      'trade-in-bonus': {
        partner: 'Pacific Coast Motor House',
        category: 'Выгода трейд-ин',
        title: 'Бонус до $12,000 при сдаче автомобиля в трейд-ин',
        subtitle:
          'Гарантированная рыночная оценка вашего текущего люксового SUV или седана и зимний бонус на Monolith G-400 Trail.',
        offerHeadline: '+$12,000 бонус',
        terms: 'Оценка действует 14 дней · мгновенный расчёт',
        ctaLabel: 'Запросить оценку',
      },
      'alpine-hybrid-drop': {
        partner: 'Nordic Mobility Partners',
        category: 'Лимитированная серия',
        title: 'Лимитированный гибридный кроссовер Alpine Edition',
        subtitle:
          'Двадцать четыре номерных экземпляра с обогревом акустического стекла, коваными дисками и домашней зарядкой Level 2.',
        offerHeadline: '24 квоты в наличии',
        terms: 'Поставка в следующем месяце · возвратный депозит $1,000',
        ctaLabel: 'Закрепить квоту',
      },
    },
    videosData: {
      'reel-expedition': {
        reelLabel: 'Рекламный ролик 01',
        title: 'За пределами асфальта — зимний перевал',
        directorNote:
          'Съёмка на влажных базальтовых дорогах в сумерках: тяга мягкого гибрида на низах и тишина двойных стёкол на высоте.',
        durationLabel: '0:42',
        campaignTag: 'Глобальный фильм · Monolith G-400 Trail',
      },
      'reel-grand-tour': {
        reelLabel: 'Рекламный ролик 02',
        title: 'Тихий авторитет — от побережья до центра',
        directorNote:
          'Камерный вечерний ролик о плавности пневмоподвески, матричной оптике и комфорте дальних маршрутов.',
        durationLabel: '0:38',
        campaignTag: 'Представительская кампания · Sovereign & Aurelia',
      },
      'reel-alpine-feature': {
        reelLabel: 'Рекламный ролик 03',
        title: 'Безусловное присутствие — всесезонный фильм',
        directorNote:
          'Расширенный показ экстерьера, фирменной светотехники и уверенной посадки автомобиля в вечернем свете.',
        durationLabel: 'Полная версия',
        campaignTag: 'Специальный показ · Коллекция Meridian',
      },
      'reel-atelier-edition': {
        reelLabel: 'Рекламный ролик 04',
        title: 'Точность и стать — студийная съёмка',
        directorNote:
          'Детальный обзор глубины металлика, шумоизоляции салона и сбалансированной динамики гран-турера.',
        durationLabel: 'Полная версия',
        campaignTag: 'Специальный показ · Executive Collection',
      },
    },
    galleryData: {
      'gallery-01': {
        indexLabel: 'Кадр 01',
        title: 'Скульптурный этюд экстерьера',
        caption:
          'Фирменная светотехника, выверенные пропорции кузова и глубокие отражения в мягком свете шоурума.',
        category: 'Кадр кампании',
      },
      'gallery-02': {
        indexLabel: 'Кадр 02',
        title: 'Уверенный силуэт и детали',
        caption:
          'Точная подгонка внешней отделки и собранный всесезонный характер для представительских поездок.',
        category: 'Редакционный кадр',
      },
      'gallery-03': {
        indexLabel: 'Кадр 03',
        title: 'Ключевой кадр показа',
        caption:
          'Кадр из третьего рекламного ролика, подчёркивающий баланс линий и вечерний блеск кузова.',
        category: 'Стоп-кадр',
      },
    },
  },

  en: {
    promo: {
      tag: 'Winter Fleet Event',
      text: '0% APR financing across remaining 2027 allocations',
      dismissAria: 'Dismiss promotion banner',
    },
    nav: {
      showcase: 'Showcase',
      campaigns: 'Campaigns',
      spotlights: 'Spotlights',
      gallery: 'Gallery',
      configurator: 'Configurator',
      bookTestDrive: 'Book VIP Test Drive',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      primaryNavAria: 'Primary navigation',
      langSwitchAria: 'Switch interface language',
    },
    hero: {
      kickerLeft: '2027 Flagship Collection',
      kickerRight: 'Off-Roaders & Executive Tourers',
      headline: 'Built for unmarked terrain. Tailored for silent arrival.',
      description:
        'Discover bespoke body-on-frame luxury SUVs and transcontinental executive grand tourers—available through private partner allocations with transparent financing terms.',
      ctaConfigure: 'Configure & Price',
      ctaCampaigns: 'Explore Ad Campaigns',
      imageAlt:
        'Obsidian black luxury off-road SUV parked on wet volcanic basalt overlooking misty alpine peaks at twilight',
      metrics: [
        {
          label: 'All-Terrain Torque',
          suffix: ' lb-ft',
          detail: 'Twin-turbo V8 mild-hybrid output',
        },
        {
          label: 'Hybrid Range',
          suffix: ' mi',
          detail: 'Combined grand-touring autonomy',
        },
        {
          label: 'Acoustic Cabin Rating',
          suffix: ' dBA',
          detail: 'Measured at 70 mph cruising speed',
        },
        {
          label: 'Ground Clearance',
          suffix: ' in',
          detail: 'Adjustable expedition air height',
        },
      ],
      certifiedNote:
        'Certified showroom specifications across the 2027 Monolith, Sovereign, and Aurelia range',
      allocationBadge: 'Winter 2027 Allocation',
    },
    campaigns: {
      kicker: 'Partner Advertising & Limited Drops',
      heading: 'Featured dealership campaigns & financing allocations',
      description:
        'Direct incentives issued by our authorized financial houses and coastal motor studios. Select any campaign to lock priority allocation terms.',
      timerUnits: { d: 'd', h: 'h', m: 'm', s: 's' },
      timerAria: (d, h, m, s) =>
        `Offer expires in ${d} days, ${h} hours, ${m} minutes, ${s} seconds`,
      sponsorKicker: 'Presented With Alpine Bespoke Mobility',
      sponsorHeading:
        'Complimentary enclosed delivery across North America & Europe',
      sponsorDescription:
        'Every winter fleet reservation includes white-glove flatbed arrival, private handover orientation, and a 4-year scheduled expedition maintenance plan.',
      sponsorCta: 'Request Private Delivery Quote',
      sponsorImageAlt:
        'Luxury SUV winding along a misty coastal mountain pass at dusk under warm champagne horizon light',
    },
    videos: {
      kicker: 'Dual-Mode Commercial Cinema',
      heading: 'Brand reels & commercial spotlights',
      description:
        'Autoplaying broadcast cuts with custom playback controls. Swap in your own commercial URL or local MP4 file on any card at any time.',
      defaultSource: 'Default Commercial Stream',
      customUrlPrefix: 'Custom URL · ',
      localFilePrefix: 'Local File · ',
      streamUnavailable: 'Preview stream unavailable right now',
      streamFallbackHint:
        'Attach a direct MP4 link or drop a local video file below to preview your commercial cut.',
      attachToggle: 'Attach Video URL / Local MP4',
      inquireFeatured: 'Inquire About Featured Build',
      resetDefault: 'Reset Default',
      loadUrl: 'Load URL',
      chooseLocalMp4: 'Choose Local MP4',
      urlPlaceholder: 'https://example.com/commercial.mp4',
      errEmptyUrl: 'Enter a valid direct MP4 or WebM video URL.',
      errProtocol: 'Only http:// or https:// video URLs are supported.',
      errInvalidUrl: 'Please enter a complete URL starting with https://',
      errVideoFile: 'Select an MP4, WebM, or MOV video file.',
      msgUpdated: 'Stream updated.',
      msgLoadedFile: (name) => `Loaded ${name}`,
      msgRestored: 'Restored default commercial reel.',
      playAria: 'Play video',
      pauseAria: 'Pause video',
      muteAria: 'Mute video',
      unmuteAria: 'Unmute video',
      fullscreenAria: 'Enter fullscreen',
      seekAria: (title) => `Seek ${title}`,
    },
    gallery: {
      kicker: 'Editorial Stills & Campaign Archive',
      heading: 'Showroom gallery & featured plates',
      description:
        'High-resolution campaign stills from the latest Meridian showcase. Select any frame to inspect full-screen detail.',
      viewFullFrame: 'View Full Frame',
      inquire: 'Inquire',
      imageUnavailable: 'Image unavailable',
      imageUnavailableLarge: 'Unable to load this image frame',
      inspectAria: (title) => `Inspect ${title} full screen`,
      closeAria: 'Close gallery lightbox',
      prevAria: 'Previous image',
      nextAria: 'Next image',
      bookTestDrive: 'Book VIP Test Drive',
    },
    configurator: {
      kicker: 'Bespoke Studio & Calculator',
      heading: 'Configure your vehicle & estimate monthly payments',
      description:
        'Compare cabin acoustics, expedition geometry, and real-time loan or lease structures across all four signature body styles.',
      tabListAria: 'Select vehicle model',
      configuredTotal: 'Configured Total',
      included: 'Included',
      includedShort: 'Incl.',
      exteriorPaint: 'Exterior Paint Finish',
      torqueLabel: 'Torque',
      rangeLabel: 'Range',
      clearanceLabel: 'Clearance',
      bars: {
        comfort: 'Comfort & Acoustics',
        offRoad: 'Off-Road Capability',
        technology: 'Driver Technology',
        touring: 'Grand Touring Range',
      },
      estimatorTitle: 'Payment Estimator',
      cabinSuffix: 'Cabin',
      financeTab: 'Loan Finance',
      leaseTab: 'Executive Lease',
      estPaymentLabel: (mode) =>
        `Estimated ${mode === 'finance' ? 'Monthly Finance' : 'Monthly Lease'} Payment`,
      perMonth: '/ month',
      termSummary: (term, paintName) =>
        `${term} months · ${paintName} · Excluding local tax & registration`,
      termLength: 'Term Length',
      monthsShort: 'mo',
      monthsFull: 'months',
      downPayment: 'Down Payment',
      tradeInValue: 'Estimated Trade-In Value',
      baseMsrp: 'Base Vehicle MSRP',
      exteriorFinishRow: (paintName) => `Exterior Finish (${paintName})`,
      netBalance: 'Net Capitalized Balance',
      estApr: 'Estimated APR',
      totalInterest: 'Total Interest',
      residualValue: 'Residual Value',
      impliedRate: 'Implied Rate',
      reserveCta: 'Lock In Build & Reserve',
    },
    modal: {
      closeAria: 'Close modal',
      headings: {
        testDrive: 'Book a VIP Test Drive',
        build: 'Lock In Your Custom Build',
        sponsor: 'Private Delivery & Concierge Quote',
      },
      kickers: {
        testDrive: 'Private Showroom & Doorstep Handover',
        sponsor: 'Alpine Bespoke Mobility',
        buildEstimate: (paintName, payment) => `${paintName} · ${payment}/mo est.`,
      },
      submitLabels: {
        testDrive: 'Confirm VIP Appointment',
        build: 'Submit Build Reservation',
        sponsor: 'Request Delivery Quote',
      },
      buildSummary: {
        vehicleAndPaint: 'Vehicle & Paint',
        total: 'Configured Total',
        structure: 'Structure',
        estPayment: 'Est. Payment',
        financeLabel: 'Loan Finance',
        leaseLabel: 'Executive Lease',
      },
      fields: {
        fullName: 'Full Name',
        fullNamePlaceholder: 'Claire Bennett',
        phone: 'Direct Phone',
        phonePlaceholder: '+1 (310) 555-0194',
        email: 'Email Address',
        emailPlaceholder: 'claire.bennett@domain.com',
        vehicle: 'Vehicle of Interest',
        date: 'Preferred Date',
        handover: 'Handover Preference',
        concierge: 'Private Home Concierge',
        showroom: 'In-Showroom Lounge',
        notes: 'Notes or Trade-In Vehicle (Optional)',
        notesPlaceholder:
          'Share preferred exterior trim, delivery city, or trade-in model.',
      },
      validation: {
        name: 'Please enter your full name.',
        email: 'Please enter a valid email address.',
        phone: 'Please enter a valid phone number.',
      },
      confirmation: {
        referencePrefix: 'Reference',
        title: 'Request received',
        body: (name, email, vehicle) =>
          `Thank you, ${name}. A dedicated specialist from our partner concierge desk will contact you at ${email} within one business hour to confirm your ${vehicle} details.`,
        returnBtn: 'Return to Showroom',
      },
    },
    footer: {
      description:
        'Private digital showroom curating body-on-frame luxury off-roaders, executive grand tourers, and direct partner allocations across Zurich, Los Angeles, and Tokyo.',
      showroomHeading: 'Showroom',
      loungesHeading: 'Lounges',
      privateDeskHeading: 'Private Desk',
      links: {
        overview: 'Overview',
        campaigns: 'Ad Campaigns',
        reels: 'Commercial Reels',
        gallery: 'Gallery',
        configurator: 'Configurator',
      },
      cities: [
        'Beverly Hills',
        'Zurich Paradeplatz',
        'Geneva Lakefront',
        'Tokyo Minami-Aoyama',
      ],
      scheduleCta: 'Schedule VIP Test Drive',
      deliveryCta: 'Enclosed Delivery Quote',
      copyright: (year) => `© ${year} Meridian Motor House. All rights reserved.`,
      disclaimer:
        'Monthly loan and lease estimates are illustrative only and exclude destination charges, taxes, title, and registration fees. Final terms subject to credit approval by partner financial institutions.',
    },
    paints: {
      obsidian: { name: 'Obsidian Black', finishType: 'Deep Metallic Clearcoat' },
      champagne: { name: 'Champagne Gold', finishType: 'Satin Liquid Metallic' },
      alpine: { name: 'Alpine White', finishType: 'Pearlescent Multi-Coat' },
      forest: { name: 'Forest Matte', finishType: 'Low-Sheen Expedition Finish' },
    },
    vehicles: {
      'rugged-suv': {
        shortName: 'Rugged Off-Road SUV',
        category: 'Rugged Luxury Off-Roader',
        tagline:
          'Body-on-frame architecture with triple locking differentials, portal-grade geometry, and whisper-quiet hand-stitched aniline leather.',
        powertrain: '4.0L Twin-Turbo V8 Mild-Hybrid',
        highlights: [
          'Triple electro-mechanical differential locks',
          'Adaptive air-hydraulic expedition suspension',
          'Double-laminated acoustic alpine glazing',
        ],
        telemetry: {
          torque: '627 lb-ft',
          range: '540 mi',
          clearance: '10.6 in',
          cabinRating: '58 dBA',
        },
      },
      'flagship-suv': {
        shortName: 'Flagship Luxury SUV',
        category: 'Flagship Full-Size SUV',
        tagline:
          'Unrivaled executive sanctuary across three continents with rear-axle steering, executive lounge seating, and silent hybrid torque.',
        powertrain: '4.4L Plug-In Hybrid V8',
        highlights: [
          'Active noise-cancelling 35-speaker reference audio',
          'Rear executive reclining suite with deployable table',
          'Predictive road-scanning dual-chamber air suspension',
        ],
        telemetry: {
          torque: '553 lb-ft',
          range: '610 mi',
          clearance: '9.8 in',
          cabinRating: '54 dBA',
        },
      },
      'executive-gt': {
        shortName: 'Executive Grand Tourer',
        category: 'Executive Flagship Sedan',
        tagline:
          'Engineered strictly for transcontinental serenity rather than lap times—combining effortless inline-six hybrid composure with handcrafted cabin craft.',
        powertrain: '3.0L Inline-6 Turbo Hybrid',
        highlights: [
          'Industry-benchmark 51 dBA cabin acoustic rating at 70 mph',
          '4.5-degree rear-wheel steering for tight urban poise',
          'Heated open-pore walnut armrests and infrared comfort panels',
        ],
        telemetry: {
          torque: '516 lb-ft',
          range: '680 mi',
          clearance: '6.1 in',
          cabinRating: '51 dBA',
        },
      },
      'hybrid-crossover': {
        shortName: 'Modern Hybrid Crossover',
        category: 'Hybrid Luxury Crossover',
        tagline:
          'Daily urban poise fused with confident all-weather grip, fast-charging EV commuter range, and minimalist Scandinavian-inspired ergonomics.',
        powertrain: '2.5L Dual-Motor AWD Plug-In Hybrid',
        highlights: [
          '52 miles pure-electric zero-emission daily range',
          'Torque-vectoring all-wheel drive with snow & gravel modes',
          'Panoramic electrochromic tint glass roof',
        ],
        telemetry: {
          torque: '412 lb-ft',
          range: '590 mi',
          clearance: '8.4 in',
          cabinRating: '56 dBA',
        },
      },
    },
    campaignsData: {
      'winter-apr': {
        partner: 'Meridian Financial Services',
        category: 'Winter Fleet Allocation',
        title: '0% APR Financing on Executive Grand Tourers',
        subtitle:
          'Zero interest across 60 months on remaining 2027 salon builds, plus complimentary enclosed white-glove delivery nationwide.',
        offerHeadline: '0.0% APR / 60 mo',
        terms: 'Tier-1 approval · Ends with winter allocation',
        ctaLabel: 'Claim Financing Offer',
      },
      'vip-lease': {
        partner: 'Geneva Private Leasing',
        category: 'Corporate Fleet Program',
        title: 'VIP Executive Lease Privilege',
        subtitle:
          'Flexible 36-month allocations with first payment waived and dedicated airport valet swap on Sovereign LWB models.',
        offerHeadline: '$1,499 / mo',
        terms: '36 mo · $8,500 due at signing · 12k mi/yr',
        ctaLabel: 'Reserve Lease Terms',
      },
      'trade-in-bonus': {
        partner: 'Pacific Coast Motor House',
        category: 'Equity Appreciation',
        title: 'Up to $12,000 Heritage Trade-In Bonus',
        subtitle:
          'Bring any qualifying luxury SUV or grand tourer to unlock guaranteed wholesale valuation plus winter bonus credit toward a Monolith G-400 Trail.',
        offerHeadline: '+$12,000 Credit',
        terms: 'Appraisal valid 14 days · Instant equity check',
        ctaLabel: 'Request Appraisal',
      },
      'alpine-hybrid-drop': {
        partner: 'Nordic Mobility Partners',
        category: 'Limited Allocation Drop',
        title: 'Alpine Edition Hybrid Crossover',
        subtitle:
          'Twenty-four serialized builds outfitted with heated acoustic glass, forged satin-silver wheels, and complimentary Level 2 home charger installation.',
        offerHeadline: '24 Units Reserved',
        terms: 'Deliveries begin next month · $1,000 refundable hold',
        ctaLabel: 'Lock Build Slot',
      },
    },
    videosData: {
      'reel-expedition': {
        reelLabel: 'Commercial Spotlight 01',
        title: 'Built Beyond Pavement — The Winter Ridge Film',
        directorNote:
          'Captured across wet basalt passes at twilight, highlighting low-end mild-hybrid torque and whisper-quiet laminated glass at altitude.',
        durationLabel: '0:42 Cut',
        campaignTag: 'Global Brand Film · Monolith G-400 Trail',
      },
      'reel-grand-tour': {
        reelLabel: 'Commercial Spotlight 02',
        title: 'Quiet Authority — Coastline to Penthouse',
        directorNote:
          'An intimate dusk study of air-suspension poise, adaptive matrix lighting, and uninterrupted grand touring serenity.',
        durationLabel: '0:38 Cut',
        campaignTag: 'Executive Campaign · Sovereign LWB & Aurelia',
      },
      'reel-alpine-feature': {
        reelLabel: 'Commercial Spotlight 03',
        title: 'Unbroken Presence — All-Season Feature Cut',
        directorNote:
          'An extended showroom reel showcasing exterior stance, bespoke lighting geometry, and composed road presence in low light.',
        durationLabel: 'Feature Cut',
        campaignTag: 'Featured Spotlight · Meridian Collection',
      },
      'reel-atelier-edition': {
        reelLabel: 'Commercial Spotlight 04',
        title: 'Precision & Poise — Twilight Studio Reel',
        directorNote:
          'A close-focus visual study highlighting cabin quietness, metallic surface depth, and effortless touring composure.',
        durationLabel: 'Feature Cut',
        campaignTag: 'Featured Spotlight · Executive Collection',
      },
    },
    galleryData: {
      'gallery-01': {
        indexLabel: 'Plate 01',
        title: 'Sculpted Exterior Study',
        caption:
          'Signature lighting lines, tailored bodywork proportions, and dark metallic reflections captured in showroom lighting.',
        category: 'Campaign Still',
      },
      'gallery-02': {
        indexLabel: 'Plate 02',
        title: 'Commanding Stance & Detail',
        caption:
          'Precision-finished exterior trim and composed all-season presence tailored for executive arrival.',
        category: 'Editorial Frame',
      },
      'gallery-03': {
        indexLabel: 'Plate 03',
        title: 'Spotlight Feature Frame',
        caption:
          'Still frame from Commercial Spotlight 03 highlighting silhouette balance and evening surface sheen.',
        category: 'Film Still',
      },
    },
  },
};
