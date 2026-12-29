// Rixos Travel Egypt — логика сайта (переводы — в i18n.js)

// Видео — MP4 (H.264): играет во всех браузерах, включая iPhone
const VEXT = "mp4";
const vsrc = path => path;
document.documentElement.classList.add("loaded");

// Ленивая загрузка: фоновые картинки и видео подгружаются, только когда до них доскроллили
const bgIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.style.backgroundImage = `url(${e.target.dataset.bg})`;
  bgIO.unobserve(e.target);
}), { rootMargin: "700px 0px" });
const lazyBg = root => root.querySelectorAll("[data-bg]").forEach(el => bgIO.observe(el));

// ---------- Контакты (менять здесь) ----------
const CONTACTS = {
  phone: "201224057253",            // TODO: подтвердить, что это WhatsApp-номер
  telegram: "Haytham_trib85"
};
const waLink = (text) => `https://wa.me/${CONTACTS.phone}?text=${encodeURIComponent(text || M().hi)}`;
const refreshLinks = () => document.querySelectorAll(".js-wa").forEach(a => { a.href = waLink(); a.target = "_blank"; a.rel = "noopener"; });
document.querySelectorAll(".js-tg").forEach(a => { a.href = `https://t.me/${CONTACTS.telegram}`; a.target = "_blank"; a.rel = "noopener"; });
// Viber открывается в приложении; номер тот же, что у WhatsApp
document.querySelectorAll(".js-vb").forEach(a => { a.href = `viber://chat?number=%2B${CONTACTS.phone}`; });
document.querySelectorAll(".js-tel").forEach(a => { a.href = `tel:+${CONTACTS.phone}`; });

