import { Lang, useLang } from '../core/i18n';

// Catholic prayer texts in each app language. ALL FOR ADVISOR REVIEW.
// Prayers use the wording most parishes already pray in each language (traditional, approved texts),
// not fresh translations; wording still differs a little between countries and dioceses:
//  - Spanish: common Latin American / US Hispanic wording (as in the USCCB Spanish texts).
//  - Chinese: Simplified characters, wording used by mainland and Hong Kong Catholics (2000s revision).
//  - Tagalog: the traditional Filipino wording.
//  - Vietnamese: the traditional wording from the Vietnamese prayer book (Sách Kinh).
// The Morning Offering and the evening examen steps are our own translations of the English.
// Fruits of the mysteries follow the most widely printed list; the advisor should confirm it.

export type MysterySetId = 'joyful' | 'sorrowful' | 'glorious' | 'luminous';
type Mystery = { title: string; fruit: string };
export type CatholicTexts = {
  mysteries: Record<MysterySetId, { set: string; list: Mystery[] }>;
  prayers: { id: string; title: string; text: string }[];
  angelusTitle: string;
  angelus: [string, string][];
  hailMaryCue: string;
  examenTitle: string;
  examen: string[];
  stationsTitle: string;
  stations: string[];
};

const m = (pairs: [string, string][]): Mystery[] => pairs.map(([title, fruit]) => ({ title, fruit }));

const en: CatholicTexts = {
  mysteries: {
    joyful: { set: 'Joyful Mysteries', list: m([
      ['The Annunciation', 'Humility'],
      ['The Visitation', 'Love of neighbour'],
      ['The Nativity', 'Poverty of spirit'],
      ['The Presentation in the Temple', 'Obedience'],
      ['The Finding in the Temple', 'Joy in finding Jesus'],
    ]) },
    sorrowful: { set: 'Sorrowful Mysteries', list: m([
      ['The Agony in the Garden', 'Sorrow for sin'],
      ['The Scourging at the Pillar', 'Purity'],
      ['The Crowning with Thorns', 'Moral courage'],
      ['The Carrying of the Cross', 'Patience'],
      ['The Crucifixion', 'Perseverance'],
    ]) },
    glorious: { set: 'Glorious Mysteries', list: m([
      ['The Resurrection', 'Faith'],
      ['The Ascension', 'Hope'],
      ['The Descent of the Holy Spirit', 'Love of God'],
      ['The Assumption of Mary', 'Grace of a happy death'],
      ['The Coronation of Mary', "Trust in Mary's intercession"],
    ]) },
    luminous: { set: 'Luminous Mysteries', list: m([
      ['The Baptism of Jesus', 'Openness to the Holy Spirit'],
      ['The Wedding at Cana', 'To Jesus through Mary'],
      ['The Proclamation of the Kingdom', 'Repentance and trust in God'],
      ['The Transfiguration', 'Desire for holiness'],
      ['The Institution of the Eucharist', 'Adoration'],
    ]) },
  },
  prayers: [
    { id: 'sign', title: 'Sign of the Cross', text: 'In the name of the Father, and of the Son, and of the Holy Spirit. Amen.' },
    { id: 'ourfather', title: 'Our Father', text: 'Our Father, who art in heaven, hallowed be thy name; thy kingdom come; thy will be done on earth as it is in heaven. Give us this day our daily bread; and forgive us our trespasses as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.' },
    { id: 'hailmary', title: 'Hail Mary', text: 'Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.' },
    { id: 'glorybe', title: 'Glory Be', text: 'Glory be to the Father, and to the Son, and to the Holy Spirit, as it was in the beginning, is now, and ever shall be, world without end. Amen.' },
    { id: 'fatima', title: 'Fatima Prayer', text: 'O my Jesus, forgive us our sins, save us from the fires of hell, lead all souls to heaven, especially those in most need of thy mercy.' },
    { id: 'salve', title: 'Hail, Holy Queen', text: 'Hail, holy Queen, Mother of mercy, our life, our sweetness and our hope. To thee do we cry, poor banished children of Eve; to thee do we send up our sighs, mourning and weeping in this valley of tears. Turn then, most gracious advocate, thine eyes of mercy toward us, and after this our exile show unto us the blessed fruit of thy womb, Jesus. O clement, O loving, O sweet Virgin Mary. Pray for us, O holy Mother of God, that we may be made worthy of the promises of Christ. Amen.' },
    { id: 'offering', title: 'Morning Offering', text: 'O Jesus, through the Immaculate Heart of Mary, I offer you my prayers, works, joys and sufferings of this day, for all the intentions of your Sacred Heart, in union with the Holy Sacrifice of the Mass throughout the world. Amen.' },
  ],
  angelusTitle: 'The Angelus',
  angelus: [
    ['The Angel of the Lord declared unto Mary,', 'And she conceived of the Holy Spirit.'],
    ['Behold the handmaid of the Lord.', 'Be it done unto me according to thy word.'],
    ['And the Word was made flesh,', 'And dwelt among us.'],
    ['Pray for us, O holy Mother of God,', 'That we may be made worthy of the promises of Christ.'],
  ],
  hailMaryCue: 'Hail Mary…',
  examenTitle: 'Evening examen',
  examen: ["Give thanks for today's gifts", 'Ask the Holy Spirit for light', 'Look back over the day', 'Ask forgiveness where you fell short', 'Resolve one step for tomorrow'],
  stationsTitle: 'Stations of the Cross',
  stations: [
    'Jesus is condemned to death', 'Jesus carries his cross', 'Jesus falls the first time', 'Jesus meets his mother',
    'Simon of Cyrene helps Jesus carry the cross', 'Veronica wipes the face of Jesus', 'Jesus falls the second time',
    'Jesus meets the women of Jerusalem', 'Jesus falls the third time', 'Jesus is stripped of his garments',
    'Jesus is nailed to the cross', 'Jesus dies on the cross', 'Jesus is taken down from the cross', 'Jesus is laid in the tomb',
  ],
};

