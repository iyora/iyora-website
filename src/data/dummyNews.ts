export interface DummyNewsItem {
  id: string;
  slug: string;
  title: string;
  title_en?: string;
  category: "news" | "announcement" | "press_release" | "gallery";
  photo: string;
  photos?: string[];
  caption: string;
  caption_en?: string;
  content?: string;
  content_en?: string;
  link?: string;
  linkLabel?: string;
  linkLabel_en?: string;
  link2?: string;
  link2Label?: string;
  link2Label_en?: string;
  link3?: string;
  link3Label?: string;
  link3Label_en?: string;
  link4?: string;
  link4Label?: string;
  link4Label_en?: string;
  link5?: string;
  link5Label?: string;
  link5Label_en?: string;
  publishedAt: string;
  /** Tahun kegiatan yang diberitakan (kartu per tahun di Latest News). Kosong = tahun publishedAt. */
  tahun?: string;
  author?: string;
}

export const DUMMY_NEWS: DummyNewsItem[] = [
  // ── 1. PRESS RELEASE ──
  /*{
    id: "press-release-opening-ceremony-2026",
    slug: "siaran-pers-opening-ceremony-nygo-iygo-nyeo-iyeo-2026",
    title: "Siaran Pers: Pembukaan Resmi (Opening Ceremony) NYGO, IYGO, NYEO & IYEO 2026 Sukses Digelar Secara Daring",
    title_en: "Press Release: Official Opening Ceremony of NYGO, IYGO, NYEO & IYEO 2026 Successfully Held Online",
    category: "press_release",
    photo: "/images/galeri/open.png",
    photos: [
    ],
    caption: "Resmi Dibuka! Opening Ceremony NYGO & IYGO serta NYEO & IYEO 2026 Sukses Digelar Secara Daring pada 20 Agustus 2026.",
    caption_en: "Officially Opened! Online Opening Ceremony for NYGO, IYGO, NYEO & IYEO 2026 Successfully Held on August 20th, 2026.",
    content: `DEPOK, 20 Agustus 2026 — Indonesian Youth Outstanding Recognition Association (IYORA) bekerjasama dengan Indonesian Young Scientist Association (IYSA) dan Malaysia Innovation Invention Creativity Association (MIICA) secara resmi menyelenggarakan Pembukaan Resmi (Opening Ceremony) kompetisi olimpiade tingkat nasional dan internasional: National Youth Geography Olympiad (NYGO), International Youth Geography Olympiad (IYGO), National Youth Economics Olympiad (NYEO), dan International Youth Economics Olympiad (IYEO) 2026.

Acara pembukaan yang digelar secara full online pada Kamis, 20 Agustus 2026 ini diikuti oleh pelajar bertalenta, guru pendamping, serta perwakilan dari beberapa negara Thailand, South Korea, Uzbekistan, United States.

Rangkaian Olimpiade NYGO, IYGO, NYEO, dan IYEO 2026 menjadi wadah prestisius bagi generasi muda untuk menguji pemahaman mendalam di bidang ilmu Geografi dan Ekonomi. Selain memperebutkan medali seluruh sertifikat kejuaraan IYORA telah terintegrasi dengan Sistem Informasi Manajemen Talenta (SIMT) Puspresnas Kemendikbudristek RI, memberikan bobot rekam jejak akademik yang diakui untuk jalur seleksi perguruan tinggi dan beasiswa.

"Opening Ceremony hari ini menandai dimulainya persaingan sehat dan sportif antar pelajar terbaik dari seluruh provinsi di Indonesia hingga mancanegara. Kami berkomitmen menyajikan kompetisi yang transparan, objektif, dan berstandar internasional,"

Tahap ujian online akan berlangsung sesuai jadwal teknis yang disiapkan platform IYORA. Masyarakat dan sekolah dapat memantau update pengumuman dan hasil babak final melalui portal resmi https://iyora.or.id.`,
    content_en: `DEPOK, August 20, 2026 — The Indonesian Youth Outstanding Recognition Association (IYORA), in collaboration with the Indonesian Young Scientist Association (IYSA) and the Malaysia Innovation Invention Creativity Association (MIICA), has officially held the opening ceremony for the 2026 national and international olympiad competitions: the National Youth Geography Olympiad (NYGO), International Youth Geography Olympiad (IYGO), National Youth Economics Olympiad (NYEO), and International Youth Economics Olympiad (IYEO).

The opening ceremony, held entirely online on Thursday, August 20, 2026, was attended by talented students, supervising teachers, and representatives from several countries, including Thailand, South Korea, Uzbekistan, and the United States.

The 2026 NYGO, IYGO, NYEO, and IYEO series serves as a prestigious platform for the younger generation to test their in-depth understanding of Geography and Economics. Beyond competing for medals, all IYORA championship certificates are integrated with the Talent Management Information System (SIMT) of the National Achievement Center (Puspresnas) under the Indonesian Ministry of Education, Culture, Research, and Technology; this provides recognized academic credentials for university admissions and scholarship applications.

"Today's opening ceremony marks the beginning of healthy, sportsmanlike competition among the best students from every province in Indonesia and from abroad. We are committed to delivering competitions that are transparent, objective, and meet international standards."

The online examination phase will proceed according to the technical schedule established by the IYORA platform. The public and schools can monitor updates regarding announcements and final round results via the official portal at https://iyora.or.id.`,
    publishedAt: "2026-08-20",
    author: "IyoraOlympiad",
  },*/
  {
    id: "press-releas-nygo-iygo-nyeo-iyeo-2026",
    slug: "siaran-pers-nygo-iygo-nyeo-iyeo-2026",
    title: "NYGO & IYGO serta NYEO & IYEO 2026 Sukses Digelar Secara Daring pada 20 Agustus 2026.",
    title_en: "NYGO, IYGO, NYEO & IYEO 2026 Successfully Held on August 20th, 2026.",
    category: "press_release",
    photo: "/images/galeri/press.jpeg",
    caption: "Empat ajang olympiad NYGO IYGO & NYEO IYEO tingkat Nasional dan Internasional",
    caption_en: "Four Olympiad competitions NYGO, IYGO, NYEO, and IYEO at national and international levels.",
    content: `Depok, 28 Agustus 2026 - Indonesia Young Scientist Association (IYSA) kembali sukses menyelenggarakan empat ajang olimpiade bergengsi, yaitu National Youth Geography Olympiad (NYGO), International Youth Geography Olympiad (IYGO), National Youth Economics Olympiad (NYEO), dan International Youth Economics Olympiad (IYEO) secara daring pada 20 - 27 September 2026. Kegiatan ini menjadi wadah bagi pelajar untuk menguji kemampuan akademik sekaligus memperluas jejaring internasional di bidang Geografi dan Ekonomi.

Pelaksanaan olimpiade dilakukan melalui dua putaran ujian. Putaran pertama diselenggarakan pada 20 September 2026, sementara putaran kedua berlangsung pada 21 September 2026. Sistem kompetisi yang dirancang secara bertahap ini memberikan kesempatan kepada peserta untuk menunjukkan kemampuan terbaik mereka melalui proses seleksi yang objektif dan kompetitif.

Dalam penyelenggaraannya, IYSA bekerja sama dengan Yayasan Prestasi Belia Indonesia (YPBI) sebagai mitra akademik yang mendukung kelancaran dan kredibilitas pelaksanaan kegiatan. Kolaborasi ini menjadi bentuk komitmen bersama dalam mendorong peningkatan kualitas pendidikan serta pengembangan sumber daya manusia yang unggul di bidang sains.

Tahun ini, olimpiade berhasil menarik partisipasi sebanyak 146 tim dari 5 negara. Untuk bidang Geografi, NYGO dan IYGO diikuti oleh 71 tim, sedangkan bidang Ekonomi melalui NYEO dan IYEO diikuti oleh 75 tim. Antusiasme peserta menunjukkan tingginya minat generasi muda terhadap kompetisi akademik yang menantang dan berstandar internasional.

Lima negara yang turut berpartisipasi dalam ajang ini adalah Indonesia, Thailand, Korea Selatan, Amerika Serikat, dan Uzbekistan. Kehadiran peserta dari berbagai negara menciptakan suasana kompetisi yang dinamis sekaligus memperkuat semangat kolaborasi global di kalangan pelajar.

Setelah melalui proses ujian yang dilakukan secara profesional dengan adanya pengawasan oleh tim IYSA, para peserta terbaik berhasil menunjukkan kemampuan luar biasa dalam menyelesaikan berbagai tantangan akademik yang diberikan. Prestasi yang diraih para pemenang menjadi bukti kerja keras, dedikasi, dan semangat belajar yang tinggi dalam mengembangkan kompetensi di bidang Geografi maupun Ekonomi.

Pengumuman pemenang dan pelaksanaan Awarding Ceremony diselenggarakan pada 27 September 2026 dan diumumkan bersamaan dengan rangkaian kegiatan kompetisi dan invensi lainnya yang diselenggarakan oleh IYSA, yaitu Indonesia International Invention Expo (IIIEX). Momentum ini menjadi ajang apresiasi bagi para peserta yang telah menunjukkan pencapaian terbaiknya selama kompetisi berlangsung.

Selamat kepada seluruh peraih penghargaan atas prestasi yang telah diraih. Bagi peserta yang belum memperoleh hasil sesuai harapan, semoga pengalaman berharga selama kompetisi menjadi motivasi untuk terus belajar dan berkembang. Terima kasih atas partisipasi seluruh peserta, guru pembimbing, orang tua, dan pihak yang telah mendukung terselenggaranya olimpiade ini. Sampai bertemu kembali pada olimpiade IYSA tahun depan dengan semangat, inovasi, dan prestasi yang lebih gemilang.
`,
    content_en: `Depok, August 28, 2026 — Indonesia Young Scientist Association (IYSA) has once again successfully organized four prestigious Olympiad competitions, namely the National Youth Geography Olympiad (NYGO), International Youth Geography Olympiad (IYGO), National Youth Economics Olympiad (NYEO), and International Youth Economics Olympiad (IYEO), which were held online from September 20–27, 2026. The event served as a platform for students to test their academic abilities while expanding their international networks in the fields of Geography and Economics.

The Olympiads were conducted through two examination rounds. The first round was held on September 20, 2026, while the second round took place on September 21, 2026. This structured competition system provided participants with an opportunity to demonstrate their best abilities through an objective and competitive selection process.

In organizing the Olympiads, IYSA collaborated with Yayasan Prestasi Belia Indonesia (YPBI) as an academic partner supporting the smooth and credible implementation of the event. This collaboration reflects a shared commitment to improving the quality of education and developing outstanding human resources in the field of science.

This year, the Olympiads successfully attracted 146 teams from 5 countries. In the field of Geography, NYGO and IYGO were participated in by 71 teams, while the Economics competitions, NYEO and IYEO, attracted 75 teams. The strong enthusiasm from participants demonstrates the high level of interest among young people in challenging academic competitions with international standards.

The five countries participating in the event were Indonesia, Thailand, South Korea, the United States, and Uzbekistan. The participation of students from various countries created a dynamic competitive atmosphere while strengthening the spirit of global collaboration among young learners.

After completing the examination process, which was professionally conducted under the supervision of the IYSA team, the top participants demonstrated outstanding abilities in tackling various academic challenges. The achievements of the winners are a testament to their hard work, dedication, and strong enthusiasm for learning and developing their competencies in Geography and Economics.

The winners were announced and the Awarding Ceremony was held on September 27, 2026, as part of a series of competitions and invention activities organized by IYSA, namely the Indonesia International Invention Expo (IIIEX). This moment served as an opportunity to recognize and appreciate the participants who achieved outstanding results throughout the competition.

Congratulations to all award recipients on their achievements. For participants who did not achieve the results they had hoped for, may the valuable experience gained throughout the competition serve as motivation to continue learning and growing. We extend our sincere gratitude to all participants, supervising teachers, parents, and everyone who supported the successful implementation of these Olympiads.

We look forward to welcoming you again at the IYSA Olympiads next year, with greater enthusiasm, innovation, and outstanding achievements.`,
    publishedAt: "2026-08-28",
    author: "IyoraOlympiad",
  },

  // ── 2. NEWS / BERITA ──
  {
    id: "news-wso-2025-dea-malela",
    tahun: "2025",
    slug: "santri-pmi-dea-malela-borong-14-medali-wso-2025",
    title: "Santri PMI Dea Malela Borong 14 Medali di World Science Olympiad 2025",
    title_en: "PMI Dea Malela Students Sweep 14 Medals at the World Science Olympiad 2025",
    category: "news",
    photo: "/images/berita/wso-2025-dea-malela.jpg",
    caption: "Santri PMI Dea Malela meraih 14 medali (10 perak, 4 perunggu) di World Science Olympiad (WSO) 2025 di Denpasar, Bali.",
    caption_en: "PMI Dea Malela students won 14 medals (10 silver, 4 bronze) at the World Science Olympiad (WSO) 2025 in Denpasar, Bali.",
    content: `Santri Pesantren Modern Internasional (PMI) Dea Malela kembali mencatatkan prestasi gemilang di tingkat internasional. Pada ajang World Science Olympiad (WSO) 2025 yang diselenggarakan secara luring di Hongkong Garden International Restaurant, Denpasar, Bali, para santri berhasil meraih total 14 medali, terdiri dari 10 medali perak dan 4 medali perunggu.

Dalam kategori Biologi tingkat SMA, santri PMI Dea Malela meraih enam medali perak melalui tiga tim: Afina Hanin Najihah bersama Damita Elysia Cetta, Asya Indirabbina Risqa bersama Fatimah Izz Zayani, serta M. Rasha Al Ramsi bersama M. Zidane Datih Azmul F. Pada bidang Matematika tingkat SMA, dua medali perak diraih oleh Alvin Ramadhani dan Muhammad Sajhia Yafin, sedangkan Matematika tingkat SMP menyumbang dua medali perak melalui Nabillah Putri Yusuf bersama Putri Eyra Nursalsabila.

Di bidang Kimia tingkat SMA, tim Nuraisyah Azzahra dan Aozora Aruruqu Kemangdongan meraih dua medali perunggu, disusul tim Matematika tingkat SMP, Dzikra Syaravana dan Aisyah Zulfakar Ramadhani, yang juga menyumbang dua medali perunggu.

WSO 2025 mengangkat tema "Global Scientific Literacy for a Sustainable Future", yang menekankan pentingnya literasi sains sebagai fondasi pembangunan berkelanjutan. Ajang ini menilai kemampuan peserta dalam memahami konsep ilmiah, berpikir kritis, dan menyelesaikan persoalan sains melalui tes tertulis, analisis studi kasus, serta presentasi ilmiah.`,
    content_en: `Students of Pesantren Modern Internasional (PMI) Dea Malela once again achieved outstanding results at the international level. At the World Science Olympiad (WSO) 2025, held offline at Hongkong Garden International Restaurant, Denpasar, Bali, the students won a total of 14 medals: 10 silver and 4 bronze.

In senior high school Biology, PMI Dea Malela won six silver medals through three teams: Afina Hanin Najihah with Damita Elysia Cetta, Asya Indirabbina Risqa with Fatimah Izz Zayani, and M. Rasha Al Ramsi with M. Zidane Datih Azmul F. In senior high school Mathematics, two silver medals went to Alvin Ramadhani and Muhammad Sajhia Yafin, while junior high school Mathematics added two silver medals through Nabillah Putri Yusuf with Putri Eyra Nursalsabila.

In senior high school Chemistry, Nuraisyah Azzahra and Aozora Aruruqu Kemangdongan won two bronze medals, followed by the junior high school Mathematics team of Dzikra Syaravana and Aisyah Zulfakar Ramadhani, who also won two bronze medals.

WSO 2025 carried the theme "Global Scientific Literacy for a Sustainable Future", highlighting scientific literacy as a foundation for sustainable development. The competition assesses participants' understanding of scientific concepts, critical thinking, and problem solving through written tests, case study analysis, and scientific presentations.`,
    link: "https://www.deamalela.sch.id/berita/detail/94/santri-pmi-dea-malela-borong-14-medali-di-world-science-olympiad-2025/",
    linkLabel: "Berita di Website PMI Dea Malela",
    linkLabel_en: "News on the PMI Dea Malela Website",
    publishedAt: "2026-12-23",
    author: "IyoraOlympiade",
  },
  {
    id: "news-wso-2024-dea-malela",
    tahun: "2024",
    slug: "santri-sma-dea-malela-raih-7-medali-wso-2024-bali",
    title: "Santri SMA Dea Malela Raih Penghargaan dalam Kompetisi Internasional World Science Olympiad di Bali",
    title_en: "SMA Dea Malela Students Win Awards at the International World Science Olympiad in Bali",
    category: "news",
    photo: "/images/berita/wso-2024-dea-malela.jpg",
    caption: "Santri PMI Dea Malela menyabet 7 medali (2 emas, 4 perak, 1 perunggu) di World Science Olympiad (WSO) 2024.",
    caption_en: "PMI Dea Malela students won 7 medals (2 gold, 4 silver, 1 bronze) at the World Science Olympiad (WSO) 2024.",
    content: `Santri SMA Dea Malela berhasil meraih penghargaan yang membanggakan dalam kompetisi World Science Olympiad (WSO) 2024 yang diselenggarakan di Bali Creative Industry Center, Denpasar, Bali, pada tanggal 8–9 November 2024. Pada kompetisi berskala internasional tersebut, santri PMI Dea Malela sukses menyabet 7 medali, yakni dua medali emas, empat medali perak, dan satu medali perunggu.

Ketujuh medali tersebut merupakan hasil kerja keras tim Kimia, Biologi, dan Matematika yang masing-masing tim terdiri atas dua santri. Keseluruhan santri yang diikutkan dalam kompetisi tersebut berjumlah 14 orang, duduk di bangku kelas X dan XI.

Pada bidang Kimia, medali emas diraih oleh tim Nuraisyah Azzahra dan Aozora Aruruqu Kemangdongan, sementara dua medali perak disabet oleh tim Fatimah Izz Zayani bersama Rukaiyah, serta Vivi Aviliani bersama Fatimah Az-Zahra Hasan. Pada bidang Biologi, medali emas diraih oleh tim Dilla Rizkia Esti Sabillah bersama Miftah Kurratul Aini, sedangkan dua medali perak diraih oleh tim Weed bersama Isnaini Roslhien Putri, serta tim Selzy Risqta Putri Adilia bersama Sella Desty Ardianti. Pada bidang Matematika, medali perunggu diraih oleh tim Meysi Kinako bersama Nabilla Auni Maulida.

World Science Olympiad (WSO) 2024 merupakan ajang kompetisi yang menilai penguasaan ilmu pengetahuan peserta didik pada bidang Matematika, Biologi, Kimia, dan Fisika, diikuti siswa tingkat SMA/MA/SMK sederajat dari berbagai provinsi hingga mancanegara.`,
    content_en: `Students of SMA Dea Malela won proud awards at the World Science Olympiad (WSO) 2024, held at the Bali Creative Industry Center, Denpasar, Bali, on 8–9 November 2024. At this international competition, students of PMI Dea Malela won 7 medals: two gold, four silver, and one bronze.

The seven medals were earned by the Chemistry, Biology, and Mathematics teams, each made up of two students. In total, 14 students from grades X and XI took part.

In Chemistry, the gold medal went to Nuraisyah Azzahra and Aozora Aruruqu Kemangdongan, while two silver medals went to Fatimah Izz Zayani with Rukaiyah, and Vivi Aviliani with Fatimah Az-Zahra Hasan. In Biology, the gold medal went to Dilla Rizkia Esti Sabillah with Miftah Kurratul Aini, and two silver medals went to Weed with Isnaini Roslhien Putri, and Selzy Risqta Putri Adilia with Sella Desty Ardianti. In Mathematics, the bronze medal went to Meysi Kinako with Nabilla Auni Maulida.

The World Science Olympiad (WSO) 2024 assesses students' mastery of Mathematics, Biology, Chemistry, and Physics, and is open to senior high school students from provinces across Indonesia and abroad.`,
    link: "https://www.deamalela.sch.id/berita/51/santri-sma-dea-malela-raih-penghargaan-dalam-kompetisi-internasional-world-science-olympiad-di-bali",
    linkLabel: "Berita di Website PMI Dea Malela",
    linkLabel_en: "News on the PMI Dea Malela Website",
    publishedAt: "2026-12-23",
    author: "IyoraOlympiade",
  },
  {
    id: "news-wso-isif-2024-dhbs-bontang",
    tahun: "2024",
    slug: "sma-it-dhbs-bontang-raih-emas-kompetisi-sains-internasional-bali",
    title: "Bangga, SMA IT DHBS Bontang Raih Gold Medal di Kompetisi Sains Internasional",
    title_en: "SMA IT DHBS Bontang Wins Gold Medals at International Science Competitions",
    category: "news",
    photo: "/images/berita/wso-isif-2024-dhbs-bontang.jpg",
    caption: "Enam pelajar SMA IT Daarul Hikmah Boarding School (DHBS) Bontang meraih medali emas di WSO dan ISIF 2024 di Bali.",
    caption_en: "Six students of SMA IT Daarul Hikmah Boarding School (DHBS) Bontang won gold medals at WSO and ISIF 2024 in Bali.",
    content: `Enam pelajar SMA IT Daarul Hikmah Boarding School (DHBS) Bontang meraih medali emas dalam dua kompetisi sains internasional di Bali pada 5–9 November 2024. Kompetisi yang diselenggarakan Indonesian Young Scientist Association (IYSA) ini menjadi panggung unjuk prestasi bagi siswa berbakat dari berbagai negara.

Faiz Ibnu Pajri dan Najwah Sri Rejeki berpartisipasi dalam World Science Olympiad (WSO) bidang Biologi, ajang yang menguji kemampuan analisis dan pengetahuan siswa melalui soal berstandar tinggi berbasis HOTS (Higher Order Thinking Skills), esai, serta video presentasi dalam bahasa Inggris. Empat pelajar lainnya, Muhammad Rasya Islami Pasha, Abi Sarwan, Iffah Masyfu'ah, dan AQB Aritmatik, berkompetisi di International Science and Invention Fair (ISIF).

Dengan total 24 negara peserta, SMA IT DHBS menjadi satu-satunya sekolah dari Kota Bontang yang meraih medali emas di kedua ajang tersebut. "Prestasi ini membuktikan bahwa anak-anak Bontang mampu bersaing secara global," ujar Kepala Dinas Pendidikan dan Kebudayaan Kota Bontang, Bambang Cipto Mulyono.`,
    content_en: `Six students of SMA IT Daarul Hikmah Boarding School (DHBS) Bontang won gold medals at two international science competitions in Bali on 5–9 November 2024. The competitions, organized by the Indonesian Young Scientist Association (IYSA), brought together talented students from many countries.

Faiz Ibnu Pajri and Najwah Sri Rejeki took part in the World Science Olympiad (WSO) in Biology, which tests students' analysis and knowledge through high-standard HOTS (Higher Order Thinking Skills) questions, essays, and a video presentation in English. Four other students, Muhammad Rasya Islami Pasha, Abi Sarwan, Iffah Masyfu'ah, and AQB Aritmatik, competed at the International Science and Invention Fair (ISIF).

With 24 participating countries, SMA IT DHBS was the only school from Bontang to win gold medals at both events. "This achievement proves that Bontang's students can compete globally," said Bambang Cipto Mulyono, Head of the Bontang City Education and Culture Office.`,
    link: "https://eksposkaltim.com/berita-13872-bangga-sma-it-dhbs-bontang-raih-prestasi-di-kompetisi-sains-internasional.html",
    linkLabel: "Berita di Ekspos Kaltim",
    linkLabel_en: "News on Ekspos Kaltim",
    link2: "https://jurnalborneo.com/raih-gold-medal-di-kompetisi-sains-internasional-pelajar-sma-it-dhbs-harumkan-kota-bontang/",
    link2Label: "Berita di Jurnal Borneo",
    link2Label_en: "News on Jurnal Borneo",
    publishedAt: "2026-12-23",
    author: "IyoraOlympiade",
  },
  {
    id: "news-1",
    tahun: "2026",
    slug: "pendaftaran-nybo-iybo-2026-resmi-dibuka",
    title: "National Youth Biology Olympiad Perdana dan International Youth Biology Olympiad ke-3 Sukses Terlaksana Secara Full Online",
    title_en: "The Inaugural National Youth Biology Olympiad and 3rd International Youth Biology Olympiad Successfully Held Full Online",
    category: "news",
    photo: "/images/berita/nybologo.jpeg",
    caption: "National Youth Biology Olympiad Perdana dan International Youth Biology Olympiad",
    caption_en: "The Inaugural National Youth Biology Olympiad and International Youth Biology Olympiad",
    content: "National Youth Biology Olympiad Perdana dan International Youth Biology Olympiad ke-3 Sukses Terlaksana Secara Full Online. Indonesian Youth Outstanding Recognition Association (IYORA) dengan bangga mengumumkan pembukaan pendaftaran National Youth Biology Olympiad (NYBO) dan International Youth Biology Olympiad (IYBO) 2026. Kompetisi ini dirancang untuk menguji kedalaman pemahaman sains dan biologi generasi muda Indonesia serta memberikan pengakuan bertaraf nasional dan internasional.",
    content_en: "The Inaugural National Youth Biology Olympiad and 3rd International Youth Biology Olympiad were successfully conducted fully online. Indonesian Youth Outstanding Recognition Association (IYORA) proudly announces registration opening for NYBO & IYBO 2026. This competition is designed to test scientific and biological understanding of youth and provide national and international recognition.",
    link: "https://www.depokpos.com/2024/05/national-youth-biology-olympiad-perdana-dan-international-youth-biology-olympiad-ke-3-sukses-terlaksana-secara-full-online/#google_vignette",
    linkLabel: "Berita di DepokPos",
    linkLabel_en: "News on DepokPos",
    link2: "https://nybo.iyora.or.id",
    link2Label: "Website Resmi NYBO",
    link2Label_en: "Official NYBO Website",
    publishedAt: "2026-08-13",
    author: "IyoraOlympiade",
  },
  {
    id: "news-2",
    tahun: "2025",
    slug: "os2mn-2025-sukses-digelar",
    title: "OS2MN 2025 Sukses Digelar, Tampilkan Semangat Kompetisi Ilmiah Pelajar Madrasah Se-Indonesia",
    title_en: "OS2MN 2025 Successfully Held, Showcasing Scientific Spirit of Madrasah Students Across Indonesia",
    category: "news",
    photo: "https://jabaran.id/wp-content/uploads/2025/04/IYSA-gelar-OS2MN-2025-696x381.jpg",
    caption: "OS2MN 2025 menerapkan sistem kompetisi dua putaran yang ketat dan berstandar tinggi.",
    caption_en: "OS2MN 2025 implemented a rigorous two-round competition system with high standards.",
    content: "Dunia pendidikan madrasah Indonesia kembali menunjukkan prestasi gemilang melalui penyelenggaraan Olimpiade Sains Siswa Madrasah Nasional (OS2MN) 2025. Ajang bergengsi yang dihelat oleh Indonesian Young Scientist Association (IYSA) untuk kedua kalinya ini berlangsung secara daring dari tanggal 10 hingga 17 April 2025, berhasil menyedot antusiasme ratusan pelajar madrasah dari berbagai penjuru tanah air.",
    content_en: "Indonesian madrasah education showcased brilliant achievements through the National Madrasah Student Science Olympiad (OS2MN) 2025. This prestigious event organized by IYSA attracted hundreds of madrasah students nationwide.",
    link: "https://jabaran.id/os2mn-2025-sukses-digelar-tampilkan-semangat-kompetisi-ilmiah-pelajar-madrasah-se-indonesia/",
    linkLabel: "Berita Media Jabaran.id",
    linkLabel_en: "News Article on Jabaran.id",
    link2: "https://os2mn.iyora.or.id",
    link2Label: "Website Resmi OS2MN",
    link2Label_en: "Official OS2MN Website",
    publishedAt: "2026-08-13",
    author: "IyoraOlympiade",
  },

  // ── 3. ANNOUNCEMENTS / PENGUMUMAN ──
  /* {
     id: "announcement-1",
     slug: "penutupan-registrasi-nygo-iygo-nyeo-iyeo-h-3",
     title: "Penutupan Registrasi NYGO, IYGO, NYEO, IYEO tinggal 3 hari lagi",
     title_en: "NYGO, IYGO, NYEO & IYEO 2026 Registration Closing in 3 Days",
     category: "announcement",
     photo: "/images/pengumuman/feedolym.png",
     caption: "H-3 PENDAFTARAN DITUTUP, YUK BURUAN DAFTAR!",
     caption_en: "3 DAYS LEFT BEFORE REGISTRATION CLOSES, REGISTER NOW!",
     content: "Jangan tunggu hingga menit terakhir! Tantang diri sendiri, tunjukkan pengetahuan Anda, dan jadilah bagian dari IYORA Olympiad 2026. Raih medali dan sertifikat resmi terkurasi SIMT Puspresnas.",
     content_en: "Don't wait until the last minute! Challenge yourself, showcase your knowledge, and be part of IYORA Olympiad 2026. Earn medals and official SIMT Puspresnas accredited certificates.",
     link: "https://www.instagram.com/reel/Db92P8dJVmA/?igsh=aXExdW1nNjUzenNv&igsi=aXExdW1nNjUzenNv",
     linkLabel: "Kunjungi Instagram IyoraOfficial",
     linkLabel_en: "Visit Instagram IyoraOfficial",
     link2: "https://nygo.iyora.or.id",
     link2Label: "Website Pendaftaran NYGO",
     link2Label_en: "NYGO Registration Website",
     link3: "https://iygo.iyora.or.id",
     link3Label: "Website Pendaftaran IYGO",
     link3Label_en: "IYGO Registration Website",
     link4: "https://nyeo.iyora.or.id",
     link4Label: "Website Pendaftaran NYEO",
     link4Label_en: "NYEO Registration Website",
     link5: "https://iyeo.iyora.or.id",
     link5Label: "Website Pendaftaran IYEO",
     link5Label_en: "IYEO Registration Website",
     publishedAt: "2026-08-13",
     author: "IyoraOlympiade",
   },
   {
     id: "announcement-2",
     slug: "penutupan-registrasi-nygo-iygo-nyeo-iyeo-h-2",
     title: "Penutupan Registrasi NYGO, IYGO, NYEO, IYEO tinggal 2 hari lagi",
     title_en: "NYGO, IYGO, NYEO & IYEO 2026 Registration Closing in 2 Days",
     category: "announcement",
     photo: "/images/pengumuman/2.png",
     caption: "H-2 PENDAFTARAN DITUTUP, YUK BURUAN DAFTAR!",
     caption_en: "2 DAYS LEFT BEFORE REGISTRATION CLOSES, REGISTER NOW!",
     content: "Jangan tunggu hingga menit terakhir! Persiapkan tim dan diri Anda sebaik mungkin untuk kompetisi olimpiade sains berskala nasional dan internasional.",
     content_en: "Don't wait until the last minute! Prepare your team and yourself for national and international science olympiad competitions.",
     link: "https://www.instagram.com/p/DcALqc9prQD/?igsh=ejd2YXU4NW9qcDd4&igsi=ejd2YXU4NW9qcDd4",
     linkLabel: "Kunjungi Instagram IyoraOfficial",
     linkLabel_en: "Visit Instagram IyoraOfficial",
     link2: "https://nygo.iyora.or.id",
     link2Label: "Website Pendaftaran NYGO",
     link2Label_en: "NYGO Registration Website",
     link3: "https://iygo.iyora.or.id",
     link3Label: "Website Pendaftaran IYGO",
     link3Label_en: "IYGO Registration Website",
     link4: "https://nyeo.iyora.or.id",
     link4Label: "Website Pendaftaran NYEO",
     link4Label_en: "NYEO Registration Website",
     link5: "https://iyeo.iyora.or.id",
     link5Label: "Website Pendaftaran IYEO",
     link5Label_en: "IYEO Registration Website",
     publishedAt: "2026-08-14",
     author: "IyoraOlympiade",
   },
   {
     id: "announcement-3",
     slug: "penutupan-registrasi-nygo-iygo-nyeo-iyeo-h-1",
     title: "Penutupan Registrasi NYGO, IYGO, NYEO, IYEO tinggal 1 hari lagi",
     title_en: "NYGO, IYGO, NYEO & IYEO 2026 Registration Closing in 1 Day",
     category: "announcement",
     photo: "/images/pengumuman/h-1.jpg",
     caption: "H-1 PENDAFTARAN DITUTUP, YUK BURUAN DAFTAR!",
     caption_en: "1 DAY LEFT BEFORE REGISTRATION CLOSES, REGISTER NOW!",
     content: "Kesempatan terakhir untuk mendaftarkan diri Anda pada gelaran kompetisi olimpiade Geografi & Ekonomi 2026. Segera lengkapi berkas pendaftaran!",
     content_en: "Last chance to register for the 2026 Geography & Economics Olympiad. Complete your registration documents now!",
     link: "https://www.instagram.com/p/DcALqc9prQD/?igsh=ejd2YXU4NW9qcDd4&igsi=ejd2YXU4NW9qcDd4",
     linkLabel: "Kunjungi Instagram IyoraOfficial",
     linkLabel_en: "Visit Instagram IyoraOfficial",
     link2: "https://nygo.iyora.or.id",
     link2Label: "Website Pendaftaran NYGO",
     link2Label_en: "NYGO Registration Website",
     link3: "https://iygo.iyora.or.id",
     link3Label: "Website Pendaftaran IYGO",
     link3Label_en: "IYGO Registration Website",
     link4: "https://nyeo.iyora.or.id",
     link4Label: "Website Pendaftaran NYEO",
     link4Label_en: "NYEO Registration Website",
     link5: "https://iyeo.iyora.or.id",
     link5Label: "Website Pendaftaran IYEO",
     link5Label_en: "IYEO Registration Website",
     publishedAt: "2026-08-15",
     author: "IyoraOlympiade",
   },
   {
     id: "announcement-4",
     slug: "penutupan-registrasi-nygo-iygo-nyeo-iyeo-last-day",
     title: "Penutupan Registrasi NYGO, IYGO, NYEO, IYEO Hari Ini",
     title_en: "NYGO, IYGO, NYEO & IYEO 2026 Registration Closing Today",
     category: "announcement",
     photo: "/images/pengumuman/lastday.jpg",
     caption: "Last Day!! PENDAFTARAN DITUTUP, YUK BURUAN DAFTAR!",
     caption_en: "Last Day!! REGISTRATION CLOSING TODAY, REGISTER NOW!",
     content: "Hari ini adalah hari terakhir pendaftaran! Jangan lewatkan kesempatan emas untuk berprestasi di tingkat nasional dan internasional bersama IYORA.",
     content_en: "Today is the final day for registration! Don't miss this opportunity to achieve excellence at national and international levels with IYORA.",
     link: "https://www.instagram.com/p/DcALqc9prQD/?igsh=ejd2YXU4NW9qcDd4&igsi=ejd2YXU4NW9qcDd4",
     linkLabel: "Kunjungi Instagram IyoraOfficial",
     linkLabel_en: "Visit Instagram IyoraOfficial",
     link2: "https://nygo.iyora.or.id",
     link2Label: "Website Pendaftaran NYGO",
     link2Label_en: "NYGO Registration Website",
     link3: "https://iygo.iyora.or.id",
     link3Label: "Website Pendaftaran IYGO",
     link3Label_en: "IYGO Registration Website",
     link4: "https://nyeo.iyora.or.id",
     link4Label: "Website Pendaftaran NYEO",
     link4Label_en: "NYEO Registration Website",
     link5: "https://iyeo.iyora.or.id",
     link5Label: "Website Pendaftaran IYEO",
     link5Label_en: "IYEO Registration Website",
     publishedAt: "2026-08-16",
     author: "IyoraOlympiade",
   },*/

  // ── 4. GALLERY (Galeri) ──
  {
    /* Album dari folder Drive panitia (2026-11-17): 28 foto pilihan dari 35, dikompres WebP 1600 px. */
    id: "gallery-nygo-iygo-nyeo-iyeo-2026",
    slug: "dokumentasi-nygo-iygo-nyeo-iyeo-2026",
    title: "NYGO IYGO NYEO IYEO 2026",
    title_en: "NYGO IYGO NYEO IYEO 2026",
    category: "gallery",
    photo: "/images/galeri/nygo-iygo-nyeo-iyeo-2026/01.webp",
    photos: [
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/01.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/02.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/03.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/04.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/05.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/06.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/07.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/08.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/09.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/10.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/11.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/12.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/13.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/14.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/15.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/16.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/17.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/18.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/19.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/20.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/21.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/22.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/23.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/24.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/25.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/26.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/27.webp",
      "/images/galeri/nygo-iygo-nyeo-iyeo-2026/28.webp",
    ],
    caption: "Dokumentasi NYGO, IYGO, NYEO & IYEO 2026: Opening Ceremony dan Round 1 (20 Agustus 2026) serta Round 2 (24 Agustus 2026), digelar secara daring.",
    caption_en: "Documentation of NYGO, IYGO, NYEO & IYEO 2026: Opening Ceremony and Round 1 (August 20th, 2026) and Round 2 (August 24th, 2026), held online.",
    publishedAt: "2026-08-24",
    author: "IyoraOlympiad",
    link: "https://drive.google.com/drive/folders/1H4PpAK0qBrLqjJrpIE7eR9Rxk05F8jEb?usp=drive_link",
    linkLabel: "FULL DOKUMENTASI",
    linkLabel_en: "Full Documentation",
  },
  /*{
    id: "gallery-round1-2026",
    slug: "dokumentasi-round1-nso-2026",
    title: "Dokumentasi Acara Round 1: NSO 2026",
    title_en: "Event Documentation Round 1: NSO 2026",
    category: "gallery",
    photo: "/images/NSO/round 1/round1.png",
    photos: [
      "/images/NSO/round 1/1.jpeg",
      "/images/NSO/round 1/2.jpeg",
      "/images/NSO/round 1/3.jpeg",
      "/images/NSO/round 1/4.png",
      "/images/NSO/round 1/5.png",
      "/images/NSO/round 1/6.png",
      "/images/NSO/round 1/7.png",
    ],
    caption: "Kumpulan foto dokumentasi Round 1 NSO 2026 yang digelar secara daring pada 26 Oktober 2026.",
    caption_en: "Photo documentation collection of Round 1 of NSO 2026 held online on October 26th, 2026.",
    content: "Berikut adalah dokumentasi foto lengkap dari pelaksanaan Round 1 kompetisi olimpiade tingkat nasional dan internasional NSO 2026. Kegiatan diselenggarakan secara daring bekerja sama dengan IYSA & MIICA serta terintegrasi resmi dengan SIMT Puspresnas Kemendikbudristek RI.",
    content_en: "Here is the complete photo documentation gallery of Round 1 of NSO 2026 national and international olympiads, held online in collaboration with IYSA & MIICA and officially integrated with SIMT Puspresnas, Ministry of Education, Culture, Research, and Technology of the Republic of Indonesia.",
    publishedAt: "2026-10-26",
    author: "IyoraOlympiad",
    link: "https://drive.google.com/drive/folders/1pMMN3ExnMhfi69XyXBoT9DYlQ22ASF-p?usp=sharing",
    linkLabel: "FULL DOKUMENTASI ROUND 1",
    linkLabel_en: "Full Documentation of Round 1",
  },
  {
    id: "gallery-round2-nso-2026",
    slug: "dokumentasi-round2-nso-2026",
    title: "Dokumentasi Acara Round 2: NSO 2026",
    title_en: "Event Documentation Round 2: NSO 2026",
    category: "gallery",
    photo: "/images/NSO/round 2/round 2.png",
    photos: [
      "/images/NSO/round 2/r1.png",
      "/images/NSO/round 2/r2.png",
      "/images/NSO/round 2/r3.png",
      "/images/NSO/round 2/r4.png",
      "/images/NSO/round 2/r5.png",
      "/images/NSO/round 2/r6.png",
      "/images/NSO/round 2/r7.png",
    ],
    caption: "Kumpulan foto dokumentasi Round 2 NSO 2026 yang digelar secara daring pada 26 Oktober 2026.",
    caption_en: "Photo documentation collection of Round 2 of NSO 2026 held online on October 26th, 2026.",
    content: "Berikut adalah dokumentasi foto lengkap dari pelaksanaan Round 2 kompetisi olimpiade tingkat nasional dan internasional NSO 2026. Kegiatan diselenggarakan secara daring bekerja sama dengan IYSA & MIICA serta terintegrasi resmi dengan SIMT Puspresnas Kemendikbudristek RI.",
    content_en: "Here is the complete photo documentation gallery of Round 2 of NSO 2026 national and international olympiads, held online in collaboration with IYSA & MIICA and officially integrated with SIMT Puspresnas, Ministry of Education, Culture, Research, and Technology of the Republic of Indonesia.",
    publishedAt: "2026-10-28",
    author: "IyoraOlympiad",
    link: "https://drive.google.com/drive/folders/1pRn-Qh6aQIqVQvA-a7fGqR_yGnWFbOex?usp=sharing",
    linkLabel: "FULL DOKUMENTASI ROUND 2",
    linkLabel_en: "Full Documentation of Round 2",
  },*/
  /*{
    id: "gallery-round2-2026",
    slug: "dokumentasi-round2-nygo-iygo-nyeo-iyeo-2026",
    title: "Dokumentasi Acara Round 2: NYGO, IYGO, NYEO & IYEO 2026",
    title_en: "Event Documentation Round 2: NYGO, IYGO, NYEO & IYEO 2026",
    category: "gallery",
    photo: "/images/galeri/rondee2.png",
    photos: [
      "/images/rond2/ron1.jpeg",
      "/images/rond2/ron2.jpeg",
      "/images/rond2/ron3.jpeg",
      "/images/rond2/ron4.jpeg",
      "/images/rond2/ron5.jpeg",
      "/images/rond2/ron6.jpeg",
      "/images/rond2/ron7.jpeg",
    ],
    caption: "Kumpulan foto dokumentasi Round 2 NYGO & IYGO serta NYEO & IYEO 2026 yang digelar secara daring pada 24 Agustus 2026.",
    caption_en: "Photo documentation collection of Round 2 of NYGO, IYGO, NYEO & IYEO 2026 held online on August 24th, 2026.",
    content: "Berikut adalah dokumentasi foto lengkap dari pelaksanaan Round 2 kompetisi olimpiade tingkat nasional dan internasional NYGO, IYGO, NYEO, dan IYEO 2026. Kegiatan diselenggarakan secara daring bekerja sama dengan IYSA & MIICA serta terintegrasi resmi dengan SIMT Puspresnas Kemendikbudristek RI.",
    content_en: "Here is the complete photo documentation gallery of Round 2 of the NYGO, IYGO, NYEO, and IYEO 2026 national and international olympiads, held online in collaboration with IYSA & MIICA and officially integrated with SIMT Puspresnas, Ministry of Education, Culture, Research, and Technology of the Republic of Indonesia.",
    publishedAt: "2026-08-24",
    author: "IyoraOlympiad",
    link: "https://drive.google.com/drive/folders/1sVDgJRPsJlt9B8n_jTP_pcq1XNY5k8oC?usp=sharing",
    linkLabel: "FULL DOKUMENTASI ROUND 2",
    linkLabel_en: "Full Documentation of Round 2",
  },
  {
    id: "gallery-opening-ceremony-2026",
    slug: "dokumentasi-opening-ceremony-nygo-iygo-nyeo-iyeo-2026",
    title: "Dokumentasi Acara Round 1: Upacara Pembukaan Resmi NYGO, IYGO, NYEO & IYEO 2026",
    title_en: "Event Documentation Round 1: Official Opening Ceremony of NYGO, IYGO, NYEO & IYEO 2026",
    category: "gallery",
    photo: "/images/galeri/round1doc.png",
    photos: [
      "/images/OPENING/dokum6.jpeg",
      "/images/OPENING/dokum2.png",
      "/images/OPENING/dokum5.jpeg",
      "/images/OPENING/dokum1.png",
      "/images/OPENING/dokum3.jpeg",
      "/images/OPENING/dokum4.jpeg",
    ],
    caption: "Kumpulan foto dokumentasi Pembukaan Resmi (Opening Ceremony) NYGO & IYGO serta NYEO & IYEO 2026 yang digelar secara daring pada 20 Agustus 2026.",
    caption_en: "Photo documentation collection of the Online Opening Ceremony for NYGO, IYGO, NYEO & IYEO 2026 held on August 20th, 2026.",
    content: "Berikut adalah dokumentasi foto lengkap dari acara Pembukaan Resmi (Opening Ceremony) kompetisi olimpiade tingkat nasional dan internasional NYGO, IYGO, NYEO, dan IYEO 2026. Acara diselenggarakan secara daring bekerja sama dengan IYSA & MIICA serta terintegrasi resmi dengan SIMT Puspresnas Kemendikbudristek RI.",
    content_en: "Here is the complete photo documentation gallery of the Online Opening Ceremony for NYGO, IYGO, NYEO, and IYEO 2026 national and international olympiads held in collaboration with IYSA & MIICA.",
    publishedAt: "2026-08-20",
    author: "IyoraOlympiad",
    link: "https://drive.google.com/drive/folders/139SZyKKk2xDc6-Kx5FN3zFTsrIhWaLp0?usp=sharing",
    linkLabel: "FULL DOKUMENTASI ROUND 1",
    linkLabel_en: "Full Documentation of Round 1",
  },*/
  {
    id: "gallery-1",
    slug: "after-event-biology-physics-olympiad-2026",
    title: "After Event Biology & Physics Olympiad 2026",
    title_en: "After Event Biology & Physics Olympiad 2026",
    category: "gallery",
    photo: "/images/galeri/afterevent.png",
    caption: "Momen berkesan dan rangkuman keseruan kompetisi sains nasional Biology & Physics Olympiad 2026.",
    caption_en: "Memorable moments and highlight summary of the national science competition Biology & Physics Olympiad 2026.",
    content: "Kami bangga mempersembahkan video rangkuman dari acara yang tak terlupakan ini, sebagai bukti semangat, dedikasi, dan kecemerlangan yang telah ditunjukkan oleh setiap peserta. Melalui video pasca-acara ini, Anda akan disuguhi berbagai momen berkesan yang telah kita lalui bersama.",
    content_en: "We are proud to present a summary video of this unforgettable event, as a testament to the passion, dedication, and brilliance demonstrated by every participant. Through this post-event video, you will be treated to various memorable moments we shared together.",
    publishedAt: "2026-08-13",
    author: "IyoraOlympiade",
    link: "https://www.youtube.com/embed/05RdQgvQiVY?si=KSSadgHGYFNm9do1",
    linkLabel: "Tonton Video Dokumentasi YouTube",
    linkLabel_en: "Watch Video Documentation on YouTube",
  },
  {
    id: "gallery-2",
    slug: "after-event-nygo-iygo-nyeo-iyeo-2026",
    title: "After Event NYGO & IYGO serta NYEO & IYEO 2026",
    title_en: "After Event NYGO & IYGO and NYEO & IYEO 2026",
    category: "gallery",
    photo: "/images/galeri/aftereventiyora.png",
    caption: "Momen berkesan, penganugerahan pemenang (Awarding Ceremony), dan rangkuman keseruan kompetisi sains bergengsi NYGO & IYGO serta NYEO & IYEO Season 2026.",
    caption_en: "Memorable moments, official Awarding Ceremony, and highlight summary of the prestigious science competitions NYGO & IYGO as well as NYEO & IYEO Season 2026.",
    content: "Kami bangga mempersembahkan dokumentasi after event dan rangkuman momen terbaik dari perhelatan akbar National Youth Geography Olympiad (NYGO), International Youth Geography Olympiad (IYGO), National Youth Earth Science Olympiad (NYEO), dan International Youth Earth Science Olympiad (IYEO) 2026. Melalui kegiatan ini, para peserta dari berbagai sekolah dan negara telah menunjukkan dedikasi, integritas, dan kecemerlangan ilmiah luar biasa dari babak awal hingga penganugerahan pemenang (Awarding Ceremony) resmi yang terintegrasi dengan SIMT Puspresnas Kemendikbudristek RI.",
    content_en: "We are proud to present the official after-event documentation and highlight summary of the National Youth Geography Olympiad (NYGO), International Youth Geography Olympiad (IYGO), National Youth Earth Science Olympiad (NYEO), and International Youth Earth Science Olympiad (IYEO) 2026. This celebrates the dedication, integrity, and brilliant scientific achievements of participants across schools and countries, up to the official Awarding Ceremony integrated with SIMT Puspresnas.",
    publishedAt: "2026-08-28",
    author: "IyoraOlympiad",
    link: "https://youtu.be/mM9zkqo98pE?si=cWUdxFLbMOHDvAqO",
    linkLabel: "Tonton Dokumentasi Resmi di YouTube",
    linkLabel_en: "Watch Official Documentation on YouTube",
  },
];