// ---------- Экскурсии: сначала город выезда, внутри — категория ----------
// Цены за взрослого, по egypt24.online; чего там нет — цены Хайсама. img: "" — карточка без фото.
const CITIES_FROM = [
  { id: "sharm",    name: "Из Шарм-эль-Шейха" },
  { id: "hurghada", name: "Из Хургады", note: "Из Сахль-Хашиш, Эль-Гуны и Макади-Бей доплата за машину до Хургады и обратно — $10–20 за всех." },
  { id: "cairo",    name: "Из Каира", note: "Билеты в музеи и к пирамидам вы оплачиваете сами на месте." },
  { id: "alex",     name: "Из Александрии" },
  { id: "alamein",  name: "Из Эль-Аламейна" }
];
const CATEGORIES = [
  { id: "history", name: "Исторические" },
  { id: "sea",     name: "Морские" },
  { id: "safari",  name: "Сафари" },
  { id: "leisure", name: "Шоу и отдых" }
];
const TOURS = [
  { from: "sharm", cat: "history", title: "Каир на большом автобусе", img: "content/photos/stock/grand-museum.webp", tags: ["новый музей", "ежедневно", "обед"], text: "Новый Большой Египетский музей, пирамиды Гизы, Сфинкс, обед.", price: "$85", per: "за взрослого" },
  { from: "sharm", cat: "history", title: "Каир мини-группой", img: "content/photos/stock/sphinx.webp", tags: ["микроавтобус", "возврат к 22:00"], text: "Новый Большой Египетский музей, пирамиды Гизы, Сфинкс, обед. Дни выезда — в мессенджере.", price: "$110", per: "за взрослого" },
  { from: "sharm", cat: "history", title: "Каир на самолёте", img: "content/photos/stock/cairo-plane-group.webp", tags: ["самолёт", "русскоговорящий гид"], text: "Без долгой дороги: новый Большой Египетский музей, пирамиды Гизы, Сфинкс, обед.", price: "$265", per: "за взрослого · индивидуально — $610 за двоих" },
  { from: "sharm", cat: "history", title: "Каир на индивидуальном микроавтобусе", img: "content/photos/stock/giza.webp", tags: ["от 2 человек", "только ваша компания"], text: "Новый Большой Египетский музей, пирамиды Гизы, Сфинкс. Цена зависит от количества человек.", price: "по запросу", per: "" },
  { from: "sharm", cat: "history", title: "Каир со старым музеем", img: "content/photos/stock/egyptian-museum.webp", tags: ["ежедневно", "обед"], text: "Национальный музей на площади Тахрир, пирамиды Гизы, Сфинкс, обед.", price: "$90", per: "за взрослого" },
  { from: "sharm", cat: "history", title: "Каир «История Египта»", img: "content/photos/stock/hanging-church.webp", tags: ["индивидуальный микроавтобус", "русскоговорящий гид"], text: "Новый Большой Египетский музей, пирамиды Гизы, православный собор, обед. Дорога и гид включены.", price: "$480", per: "за двоих" },
  { from: "sharm", cat: "history", title: "Каир и Александрия за 2 дня", img: "content/photos/stock/pyramids-sunset.webp", tags: ["среда и четверг", "гостиница и обеды"], text: "Каир: новый музей, пирамиды, Сфинкс. Александрия: амфитеатр, цитадель Кайтбай, библиотека.", price: "$180", per: "за взрослого" },
  { from: "sharm", cat: "history", title: "Луксор на самолёте", img: "content/photos/stock/karnak.webp", tags: ["самолёт", "русскоговорящий гид"], text: "Храмовый комплекс Карнак, храм царицы Хатшепсут, Долина царей, обед.", price: "$265", per: "за взрослого" },
  { from: "sharm", cat: "history", title: "Монастырь Св. Екатерины и гора Моисея", img: "content/photos/stock/st-catherine.webp", tags: ["вс, ср, пт", "выезд в 19:30"], text: "Ночной подъём на гору Моисея, рассвет на вершине, завтрак и монастырь. Нужна хорошая физическая форма.", price: "$30", per: "за взрослого" },
  { from: "sharm", cat: "history", title: "Иордания — Петра и Акаба", img: "content/photos/stock/petra.webp", tags: ["ночной выезд", "паром"], text: "Паром до Акабы, Петра: Эль-Хазне, амфитеатр, гробницы. Обед и прогулка по Акабе.", price: "$240", per: "за взрослого" },
  { from: "sharm", cat: "history", title: "Монастырь Св. Екатерины и Дахаб", img: "content/photos/stock/mount-sinai.webp", tags: ["пн и чт", "6:00–16:00"], text: "Монастырь, Неопалимая купина и колодец Моисея, затем обед и рынок в Дахабе. Без подъёма на гору.", price: "$22", per: "за взрослого" },
  { from: "sharm", cat: "history", title: "Иерусалим и Вифлеем", img: "content/photos/stock/aqaba.webp", tags: ["вт и чт", "автобус"], text: "Храм Рождества, Старый город, Храм Гроба Господня, Стена Плача, Мёртвое море. Выезды уточняйте заранее.", price: "$295", per: "за взрослого" },
  { from: "sharm", cat: "sea", title: "Морская прогулка с дайвингом «всё в одном»", img: "content/photos/stock/divers.webp", tags: ["8:30–17:00", "обед"], text: "Снорклинг на рифах, погружение с аквалангом, обед «шведский стол», Белый остров.", price: "$50", per: "за взрослого" },
  { from: "sharm", cat: "sea", title: "Батискаф", img: "content/photos/stock/glass-boat.webp", tags: ["2 часа", "для всей семьи"], text: "Рифы через стекло нижней палубы под водой.", price: "$32", per: "за взрослого" },
  { from: "sharm", cat: "sea", title: "Рас-Мохаммед на яхте и Белый остров", img: "content/photos/stock/white-island.webp", tags: ["ср, пт, вс", "8:00–17:00"], text: "Три остановки в море у заповедника, плавание с маской, обед и напитки на яхте.", price: "$35", per: "за взрослого" },
  { from: "sharm", cat: "sea", title: "Остров Тиран", img: "content/photos/stock/yacht.webp", tags: ["8:00–16:00", "обед"], text: "Яхта к острову Тиран, две-три остановки у коралловых рифов, обед и напитки.", price: "$30", per: "за взрослого" },
  { from: "sharm", cat: "sea", title: "Рас-Мохаммед на автобусе", img: "content/photos/stock/ras-mohammed.webp", tags: ["8:00–14:00", "билет включён"], text: "Ворота Аллаха, две остановки для плавания, мангровая роща и солёное озеро Желаний.", price: "$20", per: "за взрослого" },
  { from: "sharm", cat: "sea", title: "Дайвинг: погружение с аквалангом", img: "content/photos/stock/padi.webp", tags: ["8:00–17:00", "с инструктором"], text: "Погружение до 10 метров на 10–15 минут, две остановки для плавания с маской, снаряжение.", price: "$30", per: "за взрослого" },
  { from: "sharm", cat: "sea", title: "Полёт на парашюте за катером", img: "content/photos/stock/coral-reef.webp", tags: ["ежедневно", "10 минут"], text: "Полёт над Красным морем, одному или вдвоём. Опыт не нужен, трансфер включён.", price: "$25", per: "за взрослого" },
  { from: "sharm", cat: "safari", title: "Мега сафари", img: "content/photos/stock/buggy.webp", tags: ["8:00–16:00", "завтрак и обед"], text: "Квадроциклы и багги, чай с бедуинами, верблюды, катание на бананах.", price: "$50", per: "за взрослого" },
  { from: "sharm", cat: "safari", title: "Сафари на квадроциклах: рассвет или закат", img: "content/photos/stock/quad-road.webp", tags: ["4:00–7:00", "15:00–18:00"], text: "45 минут на квадроциклах до бедуинской деревни, рассвет или закат в пустыне и чай.", price: "$20", per: "за взрослого" },
  { from: "sharm", cat: "safari", title: "Супер сафари с бедуинской вечеринкой", img: "content/photos/stock/quad-sunset.webp", tags: ["16:30–20:30", "ужин"], text: "45 минут на квадроциклах, верблюды, ужин и шоу: танура, танец живота, факиры.", price: "$25", per: "за взрослого" },
  { from: "sharm", cat: "safari", title: "Цветной каньон и Дахаб", img: "content/photos/stock/colored-canyon.webp", tags: ["6:00–17:00", "джип"], text: "Квадроцикл, бедуинская деревня, кальян, чай, верблюды, завтрак, снорклинг.", price: "$55", per: "за взрослого" },
  { from: "sharm", cat: "safari", title: "Голубая лагуна и Цветной каньон", img: "content/photos/stock/dahab.webp", tags: ["7:00–18:30", "обед"], text: "Прогулка по каньону, бедуинская деревня, верблюды, плавание с маской в лагуне и Дахаб.", price: "$20", per: "за взрослого" },
  { from: "sharm", cat: "safari", title: "Экстрим: квадроциклы, море и парашют", img: "content/photos/stock/desert-road.webp", tags: ["ежедневно", "обед"], text: "Квадроциклы по пустыне, купание в Красном море, полёт на парашюте, верблюды и обед.", price: "$65", per: "за взрослого" },
  { from: "sharm", cat: "leisure", title: "Шоу дельфинов", img: "content/photos/stock/dolphin.webp", tags: ["кроме воскресенья", "13:30"], text: "Представление с дельфинами — понравится и детям, и взрослым.", price: "$25", per: "за взрослого · трансфер отдельно" },
  { from: "sharm", cat: "leisure", title: "Ужин на пиратской яхте", img: "content/photos/stock/yacht-night.webp", tags: ["ежедневно", "с 17:30"], text: "Вечер на парусной яхте: ужин из морепродуктов, танец живота, танура и акробаты.", price: "$25", per: "за взрослого" },
  { from: "sharm", cat: "leisure", title: "Шоу крокодилов и змей", img: "", tags: ["ежедневно", "14:00–18:00"], text: "Полтора часа с дрессировщиками, крокодилами и кобрами. Подходит для всей семьи.", price: "$25", per: "за взрослого" },
  { from: "sharm", cat: "leisure", title: "Семь чудес Шарма", img: "", tags: ["ежедневно"], text: "Большая программа по Шарм-эль-Шейху. Что в неё входит, пришлём в мессенджере.", price: "$80", per: "за взрослого" },

  { from: "hurghada", cat: "history", title: "Каир на большом автобусе", img: "content/photos/stock/grand-museum.webp", tags: ["новый музей", "00:00–22:00"], text: "Новый Большой Египетский музей, пирамиды Гизы, Сфинкс, обед и русскоговорящий гид.", price: "$85", per: "за взрослого" },
  { from: "hurghada", cat: "history", title: "Каир мини-группой", img: "content/photos/stock/sphinx.webp", tags: ["минивэн"], text: "Новый Большой Египетский музей, пирамиды Гизы, Сфинкс. Едем небольшой компанией.", price: "$100", per: "за взрослого" },
  { from: "hurghada", cat: "history", title: "Каир на индивидуальном микроавтобусе", img: "content/photos/stock/giza.webp", tags: ["от 2 человек", "только ваша компания"], text: "Новый Большой Египетский музей, пирамиды Гизы, православный собор, церковь-пещера, обед.", price: "$450", per: "за двоих" },
  { from: "hurghada", cat: "history", title: "Каир на самолёте", img: "content/photos/stock/cairo-plane-private.webp", tags: ["самолёт"], text: "Без долгой дороги: новый Большой Египетский музей, пирамиды Гизы, Сфинкс.", price: "по запросу", per: "" },
  { from: "hurghada", cat: "history", title: "Каир со старым музеем", img: "content/photos/stock/egyptian-museum.webp", tags: ["ежедневно, кроме пятницы", "01:30–22:30"], text: "Национальный музей, пирамиды Гизы, Сфинкс и обед. Едем на большом автобусе.", price: "$50", per: "за взрослого" },
  { from: "hurghada", cat: "history", title: "Каир и Александрия за 2 дня", img: "content/photos/stock/pyramids-sunset.webp", tags: ["среда и четверг", "гостиница и обеды"], text: "Каир: новый музей, пирамиды, Сфинкс. Александрия: амфитеатр, цитадель Кайтбай, библиотека.", price: "$180", per: "за взрослого" },
  { from: "hurghada", cat: "history", title: "Луксор на большом автобусе", img: "content/photos/stock/karnak.webp", tags: ["вт, чт, вс", "04:30–22:30"], text: "Карнак, переправа на лодке через Нил, храм Хатшепсут, Колоссы Мемнона, билеты и обед.", price: "$60", per: "за взрослого" },
  { from: "hurghada", cat: "history", title: "Луксор мини-группой", img: "content/photos/stock/hatshepsut.webp", tags: ["ежедневно", "возврат в 19:00"], text: "Карнак, храм царицы Хатшепсут, Долина царей и обед. Едем небольшой компанией.", price: "$90", per: "за взрослого" },
  { from: "hurghada", cat: "history", title: "Луксор на индивидуальном микроавтобусе", img: "content/photos/stock/valley-kings.webp", tags: ["от 2 человек", "только ваша компания"], text: "Маршрут по храмам Луксора под вас. Цена зависит от количества человек.", price: "по запросу", per: "" },
  { from: "hurghada", cat: "history", title: "Круиз по Нилу", img: "content/photos/stock/aqaba.webp", tags: ["4 дня", "вт, чт, вс"], text: "Луксор, Эдфу, Ком-Омбо и Асуан. Лайнер 5*, питание, билеты и русскоговорящий гид.", price: "$390", per: "за взрослого" },
  { from: "hurghada", cat: "sea", title: "Оранжевый остров (Orange Bay)", img: "content/photos/stock/white-island.webp", tags: ["8:00–16:00", "обед"], text: "Две остановки для плавания с маской, два часа на острове, обед и напитки.", price: "$30", per: "за взрослого" },
  { from: "hurghada", cat: "sea", title: "Дайвинг: погружение с аквалангом", img: "content/photos/stock/divers.webp", tags: ["8:30–16:30", "с 12 лет"], text: "Два погружения до 10 метров с инструктором, снаряжение, обед и отдых на яхте.", price: "$35", per: "за взрослого" },
  { from: "hurghada", cat: "sea", title: "Райский остров", img: "content/photos/stock/coral-reef.webp", tags: ["8:30–17:00", "обед"], text: "Две остановки на рифах, пляж острова Гифтун, катание на банане, снаряжение и обед.", price: "$25", per: "за взрослого" },
  { from: "hurghada", cat: "sea", title: "Дом дельфинов", img: "content/photos/stock/dolphin.webp", tags: ["8:30–16:30", "обед"], text: "Яхта к рифу, где живут дельфины, ещё две остановки на рифах, катание на банане и обед.", price: "$30", per: "за взрослого" },
  { from: "hurghada", cat: "sea", title: "Остров Утопия", img: "content/photos/stock/ras-mohammed.webp", tags: ["8:30–16:30", "обед"], text: "Плавание на рифе, рыбалка, лодка с прозрачным дном, пляж острова и обед на яхте.", price: "$30", per: "за взрослого" },
  { from: "hurghada", cat: "sea", title: "Батискаф", img: "content/photos/stock/glass-boat.webp", tags: ["3 часа", "для всей семьи"], text: "Рифы через панорамные окна под водой, затем купание с маской в открытом море.", price: "$16", per: "за взрослого" },
  { from: "hurghada", cat: "sea", title: "Эль-Гуна на яхте", img: "content/photos/stock/yacht.webp", tags: ["пн и чт", "8:30–16:30"], text: "Две остановки на рифах, прогулка по каналам «египетской Венеции», обед и рыбалка.", price: "$32", per: "за взрослого" },
  { from: "hurghada", cat: "sea", title: "Полёт на парашюте за катером", img: "content/photos/stock/hotel-sea.webp", tags: ["ежедневно", "10 минут"], text: "Полёт над Красным морем, одному или вдвоём. Опыт не нужен, трансфер включён.", price: "$25", per: "за взрослого" },
  { from: "hurghada", cat: "sea", title: "Морская звезда, индивидуально", img: "content/photos/stock/padi.webp", tags: ["воскресенье", "3 часа"], text: "Индивидуальная программа для компании от 5 до 10 человек. Подробности — в мессенджере.", price: "$350", per: "за всю компанию" },
  { from: "hurghada", cat: "safari", title: "Сафари на квадроциклах", img: "content/photos/stock/quad-road.webp", tags: ["9:00–12:00", "чай с бедуинами"], text: "Квадроциклы по пустыне, бедуинская деревня, катание на верблюдах и чай.", price: "$20", per: "за взрослого" },
  { from: "hurghada", cat: "safari", title: "Супер сафари с ужином и шоу", img: "content/photos/stock/quad-sunset.webp", tags: ["16:30–20:30", "ужин"], text: "45 минут на квадроциклах, верблюды, ужин и шоу: танура, танец живота, факиры.", price: "$25", per: "за взрослого" },
  { from: "hurghada", cat: "leisure", title: "Шоу дельфинов", img: "content/photos/stock/dolphin.webp", tags: ["кроме вторника", "14:00–17:00"], text: "Полтора часа с дельфинами, морскими котиками и моржихой. Билеты и трансфер включены.", price: "$20", per: "за взрослого" },
  { from: "hurghada", cat: "leisure", title: "Гранд Аквариум", img: "content/photos/stock/coral-reef.webp", tags: ["ежедневно", "для всей семьи"], text: "Акулы, скаты, мурены и осьминоги, зоопарк и террариум. Билеты и трансфер включены.", price: "$35", per: "за взрослого" },
  { from: "hurghada", cat: "leisure", title: "Обзорная по Хургаде", img: "content/photos/stock/hotel-sea.webp", tags: ["с 13:00", "от 4 человек"], text: "Новая мечеть, коптская церковь, набережная Марина, смотровая площадка и фруктовый рынок.", price: "$10", per: "за взрослого" },
  { from: "hurghada", cat: "leisure", title: "Хаммам", img: "", tags: ["ежедневно", "трансфер"], text: "Сауна, турецкая парная, пилинг, пенный массаж и ароматный чай.", price: "$30", per: "за взрослого" },
  { from: "hurghada", cat: "leisure", title: "СПА-программа VIP", img: "", tags: ["2,5 часа"], text: "Сауна, джакузи, пилинг, обёртывание водорослями, массаж всего тела 45 минут и маска для лица.", price: "$25", per: "за взрослого" },

  { from: "cairo", cat: "history", title: "Пирамиды, Сфинкс и музей", img: "content/photos/stock/giza.webp", tags: ["на двоих", "легковой автомобиль"], text: "Пирамиды Гизы, Сфинкс и Египетский музей с личным гидом. Обед — по желанию.", price: "$100", per: "за машину и гида · билеты отдельно" },
  { from: "cairo", cat: "history", title: "Саккара и древние пирамиды", img: "content/photos/stock/camels.webp", tags: ["индивидуально", "легковой автомобиль"], text: "Ступенчатая пирамида, пирамиды Унаса и Тети, гробница Кагемни.", price: "$110", per: "за машину и гида · билеты отдельно" },
  { from: "cairo", cat: "history", title: "Старый Каир и базар Хан-эль-Халили", img: "content/photos/stock/hanging-church.webp", tags: ["индивидуально", "легковой автомобиль"], text: "Крепость Салах-ад-Дина, Коптский квартал, старый город и восточный базар.", price: "$100", per: "за машину и гида · билеты отдельно" },
  { from: "cairo", cat: "history", title: "Александрия на один день", img: "content/photos/stock/aqaba.webp", tags: ["индивидуально"], text: "Парк дворца Монтаза, Александрийская библиотека, римский амфитеатр, форт Кейт-Бей.", price: "по запросу", per: "" },

  { from: "alex", cat: "history", title: "Обзорная по Александрии", img: "content/photos/stock/aqaba.webp", tags: ["индивидуально"], text: "Парк дворца Монтаза, Александрийская библиотека, римский амфитеатр, форт Кейт-Бей.", price: "по запросу", per: "" },
  { from: "alex", cat: "history", title: "Из Александрии к пирамидам", img: "content/photos/stock/giza.webp", tags: ["индивидуально"], text: "Поездка в Каир: пирамиды Гизы, Сфинкс и музей на выбор — новый или старый.", price: "по запросу", per: "" },

  { from: "alamein", cat: "history", title: "Из Эль-Аламейна в Каир", img: "content/photos/stock/sphinx.webp", tags: ["индивидуально"], text: "Пирамиды Гизы, Сфинкс и музей на выбор — новый или старый.", price: "по запросу", per: "" },
  { from: "alamein", cat: "history", title: "Из Эль-Аламейна в Александрию", img: "content/photos/stock/aqaba.webp", tags: ["индивидуально"], text: "Парк дворца Монтаза, Александрийская библиотека, римский амфитеатр, форт Кейт-Бей.", price: "по запросу", per: "" },
  { from: "alamein", cat: "history", title: "Эль-Аламейн: военная история", img: "content/photos/stock/desert-road.webp", tags: ["индивидуально"], text: "Военный музей и мемориалы сражения при Эль-Аламейне.", price: "по запросу", per: "" }
];
const cityOf = t => CITIES_FROM.find(c => c.id === t.from);