const es: CatholicTexts = {
  mysteries: {
    joyful: { set: 'Misterios Gozosos', list: m([
      ['La Anunciación', 'La humildad'],
      ['La Visitación de María a su prima Isabel', 'El amor al prójimo'],
      ['El Nacimiento del Hijo de Dios', 'La pobreza de espíritu'],
      ['La Presentación de Jesús en el Templo', 'La obediencia'],
      ['El Niño Jesús perdido y hallado en el Templo', 'La alegría de encontrar a Jesús'],
    ]) },
    sorrowful: { set: 'Misterios Dolorosos', list: m([
      ['La Oración de Jesús en el Huerto', 'El dolor de los pecados'],
      ['La Flagelación del Señor', 'La pureza'],
      ['La Coronación de espinas', 'La valentía'],
      ['Jesús con la Cruz a cuestas', 'La paciencia'],
      ['La Crucifixión y Muerte de Jesús', 'La perseverancia'],
    ]) },
    glorious: { set: 'Misterios Gloriosos', list: m([
      ['La Resurrección del Señor', 'La fe'],
      ['La Ascensión del Señor', 'La esperanza'],
      ['La Venida del Espíritu Santo', 'El amor a Dios'],
      ['La Asunción de María', 'La gracia de una buena muerte'],
      ['La Coronación de María', 'La confianza en la intercesión de María'],
    ]) },
    luminous: { set: 'Misterios Luminosos', list: m([
      ['El Bautismo de Jesús en el Jordán', 'La apertura al Espíritu Santo'],
      ['Las Bodas de Caná', 'A Jesús por María'],
      ['El Anuncio del Reino de Dios', 'La conversión y la confianza en Dios'],
      ['La Transfiguración', 'El deseo de santidad'],
      ['La Institución de la Eucaristía', 'La adoración'],
    ]) },
  },
  prayers: [
    { id: 'sign', title: 'La Señal de la Cruz', text: 'En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén.' },
    { id: 'ourfather', title: 'Padre Nuestro', text: 'Padre nuestro, que estás en el cielo, santificado sea tu Nombre; venga a nosotros tu reino; hágase tu voluntad en la tierra como en el cielo. Danos hoy nuestro pan de cada día; perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden; no nos dejes caer en la tentación, y líbranos del mal. Amén.' },
    { id: 'hailmary', title: 'Ave María', text: 'Dios te salve, María, llena eres de gracia, el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.' },
    { id: 'glorybe', title: 'Gloria', text: 'Gloria al Padre, y al Hijo, y al Espíritu Santo. Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén.' },
    { id: 'fatima', title: 'Oración de Fátima', text: 'Oh Jesús mío, perdona nuestros pecados, líbranos del fuego del infierno, lleva al cielo a todas las almas, especialmente a las más necesitadas de tu misericordia.' },
    { id: 'salve', title: 'La Salve', text: 'Dios te salve, Reina y Madre de misericordia, vida, dulzura y esperanza nuestra; Dios te salve. A ti llamamos los desterrados hijos de Eva; a ti suspiramos, gimiendo y llorando, en este valle de lágrimas. Ea, pues, Señora, abogada nuestra, vuelve a nosotros esos tus ojos misericordiosos; y después de este destierro muéstranos a Jesús, fruto bendito de tu vientre. ¡Oh clementísima, oh piadosa, oh dulce Virgen María! Ruega por nosotros, santa Madre de Dios, para que seamos dignos de alcanzar las promesas de nuestro Señor Jesucristo. Amén.' },
    { id: 'offering', title: 'Ofrecimiento de la mañana', text: 'Oh Jesús, por medio del Corazón Inmaculado de María, te ofrezco mis oraciones, obras, alegrías y sufrimientos de este día, por todas las intenciones de tu Sagrado Corazón, en unión con el Santo Sacrificio de la Misa en todo el mundo. Amén.' },
  ],
  angelusTitle: 'El Ángelus',
  angelus: [
    ['El Ángel del Señor anunció a María.', 'Y concibió por obra y gracia del Espíritu Santo.'],
    ['He aquí la esclava del Señor.', 'Hágase en mí según tu palabra.'],
    ['Y el Verbo se hizo carne.', 'Y habitó entre nosotros.'],
    ['Ruega por nosotros, santa Madre de Dios.', 'Para que seamos dignos de alcanzar las promesas de nuestro Señor Jesucristo.'],
  ],
  hailMaryCue: 'Dios te salve, María…',
  examenTitle: 'Examen de la noche',
  examen: ['Da gracias por los dones de hoy', 'Pide luz al Espíritu Santo', 'Repasa tu día', 'Pide perdón por tus faltas', 'Propón un paso para mañana'],
  stationsTitle: 'Vía Crucis',
  stations: [
    'Jesús es condenado a muerte', 'Jesús carga con la cruz', 'Jesús cae por primera vez', 'Jesús encuentra a su Madre',
    'Simón de Cirene ayuda a Jesús a llevar la cruz', 'La Verónica enjuga el rostro de Jesús', 'Jesús cae por segunda vez',
    'Jesús consuela a las mujeres de Jerusalén', 'Jesús cae por tercera vez', 'Jesús es despojado de sus vestiduras',
    'Jesús es clavado en la cruz', 'Jesús muere en la cruz', 'Jesús es bajado de la cruz', 'Jesús es sepultado',
  ],
};

