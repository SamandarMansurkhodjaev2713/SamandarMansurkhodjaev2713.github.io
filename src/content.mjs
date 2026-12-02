/**
 * BYRO editorial content model.
 * Source of factual claims: https://byro.team/ (reviewed 2026-11-03).
 * English translations and narrative framing are drafts pending client approval.
 */

export const languages = ['ru', 'en'];

export const content = {
  ru: {
    langName: 'РУС', alternateName: 'ENG',
    nav: { work: 'Проекты', expertise: 'Направления', studio: 'О нас', contact: 'Контакты', menu: 'Меню', close: 'Закрыть', all: 'Все проекты' },
    hero: { eyebrow: 'Продакшн · Сценография · Культура', lineOne: 'ПРИДАЁМ ФОРМУ', lineTwo: 'СМЫСЛАМ.', cta: 'Исследовать проекты', hint: 'Прокрутите, чтобы раскрыть сцену', index: '01 / Вход' },
    opening: { eyebrow: 'Всё начинается с замысла', head: 'SHAPING WORLDS,\nMEANINGS,\nCOMMUNITIES.', text: 'Мы продумываем и создаём события и культурную программу, сценографию и спецпроекты — придаём форму смыслам.', note: 'Камерные и масштабные проекты. Один принцип: точность идеи и её воплощения.' },
    work: { eyebrow: '01 / Избранные проекты', heading: 'СОЗДАННЫЕ\nМИРЫ', hint: 'Наведите курсор, чтобы увидеть проект', mobileHint: 'Коснитесь проекта, чтобы открыть историю', all: 'Все проекты', view: 'Смотреть проект' },
    interlude: { eyebrow: 'Между идеей и воплощением', heading: 'ПРОСТРАНСТВО\nСТАНОВИТСЯ\nСОБЫТИЕМ.', text: 'Режиссура, сценография и продюсирование объединяются, чтобы идея обрела материальную форму.' },
    expertise: { eyebrow: '02 / Что мы делаем', heading: 'ОТ ИДЕИ\nК ОПЫТУ', intro: 'Три направления одной практики: продумывать, создавать и воплощать.' },
    studio: { eyebrow: '03 / О BYRO', heading: 'ТЕАТРАЛЬНОЕ\nМЫШЛЕНИЕ.\nПРОДЮСЕРСКАЯ\nТОЧНОСТЬ.', lead: 'BYRO — продакшн-компания с театральными корнями и опытом работы в премиальном сегменте.', more: 'Подробнее о команде', founderEyebrow: 'Основатели' },
    contact: { eyebrow: '04 / Следующий проект', heading: 'У ВАШЕЙ\nИДЕИ ЕСТЬ\nПРОСТРАНСТВО.', lead: 'Расскажите нам о будущем событии, пространстве или сотрудничестве.', cta: 'Обсудить проект', portfolio: 'Запросить полное портфолио', email: 'Электронная почта', phone: 'Телефон', location: 'Москва, Россия' },
    archive: { eyebrow: 'Все проекты BYRO', heading: 'АРХИВ\nСОБЫТИЙ', intro: 'От камерных встреч до масштабных культурных программ и пространственных проектов.', filterAll: 'Все', filterEvent: 'События', filterSet: 'Сценография', filterSpecial: 'Спецпроекты', empty: 'По этому фильтру пока нет проектов.' },
    case: { back: 'Все проекты', next: 'Следующий проект', details: 'О проекте', gallery: 'Моменты и пространство', year: 'Год', location: 'Площадка', format: 'Формат', share: 'Поделиться', contact: 'Обсудить похожий проект' },
    services: { eyebrow: 'Направления BYRO', heading: 'ТРИ ФОРМЫ\nОДНОГО\nПОДХОДА.', intro: 'Соединяем художественное мышление и точную организацию сложных событий и пространств.', work: 'Смотреть проекты' },
    about: { eyebrow: 'Команда BYRO', heading: 'ЗА КАЖДОЙ\nДЕТАЛЬЮ —\nЗАМЫСЕЛ.', intro: 'Наш подход объединяет режиссуру, сценографию и навыки опытного продюсера.', expertise: 'Ключевая экспертиза', oxanaFocus: 'Продюсирование, управление проектами и процессами.', ravshanaFocus: 'Художественная логика, нарратив и сценография.', cta: 'Начать диалог' },
    footer: { note: 'События · Сценография · Спецпроекты', legal: '© BYRO. Материалы принадлежат правообладателям.', top: 'Наверх', policy: 'Политика конфиденциальности' },
  },
  en: {
    langName: 'ENG', alternateName: 'РУС',
    nav: { work: 'Work', expertise: 'Expertise', studio: 'Studio', contact: 'Contact', menu: 'Menu', close: 'Close', all: 'All projects' },
    hero: { eyebrow: 'Production · Scenography · Culture', lineOne: 'GIVING IDEAS', lineTwo: 'FORM.', cta: 'Explore our work', hint: 'Scroll to reveal the scene', index: '01 / Entrance' },
    opening: { eyebrow: 'Everything starts with an idea', head: 'SHAPING WORLDS,\nMEANINGS,\nCOMMUNITIES.', text: 'We conceive and produce events, cultural programmes, scenography and special projects — giving ideas tangible form.', note: 'Intimate gatherings and large-scale productions. One principle: intention carried through to execution.' },
    work: { eyebrow: '01 / Selected projects', heading: 'WORLDS\nBROUGHT\nTO LIFE', hint: 'Hover to reveal a project', mobileHint: 'Tap to explore a project', all: 'Explore all projects', view: 'View project' },
    interlude: { eyebrow: 'Between concept and creation', heading: 'SPACE\nBECOMES\nEXPERIENCE.', text: 'Direction, scenography and production come together to give an idea physical form.' },
    expertise: { eyebrow: '02 / What we do', heading: 'FROM IDEA\nTO EXPERIENCE', intro: 'Three disciplines within one practice: conceive, shape and produce.' },
    studio: { eyebrow: '03 / About BYRO', heading: 'THEATRICAL\nTHINKING.\nPRODUCTION\nPRECISION.', lead: 'BYRO is a production company with theatrical roots and experience in the premium sector.', more: 'Meet the team', founderEyebrow: 'Founders' },
    contact: { eyebrow: '04 / Your next project', heading: 'GIVE YOUR\nIDEA ROOM\nTO EXIST.', lead: 'Tell us about an upcoming event, environment or collaboration.', cta: 'Discuss a project', portfolio: 'Request the full portfolio', email: 'Email', phone: 'Phone', location: 'Moscow, Russia' },
    archive: { eyebrow: 'All BYRO projects', heading: 'AN ARCHIVE\nOF EVENTS', intro: 'From intimate encounters to large-scale cultural programmes and spatial experiences.', filterAll: 'All', filterEvent: 'Events', filterSet: 'Scenography', filterSpecial: 'Special projects', empty: 'No projects in this category yet.' },
    case: { back: 'All projects', next: 'Next project', details: 'About the project', gallery: 'Moments & space', year: 'Year', location: 'Venue', format: 'Format', share: 'Share', contact: 'Discuss a similar project' },
    services: { eyebrow: 'BYRO expertise', heading: 'THREE FORMS.\nONE\nAPPROACH.', intro: 'We combine artistic thinking with the precise orchestration of complex events and spaces.', work: 'Explore the projects' },
    about: { eyebrow: 'The BYRO team', heading: 'BEHIND EVERY\nDETAIL,\nAN IDEA.', intro: 'Our practice brings together direction, scenography and the discipline of experienced producers.', expertise: 'Core expertise', oxanaFocus: 'Production, project management and process design.', ravshanaFocus: 'Artistic vision, narrative and scenography.', cta: 'Start a conversation' },
    footer: { note: 'Events · Scenography · Special projects', legal: '© BYRO. All materials belong to their respective owners.', top: 'Back to top', policy: 'Privacy policy' },
  },
};