const cityEl = document.getElementById("tabs-city");
const tabsEl = document.getElementById("tabs");
const cityNote = document.getElementById("city-note");
const view = { from: CITIES_FROM[0].id, cat: CATEGORIES[0].id };
const gridEl = document.getElementById("tours-grid");
const tourCount = document.getElementById("tour-count");
if (tourCount) tourCount.textContent = TOURS.length;
const COLS = 4;

// Бенто: первая карточка большая (2×2), последнюю растягиваем, чтобы ряд был полным
function layout(n) {
  const s = Array(n).fill(null);
  if (n <= 3) { s[0] = { c: COLS - (n - 1), r: 1 }; return s; }
  s[0] = { c: 2, r: 2 };
  if (n === 4) s[3] = { c: 2, r: 1 };
  if (n > 5) { const left = (n - 5) % COLS; if (left) s[n - 1] = { c: COLS - left + 1, r: 1 }; }
  return s;
}

function renderTours() {
  const cats = CATEGORIES.filter(c => TOURS.some(t => t.from === view.from && t.cat === c.id));
  if (!cats.some(c => c.id === view.cat)) view.cat = cats[0].id;
  const list = TOURS.filter(t => t.from === view.from && t.cat === view.cat);
  cityEl.querySelectorAll(".tab").forEach(b => { const on = b.dataset.from === view.from; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
  // выбор категории показываем, только если в городе есть из чего выбирать
  document.getElementById("cat-row").hidden = cats.length < 2;
  tabsEl.innerHTML = cats.map(c => `<button class="tab${c.id === view.cat ? " on" : ""}" type="button" role="tab" aria-selected="${c.id === view.cat}" data-cat="${c.id}">${c.name}</button>`).join("");
  translateTree(tabsEl);
  const note = CITIES_FROM.find(c => c.id === view.from).note;
  cityNote.hidden = !note;
  cityNote.textContent = note ? tr(note) : "";
  gridEl.scrollLeft = 0;
  const spans = layout(list.length);
  gridEl.innerHTML = list.map((t, i) => {
    const sp = spans[i];
    const cls = sp ? (sp.r === 2 ? " big" : " wide") : "";
    const vars = sp ? `--c:${sp.c}; --r:${sp.r};` : "";
    return `
    <article class="tour anim${cls}" style="--i:${i}; ${vars}" data-tour="${TOURS.indexOf(t)}">
      <div class="tour-in">
        ${t.img ? `<div class="ph img" data-bg="${t.img}"></div>` : `<div class="ph nophoto"><svg><use href="#i-pyramid"/></svg></div>`}
        <span class="pin"><svg><use href="#i-pin"/></svg>${cityOf(t).name}</span>
        <div class="panel">
          <div class="tags">${t.tags.join(" · ")}</div>
          <h4>${t.title}</h4>
          <p>${t.text}</p>
          <button class="tour-more" type="button">Подробнее<svg><use href="#i-arrow"/></svg></button>
          <div class="tour-foot">
            <div class="price${t.price === "по запросу" ? " ask" : ""}">${t.price}${t.per ? `<small>${t.per}</small>` : ""}</div>
            <a href="${waLink(M().book + tr(t.title) + " · " + tr(cityOf(t).name))}" target="_blank" rel="noopener">Забронировать</a>
          </div>
        </div>
      </div>
    </article>`;
  }).join("");
  translateTree(gridEl);
  lazyBg(gridEl);
}
cityEl.innerHTML = CITIES_FROM.map(c => `<button class="tab" type="button" role="tab" data-from="${c.id}">${c.name}</button>`).join("");
const pickCity = id => { view.from = id; view.cat = CATEGORIES[0].id; renderTours(); };
cityEl.addEventListener("click", e => {
  const b = e.target.closest(".tab");
  if (b) pickCity(b.dataset.from);
});
tabsEl.addEventListener("click", e => {
  const b = e.target.closest(".tab");
  if (b) { view.cat = b.dataset.cat; renderTours(); }
});
renderTours();

// Наклон карточки за курсором
if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
  gridEl.addEventListener("pointermove", e => {
    const card = e.target.closest(".tour");
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    const k = card.classList.contains("big") ? 4 : 8;
    card.style.setProperty("--ry", (x * k).toFixed(2) + "deg");
    card.style.setProperty("--rx", (-y * k).toFixed(2) + "deg");
  });
  gridEl.addEventListener("pointerout", e => {
    const card = e.target.closest(".tour");
    if (card && !card.contains(e.relatedTarget)) { card.style.removeProperty("--rx"); card.style.removeProperty("--ry"); }
  });
}

document.getElementById("foot-cats").innerHTML = CITIES_FROM.map(c => `<li><a href="#tours" data-from="${c.id}">${c.name}</a></li>`).join("");
document.getElementById("foot-cats").addEventListener("click", e => {
  const a = e.target.closest("a[data-from]");
  if (a) pickCity(a.dataset.from);
});

// ---------- Окно с подробностями экскурсии ----------
const tbox = document.getElementById("tbox"), tcard = tbox.querySelector(".tbox-card");
let tboxFrom = null;
const tList = (title, str, cls) => str ? `<h4>${title}</h4><ul class="tb-list ${cls}">${str.split("|").map(x =>
  x[0] === "#" ? `<li class="day">${x.slice(1)}</li>` : `<li><svg><use href="#${cls === "out" ? "i-x" : "i-check"}"/></svg><span>${x}</span></li>`).join("")}</ul>` : "";
function openTour(t) {
  const d = DETAILS[t.from + "|" + t.title] || {}, city = cityOf(t);
  const fact = (k, v, sub) => `<div><small>${k}</small><b>${v}</b>${sub ? `<span>${sub}</span>` : ""}</div>`;
  tcard.innerHTML = `
    <div class="tb-top">${t.img ? `<div class="ph img" style="background-image:url(${t.img})"></div>` : ""}
      <h3 id="tb-title">${t.title}</h3></div>
    <div class="tb-body">
      <div class="tb-facts">
        ${fact("Откуда выезд", city.name)}
        ${fact("Дни", d.days || "уточняйте в мессенджере")}
        ${fact("Время", d.time || "уточняйте в мессенджере")}
        ${fact("Цена", t.price, t.per)}
      </div>
      <p>${t.text}</p>
      ${tList("Программа", d.plan, "plan")}
      ${tList("Входит в стоимость", d.inc, "inc")}
      ${tList("Не входит", d.out, "out")}
      ${d.note ? `<p class="tb-note">${d.note}</p>` : ""}
      ${city.note && t.from === "hurghada" ? `<p class="tb-small">${city.note}</p>` : ""}
      <p class="tb-small">Стоимость для детей — по запросу в мессенджере.</p>
    </div>
    <div class="tb-foot">
      <a class="btn btn-accent" href="${waLink(M().book + tr(t.title) + " · " + tr(city.name))}" target="_blank" rel="noopener"><svg><use href="#i-wa"/></svg>Забронировать</a>
      <a class="btn btn-ghost" href="https://t.me/${CONTACTS.telegram}" target="_blank" rel="noopener" aria-label="Telegram"><svg><use href="#i-tg"/></svg></a>
      <a class="btn btn-ghost" href="viber://chat?number=%2B${CONTACTS.phone}" aria-label="Viber"><svg><use href="#i-vb"/></svg></a>
    </div>`;
  translateTree(tcard);
  tboxFrom = document.activeElement;
  tbox.classList.add("open");
  document.documentElement.classList.add("noscroll");
  tcard.scrollTop = 0;
  tbox.querySelector(".tb-close").focus({ preventScroll: true });
  history.pushState({ tour: 1 }, ""); // кнопка «Назад» на телефоне закрывает окно, а не сайт
}
function hideTour() {
  tbox.classList.remove("open");
  document.documentElement.classList.remove("noscroll");
  if (tboxFrom && tboxFrom.isConnected) tboxFrom.focus({ preventScroll: true });
}
const closeTour = () => history.state && history.state.tour ? history.back() : hideTour();
gridEl.addEventListener("click", e => {
  const card = e.target.closest(".tour");
  if (card && !e.target.closest("a")) openTour(TOURS[card.dataset.tour]);
});
tbox.addEventListener("click", e => { if (e.target === tbox || e.target.closest(".tb-close")) closeTour(); });
addEventListener("popstate", () => { if (tbox.classList.contains("open")) hideTour(); });
addEventListener("keydown", e => {
  if (!tbox.classList.contains("open")) return;
  if (e.key === "Escape") closeTour();
  if (e.key === "Tab") { // фокус не уходит из окна
    const f = [...tbox.querySelectorAll("button, a")], i = f.indexOf(document.activeElement);
    if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
  }
});

// Бегущая строка
const strip = list => { const one = list.map(p => `<span>${p}</span>`).join(""); return one + one; };
document.getElementById("marquee-1").innerHTML = strip(["Шарм-эль-Шейх", "Хургада", "Дахаб", "Каир", "Луксор", "Петра", "Рас-Мохаммед", "Синай"]);
document.getElementById("marquee-2").innerHTML = strip(["Пирамиды", "Яхты", "Сафари", "Дайвинг", "Храмы", "Бедуины", "Рифы", "Каньоны"]);

// ---------- Видео ----------
const REELS = {
  inaction: [
    { v: "v19", ar: "9 / 16", t: "Хайсам в Большом Египетском музее", s: "Гранд музей, Каир" },
    { v: "v03", ar: "16 / 9", t: "У статуи Рамзеса II", s: "Большой Египетский музей" },
    { v: "v20", ar: "9 / 16", t: "Египетский музей", s: "Каир, площадь Тахрир" },
    { v: "v16", ar: "9 / 16", t: "Коптский Каир", s: "Висячая церковь и старый город" },
    { v: "v05", ar: "9 / 16", t: "Рассказ в залах музея", s: "Большой Египетский музей" },
    { v: "v02", ar: "16 / 9", t: "Вид на пирамиды из музея", s: "Большой Египетский музей" },
    { v: "v08", ar: "9 / 16", t: "Дорога с гидом", s: "В автобусе группы" },
    { v: "v10", ar: "9 / 16", t: "Залы с сокровищами", s: "Большой Египетский музей" },
    { v: "v06", ar: "9 / 16", t: "Плато Гиза", s: "У пирамид" }
  ],
  guests: [
    { v: "v14", ar: "9 / 16", t: "«Мечта сбылась»", s: "У пирамиды Хеопса" },
    { v: "v12", ar: "16 / 9", t: "Группа у пирамид", s: "Плато Гиза" },
    { v: "v15", ar: "9 / 16", t: "С сыном у пирамид", s: "Плато Гиза" },
    { v: "v17", ar: "9 / 16", t: "Семья у пирамид", s: "Плато Гиза" },
    { v: "v01", ar: "16 / 9", t: "После экскурсии", s: "Большой Египетский музей" },
    { v: "v18", ar: "9 / 16", t: "Большая группа", s: "Большой Египетский музей" },
    { v: "v07", ar: "16 / 9", t: "Привет из Египта", s: "Группа гостей" },
    { v: "v13", ar: "16 / 9", t: "Группа у пирамид", s: "Плато Гиза" },
    { v: "v11", ar: "9 / 16", t: "Вся группа вместе", s: "Большой Египетский музей" }
  ]
};
const DUR = { v01: 10, v02: 21, v03: 8, v05: 60, v06: 60, v07: 16, v08: 59, v10: 31, v11: 12, v12: 11, v13: 11, v14: 16, v15: 9, v16: 60, v17: 6, v18: 9, v19: 32, v20: 11 };
const fmt = sec => `${Math.floor(sec / 60)}:${String(Math.round(sec % 60)).padStart(2, "0")}`;
document.querySelectorAll("[data-reels]").forEach(box => {
  box.innerHTML = REELS[box.dataset.reels].map(r => `
    <div class="reel" style="--ar:${r.ar}" data-open="content/video/${r.v}.mp4">
      <video src="content/video/${r.v}.${VEXT}" poster="content/posters/${r.v}.webp" muted loop playsinline preload="none"></video>
      <span class="dur">${fmt(DUR[r.v])}</span>
      <span class="play"><svg><use href="#i-play"/></svg></span>
      <div class="cap"><b>${r.t}</b><span>${r.s}</span></div>
    </div>`).join("");
  if (matchMedia("(hover: hover)").matches) {
    box.addEventListener("pointerover", e => { const r = e.target.closest(".reel"); if (r) r.querySelector("video").play().catch(() => {}); });
    box.addEventListener("pointerout", e => { const r = e.target.closest(".reel"); if (r && !r.contains(e.relatedTarget)) r.querySelector("video").pause(); });
  }
});
document.querySelectorAll(".reels-wrap").forEach(wrap => {
  const box = wrap.querySelector(".reels"), prev = wrap.querySelector(".prev"), next = wrap.querySelector(".next");
  const sync = () => { prev.hidden = box.scrollLeft < 10; next.hidden = box.scrollLeft + box.clientWidth > box.scrollWidth - 10; };
  wrap.addEventListener("click", e => {
    const b = e.target.closest(".side-arrow");
    if (b) box.scrollBy({ left: +b.dataset.dir * box.clientWidth * .7, behavior: "smooth" });
  });
  box.addEventListener("scroll", sync, { passive: true });
  addEventListener("resize", sync);
  sync();
});
// видео в «О Хайсаме» играет без звука, пока на экране
const autoplay = new IntersectionObserver(es => es.forEach(e => {
  const v = e.target;
  if (e.isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; v.play().catch(() => {}); }
  else v.pause();
}), { threshold: .3 });
// ролики, что видны сразу (первый экран), начинают грузиться только после основного видео и картинок
const startLazyVideos = () => document.querySelectorAll("video[data-autoplay]").forEach(v => autoplay.observe(v));
if (document.readyState === "complete") setTimeout(startLazyVideos, 600);
else addEventListener("load", () => setTimeout(startLazyVideos, 600), { once: true });
lazyBg(document);
// просмотр со звуком
const vbox = document.getElementById("vbox"), vplayer = vbox.querySelector("video");
document.addEventListener("click", e => {
  const t = e.target.closest("[data-open]");
  if (!t) return;
  e.preventDefault();
  vplayer.src = vsrc(t.dataset.open);
  vbox.classList.add("open");
  vplayer.play().catch(() => {});
});
const closeBox = () => { vplayer.pause(); vplayer.removeAttribute("src"); vplayer.load(); vbox.classList.remove("open"); };
vbox.addEventListener("click", e => { if (e.target === vbox || e.target.closest("button")) closeBox(); });
addEventListener("keydown", e => { if (e.key === "Escape" && vbox.classList.contains("open")) closeBox(); });

// ---------- Сравнение: подсветка одинаковых строк в обеих карточках ----------
document.querySelectorAll(".vs li").forEach(li => {
  const same = () => document.querySelectorAll(`.vs li[data-i="${li.dataset.i}"]`);
  li.addEventListener("pointerenter", () => same().forEach(x => x.classList.add("hl")));
  li.addEventListener("pointerleave", () => same().forEach(x => x.classList.remove("hl")));
});

// ---------- Конструктор маршрута трансфера ----------
const CITIES = ["Шарм-эль-Шейх", "Хургада", "Дахаб", "Таба", "Каир", "Александрия"];
const pick = { from: "Шарм-эль-Шейх", to: "Каир" };
function drawRoute() {
  document.querySelectorAll("[data-pick]").forEach(box => {
    const side = box.dataset.pick, other = side === "from" ? pick.to : pick.from;
    box.innerHTML = CITIES.map(c => `<button type="button" data-c="${c}" class="${pick[side] === c ? "on" : ""}" ${c === other ? "disabled" : ""}>${tr(c)}</button>`).join("");
  });
  document.getElementById("rb-from").textContent = tr(pick.from);
  document.getElementById("rb-to").textContent = tr(pick.to);
  document.getElementById("rb-go").href = waLink(M().transfer(tr(pick.from), tr(pick.to)));
}
document.querySelectorAll("[data-pick]").forEach(box => box.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b || b.disabled) return;
  pick[box.dataset.pick] = b.dataset.c;
  drawRoute();
}));
drawRoute();