const zh: CatholicTexts = {
  mysteries: {
    joyful: { set: '欢喜五端', list: m([
      ['圣母领报', '谦逊'],
      ['圣母往见表姐依撒伯尔', '爱近人'],
      ['耶稣诞生', '神贫'],
      ['献耶稣于圣殿', '服从'],
      ['在圣殿中寻获耶稣', '寻获耶稣的喜乐'],
    ]) },
    sorrowful: { set: '痛苦五端', list: m([
      ['耶稣山园祈祷', '痛悔罪过'],
      ['耶稣被鞭打', '洁德'],
      ['耶稣被戴茨冠', '勇德'],
      ['耶稣背十字架', '忍耐'],
      ['耶稣被钉死在十字架上', '坚忍到底'],
    ]) },
    glorious: { set: '荣福五端', list: m([
      ['耶稣复活', '信德'],
      ['耶稣升天', '望德'],
      ['圣神降临', '爱慕天主'],
      ['圣母蒙召升天', '善终之恩'],
      ['圣母荣登天后之位', '信赖圣母的转求'],
    ]) },
    luminous: { set: '光明五端', list: m([
      ['耶稣在约旦河受洗', '向圣神开放'],
      ['耶稣在加纳婚宴显圣迹', '借着玛利亚归向耶稣'],
      ['耶稣宣讲天国', '悔改并信赖天主'],
      ['耶稣显圣容', '渴望成圣'],
      ['耶稣建立圣体圣事', '朝拜圣体'],
    ]) },
  },
  prayers: [
    { id: 'sign', title: '圣号经', text: '因父及子及圣神之名。阿们。' },
    { id: 'ourfather', title: '天主经', text: '我们的天父，愿你的名受显扬；愿你的国来临；愿你的旨意奉行在人间，如同在天上。求你今天赏给我们日用的食粮；求你宽恕我们的罪过，如同我们宽恕别人一样；不要让我们陷于诱惑；但救我们免于凶恶。阿们。' },
    { id: 'hailmary', title: '圣母经', text: '万福玛利亚，你充满圣宠，主与你同在，你在妇女中受赞颂，你的亲子耶稣同受赞颂。天主圣母玛利亚，求你现在和我们临终时，为我们罪人祈求天主。阿们。' },
    { id: 'glorybe', title: '圣三光荣经', text: '愿光荣归于父，及子，及圣神。起初如何，今日亦然，直到永远。阿们。' },
    { id: 'fatima', title: '花地玛祈祷文', text: '耶稣，求你宽恕我们的罪过，救我们免于地狱的火焰，引领众灵魂升天堂，特别是那些最需要你怜悯的灵魂。' },
    { id: 'salve', title: '又圣母经', text: '万福母后，仁慈的母亲，我们的生命，我们的甘饴，我们的希望，万福！我们厄娃子孙，在此涕泣之谷，向你哀呼，向你叹息哭求。我们的主保，求你回顾，怜视我们，一旦流亡期满，使我们得见你的圣子，万民称颂的耶稣。宽仁的、慈悲的、甘饴的童贞玛利亚。天主圣母，请为我们祈求，使我们堪受基督的恩许。阿们。' },
    { id: 'offering', title: '晨祷献礼', text: '耶稣，我借着玛利亚无玷圣心，把我今天的祈祷、工作、喜乐和痛苦献给你，为你至圣圣心的一切意向，并与全世界所举行的弥撒圣祭结合。阿们。' },
  ],
  angelusTitle: '三钟经',
  angelus: [
    ['上主的天使向玛利亚报喜，', '她因圣神受孕。'],
    ['我是上主的婢女，', '愿照你的话成就于我吧。'],
    ['圣言成了血肉，', '居住在我们中间。'],
    ['天主圣母，请为我们祈求，', '使我们堪受基督的恩许。'],
  ],
  hailMaryCue: '万福玛利亚……',
  examenTitle: '晚间省察',
  examen: ['感谢今天的恩赐', '求圣神光照', '回顾这一天', '为自己的过失求宽恕', '为明天定下一个小决心'],
  stationsTitle: '苦路',
  stations: [
    '耶稣被判死刑', '耶稣背十字架', '耶稣第一次跌倒', '耶稣途中遇见母亲',
    '西满帮耶稣背十字架', '韦罗妮加为耶稣拭面', '耶稣第二次跌倒',
    '耶稣安慰耶路撒冷妇女', '耶稣第三次跌倒', '耶稣被剥去衣服',
    '耶稣被钉在十字架上', '耶稣死在十字架上', '耶稣的身体从十字架上卸下', '耶稣被安葬在坟墓里',
  ],
};