export function getDummyNews(locale?: string) {
  const isEn = locale === "en";
  return [...DUMMY_NEWS]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .map((item) => ({
      id: item.id,
      title: isEn && item.title_en ? item.title_en : item.title,
      slug: item.slug,
      excerpt: isEn && item.caption_en ? item.caption_en : item.caption,
      content: isEn && item.content_en ? item.content_en : item.content,
      cover_image: item.photo,
      image_url: item.photo,
      photos: item.photos || null,
      category: item.category,
      created_at: item.publishedAt ? `${item.publishedAt}T00:00:00Z` : new Date().toISOString(),
      published_at: item.publishedAt ? `${item.publishedAt}T00:00:00Z` : null,
      external_link: item.link || null,
      external_link_label: isEn && item.linkLabel_en ? item.linkLabel_en : (item.linkLabel || null),
      external_link2: item.link2 || null,
      external_link2_label: isEn && item.link2Label_en ? item.link2Label_en : (item.link2Label || null),
      external_link3: item.link3 || null,
      external_link3_label: isEn && item.link3Label_en ? item.link3Label_en : (item.link3Label || null),
      external_link4: item.link4 || null,
      external_link4_label: isEn && item.link4Label_en ? item.link4Label_en : (item.link4Label || null),
      external_link5: item.link5 || null,
      external_link5_label: isEn && item.link5Label_en ? item.link5Label_en : (item.link5Label || null),
      author: item.author || "IyoraOlympiad",
      year: item.tahun || null,
    }));
}

export function getDummyNewsByCategory(category: "news" | "announcement" | "press_release" | "gallery", locale?: string) {
  return getDummyNews(locale).filter((item) => item.category === category);
}

export function getDummyNewsBySlug(slug: string, locale?: string) {
  const decoded = decodeURIComponent(slug).toLowerCase().trim();
  const normalized = decoded.replace(/[^a-z0-9]+/g, "-");
  const items = getDummyNews(locale);
  return items.find((item) => {
    const itemSlugDecoded = item.slug.toLowerCase().trim();
    const itemSlugNormalized = itemSlugDecoded.replace(/[^a-z0-9]+/g, "-");
    return (
      item.slug === slug ||
      itemSlugDecoded === decoded ||
      itemSlugNormalized === normalized ||
      item.id === slug ||
      (item.id === "gallery-round1-2026" && (decoded === "dokumentasi-round-nso-2026" || normalized === "dokumentasi-round-nso-2026"))
    );
  }) || null;
}