// ---------- FAQ: открыт только один вопрос ----------
document.querySelectorAll(".faq.chat details").forEach(d => d.addEventListener("toggle", () => {
  if (d.open) document.querySelectorAll(".faq.chat details[open]").forEach(x => { if (x !== d) x.open = false; });
}));

// ---------- Быстрая заявка → WhatsApp ----------
const selTour = document.getElementById("b-tour");
// в каждом пункте указан город выезда, чтобы «Каир из Хургады» не путали с «Каиром из Шарма»
selTour.innerHTML += CITIES_FROM.map(c =>
  `<optgroup label="${c.name}" data-ru="${c.name}">${TOURS.filter(t => t.from === c.id).map(t => `<option>${t.title} · ${c.name}</option>`).join("")}</optgroup>`).join("");
const dateEl = document.getElementById("b-date");
dateEl.min = new Date().toISOString().slice(0, 10);
document.getElementById("booking").addEventListener("submit", e => {
  e.preventDefault();
  const lines = [M().form];
  if (selTour.value) lines.push(M().tour + selTour.value);
  if (dateEl.value) lines.push(M().date + dateEl.value.split("-").reverse().join("."));
  lines.push(M().guests + document.getElementById("b-guests").value);
  window.open(waLink(lines.join("\n")), "_blank", "noopener");
});