const tl: CatholicTexts = {
  mysteries: {
    joyful: { set: 'Mga Misteryo ng Tuwa', list: m([
      ['Ang Pagbati ng Anghel kay Maria', 'Kababaang-loob'],
      ['Ang Pagdalaw ni Maria kay Isabel', 'Pag-ibig sa kapwa'],
      ['Ang Pagsilang ni Hesus', 'Diwa ng kadukhaan'],
      ['Ang Paghahain kay Hesus sa Templo', 'Pagsunod'],
      ['Ang Pagkatagpo kay Hesus sa Templo', 'Kagalakan sa pagkatagpo kay Hesus'],
    ]) },
    sorrowful: { set: 'Mga Misteryo ng Hapis', list: m([
      ['Ang Paghihirap ni Hesus sa Halamanan', 'Pagsisisi sa kasalanan'],
      ['Ang Paghampas kay Hesus na Nakagapos sa Haligi', 'Kalinisan'],
      ['Ang Pagpuputong ng Koronang Tinik', 'Lakas ng loob'],
      ['Ang Pagpapasan ng Krus', 'Pagtitiis'],
      ['Ang Pagkapako at Pagkamatay ni Hesus sa Krus', 'Pagtitiyaga hanggang wakas'],
    ]) },
    glorious: { set: 'Mga Misteryo ng Luwalhati', list: m([
      ['Ang Muling Pagkabuhay ni Hesus', 'Pananampalataya'],
      ['Ang Pag-akyat ni Hesus sa Langit', 'Pag-asa'],
      ['Ang Pagpanaog ng Espiritu Santo', 'Pag-ibig sa Diyos'],
      ['Ang Pag-akyat kay Maria sa Langit', 'Biyaya ng mabuting kamatayan'],
      ['Ang Pagpuputong kay Maria bilang Reyna ng Langit at Lupa', 'Pagtitiwala sa pamamagitan ni Maria'],
    ]) },
    luminous: { set: 'Mga Misteryo ng Liwanag', list: m([
      ['Ang Pagbibinyag kay Hesus sa Ilog Jordan', 'Pagiging bukas sa Espiritu Santo'],
      ['Ang Kasalan sa Cana', 'Kay Hesus sa pamamagitan ni Maria'],
      ['Ang Pagpapahayag ng Kaharian ng Diyos', 'Pagbabalik-loob at pagtitiwala sa Diyos'],
      ['Ang Pagbabagong-anyo ni Hesus', 'Pagnanais ng kabanalan'],
      ['Ang Pagtatatag ng Eukaristiya', 'Pagsamba'],
    ]) },
  },
  prayers: [
    { id: 'sign', title: 'Tanda ng Krus', text: 'Sa ngalan ng Ama, at ng Anak, at ng Espiritu Santo. Amen.' },
    { id: 'ourfather', title: 'Ama Namin', text: 'Ama namin, sumasalangit ka, sambahin ang ngalan mo. Mapasaamin ang kaharian mo. Sundin ang loob mo, dito sa lupa para nang sa langit. Bigyan mo kami ngayon ng aming kakanin sa araw-araw. At patawarin mo kami sa aming mga sala, para nang pagpapatawad namin sa nagkakasala sa amin. At huwag mo kaming ipahintulot sa tukso, at iadya mo kami sa lahat ng masama. Amen.' },
    { id: 'hailmary', title: 'Aba Ginoong Maria', text: 'Aba Ginoong Maria, napupuno ka ng grasya, ang Panginoong Diyos ay sumasaiyo. Bukod kang pinagpala sa babaeng lahat, at pinagpala naman ang iyong anak na si Hesus. Santa Maria, Ina ng Diyos, ipanalangin mo kaming makasalanan, ngayon at kung kami ay mamamatay. Amen.' },
    { id: 'glorybe', title: 'Luwalhati', text: 'Luwalhati sa Ama, at sa Anak, at sa Espiritu Santo. Kapara noong una, ngayon at magpakailanman, at magpasawalang hanggan. Amen.' },
    { id: 'fatima', title: 'Panalangin ng Fatima', text: 'O Hesus ko, patawarin mo ang aming mga sala, iligtas mo kami sa apoy ng impiyerno, akayin mo ang lahat ng kaluluwa sa langit, lalung-lalo na ang mga higit na nangangailangan ng iyong awa.' },
    { id: 'salve', title: 'Aba Po, Santa Mariang Hari', text: 'Aba po, Santa Mariang Hari, Ina ng awa, ikaw ang kabuhayan at katamisan; aba pinananaligan ka namin. Ikaw nga ang tinatawag namin, pinapanaw na taong anak ni Eva. Ikaw rin ang pinagbubuntuhang-hininga namin sa aming pagtangis dini sa lupang bayang kahapis-hapis. Ay aba, pintakasi ka namin; ilingon mo sa amin ang mga mata mong maawain. At saka kung matapos yaring pagpanaw sa amin, ipakita mo sa amin ang iyong anak na si Hesus. Santa Maria, Ina ng Diyos, maawain, maalam at matamis na Birhen. Ipanalangin mo kami, O Santang Ina ng Diyos, nang kami ay maging dapat makinabang sa mga pangako ni Hesukristo. Amen.' },
    { id: 'offering', title: 'Pag-aalay sa Umaga', text: 'O Hesus, sa pamamagitan ng Kalinis-linisang Puso ni Maria, iniaalay ko sa iyo ang aking mga panalangin, gawain, kagalakan at pagdurusa sa araw na ito, para sa lahat ng intensyon ng iyong Kamahal-mahalang Puso, kaisa ng Banal na Sakripisyo ng Misa sa buong mundo. Amen.' },
  ],
  angelusTitle: 'Ang Orasyon (Angelus)',
  angelus: [
    ['Ang Anghel ng Panginoon ay nagbalita kay Santa Maria,', 'At siya ay naglihi lalang ng Espiritu Santo.'],
    ['Narito ang alipin ng Panginoon,', 'Maganap nawa sa akin ayon sa wika mo.'],
    ['At ang Verbo ay nagkatawang-tao,', 'At nakipamayan sa amin.'],
    ['Ipanalangin mo kami, O Santang Ina ng Diyos,', 'Nang kami ay maging dapat makinabang sa mga pangako ni Hesukristo.'],
  ],
  hailMaryCue: 'Aba Ginoong Maria…',
  examenTitle: 'Pagsusuri sa gabi',
  examen: ['Magpasalamat sa mga biyaya ngayong araw', 'Humingi ng liwanag sa Espiritu Santo', 'Balikan ang buong araw', 'Humingi ng tawad sa mga pagkukulang', 'Magpasya ng isang hakbang para bukas'],
  stationsTitle: 'Daan ng Krus',
  stations: [
    'Si Hesus ay hinatulang mamatay', 'Pinasan ni Hesus ang krus', 'Nadapa si Hesus sa unang pagkakataon', 'Nasalubong ni Hesus ang kanyang Ina',
    'Tinulungan ni Simon ng Cirene si Hesus sa pagpasan ng krus', 'Pinunasan ni Veronica ang mukha ni Hesus', 'Nadapa si Hesus sa ikalawang pagkakataon',
    'Kinausap ni Hesus ang mga babae ng Jerusalem', 'Nadapa si Hesus sa ikatlong pagkakataon', 'Hinubaran si Hesus ng kanyang damit',
    'Ipinako si Hesus sa krus', 'Namatay si Hesus sa krus', 'Ibinaba si Hesus mula sa krus', 'Inilibing si Hesus',
  ],
};