export const services = [
  { id: 'events', number: '01', category: 'event', media: 'cathedral-02', ru: { title: 'События', text: 'Концерты и перформансы, презентации, открытия и премьеры, специальные показы, гала-ужины и аукционы.' }, en: { title: 'Events', text: 'Concerts and performances, presentations, openings and premieres, private screenings, gala dinners and auctions.' } },
  { id: 'set-design', number: '02', category: 'set', media: 'sminex-01', ru: { title: 'Сет-дизайн', text: 'Оформление пространств, сезонный декор, сценография показов, стенды, экспозиции и витрины.' }, en: { title: 'Set design', text: 'Spatial design, seasonal installations, runway scenography, exhibition stands, displays and showcases.' } },
  { id: 'integrations', number: '03', category: 'special', media: 'zarina-01', ru: { title: 'Коммерческие интеграции', text: 'Поп-ап форматы, партнёрские интеграции и сезонные активации.' }, en: { title: 'Brand integrations', text: 'Pop-ups, collaborative projects, partnerships and seasonal activations.' } },
];

export const founders = [
  { id: 'oxana', ru: { name: 'Оксана Алленс', bio: 'Работает в событийной индустрии с 2008 года. Участвовала в проектах для девелоперов, ювелирных брендов, культурных и дипломатических инициатив. Руководила событиями от камерных ужинов до участия в крупных международных форумах.' }, en: { name: 'Oksana Allens', bio: 'Working in the events industry since 2008. Her experience includes development, jewellery, cultural and diplomatic projects, from intimate dinners to major international forums.' } },
  { id: 'ravshana', ru: { name: 'Равшана Халикова', bio: 'С 2013 года работает на пересечении культуры, маркетинга и пространственной режиссуры. В портфолио — проекты для ювелирных брендов и домов моды, музейные выставки, перформансы и события культурных институций.' }, en: { name: 'Ravshana Khalikova', bio: 'Since 2013, her practice has spanned culture, marketing and spatial direction, including projects for jewellery and fashion houses, museum exhibitions, performances and cultural institutions.' } },
];

