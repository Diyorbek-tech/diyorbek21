/*
  Tajriba, eng yangisi tepada.
  type: "work" | "dev" | "mentoring" | "achievement" (nomlari js/i18n fayllarida)
  to: null bo'lsa, "hozirgacha" deb chiqadi; to yozilmasa, bitta sana ko'rinadi
*/
window.DX = window.DX || {};

DX.experience = [
  {
    type: "dev", from: "2026",
    title: { uz: "UQUV va Blundex", en: "UQUV and Blundex", ru: "UQUV и Blundex" },
    place: { uz: "Mustaqil loyihalar", en: "Independent projects", ru: "Собственные проекты" },
    text: {
      uz: "Dasturlash o‘rgatadigan veb-platforma va shaxmat tahlili uchun Android ilova ustida ish.",
      en: "Building a web platform for learning programming and an Android app for chess analysis.",
      ru: "Разработка веб-платформы для обучения программированию и Android-приложения для анализа шахмат.",
    },
  },
  {
    type: "work", from: "2025", to: null,
    title: { uz: "Full Stack dasturchi", en: "Full Stack Developer", ru: "Full Stack разработчик" },
    place: { uz: "Ranch texnologiyalar universiteti", en: "Ranch University of Technology", ru: "Технологический университет Ранч" },
  },
  {
    type: "achievement", from: "2025",
    title: { uz: "Meta Front-End Developer sertifikati", en: "Meta Front-End Developer certificate", ru: "Сертификат Meta Front-End Developer" },
    place: { uz: "Coursera, 9 ta kurs", en: "Coursera, 9 courses", ru: "Coursera, 9 курсов" },
    link: "https://coursera.org/verify/professional-cert/I9PKYPLK15FC",
  },
  {
    type: "work", from: "2023", to: "2025",
    title: { uz: "Full Stack dasturchi", en: "Full Stack Developer", ru: "Full Stack разработчик" },
    place: { uz: "Urganch davlat universiteti", en: "Urgench State University", ru: "Ургенчский государственный университет" },
    text: {
      uz: "Universitet uchun HEMIS ma’lumotlari asosida ishlaydigan dars va nazoratlar jadvali saytini yaratdim.",
      en: "Built the university’s class and exam timetable website, which runs on data from the HEMIS system.",
      ru: "Создал для университета сайт с расписанием занятий и контрольных, работающий на данных системы HEMIS.",
    },
  },
  {
    type: "achievement", from: "2022",
    title: { uz: "ICPC O‘zbekiston hududiy bosqichi, faxriy yorliq", en: "ICPC Uzbekistan Regional Contest, Honorable Mention", ru: "Региональный этап ICPC в Узбекистане, почётный отзыв" },
    place: { uz: "Xalqaro talabalar dasturlash musobaqasi", en: "International Collegiate Programming Contest", ru: "Международная студенческая олимпиада по программированию" },
  },
  {
    type: "mentoring", from: "2021", to: "2023",
    title: { uz: "Backend mentor", en: "Backend Mentor", ru: "Ментор по бэкенду" },
    place: { uz: "IT Park Xorazm", en: "IT Park Khorezm", ru: "IT Park Хорезм" },
  },
];

// CV da chiqadi
DX.education = [
  {
    from: "2023", to: "2025",
    title: { uz: "Magistratura, Data Science", en: "Master’s degree, Data Science", ru: "Магистратура, Data Science" },
    place: { uz: "Urganch davlat universiteti", en: "Urgench State University", ru: "Ургенчский государственный университет" },
  },
  {
    from: "2019", to: "2023",
    title: { uz: "Bakalavr, matematik va dasturiy ta’minot", en: "Bachelor’s degree, Mathematics and Software", ru: "Бакалавриат, математическое и программное обеспечение" },
    place: { uz: "Urganch davlat universiteti", en: "Urgench State University", ru: "Ургенчский государственный университет" },
  },
];