const vi: CatholicTexts = {
  mysteries: {
    joyful: { set: 'Năm Sự Vui', list: m([
      ['Thiên Thần truyền tin cho Đức Bà chịu thai', 'Khiêm nhường'],
      ['Đức Bà đi viếng bà thánh Isave', 'Yêu người'],
      ['Đức Bà sinh Đức Chúa Giêsu nơi hang đá', 'Khó nghèo'],
      ['Đức Bà dâng Đức Chúa Giêsu trong đền thánh', 'Vâng lời'],
      ['Đức Bà tìm được Đức Chúa Giêsu trong đền thánh', 'Niềm vui tìm gặp Chúa Giêsu'],
    ]) },
    sorrowful: { set: 'Năm Sự Thương', list: m([
      ['Đức Chúa Giêsu lo buồn đổ mồ hôi máu', 'Ăn năn tội'],
      ['Đức Chúa Giêsu chịu đánh đòn', 'Trong sạch'],
      ['Đức Chúa Giêsu chịu đội mão gai', 'Can đảm'],
      ['Đức Chúa Giêsu vác Thánh Giá', 'Nhẫn nại'],
      ['Đức Chúa Giêsu chịu chết trên cây Thánh Giá', 'Bền đỗ'],
    ]) },
    glorious: { set: 'Năm Sự Mừng', list: m([
      ['Đức Chúa Giêsu sống lại', 'Đức tin'],
      ['Đức Chúa Giêsu lên trời', 'Đức cậy'],
      ['Đức Chúa Thánh Thần hiện xuống', 'Kính mến Chúa'],
      ['Đức Chúa Trời cho Đức Bà lên trời', 'Ơn chết lành'],
      ['Đức Chúa Trời thưởng Đức Mẹ trên trời', 'Tin cậy Đức Mẹ chuyển cầu'],
    ]) },
    luminous: { set: 'Năm Sự Sáng', list: m([
      ['Đức Chúa Giêsu chịu phép rửa tại sông Giođan', 'Mở lòng đón Chúa Thánh Thần'],
      ['Đức Chúa Giêsu dự tiệc cưới Cana', 'Đến cùng Chúa Giêsu qua Đức Mẹ'],
      ['Đức Chúa Giêsu rao giảng Nước Trời', 'Sám hối và tin cậy Chúa'],
      ['Đức Chúa Giêsu biến hình trên núi', 'Khao khát nên thánh'],
      ['Đức Chúa Giêsu lập Bí tích Thánh Thể', 'Thờ phượng'],
    ]) },
  },
  prayers: [
    { id: 'sign', title: 'Dấu Thánh Giá', text: 'Nhân danh Cha và Con và Thánh Thần. Amen.' },
    { id: 'ourfather', title: 'Kinh Lạy Cha', text: 'Lạy Cha chúng con ở trên trời, chúng con nguyện danh Cha cả sáng, nước Cha trị đến, ý Cha thể hiện dưới đất cũng như trên trời. Xin Cha cho chúng con hôm nay lương thực hằng ngày, và tha nợ chúng con, như chúng con cũng tha kẻ có nợ chúng con. Xin chớ để chúng con sa chước cám dỗ, nhưng cứu chúng con cho khỏi sự dữ. Amen.' },
    { id: 'hailmary', title: 'Kinh Kính Mừng', text: 'Kính mừng Maria đầy ơn phúc, Đức Chúa Trời ở cùng Bà, Bà có phúc lạ hơn mọi người nữ, và Giêsu con lòng Bà gồm phúc lạ. Thánh Maria Đức Mẹ Chúa Trời, cầu cho chúng con là kẻ có tội, khi nay và trong giờ lâm tử. Amen.' },
    { id: 'glorybe', title: 'Kinh Sáng Danh', text: 'Sáng danh Đức Chúa Cha, và Đức Chúa Con, và Đức Chúa Thánh Thần. Như đã có trước vô cùng, và bây giờ, và hằng có, và đời đời chẳng cùng. Amen.' },
    { id: 'fatima', title: 'Kinh Fatima', text: 'Ôi lạy Chúa Giêsu, xin tha tội cho chúng con, xin cứu chúng con khỏi lửa hỏa ngục, xin đem các linh hồn lên thiên đàng, nhất là những linh hồn cần đến lòng Chúa thương xót hơn.' },
    { id: 'salve', title: 'Kinh Lạy Nữ Vương', text: 'Lạy Nữ Vương, Mẹ nhân lành, làm cho chúng con được sống, được vui, được cậy, thân lạy Mẹ. Chúng con, con cháu Evà ở chốn khách đày, kêu đến cùng Bà; chúng con ở nơi khóc lóc than thở kêu khẩn Bà thương. Hỡi ôi! Bà là Chúa bầu chúng con, xin ghé mắt thương xem chúng con. Đến sau khỏi đày, xin cho chúng con được thấy Đức Chúa Giêsu con lòng Bà gồm phúc lạ. Ôi khoan thay! Nhân thay! Dịu thay! Thánh Maria trọn đời đồng trinh. Lạy Đức Mẹ Chúa Trời, xin cầu cho chúng con, đáng chịu lấy những sự Chúa Kitô đã hứa. Amen.' },
    { id: 'offering', title: 'Kinh Dâng Ngày', text: 'Lạy Chúa Giêsu, nhờ Trái Tim Vô Nhiễm Đức Maria, con dâng lên Chúa mọi lời cầu nguyện, công việc, niềm vui và đau khổ của con trong ngày hôm nay, theo mọi ý chỉ của Thánh Tâm Chúa, kết hợp với Thánh Lễ được dâng trên khắp thế giới. Amen.' },
  ],
  angelusTitle: 'Kinh Truyền Tin',
  angelus: [
    ['Thiên Thần Chúa truyền tin cho Đức Bà Maria,', 'Và Đức Bà đã chịu thai bởi phép Đức Chúa Thánh Thần.'],
    ['Này tôi là tôi tá Đức Chúa Trời,', 'Tôi xin vâng như lời Thiên Thần truyền.'],
    ['Và Ngôi Hai đã xuống thế làm người,', 'Và đã ở cùng chúng tôi.'],
    ['Lạy Đức Mẹ Chúa Trời, xin cầu cho chúng tôi,', 'Đáng chịu lấy những sự Chúa Kitô đã hứa.'],
  ],
  hailMaryCue: 'Kính mừng Maria…',
  examenTitle: 'Xét mình buổi tối',
  examen: ['Tạ ơn về những hồng ân hôm nay', 'Xin Chúa Thánh Thần soi sáng', 'Nhìn lại một ngày qua', 'Xin tha thứ những thiếu sót', 'Quyết tâm một bước nhỏ cho ngày mai'],
  stationsTitle: 'Đàng Thánh Giá',
  stations: [
    'Chúa Giêsu bị kết án tử', 'Chúa Giêsu vác Thánh Giá', 'Chúa Giêsu ngã xuống lần thứ nhất', 'Chúa Giêsu gặp Đức Mẹ',
    'Ông Simon giúp Chúa Giêsu vác Thánh Giá', 'Bà Vêrônica lau mặt Chúa Giêsu', 'Chúa Giêsu ngã xuống lần thứ hai',
    'Chúa Giêsu an ủi các phụ nữ Giêrusalem', 'Chúa Giêsu ngã xuống lần thứ ba', 'Chúa Giêsu bị lột áo',
    'Chúa Giêsu bị đóng đinh vào Thánh Giá', 'Chúa Giêsu chết trên Thánh Giá', 'Xác Chúa Giêsu được tháo xuống khỏi Thánh Giá', 'Xác Chúa Giêsu được mai táng trong mồ',
  ],
};

export const catholicTexts: Record<Lang, CatholicTexts> = { en, es, zh, tl, vi };

/** Catholic texts in the language the person picked. */
export const useCatholicTexts = () => catholicTexts[useLang()];