// ---------- Появление при скролле ----------
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const REVEAL = [
  [".head", "", 0],
  [".stat", "", .12],
  [".stat .badge", "pop", .12],
  [".vs-card.them", "from-left", 0],
  [".vs-card.us", "from-right", .15],
  [".vs-badge", "pop", .4],
  [".ticket", "", .1],
  [".route-builder", "zoom", 0],
  [".ask-card", "from-left", 0],
  [".about-photo", "unmask", 0],
  [".about-photo-2", "unmask", .3],
  [".about-badge", "pop", .6],
  [".about-text > *", "from-right", .08],
  [".step", "", .18],
  [".step .pic", "pop", .18],
  ["#tours .pick-row, .pay-note", "", 0],
  [".stop .info", "", 0],
  [".stop .pics .ph", "unmask", .2],
  [".svc", "", .12],
  [".insure", "", 0],
  [".t-table", "from-left", 0],
  [".t-cities", "from-right", .1],
  [".review", "", .15],
  [".reel", "", .08],
  [".polaroid", "pop", .1],
  [".faq details", "", .08],
  [".final2", "zoom", 0],
  [".foot > div", "", .08]
];
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { rootMargin: "0px 0px -10% 0px", threshold: .12 });
REVEAL.forEach(([sel, variant, step]) => {
  const groups = new Map();
  document.querySelectorAll(sel).forEach(el => {
    const key = el.closest(".stats, .steps, .reviews, .polaroids, .bento, .reels, .tickets-row, .tickets-col, .faq.chat, .faq, .foot, .about-text, .pics") || el.parentElement;
    const n = groups.get(key) || 0;
    groups.set(key, n + 1);
    el.classList.add("reveal");
    if (variant) el.classList.add(variant);
    if (step) el.style.setProperty("--d", (n * step).toFixed(2) + "s");
    reduce ? el.classList.add("in") : io.observe(el);
  });
});