/**
 * All project names and factual metadata originate from BYRO's published website.
 * Additional explanatory prose remains a draft for client review.
 */
export const projects = [
  { id: 'pushkin-museum', year: '2023', type: 'event', media: ['pushkin-01','pushkin-02','pushkin-03'], featured: true,
    ru: { title: 'Закрытый приём и концерт в Пушкинском музее', short: 'Пушкинский музей', venue: 'ГМИИ им. А. С. Пушкина, Москва', subtitle: 'Закрытый приём и концерт в музейном пространстве.' },
    en: { title: 'Private reception and concert at the Pushkin Museum', short: 'Pushkin Museum', venue: 'Pushkin State Museum of Fine Arts, Moscow', subtitle: 'A private reception and concert within a museum setting.' } },
  { id: 'cathedral', year: '2023', type: 'event', media: ['cathedral-01','cathedral-02','cathedral-03'], featured: true,
    ru: { title: 'Концерт и презентация в кафедральном соборе', short: 'Кафедральный собор', venue: 'Собор святых Петра и Павла, Москва', subtitle: 'Концерт и презентация в историческом пространстве собора.' },
    en: { title: 'Concert and presentation in a cathedral', short: 'The Cathedral', venue: 'St Peter and Paul Cathedral, Moscow', subtitle: 'A concert and presentation in a historic cathedral.' } },
  { id: 'zarina-rogov', year: '2025', type: 'event', media: ['zarina-01','zarina-02','zarina-03'], featured: true,
    ru: { title: 'Презентация коллекции ZARINA × ROGOV', short: 'ZARINA × ROGOV', venue: 'Культурный центр BLAR', subtitle: 'Презентация коллекции в пространстве культурного центра.' },
    en: { title: 'ZARINA × ROGOV collection presentation', short: 'ZARINA × ROGOV', venue: 'BLAR Cultural Centre', subtitle: 'A fashion collection presentation at a cultural venue.' } },
  { id: 'hamlet', year: '2024', type: 'event', media: ['hamlet-01','hamlet-02','hamlet-03'], featured: true,
    ru: { title: 'Закрытый показ спектакля «Гамлет»', short: 'Гамлет', venue: 'Театр «Около дома Станиславского»', subtitle: 'Закрытый показ спектакля в театре «Около дома Станиславского».' },
    en: { title: 'Private performance of Hamlet', short: 'Hamlet', venue: 'Okolo Theatre, Moscow', subtitle: 'A private theatre performance of Hamlet.' } },
  { id: 'sminex', year: '', type: 'set', media: ['sminex-01','sminex-02','sminex-03'], featured: true,
    ru: { title: 'Археологическая выставка-презентация Sminex', short: 'Sminex', venue: 'Noodome', subtitle: 'Выставка-презентация девелоперского проекта в пространстве Noodome.' },
    en: { title: 'Sminex archaeological exhibition presentation', short: 'Sminex', venue: 'Noodome', subtitle: 'An archaeological exhibition presenting a development project at Noodome.' } },
  { id: 'art-auction', year: '', type: 'event', media: ['auction-01','auction-02','auction-03'], featured: true,
    ru: { title: 'Закрытый аукцион современного искусства', short: 'Аукцион искусства', venue: '', subtitle: 'Закрытый аукцион современного искусства.' },
    en: { title: 'Private contemporary art auction', short: 'Art Auction', venue: '', subtitle: 'A private contemporary art auction.' } },
  { id: 'circus', year: '', type: 'event', media: ['circus-01','circus-02'], featured: false,
    ru: { title: 'Семейный день в эстетике старого цирка', short: 'Старый цирк', venue: '', subtitle: 'Новогоднее семейное событие для международной консалтинговой компании.' },
    en: { title: 'Family day inspired by an old-world circus', short: 'Old Circus', venue: '', subtitle: 'A New Year family event for an international consulting company.' } },
  { id: 'blazar', year: '', type: 'event', media: [], featured: false,
    ru: { title: 'Закрытый показ ярмарки современного искусства Blazar', short: 'Blazar', venue: '', subtitle: 'Закрытый показ ярмарки современного искусства для сотрудников международной ИТ-компании.' },
    en: { title: 'Private viewing of the Blazar contemporary art fair', short: 'Blazar', venue: '', subtitle: 'A private viewing for an international technology company.' } },
  { id: 'winter-moscow', year: '', type: 'event', media: ['winter-01','winter-02'], featured: false,
    ru: { title: 'Серия городских мероприятий «Зима в Москве»', short: 'Зима в Москве', venue: 'Москва', subtitle: 'Серия городских новогодних мероприятий.' },
    en: { title: 'Winter in Moscow city event series', short: 'Winter in Moscow', venue: 'Moscow', subtitle: 'A series of city-wide New Year events.' } },
  { id: 'alfa-bank', year: '', type: 'event', media: [], featured: false,
    ru: { title: 'Интеллектуальная игра для Альфа-Банка', short: 'Альфа-Банк', venue: 'Гостиница «Метрополь»', subtitle: 'Интеллектуальная игра для Альфа-Банка.' },
    en: { title: 'Alfa-Bank intellectual game', short: 'Alfa-Bank', venue: 'Metropol Hotel', subtitle: 'An intellectual game for Alfa-Bank.' } },
  { id: 'product-launch', year: '', type: 'special', media: [], featured: false,
    ru: { title: 'Презентация премиального продукта', short: 'Презентация продукта', venue: '', subtitle: 'Презентация нового продукта международного производителя премиальной бытовой техники.' },
    en: { title: 'Premium product launch', short: 'Product launch', venue: '', subtitle: 'A product launch for an international premium appliance manufacturer.' } },
  { id: 'mr-group', year: '', type: 'special', media: [], featured: false,
    ru: { title: 'Серия активаций MR GROUP', short: 'MR GROUP', venue: 'Кинотеатр «Художественный»', subtitle: 'Серия бренд-активаций в кинотеатре «Художественный».' },
    en: { title: 'MR GROUP brand activation series', short: 'MR GROUP', venue: 'Khudozhestvenny Cinema', subtitle: 'A series of brand activations at a historic cinema.' } },
  { id: 'symphony', year: '', type: 'special', media: [], featured: false,
    ru: { title: 'Symphony 34 в Музее русского импрессионизма', short: 'Symphony 34', venue: 'Музей русского импрессионизма', subtitle: 'Интеграция жилого комплекса Symphony 34 в музейную выставку.' },
    en: { title: 'Symphony 34 at the Museum of Russian Impressionism', short: 'Symphony 34', venue: 'Museum of Russian Impressionism', subtitle: 'A residential project integration into a museum exhibition.' } },
  { id: 'estate', year: '', type: 'event', media: [], featured: false,
    ru: { title: 'Презентация усадьбы в Орлово-Давыдовском', short: 'Орлово-Давыдовское', venue: '', subtitle: 'Презентация усадьбы.' },
    en: { title: 'Orlovo-Davydovskoe estate presentation', short: 'Orlovo-Davydovskoe', venue: '', subtitle: 'An estate presentation.' } },
  { id: 'print', year: '', type: 'special', media: [], featured: false,
    ru: { title: 'Подарок для друзей и клиентов «Яков и Партнёры»', short: 'Яков и Партнёры', venue: '', subtitle: 'Подарочный проект для друзей и клиентов бренда.' },
    en: { title: 'A gift for friends and clients of Yakov & Partners', short: 'Yakov & Partners', venue: '', subtitle: 'A gifting project for clients and friends of the brand.' } },
  { id: 'graphic', year: '', type: 'set', media: [], featured: false,
    ru: { title: 'Полиграфия', short: 'Полиграфия', venue: '', subtitle: 'Полиграфические проекты.' },
    en: { title: 'Print and graphic production', short: 'Print', venue: '', subtitle: 'Printed and graphic projects.' } },
];