// Счётчики
const counters = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    counters.unobserve(e.target);
    const b = e.target, m = b.textContent.match(/^(\d+)(.*)$/);
    if (!m || reduce) return;
    const end = +m[1], tail = m[2], t0 = performance.now() + 200, dur = 1400;
    const tick = now => {
      const x = Math.min(Math.max((now - t0) / dur, 0), 1);
      b.textContent = Math.round(end * (1 - Math.pow(1 - x, 3))) + tail;
      if (x < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}, { threshold: .5 });
document.querySelectorAll("[data-count]").forEach(b => counters.observe(b));

// Шапка, параллакс, линия маршрута
const header = document.getElementById("header");
const heroVideo = document.querySelector(".hero2-video");
const hero = document.querySelector(".hero2"), heroMedia = hero.querySelector(".hero2-media"), heroContent = hero.querySelector(".hero2-content");
// на телефоне параллакс первого экрана отключён — меньше перерисовок при скролле
const phone = matchMedia("(max-width: 760px), (hover: none)");
let solid = null;
function drawHero(y, vh) {
  if (solid !== y > 40) { solid = y > 40; header.classList.toggle("solid", solid); }
  if (reduce || phone.matches || y > vh * 1.2) return;
  heroMedia.style.setProperty("--hy", (y * .35).toFixed(1) + "px");
  heroContent.style.setProperty("--hc", (y * -.12).toFixed(1) + "px");
  heroContent.style.setProperty("--ho", Math.max(0, 1 - y / (vh * .75)).toFixed(3));
}
const route = document.querySelector(".route");
const line = document.querySelector(".route-line");
let ticking = false;
let lastP = -1;
function onScroll() {
  ticking = false;
  // сначала все замеры, потом запись стилей — без лишних пересчётов раскладки
  const y = scrollY, vh = innerHeight, r = route.getBoundingClientRect();
  drawHero(y, vh);
  const p = reduce ? 1 : +Math.min(Math.max((vh * .65 - r.top) / r.height, 0), 1).toFixed(3);
  if (p !== lastP) { lastP = p; line.style.setProperty("--p", p); }
}
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener("resize", onScroll);
onScroll();

// видео первого экрана не декодируется, пока его не видно
new IntersectionObserver(([e]) => e.isIntersecting ? heroVideo.play().catch(() => {}) : heroVideo.pause()).observe(hero);

// ---------- Язык ----------
const TITLE_RU = document.title, META = document.querySelector('meta[name="description"]'), META_RU = META.content;
function setLang(lang) {
  LANG = lang;
  try { localStorage.setItem("lang", lang); } catch (e) {}
  document.documentElement.lang = lang;
  document.title = tr(TITLE_RU);
  META.content = tr(META_RU);
  renderTours();
  selTour.querySelectorAll("optgroup").forEach(g => { g.label = tr(g.dataset.ru); });
  translateTree(document.body);
  refreshLinks();
  drawRoute();
  document.querySelectorAll(".lang [data-lang]").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
}
document.querySelector(".lang").addEventListener("click", e => {
  const b = e.target.closest("[data-lang]");
  if (b && b.dataset.lang !== LANG) setLang(b.dataset.lang);
});
setLang(LANG);
