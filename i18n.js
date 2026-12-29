// ================================
//   LANGUAGE SWITCHER — English / 中文 / தமிழ்
//   The pages themselves are English. Chinese and Tamil come from I18N below, keyed by the
//   exact English wording (spaces collapsed). To change a sentence: edit the page, then put the
//   new English as the key here with its Chinese and Tamil. Anything not listed stays in English
//   (names, address, PayNow details people must type into their bank app).
// ================================
const I18N = {
  "Get directions": {"zh": "查看路线", "ta": "வழிகாட்டுதல் பெறுக"},
  "Skip to content": {"zh": "跳到主要内容", "ta": "முதன்மை உள்ளடக்கத்துக்குச் செல்லவும்"},
  "Menu": {"zh": "菜单", "ta": "பட்டியல்"},
  "Home": {"zh": "主页", "ta": "முகப்பு"},
  "Contact Us": {"zh": "联系我们", "ta": "தொடர்புக்கு"},
  "Sacraments &amp; Pastoral Services": {"zh": "圣事与牧灵服务", "ta": "அருட்சாதனங்கள் &amp; மேய்ப்புப் பணிகள்"},
  "Ministries": {"zh": "组织", "ta": "பணிக்குழுக்கள்"},
  "Donate": {"zh": "奉献", "ta": "நன்கொடை"},
  "About Us": {"zh": "关于我们", "ta": "எங்களைப் பற்றி"},
  "Content": {"zh": "页面", "ta": "பக்கங்கள்"},
  "Connect with us": {"zh": "关注我们", "ta": "எங்களுடன் இணையுங்கள்"},
  "Reaching out?": {"zh": "联系方式", "ta": "தொடர்பு கொள்ள"},
  "Email:": {"zh": "电邮：", "ta": "மின்னஞ்சல்:"},
  "Phone no.:": {"zh": "电话：", "ta": "தொலைபேசி:"},
  "Phone:": {"zh": "电话：", "ta": "தொலைபேசி:"},
  "WhatsApp:": {"zh": "WhatsApp：", "ta": "வாட்ஸ்அப்:"},
  "Address:": {"zh": "地址：", "ta": "முகவரி:"},
  "Personal Data Protection Act": {"zh": "个人资料保护法令", "ta": "தனிநபர் தரவுப் பாதுகாப்புச் சட்டம்"},
  "© 2026 Church of the Nativity of the Blessed Virgin Mary. All rights reserved. Website designed and developed by Samuel Yee.": {"zh": "© 2026 圣母圣诞堂 版权所有。网站由 Samuel Yee 设计与开发。", "ta": "© 2026 Church of the Nativity of the Blessed Virgin Mary. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை. இணையதள வடிவமைப்பும் உருவாக்கமும்: Samuel Yee."},
  "Nativity Church": {"zh": "圣母圣诞堂", "ta": "நேட்டிவிட்டி ஆலயம்"},
  "Page not found · Nativity Church": {"zh": "找不到页面 · 圣母圣诞堂", "ta": "பக்கம் கிடைக்கவில்லை · நேட்டிவிட்டி ஆலயம்"},
  "NATIVITY CHURCH": {"zh": "圣母圣诞堂", "ta": "நேட்டிவிட்டி ஆலயம்"},
  "Church of the Nativity of the Blessed Virgin Mary": {"zh": "圣母圣诞堂", "ta": "தூய கன்னி மரியாவின் பிறப்பு ஆலயம்"},
  "Confession": {"zh": "告解", "ta": "ஒப்புரவு"},
  "Mass Timings": {"zh": "弥撒时间", "ta": "திருப்பலி நேரங்கள்"},
  "Holy Hour": {"zh": "圣时", "ta": "புனித மணி நேரம்"},
  "WEEKDAY": {"zh": "平日", "ta": "வார நாட்கள்"},
  "Monday - Friday": {"zh": "星期一至星期五", "ta": "திங்கள் - வெள்ளி"},
  "English": {"zh": "英语", "ta": "ஆங்கிலம்"},
  "Chinese": {"zh": "华语", "ta": "சீன மொழி"},
  "WEEKEND": {"zh": "周末", "ta": "வார இறுதி"},
  "PUBLIC HOLIDAYS": {"zh": "公共假期", "ta": "பொது விடுமுறை நாட்கள்"},
  "Mass times may differ on public holidays": {"zh": "公共假期的弥撒时间可能有所不同", "ta": "பொது விடுமுறை நாட்களில் திருப்பலி நேரங்கள் மாறுபடலாம்"},
  "Falls on a weekday": {"zh": "适逢平日", "ta": "வார நாளில் வந்தால்"},
  "Falls on a weekend": {"zh": "适逢周末", "ta": "வார இறுதியில் வந்தால்"},
  "Refer to parish bulletin": {"zh": "请参阅堂区通讯", "ta": "பங்குச் செய்தி மடலைப் பார்க்கவும்"},
  "Monday": {"zh": "星期一", "ta": "திங்கள்"},
  "Tuesday": {"zh": "星期二", "ta": "செவ்வாய்"},
  "Wednesday": {"zh": "星期三", "ta": "புதன்"},
  "Thursday": {"zh": "星期四", "ta": "வியாழன்"},
  "Friday": {"zh": "星期五", "ta": "வெள்ளி"},
  "Saturday": {"zh": "星期六", "ta": "சனி"},
  "Sunday": {"zh": "星期日", "ta": "ஞாயிறு"},
  "The Sacrament of Penance &amp; Reconciliation": {"zh": "悔罪与和好圣事（告解）", "ta": "மனந்திரும்புதல் &amp; ஒப்புரவு அருட்சாதனம்"},
  "Every Friday": {"zh": "每星期五", "ta": "ஒவ்வொரு வெள்ளிக்கிழமையும்"},
  "7:30 PM - 8:30 PM": {"zh": "晚上7:30 - 8:30", "ta": "இரவு 7:30 - 8:30"},
  "Main Church": {"zh": "大堂", "ta": "பெரிய ஆலயம்"},
  "\"If we confess our sins, he is faithful and just and will forgive us our sins and purify us from all unrighteousness.\" - 1 John 1:9": {"zh": "“我们若明认我们的罪过，天主是忠信正义的，必赦免我们的罪过，并洗净我们的各种不义。” - 若望一书 1:9", "ta": "“நம் பாவங்களை நாம் அறிக்கையிட்டால், அவர் நம்பிக்கைக்குரியவர், நேர்மையுள்ளவர்; நம் பாவங்களை மன்னித்து, எல்லா நெறிகேட்டினின்றும் நம்மைத் தூய்மைப்படுத்துவார்.” - 1 யோவான் 1:9"},
  "HOLY HOUR": {"zh": "圣时", "ta": "புனித மணி நேரம்"},
  "A time of quiet prayer, reflection, and adoration.": {"zh": "静默祈祷、默想与朝拜圣体的时刻。", "ta": "அமைதியான இறைவேண்டல், சிந்தனை, ஆராதனைக்கான நேரம்."},
  "Every 1st Friday of each month": {"zh": "每月第一个星期五", "ta": "ஒவ்வொரு மாதமும் முதல் வெள்ளிக்கிழமை"},
  "1 January 2027": {"zh": "2027年1月1日", "ta": "1 ஜனவரி 2027"},
  "Every Friday except the 1st Friday of the month": {"zh": "每星期五（每月第一个星期五除外）", "ta": "மாதத்தின் முதல் வெள்ளி தவிர, ஒவ்வொரு வெள்ளிக்கிழமையும்"},
  "Immediately after 6:00 PM Mass": {"zh": "傍晚6:00弥撒后随即举行", "ta": "மாலை 6:00 மணி திருப்பலி முடிந்த உடனே"},
  "Immediately after 6:00 PM Mass <small>With Confession</small>": {"zh": "傍晚6:00弥撒后随即举行 <small>设有告解</small>", "ta": "மாலை 6:00 மணி திருப்பலி முடிந்த உடனே <small>ஒப்புரவு உண்டு</small>"},
  "Immediately after 6:00 PM Mass <small>No Confession</small>": {"zh": "傍晚6:00弥撒后随即举行 <small>不设告解</small>", "ta": "மாலை 6:00 மணி திருப்பலி முடிந்த உடனே <small>ஒப்புரவு இல்லை</small>"},
  "Devotion to the Sacred Heart of Jesus": {"zh": "耶稣圣心敬礼", "ta": "இயேசுவின் திரு இருதய பக்தி"},
  "7:30 PM to 8:30 PM": {"zh": "晚上7:30至8:30", "ta": "இரவு 7:30 முதல் 8:30 வரை"},
  "CONTACT US": {"zh": "联系我们", "ta": "தொடர்புக்கு"},
  "Connect with our parish community, priests, and staff": {"zh": "与本堂教友团体、神父及职员联系", "ta": "எங்கள் பங்குச் சமூகம், குருக்கள், பணியாளர்களுடன் தொடர்பு கொள்ளுங்கள்"},
  "Office Directory": {"zh": "办公室联络", "ta": "அலுவலகத் தொடர்புகள்"},
  "Our Priests": {"zh": "本堂神父", "ta": "எங்கள் குருக்கள்"},
  "Our<br>Priests": {"zh": "本堂<br>神父", "ta": "எங்கள்<br>குருக்கள்"},
  "Office Hours": {"zh": "办公时间", "ta": "அலுவலக நேரம்"},
  "9 AM-12:30 PM, 1:30-8 PM": {"zh": "上午9:00–中午12:30，下午1:30–晚上8:00", "ta": "காலை 9 - மதியம் 12:30, மதியம் 1:30 - இரவு 8"},
  "9 AM-12:30 PM, 1:30-5 PM": {"zh": "上午9:00–中午12:30，下午1:30–5:00", "ta": "காலை 9 - மதியம் 12:30, மதியம் 1:30 - மாலை 5"},
  "9 AM-1 PM": {"zh": "上午9:00–下午1:00", "ta": "காலை 9 - மதியம் 1"},
  "Closed on public holidays": {"zh": "公共假期休息", "ta": "பொது விடுமுறை நாட்களில் மூடப்பட்டிருக்கும்"},
  "Bookings, Enquiries &amp; Sacraments": {"zh": "场地预订、一般查询及圣事", "ta": "முன்பதிவுகள், விசாரணைகள் &amp; அருட்சாதனங்கள்"},
  "For booking of rooms, general enquiries, application and request for sacraments, house blessings, etc.": {"zh": "预订场地、一般查询、申请圣事、家宅祝福等。", "ta": "அறை முன்பதிவு, பொது விசாரணைகள், அருட்சாதனங்களுக்கான விண்ணப்பம், இல்லம் ஆசீர்வதித்தல் முதலியவற்றுக்கு."},
  "Pastoral Enquiries": {"zh": "牧灵查询", "ta": "மேய்ப்புப் பணி விசாரணைகள்"},
  "For weddings, funerals, communion to the homebound and other pastoral enquiries.": {"zh": "婚礼、殡葬、为居家教友送圣体及其他牧灵事宜。", "ta": "திருமணங்கள், அடக்கச் சடங்குகள், வீட்டில் இருப்போருக்கு நற்கருணை வழங்குதல் மற்றும் பிற மேய்ப்புப் பணி விசாரணைகளுக்கு."},
  "Parish Priest": {"zh": "本堂神父", "ta": "பங்குத்தந்தை"},
  "Assistant Priest": {"zh": "助理神父", "ta": "உதவிக் குரு"},
  "Assistant Parish Priest": {"zh": "副本堂神父", "ta": "உதவிப் பங்குத்தந்தை"},
  "SACRAMENTS": {"zh": "圣事", "ta": "அருட்சாதனங்கள்"},
  "Sacred rites of the Church": {"zh": "教会神圣的礼仪", "ta": "திருச்சபையின் புனிதச் சடங்குகள்"},
  "CONFESSION": {"zh": "告解", "ta": "ஒப்புரவு"},
  "ANOINTING OF THE SICK": {"zh": "病人傅油", "ta": "நோயில்பூசுதல்"},
  "MATRIMONY": {"zh": "婚配", "ta": "திருமணம்"},
  "INFANT BAPTISM": {"zh": "婴儿洗礼", "ta": "குழந்தைத் திருமுழுக்கு"},
  "PASTORAL": {"zh": "牧灵服务", "ta": "மேய்ப்புப் பணிகள்"},
  "Pastoral services we offer": {"zh": "本堂提供的牧灵服务", "ta": "நாங்கள் வழங்கும் மேய்ப்புப் பணிகள்"},
  "HOUSE BLESSING": {"zh": "家宅祝福", "ta": "இல்லம் ஆசீர்வதித்தல்"},
  "CATECHISM REGISTRATION": {"zh": "要理班报名", "ta": "மறைக்கல்விப் பதிவு"},
  "RCIA INQUIRIES": {"zh": "慕道班查询", "ta": "RCIA விசாரணைகள்"},
  "<i>\"Our Lord in the Blessed Sacrament has His hands full of graces, and He is ready to bestow them on anyone who asks for them.\"</i>": {"zh": "<i>“在至圣圣体内的我们的主，双手满载恩宠，随时准备赐给任何向祂祈求的人。”</i>", "ta": "<i>“திருநற்கருணையில் வீற்றிருக்கும் நம் ஆண்டவரின் கரங்கள் அருளால் நிறைந்துள்ளன; தம்மிடம் கேட்கும் எவருக்கும் அவற்றை வழங்க அவர் தயாராக இருக்கிறார்.”</i>"},
  "- St Peter of Alcantara": {"zh": "- 圣伯多禄·亚尔刚大拉", "ta": "- அல்காந்தரா புனித பேதுரு"},
  "<i>\"The whole power of the sacrament of Penance consists in restoring us to God's grace and joining us with him in an intimate friendship. Reconciliation with God is thus the purpose and effect of this sacrament. For those who receive the sacrament of Penance with contrite heart and religious disposition, reconciliation is usually followed by peace and serenity of conscience with strong spiritual consolation. Indeed the sacrament of Reconciliation with God brings about a true \"spiritual resurrection,\" restoration of the dignity and blessings of the life of the children of God, of which the most precious is friendship with God.\"</i> - CCC 1468": {"zh": "<i>“忏悔圣事的全部效力，在于使我们重获天主的恩宠，并与祂结合在亲密的友谊中。所以，与天主和好是这件圣事的目的和效果。对那些以痛悔的心和虔诚的态度领受忏悔圣事的人，和好通常会带来良心的平安与宁静，并伴随着强烈的神慰。的确，与天主和好的圣事带来真正的‘精神复活’，恢复天主子女生命的尊严和福祉，其中最宝贵的就是与天主的友谊。”</i> - 《天主教教理》1468", "ta": "<i>“ஒப்புரவு அருட்சாதனத்தின் முழு ஆற்றலும், நம்மைக் கடவுளின் அருளுக்கு மீண்டும் உரியவர்களாக்கி, அவரோடு நெருங்கிய நட்பில் இணைப்பதில்தான் அடங்கியுள்ளது. எனவே கடவுளோடு ஒப்புரவாவதே இந்த அருட்சாதனத்தின் நோக்கமும் பயனும் ஆகும். மனவருத்தம் நிறைந்த இதயத்தோடும் பக்தியோடும் இதைப் பெறுபவர்களுக்கு, ஒப்புரவைத் தொடர்ந்து பொதுவாக மனச்சாட்சியின் அமைதியும், ஆழ்ந்த ஆன்மிக ஆறுதலும் கிடைக்கின்றன. உண்மையில், கடவுளோடு ஒப்புரவாகும் இந்த அருட்சாதனம் ஓர் உண்மையான ‘ஆன்மிக உயிர்த்தெழுதலை’ அளிக்கிறது; கடவுளின் பிள்ளைகளின் வாழ்வின் மாண்பையும் ஆசிகளையும் மீட்டளிக்கிறது; அவற்றுள் மிக விலைமதிப்பற்றது கடவுளோடு கொண்டுள்ள நட்பே.”</i> - CCC 1468"},
  "Confession Schedule:": {"zh": "告解时间：", "ta": "ஒப்புரவு நேரம்:"},
  "Main Church - Confessional Booth": {"zh": "大堂 - 告解亭", "ta": "பெரிய ஆலயம் - ஒப்புரவு அறை"},
  "The Sacrament of the Anointing of The Sick": {"zh": "病人傅油圣事", "ta": "நோயில்பூசுதல் அருட்சாதனம்"},
  "<i>\"By the sacred anointing of the sick and the prayer of the priests the whole Church commends those who are ill to the suffering and glorified Lord, that he may raise them up and save them. And indeed she exhorts them to contribute to the good of the People of God by freely uniting themselves to the Passion and death of Christ.\"</i> - CCC 1532": {"zh": "<i>“藉着病人的神圣傅油和司铎的祈祷，整个教会把患病的人托付给受苦难和受光荣的主，求祂减轻他们的痛苦并拯救他们。教会也劝勉他们，自愿地与基督的苦难和死亡结合，为天主子民的益处作出贡献。”</i> - 《天主教教理》1532", "ta": "<i>“நோயுற்றோருக்குப் பூசப்படும் புனிதத் தைலத்தாலும் குருக்களின் இறைவேண்டலாலும், திருச்சபை முழுவதும் நோயுற்றோரைத் துன்புற்றவரும் மாட்சிபெற்றவருமான ஆண்டவரிடம் ஒப்படைக்கிறது; அவர் அவர்களை எழுப்பி மீட்க வேண்டுமென மன்றாடுகிறது. மேலும் கிறிஸ்துவின் பாடுகளோடும் இறப்போடும் தங்களை மனமுவந்து இணைத்துக்கொண்டு, இறைமக்களின் நலனுக்குப் பங்களிக்குமாறு அவர்களை ஊக்குவிக்கிறது.”</i> - CCC 1532"},
  "Receiving this sacrament:": {"zh": "领受此圣事：", "ta": "இந்த அருட்சாதனத்தைப் பெற:"},
  "Please call the parish office in case of serious illness or hospitalisation as soon as possible to make arrangements.": {"zh": "如有重病或住院，请尽快致电堂区办公室安排。", "ta": "கடுமையான நோய் அல்லது மருத்துவமனையில் சேர்க்கப்பட்டால், ஏற்பாடுகள் செய்ய விரைவில் பங்கு அலுவலகத்தை அழைக்கவும்."},
  "<b>Pastoral Office: <a href=\"tel:+6562810306\">+65 6281 0306</a></b>": {"zh": "<b>牧灵办公室：<a href=\"tel:+6562810306\">+65 6281 0306</a></b>", "ta": "<b>மேய்ப்புப் பணி அலுவலகம்: <a href=\"tel:+6562810306\">+65 6281 0306</a></b>"},
  "<b>Email: <a href=\"mailto:pastoraloffice.cnbvm@catholic.org.sg\">pastoraloffice.cnbvm@catholic.org.sg</a></b>": {"zh": "<b>电邮：<a href=\"mailto:pastoraloffice.cnbvm@catholic.org.sg\">pastoraloffice.cnbvm@catholic.org.sg</a></b>", "ta": "<b>மின்னஞ்சல்: <a href=\"mailto:pastoraloffice.cnbvm@catholic.org.sg\">pastoraloffice.cnbvm@catholic.org.sg</a></b>"},
  "The Sacrament of Holy Matrimony": {"zh": "婚配圣事", "ta": "திருமண அருட்சாதனம்"},
  "<i>\"The matrimonial covenant, by which a man and a woman establish between themselves a partnership of the whole of life, is by its nature ordered toward the good of the spouses and the procreation and education of offspring; this covenant between baptised persons has been raised by Christ the Lord to the dignity of a sacrament.\"</i> — CCC 1601": {"zh": "<i>“婚姻盟约是一男一女藉以建立终身伴侣关系的盟约，按其本性是指向夫妻的益处以及生育和教育子女；这盟约在领洗者之间，已被主基督提升到圣事的尊位。”</i> — 《天主教教理》1601", "ta": "<i>“ஓர் ஆணும் ஒரு பெண்ணும் தங்களுக்குள் வாழ்நாள் முழுவதற்குமான உறவை ஏற்படுத்திக்கொள்ளும் திருமண உடன்படிக்கை, அதன் இயல்பிலேயே துணைவர்களின் நலனுக்கும், பிள்ளைகளைப் பெற்றெடுத்து வளர்ப்பதற்கும் நெறிப்படுத்தப்பட்டுள்ளது; திருமுழுக்குப் பெற்றவர்களிடையேயான இந்த உடன்படிக்கை, ஆண்டவராகிய கிறிஸ்துவால் அருட்சாதனத்தின் மாண்புக்கு உயர்த்தப்பட்டுள்ளது.”</i> — CCC 1601"},
  "Marriage Preparation:": {"zh": "婚前准备：", "ta": "திருமணத் தயாரிப்பு:"},
  "Couples are strongly encouraged to begin their marriage preparation journey <b>at least one year in advance</b> by meeting with a priest to discuss the sacrament and what it means to enter into a Catholic marriage.": {"zh": "我们强烈建议新人<b>至少提前一年</b>开始婚前准备，与神父会面，了解婚配圣事以及步入天主教婚姻的意义。", "ta": "தம்பதியர் <b>குறைந்தது ஓராண்டுக்கு முன்பே</b> ஒரு குருவைச் சந்தித்து, இந்த அருட்சாதனம் பற்றியும் கத்தோலிக்கத் திருமணத்தில் நுழைவதன் பொருள் பற்றியும் கலந்துரையாடி, திருமணத் தயாரிப்பைத் தொடங்குமாறு வலியுறுத்தப்படுகிறார்கள்."},
  "To begin your journey or enquire about using the church for your wedding, please contact the parish office.": {"zh": "如欲开始准备或查询在本堂举行婚礼事宜，请联系堂区办公室。", "ta": "உங்கள் தயாரிப்பைத் தொடங்க அல்லது உங்கள் திருமணத்துக்கு ஆலயத்தைப் பயன்படுத்துவது பற்றி விசாரிக்க, பங்கு அலுவலகத்தைத் தொடர்பு கொள்ளவும்."},
  "The Sacrament of Baptism": {"zh": "洗礼圣事", "ta": "திருமுழுக்கு அருட்சாதனம்"},
  "<i> \"Let the children come to me; do not hinder them, for to such belongs the kingdom of God.\" </i> — Mark 10:14": {"zh": "<i>“你们让小孩子到我跟前来，不要阻止他们，因为天主的国正是属于这样的人。”</i> — 马尔谷福音 10:14", "ta": "<i>“சிறு பிள்ளைகளை என்னிடம் வரவிடுங்கள்; அவர்களைத் தடுக்காதீர்கள். ஏனெனில் இறையாட்சி இத்தகையோருக்கே உரியது.”</i> — மாற்கு 10:14"},
  "Baptism Schedule:": {"zh": "洗礼时间：", "ta": "திருமுழுக்கு அட்டவணை:"},
  "Infant Baptism is held <b>once every two months.</b>": {"zh": "婴儿洗礼<b>每两个月举行一次。</b>", "ta": "குழந்தைத் திருமுழுக்கு <b>இரண்டு மாதங்களுக்கு ஒருமுறை</b> நடைபெறும்."},
  "<b>Odd months</b> — Baptism ceremony": {"zh": "<b>单数月份</b> — 洗礼仪式", "ta": "<b>ஒற்றை எண் மாதங்கள்</b> — திருமுழுக்குச் சடங்கு"},
  "<b>Even months</b> — Preparation session": {"zh": "<b>双数月份</b> — 洗礼准备课", "ta": "<b>இரட்டை எண் மாதங்கள்</b> — தயாரிப்பு அமர்வு"},
  "Preparation:": {"zh": "准备：", "ta": "தயாரிப்பு:"},
  "Both <b>parents and godparents</b> are required to attend the preparation session prior to the baptism.": {"zh": "<b>父母与代父母</b>均须在洗礼前出席准备课。", "ta": "திருமுழுக்குக்கு முன் நடைபெறும் தயாரிப்பு அமர்வில் <b>பெற்றோரும் ஞானப்பெற்றோரும்</b> கட்டாயம் கலந்துகொள்ள வேண்டும்."},
  "To register your child for baptism, please submit a request through the parish office.": {"zh": "如欲为孩子报名领洗，请通过堂区办公室提出申请。", "ta": "உங்கள் குழந்தையைத் திருமுழுக்குக்குப் பதிவு செய்ய, பங்கு அலுவலகம் வழியாக விண்ணப்பிக்கவும்."},
  "<b>Parish Office: <a href=\"tel:+6562800980\">+65 6280 0980</a></b>": {"zh": "<b>堂区办公室：<a href=\"tel:+6562800980\">+65 6280 0980</a></b>", "ta": "<b>பங்கு அலுவலகம்: <a href=\"tel:+6562800980\">+65 6280 0980</a></b>"},
  "<b>Email: <a href=\"mailto:cnbvm.secretariat@catholic.org.sg\">cnbvm.secretariat@catholic.org.sg</a></b>": {"zh": "<b>电邮：<a href=\"mailto:cnbvm.secretariat@catholic.org.sg\">cnbvm.secretariat@catholic.org.sg</a></b>", "ta": "<b>மின்னஞ்சல்: <a href=\"mailto:cnbvm.secretariat@catholic.org.sg\">cnbvm.secretariat@catholic.org.sg</a></b>"},
  "<i>\"They devoted themselves to the apostles' teaching and fellowship, to the breaking of bread and the prayers.\"</i>": {"zh": "<i>“他们专心听取宗徒的训诲，时常团聚，擘饼，祈祷。”</i>", "ta": "<i>“அவர்கள் திருத்தூதர்களின் போதனையிலும், நட்புறவிலும், அப்பம் பிடுதலிலும், இறைவேண்டலிலும் நிலைத்திருந்தார்கள்.”</i>"},
  "— Acts 2:42": {"zh": "— 宗徒大事录 2:42", "ta": "— திருத்தூதர் பணிகள் 2:42"},
  "House Blessing": {"zh": "家宅祝福", "ta": "இல்லம் ஆசீர்வதித்தல்"},
  "<i>\"The Lord bless you and keep you; the Lord make his face shine on you and be gracious to you; the Lord turn his face toward you and give you peace.\"</i> — Numbers 6:24-26": {"zh": "<i>“愿上主祝福你，保护你！愿上主的慈颜光照你，仁慈待你！愿上主转面垂顾你，赐你平安！”</i> — 户籍纪 6:24-26", "ta": "<i>“ஆண்டவர் உனக்கு ஆசி வழங்கி உன்னைக் காப்பாராக! ஆண்டவர் தம் திருமுகத்தை உன்மேல் ஒளிரச் செய்து, உனக்கு அருள்புரிவாராக! ஆண்டவர் தம் திருமுகத்தை உன்பால் திருப்பி, உனக்கு அமைதி அருள்வாராக!”</i> — எண்ணிக்கை 6:24-26"},
  "Book a House Blessing:": {"zh": "预约家宅祝福：", "ta": "இல்லம் ஆசீர்வதிக்க முன்பதிவு:"},
  "To request a house blessing, please contact the parish office and we will arrange for a priest to visit your home.": {"zh": "如需家宅祝福，请联系堂区办公室，我们会安排神父到府上祝福。", "ta": "இல்லம் ஆசீர்வதிக்கக் கோர, பங்கு அலுவலகத்தைத் தொடர்பு கொள்ளவும்; உங்கள் இல்லத்துக்கு ஒரு குரு வருகை தர நாங்கள் ஏற்பாடு செய்வோம்."},
  "Catechism Registration": {"zh": "要理班报名", "ta": "மறைக்கல்விப் பதிவு"},
  "<i>\"Let the little children come to me and do not hinder them, for the kingdom of heaven belongs to such as these.\"</i> — Matthew 19:14": {"zh": "<i>“你们让小孩子来吧！不要阻止他们到我跟前来，因为天国正是属于这样的人。”</i> — 玛窦福音 19:14", "ta": "<i>“சிறு பிள்ளைகளை என்னிடம் வரவிடுங்கள்; அவர்களைத் தடுக்காதீர்கள். ஏனெனில் விண்ணரசு இத்தகையோருக்கே உரியது.”</i> — மத்தேயு 19:14"},
  "About Catechism:": {"zh": "关于要理班：", "ta": "மறைக்கல்வி பற்றி:"},
  "Catechism classes are the beginning of a lifelong journey of faith formation. Children are guided through the teachings of the Church, preparing them to receive the Sacraments of <b>First Reconciliation and First Eucharist</b> (typically in Primary 3), and ultimately <b>Confirmation</b> (typically in Secondary 3 or 4).": {"zh": "要理班是终身信仰培育旅程的开始。孩子们在教会训导的引领下，准备领受<b>初次告解与初领圣体</b>（一般在小三），并最终领受<b>坚振圣事</b>（一般在中三或中四）。", "ta": "மறைக்கல்வி வகுப்புகள் வாழ்நாள் முழுவதுமான விசுவாச உருவாக்கப் பயணத்தின் தொடக்கமாகும். திருச்சபையின் போதனைகள் வழியாகக் குழந்தைகள் வழிநடத்தப்பட்டு, <b>முதல் ஒப்புரவு மற்றும் முதல் நற்கருணை</b> (பொதுவாக தொடக்கநிலை 3-இல்), இறுதியில் <b>உறுதிப்பூசுதல்</b> (பொதுவாக உயர்நிலை 3 அல்லது 4-இல்) ஆகிய அருட்சாதனங்களைப் பெறத் தயாரிக்கப்படுகிறார்கள்."},
  "Class Schedule:": {"zh": "上课时间：", "ta": "வகுப்பு நேரம்:"},
  "Both <b>English and Chinese</b> classes are held every <b>Sunday</b>": {"zh": "<b>英文班和华文班</b>均于每个<b>星期日</b>上课", "ta": "<b>ஆங்கில மற்றும் சீன</b> வகுப்புகள் ஒவ்வொரு <b>ஞாயிற்றுக்கிழமையும்</b> நடைபெறும்"},
  "Time: <b>9:30 AM — 10:30 AM</b>": {"zh": "时间：<b>上午9:30 — 10:30</b>", "ta": "நேரம்: <b>காலை 9:30 — 10:30</b>"},
  "Registration:": {"zh": "报名：", "ta": "பதிவு:"},
  "L1 Catechism is open to children who are <b>7 years old / Primary 1.</b>": {"zh": "一年级要理班开放给<b>7岁／小一</b>的孩子。", "ta": "முதல் நிலை மறைக்கல்வி <b>7 வயது / தொடக்கநிலை 1</b> குழந்தைகளுக்கானது."},
  "Children are encouraged to be <b>baptised Catholics</b> before enrolling. If your child has not yet been baptised, please contact us to discuss further.": {"zh": "孩子在报名前最好已<b>领洗成为天主教徒</b>。如果您的孩子尚未领洗，请与我们联系商讨。", "ta": "சேர்வதற்கு முன் குழந்தைகள் <b>திருமுழுக்குப் பெற்ற கத்தோலிக்கர்களாக</b> இருப்பது ஊக்குவிக்கப்படுகிறது. உங்கள் குழந்தை இன்னும் திருமுழுக்குப் பெறவில்லை என்றால், மேலும் கலந்துரையாட எங்களைத் தொடர்பு கொள்ளவும்."},
  "To register or find out more, please contact the parish office.": {"zh": "如欲报名或了解详情，请联系堂区办公室。", "ta": "பதிவு செய்ய அல்லது மேலும் அறிய, பங்கு அலுவலகத்தைத் தொடர்பு கொள்ளவும்."},
  "<i>\"Go therefore and make disciples of all nations, baptising them in the name of the Father and of the Son and of the Holy Spirit.\"</i> — Matthew 28:19": {"zh": "<i>“所以你们要去使万民成为门徒，因父及子及圣神之名给他们授洗。”</i> — 玛窦福音 28:19", "ta": "<i>“எனவே நீங்கள் போய் எல்லா மக்களினத்தாரையும் சீடராக்குங்கள்; தந்தை, மகன், தூய ஆவியார் பெயரால் அவர்களுக்குத் திருமுழுக்குக் கொடுங்கள்.”</i> — மத்தேயு 28:19"},
  "English RCIA:": {"zh": "英文慕道班：", "ta": "ஆங்கில RCIA:"},
  "Starts: <b>Every Saturday</b>": {"zh": "开课：<b>每星期六</b>", "ta": "தொடக்கம்: <b>ஒவ்வொரு சனிக்கிழமையும்</b>"},
  "Time: <b>3:30 PM - 5:30 PM</b>": {"zh": "时间：<b>下午3:30 - 5:30</b>", "ta": "நேரம்: <b>மாலை 3:30 - 5:30</b>"},
  "Venue: <b>C3-1 Hall</b>": {"zh": "地点：<b>C3-1 礼堂</b>", "ta": "இடம்: <b>C3-1 மண்டபம்</b>"},
  "Chinese RCIA:": {"zh": "华文慕道班：", "ta": "சீன RCIA:"},
  "Starts: <b>Every Tuesday</b>": {"zh": "开课：<b>每星期二</b>", "ta": "தொடக்கம்: <b>ஒவ்வொரு செவ்வாய்க்கிழமையும்</b>"},
  "Time: <b>7:30 PM</b>": {"zh": "时间：<b>晚上7:30</b>", "ta": "நேரம்: <b>இரவு 7:30</b>"},
  "Venue: <b>B2-1</b>": {"zh": "地点：<b>B2-1</b>", "ta": "இடம்: <b>B2-1</b>"},
  "For enquiries, please contact the parish office.": {"zh": "如有查询，请联系堂区办公室。", "ta": "விசாரணைகளுக்கு, பங்கு அலுவலகத்தைத் தொடர்பு கொள்ளவும்."},
  "Have questions about RCIA or becoming Catholic?": {"zh": "对慕道班或成为天主教徒有疑问吗？", "ta": "RCIA அல்லது கத்தோலிக்கராவது பற்றிக் கேள்விகள் உள்ளனவா?"},
  "Find out more here.": {"zh": "点击这里了解更多。", "ta": "மேலும் அறிய இங்கே காணவும்."},
  "MINISTRIES": {"zh": "组织", "ta": "பணிக்குழுக்கள்"},
  "Serving God through community": {"zh": "在团体中事奉天主", "ta": "சமூகத்தின் வழியாக இறைவனுக்குப் பணிசெய்தல்"},
  "Prayer &amp; Liturgy": {"zh": "祈祷与礼仪", "ta": "இறைவேண்டல் &amp; திருவழிபாடு"},
  "Altar Servers, Choir, Lectors, Wardens and more": {"zh": "辅祭、圣咏团、读经员、秩序员等", "ta": "பீடப் பணியாளர்கள், பாடகர் குழு, வாசகர்கள், ஒழுங்குப் பணியாளர்கள் மற்றும் பல"},
  "Pastoral Care": {"zh": "牧灵关怀", "ta": "மேய்ப்புப் பராமரிப்பு"},
  "Bereavement, SSVP and more": {"zh": "哀伤关怀、圣文生善会等", "ta": "துயர் ஆறுதல், SSVP மற்றும் பல"},
  "Faith Formation": {"zh": "信仰培育", "ta": "விசுவாச உருவாக்கம்"},
  "Catechesis, RCIA, Adult Faith Formation and more": {"zh": "要理教学、慕道班、成人信仰培育等", "ta": "மறைக்கல்வி, RCIA, வயதுவந்தோர் விசுவாச உருவாக்கம் மற்றும் பல"},
  "Community Life": {"zh": "团体生活", "ta": "சமூக வாழ்வு"},
  "Couples for Christ, NCC, Chinese &amp; Teochew Group and more": {"zh": "基督徒夫妇会、邻里基督徒团体、华语与潮州团体等", "ta": "Couples for Christ, NCC, சீன &amp; தேச்சோ குழு மற்றும் பல"},
  "Serving God through worship and prayer": {"zh": "以敬拜与祈祷事奉天主", "ta": "வழிபாடு மற்றும் இறைவேண்டல் வழியாக இறைவனுக்குப் பணிசெய்தல்"},
  "Walking alongside our community in times of need": {"zh": "在需要时与我们的团体同行", "ta": "தேவையின் நேரங்களில் எங்கள் சமூகத்துடன் உடன்நடத்தல்"},
  "Growing together in knowledge and love of God": {"zh": "在认识与爱慕天主中共同成长", "ta": "இறைவனை அறிவதிலும் அன்புசெய்வதிலும் ஒன்றாக வளர்தல்"},
  "Building bonds in faith and fellowship": {"zh": "在信仰与团契中建立情谊", "ta": "விசுவாசத்திலும் நட்புறவிலும் பிணைப்புகளை உருவாக்குதல்"},
  "Liturgy": {"zh": "礼仪", "ta": "திருவழிபாடு"},
  "Prayer": {"zh": "祈祷", "ta": "இறைவேண்டல்"},
  "Get Involved →": {"zh": "加入我们 →", "ta": "இணைந்திடுங்கள் →"},
  "Interested in joining a ministry? Reach out to us and we'll connect you with the right team.": {"zh": "有兴趣加入堂区组织吗？请联系我们，我们会为您联系合适的小组。", "ta": "ஒரு பணிக்குழுவில் இணைய ஆர்வமா? எங்களைத் தொடர்பு கொள்ளுங்கள்; உங்களுக்கு ஏற்ற குழுவுடன் இணைத்து வைப்போம்."},
  "Altar Servers": {"zh": "辅祭", "ta": "பீடப் பணியாளர்கள்"},
  "Altar servers assist the priest during Mass and other liturgical celebrations, serving at the altar with reverence and devotion.": {"zh": "辅祭在弥撒及其他礼仪庆典中协助神父，怀着敬畏与虔诚在祭台前服务。", "ta": "பீடப் பணியாளர்கள் திருப்பலியிலும் பிற திருவழிபாட்டுக் கொண்டாட்டங்களிலும் குருவுக்கு உதவி, பக்தியோடும் மரியாதையோடும் பீடத்தில் பணியாற்றுகிறார்கள்."},
  "Teochew Choir": {"zh": "潮州圣咏团", "ta": "தேச்சோ பாடகர் குழு"},
  "The Teochew Choir leads the congregation in worship through sacred music, enriching the liturgical experience at Mass.": {"zh": "潮州圣咏团以圣乐带领会众敬拜，丰富弥撒中的礼仪体验。", "ta": "தேச்சோ பாடகர் குழு புனித இசையின் வழியாக மக்களை வழிபாட்டில் வழிநடத்தி, திருப்பலியின் திருவழிபாட்டு அனுபவத்தை வளப்படுத்துகிறது."},
  "St. Thomas Aquinas Choir": {"zh": "圣多玛斯·阿奎那圣咏团", "ta": "புனித தோமா அக்குவினா பாடகர் குழு"},
  "The St. Thomas Aquinas Choir leads the congregation in worship through sacred music, enriching the liturgical experience at Mass.": {"zh": "圣多玛斯·阿奎那圣咏团以圣乐带领会众敬拜，丰富弥撒中的礼仪体验。", "ta": "புனித தோமா அக்குவினா பாடகர் குழு புனித இசையின் வழியாக மக்களை வழிபாட்டில் வழிநடத்தி, திருப்பலியின் திருவழிபாட்டு அனுபவத்தை வளப்படுத்துகிறது."},
  "St. Hilary's Choir": {"zh": "圣希拉略圣咏团", "ta": "புனித இலாரி பாடகர் குழு"},
  "St. Hilary's Choir leads the congregation in worship through sacred music, enriching the liturgical experience at Mass.": {"zh": "圣希拉略圣咏团以圣乐带领会众敬拜，丰富弥撒中的礼仪体验。", "ta": "புனித இலாரி பாடகர் குழு புனித இசையின் வழியாக மக்களை வழிபாட்டில் வழிநடத்தி, திருப்பலியின் திருவழிபாட்டு அனுபவத்தை வளப்படுத்துகிறது."},
  "St. Gabriel Choir": {"zh": "圣加俾额尔圣咏团", "ta": "புனித கபிரியேல் பாடகர் குழு"},
  "The St. Gabriel Choir leads the congregation in worship through sacred music, enriching the liturgical experience at Mass.": {"zh": "圣加俾额尔圣咏团以圣乐带领会众敬拜，丰富弥撒中的礼仪体验。", "ta": "புனித கபிரியேல் பாடகர் குழு புனித இசையின் வழியாக மக்களை வழிபாட்டில் வழிநடத்தி, திருப்பலியின் திருவழிபாட்டு அனுபவத்தை வளப்படுத்துகிறது."},
  "Holy Spirit Choir": {"zh": "圣神圣咏团", "ta": "தூய ஆவியார் பாடகர் குழு"},
  "The Holy Spirit Choir leads the congregation in worship through sacred music, enriching the liturgical experience at Mass.": {"zh": "圣神圣咏团以圣乐带领会众敬拜，丰富弥撒中的礼仪体验。", "ta": "தூய ஆவியார் பாடகர் குழு புனித இசையின் வழியாக மக்களை வழிபாட்டில் வழிநடத்தி, திருப்பலியின் திருவழிபாட்டு அனுபவத்தை வளப்படுத்துகிறது."},
  "Seraphim Choir": {"zh": "色辣芬圣咏团", "ta": "செராஃபிம் பாடகர் குழு"},
  "The Seraphim Choir leads the congregation in worship through sacred music, enriching the liturgical experience at Mass.": {"zh": "色辣芬圣咏团以圣乐带领会众敬拜，丰富弥撒中的礼仪体验。", "ta": "செராஃபிம் பாடகர் குழு புனித இசையின் வழியாக மக்களை வழிபாட்டில் வழிநடத்தி, திருப்பலியின் திருவழிபாட்டு அனுபவத்தை வளப்படுத்துகிறது."},
  "Salve Regina Choir": {"zh": "Salve Regina 圣咏团", "ta": "சால்வே ரெஜினா பாடகர் குழு"},
  "The Salve Regina Choir leads the congregation in worship through sacred music, enriching the liturgical experience at Mass.": {"zh": "Salve Regina 圣咏团以圣乐带领会众敬拜，丰富弥撒中的礼仪体验。", "ta": "சால்வே ரெஜினா பாடகர் குழு புனித இசையின் வழியாக மக்களை வழிபாட்டில் வழிநடத்தி, திருப்பலியின் திருவழிபாட்டு அனுபவத்தை வளப்படுத்துகிறது."},
  "Extraordinary Ministers of Holy Communion": {"zh": "非常务送圣体员", "ta": "திருநற்கருணை வழங்கும் சிறப்புப் பணியாளர்கள்"},
  "EMHCs assist in the distribution of Holy Communion during Mass and may also bring the Eucharist to the homebound and hospitalised.": {"zh": "非常务送圣体员在弥撒中协助分送圣体，也可为居家及住院的教友送圣体。", "ta": "இவர்கள் திருப்பலியின்போது திருநற்கருணை வழங்க உதவுவதோடு, வீட்டில் இருப்போருக்கும் மருத்துவமனையில் இருப்போருக்கும் நற்கருணையைக் கொண்டு செல்லலாம்."},
  "Wardens": {"zh": "秩序员", "ta": "ஒழுங்குப் பணியாளர்கள்"},
  "Wardens maintain order and assist parishioners during Mass, ensuring a safe and welcoming environment for all.": {"zh": "秩序员在弥撒中维持秩序、协助教友，为大家营造安全而温馨的环境。", "ta": "ஒழுங்குப் பணியாளர்கள் திருப்பலியின்போது ஒழுங்கைப் பேணி, பங்கு மக்களுக்கு உதவி, அனைவருக்கும் பாதுகாப்பான, வரவேற்கும் சூழலை உறுதிசெய்கிறார்கள்."},
  "Lectors": {"zh": "读经员", "ta": "வாசகர்கள்"},
  "Lectors proclaim the Word of God at Mass, reading from Scripture with clarity and reverence to the assembled community.": {"zh": "读经员在弥撒中宣读天主圣言，以清晰而虔敬的声音向会众诵读圣经。", "ta": "வாசகர்கள் திருப்பலியில் இறைவார்த்தையை அறிவித்து, கூடியிருக்கும் சமூகத்துக்குத் தெளிவோடும் பக்தியோடும் திருவிவிலியத்தை வாசிக்கிறார்கள்."},
  "Decor Team": {"zh": "布置组", "ta": "அலங்காரக் குழு"},
  "The Decor Team beautifies the church for liturgical seasons and special occasions, creating an environment that reflects the sacred.": {"zh": "布置组按礼仪节期及特别场合美化圣堂，营造彰显神圣的环境。", "ta": "அலங்காரக் குழு திருவழிபாட்டுக் காலங்களுக்கும் சிறப்பு நிகழ்வுகளுக்கும் ஆலயத்தை அழகுபடுத்தி, புனிதத்தைப் பிரதிபலிக்கும் சூழலை உருவாக்குகிறது."},
  "AV Team": {"zh": "影音组", "ta": "ஒலி-ஒளிக் குழு"},
  "The AV Team manages audio and visual systems during Masses and parish events, ensuring clear communication for all.": {"zh": "影音组负责弥撒及堂区活动的音响与影像系统，确保大家都能清楚接收信息。", "ta": "ஒலி-ஒளிக் குழு திருப்பலிகளிலும் பங்கு நிகழ்வுகளிலும் ஒலி மற்றும் காட்சி அமைப்புகளைக் கவனித்து, அனைவருக்கும் தெளிவான தொடர்பை உறுதிசெய்கிறது."},
  "Intercessory Prayer Group": {"zh": "代祷小组", "ta": "பரிந்துரை இறைவேண்டல் குழு"},
  "The Intercessory Prayer Group gathers to pray on behalf of the parish community, lifting up intentions and needs before God.": {"zh": "代祷小组聚集为堂区团体祈祷，将各种意向和需要呈献于天主台前。", "ta": "பரிந்துரை இறைவேண்டல் குழு பங்குச் சமூகத்துக்காக ஒன்றுகூடி இறைவேண்டல் செய்து, கருத்துகளையும் தேவைகளையும் இறைவன் முன் சமர்ப்பிக்கிறது."},
  "Legion of Mary (English)": {"zh": "圣母军（英文）", "ta": "மரியாயின் சேனை (ஆங்கிலம்)"},
  "The Legion of Mary is an apostolic organisation of Catholic laity who serve the Church through prayer and active works of mercy.": {"zh": "圣母军是天主教平信徒的宗徒组织，通过祈祷和积极的慈善工作服务教会。", "ta": "மரியாயின் சேனை, இறைவேண்டல் மற்றும் செயல்முறை இரக்கச் செயல்கள் வழியாகத் திருச்சபைக்குப் பணியாற்றும் கத்தோலிக்கப் பொதுநிலையினரின் திருத்தூது அமைப்பாகும்."},
  "Legion of Mary (Mandarin)": {"zh": "圣母军（华文）", "ta": "மரியாயின் சேனை (மாண்டரின்)"},
  "圣母军是天主教平信徒的宗徒组织，通过祈祷和慈善工作服务教会。": {"zh": "圣母军是天主教平信徒的宗徒组织，通过祈祷和慈善工作服务教会。", "ta": "மரியாயின் சேனை, இறைவேண்டல் மற்றும் இரக்கச் செயல்கள் வழியாகத் திருச்சபைக்குப் பணியாற்றும் கத்தோலிக்கப் பொதுநிலையினரின் திருத்தூது அமைப்பாகும்."},
  "Christian Meditation": {"zh": "基督徒默观祈祷", "ta": "கிறிஸ்தவத் தியானம்"},
  "Christian Meditation offers a contemplative practice of silent prayer, deepening one's relationship with God through stillness.": {"zh": "基督徒默观祈祷提供静默祈祷的默观操练，在静谧中加深与天主的关系。", "ta": "கிறிஸ்தவத் தியானம் அமைதியான இறைவேண்டலின் தியானப் பயிற்சியை வழங்கி, அமைதியின் வழியாக இறைவனுடனான உறவை ஆழப்படுத்துகிறது."},
  "St Elizabeth Ann Seton Bereavement Ministry": {"zh": "圣伊丽莎白·安·塞顿哀伤关怀组", "ta": "புனித எலிசபெத் ஆன் சேட்டன் துயர் ஆறுதல் பணிக்குழு"},
  "Walking alongside grieving families with compassionate hearts and faithful support, bringing comfort, prayer and the hope of Christ.": {"zh": "以慈悲的心和忠信的支持陪伴哀恸的家庭，为他们带来安慰、祈祷和基督的希望。", "ta": "இரக்கம் நிறைந்த இதயத்தோடும் உண்மையுள்ள ஆதரவோடும் துயருறும் குடும்பங்களுடன் உடன்நடந்து, ஆறுதலையும் இறைவேண்டலையும் கிறிஸ்துவின் நம்பிக்கையையும் கொண்டுவருகிறது."},
  "Ministry for the Sick": {"zh": "探病组", "ta": "நோயுற்றோர் பணிக்குழு"},
  "This ministry brings the presence of Christ to those who are ill, visiting the sick and homebound and offering prayer and comfort.": {"zh": "这个小组把基督的临在带给患病的人，探访病人和居家教友，为他们祈祷并带来安慰。", "ta": "இப்பணிக்குழு நோயுற்றோருக்குக் கிறிஸ்துவின் உடனிருப்பைக் கொண்டுசென்று, நோயாளிகளையும் வீட்டில் இருப்போரையும் சந்தித்து, இறைவேண்டலும் ஆறுதலும் அளிக்கிறது."},
  "Society of St Vincent de Paul (SSVP)": {"zh": "圣文生善会（SSVP）", "ta": "புனித வின்சென்ட் தே பவுல் சபை (SSVP)"},
  "The SSVP serves those in need through direct, person-to-person charitable works, living out the Gospel call to love our neighbour.": {"zh": "圣文生善会通过直接、面对面的慈善工作服务有需要的人，活出福音中爱近人的召唤。", "ta": "SSVP தேவையில் இருப்போருக்கு நேரடியான, தனிநபர் தொண்டுப் பணிகள் வழியாகப் பணியாற்றி, அயலாரை அன்புசெய்ய நற்செய்தி விடுக்கும் அழைப்பை வாழ்கிறது."},
  "Website:": {"zh": "网站：", "ta": "இணையதளம்:"},
  "Meets:": {"zh": "聚会：", "ta": "சந்திப்பு:"},
  "Saturdays, 9:30 AM to 11 AM": {"zh": "每星期六，上午9:30至11:00", "ta": "சனிக்கிழமைகளில், காலை 9:30 முதல் 11:00 வரை"},
  "Care for Creation": {"zh": "关爱受造界", "ta": "படைப்பைப் பேணுதல்"},
  "Care for Creation promotes environmental stewardship within the parish, responding to the Church's call to care for our common home.": {"zh": "关爱受造界小组在堂区推动环境保护，回应教会照顾我们共同家园的号召。", "ta": "படைப்பைப் பேணுதல் குழு, நம் பொதுவான இல்லத்தைப் பேணுமாறு திருச்சபை விடுக்கும் அழைப்புக்குப் பதிலளித்து, பங்கில் சுற்றுச்சூழல் பொறுப்புணர்வை ஊக்குவிக்கிறது."},
  "Catechesis": {"zh": "要理教学", "ta": "மறைக்கல்வி"},
  "Catechesis provides faith formation for children and youth, guiding them through the teachings of the Church on their journey of discipleship.": {"zh": "要理教学为儿童和青少年提供信仰培育，在门徒之路上引导他们认识教会的训导。", "ta": "மறைக்கல்வி குழந்தைகளுக்கும் இளையோருக்கும் விசுவாச உருவாக்கம் அளித்து, சீடத்துவப் பயணத்தில் திருச்சபையின் போதனைகள் வழியாக அவர்களை வழிநடத்துகிறது."},
  "RCIA (English)": {"zh": "慕道班（英文）", "ta": "RCIA (ஆங்கிலம்)"},
  "RCIA is a journey together in faith for adults who wish to discover more about God and the Catholic faith, and for those considering becoming Catholic. Through Scripture, prayer, sharing and fellowship, we journey together to know Jesus Christ more deeply and experience the love of God in our lives.": {"zh": "慕道班是一段共同的信仰旅程，欢迎希望更多认识天主和天主教信仰的成年人，以及考虑成为天主教徒的人。通过圣经、祈祷、分享和团契，我们一起更深地认识耶稣基督，并在生活中体验天主的爱。", "ta": "RCIA என்பது, இறைவனையும் கத்தோலிக்க விசுவாசத்தையும் பற்றி மேலும் அறிய விரும்பும் வயதுவந்தோருக்கும், கத்தோலிக்கராவது பற்றிச் சிந்திப்போருக்குமான ஒரு கூட்டு விசுவாசப் பயணமாகும். திருவிவிலியம், இறைவேண்டல், பகிர்வு, நட்புறவு வழியாக, இயேசு கிறிஸ்துவை மேலும் ஆழமாக அறியவும், நம் வாழ்வில் இறையன்பை அனுபவிக்கவும் நாம் ஒன்றாகப் பயணிக்கிறோம்."},
  "RCIA (Mandarin)": {"zh": "慕道班（华文）", "ta": "RCIA (மாண்டரின்)"},
  "慕道班欢迎有意了解或加入天主教信仰的人士，在团体中共同踏上信仰旅程。": {"zh": "慕道班欢迎有意了解或加入天主教信仰的人士，在团体中共同踏上信仰旅程。", "ta": "கத்தோலிக்க விசுவாசத்தை அறிய அல்லது அதில் இணைய விரும்புவோரை வரவேற்று, சமூகமாக ஒன்றிணைந்து விசுவாசப் பயணத்தை மேற்கொள்கிறது."},
  "Adult Faith Formation": {"zh": "成人信仰培育", "ta": "வயதுவந்தோர் விசுவாச உருவாக்கம்"},
  "Adult Faith Formation offers ongoing opportunities for Catholics to deepen their understanding of the faith through talks, courses, and retreats.": {"zh": "成人信仰培育通过讲座、课程和避静，为教友提供持续加深信仰认识的机会。", "ta": "வயதுவந்தோர் விசுவாச உருவாக்கம், உரைகள், பயிற்சிகள், தியானங்கள் வழியாகக் கத்தோலிக்கர் தங்கள் விசுவாசப் புரிதலை ஆழப்படுத்தத் தொடர்ந்து வாய்ப்புகளை வழங்குகிறது."},
  "Chinese Bible Group": {"zh": "华文圣经小组", "ta": "சீன விவிலியக் குழு"},
  "中文圣经小组定期聚会，共同研读圣经，在团体中加深对天主圣言的认识与热爱。": {"zh": "中文圣经小组定期聚会，共同研读圣经，在团体中加深对天主圣言的认识与热爱。", "ta": "சீன விவிலியக் குழு தொடர்ந்து ஒன்றுகூடி திருவிவிலியத்தைக் கற்று, சமூகமாக இறைவார்த்தையைப் பற்றிய அறிவையும் அன்பையும் ஆழப்படுத்துகிறது."},
  "Nativity Family Life Ministry": {"zh": "圣母圣诞堂家庭生活组", "ta": "நேட்டிவிட்டி குடும்ப வாழ்வுப் பணிக்குழு"},
  "A ministry that strengthens marriages and family life through Christian formation and family empowering events.": {"zh": "通过基督信仰培育和增强家庭力量的活动，巩固婚姻和家庭生活的组织。", "ta": "கிறிஸ்தவ உருவாக்கம் மற்றும் குடும்பங்களை வலுப்படுத்தும் நிகழ்வுகள் வழியாகத் திருமண வாழ்வையும் குடும்ப வாழ்வையும் உறுதிப்படுத்தும் பணிக்குழு."},
  "Couples for Christ": {"zh": "基督徒夫妇会", "ta": "Couples for Christ"},
  "Couples for Christ is a movement that helps married couples grow in their faith and build Christ-centred families and communities.": {"zh": "基督徒夫妇会是一个帮助已婚夫妇在信仰中成长、建立以基督为中心的家庭和团体的运动。", "ta": "Couples for Christ என்பது திருமணமான தம்பதியர் விசுவாசத்தில் வளரவும், கிறிஸ்துவை மையமாகக் கொண்ட குடும்பங்களையும் சமூகங்களையும் கட்டியெழுப்பவும் உதவும் ஓர் இயக்கமாகும்."},
  "Neocatechumenal Way": {"zh": "新慕道团", "ta": "நவ மறைக்கல்வி வழி"},
  "The Neocatechumenal Way is a post-baptismal catechetical journey that helps Catholics rediscover and live their baptismal faith more deeply.": {"zh": "新慕道团是一条洗礼后的要理旅程，帮助教友重新发现并更深地活出他们的洗礼信仰。", "ta": "நவ மறைக்கல்வி வழி என்பது திருமுழுக்குக்குப் பிந்தைய மறைக்கல்விப் பயணமாகும்; கத்தோலிக்கர் தங்கள் திருமுழுக்கு விசுவாசத்தை மீண்டும் கண்டுணர்ந்து மேலும் ஆழமாக வாழ உதவுகிறது."},
  "Neighbourhood Christian Community (NCC)": {"zh": "邻里基督徒团体（NCC）", "ta": "அயலகக் கிறிஸ்தவச் சமூகம் (NCC)"},
  "NCCs are small faith communities that gather in homes and neighbourhoods, building relationships and supporting one another in daily Christian living.": {"zh": "邻里基督徒团体是在家庭和邻里中聚会的小型信仰团体，彼此建立关系，在日常基督徒生活中互相扶持。", "ta": "NCC-கள் இல்லங்களிலும் அயலகங்களிலும் கூடும் சிறிய விசுவாசச் சமூகங்களாகும்; உறவுகளைக் கட்டியெழுப்பி, அன்றாடக் கிறிஸ்தவ வாழ்வில் ஒருவருக்கொருவர் துணைநிற்கின்றன."},
  "Chinese &amp; Teochew Group": {"zh": "华语与潮州团体", "ta": "சீன &amp; தேச்சோ குழு"},
  "华语及潮州堂区团体定期举办活动，凝聚华语堂区成员，在信仰与文化中共融。": {"zh": "华语及潮州堂区团体定期举办活动，凝聚华语堂区成员，在信仰与文化中共融。", "ta": "சீன மற்றும் தேச்சோ பங்குக் குழு தொடர்ந்து நிகழ்வுகளை நடத்தி, சீன மொழி பேசும் பங்கு மக்களை விசுவாசத்திலும் பண்பாட்டிலும் ஒன்றிணைக்கிறது."},
  "Young Adult's Community": {"zh": "青年团体", "ta": "இளையோர் சமூகம்"},
  "The Young Adult's Community brings young adults together to grow in faith and friendship through prayer, sharing and fellowship.": {"zh": "青年团体凝聚青年人，通过祈祷、分享和团契，在信仰与友谊中共同成长。", "ta": "இளையோர் சமூகம், இறைவேண்டல், பகிர்வு, நட்புறவு வழியாக இளையோரை ஒன்றிணைத்து, விசுவாசத்திலும் நட்பிலும் வளரச் செய்கிறது."},
  "Emmaus Walk": {"zh": "厄玛乌同行", "ta": "எம்மாவு நடை"},
  "Emmaus Walk is a community that journeys together in faith, sharing Scripture and life as the disciples did on the road to Emmaus.": {"zh": "厄玛乌同行是一个在信仰中同行的团体，如同门徒在厄玛乌路上一样，彼此分享圣经与生活。", "ta": "எம்மாவு நடை, எம்மாவு செல்லும் வழியில் சீடர்கள் செய்ததுபோல, திருவிவிலியத்தையும் வாழ்வையும் பகிர்ந்துகொண்டு விசுவாசத்தில் ஒன்றாகப் பயணிக்கும் ஒரு சமூகமாகும்."},
  "DONATION": {"zh": "奉献", "ta": "நன்கொடை"},
  "\"A gift to the church may be taken as a form of ostentation, but an alms is pure kindness.\" - St. John Chrysostom": {"zh": "“献给教会的礼物或许会被视为炫耀，但施舍却是纯粹的仁慈。” - 圣金口若望", "ta": "“திருச்சபைக்கு அளிக்கும் கொடை ஆடம்பரமாகக் கருதப்படலாம்; ஆனால் ஏழைகளுக்கு அளிக்கும் தர்மம் தூய இரக்கமே.” - புனித ஜான் கிறிசோஸ்தம்"},
  "Ways To Give": {"zh": "奉献方式", "ta": "நன்கொடை வழங்கும் வழிகள்"},
  "CASH": {"zh": "现金", "ta": "ரொக்கம்"},
  "Pick up a donation envelope at our parish office and drop it in the donation box just outside.": {"zh": "请到堂区办公室领取奉献信封，然后投入办公室外的奉献箱。", "ta": "எங்கள் பங்கு அலுவலகத்தில் நன்கொடை உறையைப் பெற்று, வெளியே உள்ள நன்கொடைப் பெட்டியில் இடவும்."},
  "PayNow Transfer": {"zh": "PayNow 转账", "ta": "PayNow பரிமாற்றம்"},
  "You can make a direct donation using your bank's mobile app via PayNow:": {"zh": "您可以通过银行手机应用程序，使用 PayNow 直接奉献：", "ta": "உங்கள் வங்கியின் கைப்பேசிச் செயலியில் PayNow வழியாக நேரடியாக நன்கொடை வழங்கலாம்:"},
  "Select:": {"zh": "选择：", "ta": "தேர்வு செய்க:"},
  "UEN:": {"zh": "UEN：", "ta": "UEN:"},
  "Entity Name:": {"zh": "机构名称：", "ta": "நிறுவனப் பெயர்:"},
  "Reference:": {"zh": "备注：", "ta": "குறிப்பு:"},
  "<em><b>Please verify the Church's name appears correctly on your banking app before confirming the transfer.</b></em>": {"zh": "<em><b>确认转账前，请核实银行应用程序中显示的教堂名称正确无误。</b></em>", "ta": "<em><b>பரிமாற்றத்தை உறுதிசெய்வதற்கு முன், உங்கள் வங்கிச் செயலியில் ஆலயத்தின் பெயர் சரியாகக் காட்டப்படுகிறதா எனச் சரிபார்க்கவும்.</b></em>"},
  "ABOUT NATIVITY": {"zh": "认识圣母圣诞堂", "ta": "நேட்டிவிட்டி பற்றி"},
  "Discover our rich heritage, vibrant history, and the generations of faith that built our parish.": {"zh": "探索本堂丰富的传承、生动的历史，以及世世代代建立起本堂区的信仰。", "ta": "எங்கள் வளமான பாரம்பரியத்தையும், உயிரோட்டமான வரலாற்றையும், எங்கள் பங்கைக் கட்டியெழுப்பிய தலைமுறைகளின் விசுவாசத்தையும் கண்டறியுங்கள்."},
  "About Our Church": {"zh": "关于本堂", "ta": "எங்கள் ஆலயம் பற்றி"},
  "Guided Church Tour": {"zh": "圣堂导览", "ta": "வழிகாட்டப்பட்ட ஆலயச் சுற்றுலா"},
  "Today": {"zh": "今天", "ta": "இன்று"},
  "ABOUT<br> OUR CHURCH": {"zh": "关于<br>本堂", "ta": "எங்கள்<br>ஆலயம் பற்றி"},
  "GUIDED CHURCH TOUR": {"zh": "圣堂导览", "ta": "வழிகாட்டப்பட்ட ஆலயச் சுற்றுலா"},
  "TODAY": {"zh": "今天", "ta": "இன்று"},
  "Page not found": {"zh": "找不到页面", "ta": "பக்கம் கிடைக்கவில்லை"},
  "We couldn't find the page you were looking for. It may have moved, or the link may have a small mistake in it.": {"zh": "我们找不到您要找的页面。它可能已移动，或链接有误。", "ta": "நீங்கள் தேடிய பக்கத்தைக் கண்டுபிடிக்க முடியவில்லை. அது இடம் மாறியிருக்கலாம், அல்லது இணைப்பில் சிறு பிழை இருக்கலாம்."},
  "\"Seek, and you will find.\" — Matthew 7:7": {"zh": "“寻找，就必找到。” — 玛窦福音 7:7", "ta": "“தேடுங்கள், நீங்கள் கண்டடைவீர்கள்.” — மத்தேயு 7:7"},
  "Back to Home": {"zh": "返回主页", "ta": "முகப்புக்குத் திரும்பு"},
};

const NativityI18n = (() => {
  const LANGS = [
    { code: 'en', html: 'en', label: 'English', short: 'EN', hint: '' },
    { code: 'zh', html: 'zh-Hans', label: '中文', short: '中文', hint: 'Chinese' },
    { code: 'ta', html: 'ta', label: 'தமிழ்', short: 'தமிழ்', hint: 'Tamil' },
  ];
  const STORE = 'nativity-lang';
  const INLINE = new Set(['B', 'I', 'EM', 'STRONG', 'SMALL', 'BR', 'U', 'CODE']);
  const SKIP = 'script, style, noscript, code, .brand-name, .brand-zh, .lang-menu, .timeline_H';
  const norm = s => s.replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();   // &nbsp; counts as a space

  let entries = null;
  let current = 'en';

  // every translatable piece on the page: whole elements that hold only text and simple
  // formatting (so word order can change), plus loose text beside links
  function collect() {
    entries = [];
    const add = (target, kind) => {
      const en = kind === 'html' ? target.innerHTML : target.textContent;
      const key = norm(en);
      if (key && I18N[key]) entries.push({ target, kind, en, key });
    };
    const walk = el => {
      if (el.matches(SKIP)) return;
      const kids = [...el.children];
      const hasText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
      if (el !== document.body && kids.every(c => INLINE.has(c.tagName)) && (hasText || kids.length)) {
        add(el, 'html');
        return;
      }
      el.childNodes.forEach(n => { if (n.nodeType === 3 && n.textContent.trim()) add(n, 'text'); });
      kids.forEach(walk);
    };
    walk(document.body);
    entries.push({ target: document, kind: 'title', en: document.title, key: norm(document.title) });
  }

  function apply(code) {
    if (!entries) collect();
    current = code;
    entries.forEach(e => {
      const t = code === 'en' ? null : (I18N[e.key] || {})[code];
      if (e.kind === 'html') e.target.innerHTML = t || e.en;
      else if (e.kind === 'text') e.target.textContent = t ? e.en.replace(e.en.trim(), t) : e.en;
      else document.title = t || e.en;
    });
    const lang = LANGS.find(l => l.code === code);
    document.documentElement.lang = lang.html;
    if (code === 'ta' && !document.getElementById('font-tamil')) {
      const link = document.createElement('link');
      link.id = 'font-tamil';
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Tamil:wght@400..700&display=swap';
      document.head.appendChild(link);
    }
    const label = document.querySelector('.lang-current');
    if (label) label.textContent = lang.short;
    document.querySelectorAll('.lang-option').forEach(b => {
      b.setAttribute('aria-checked', String(b.dataset.lang === code));
    });
    document.dispatchEvent(new CustomEvent('nativity:language', { detail: code }));
  }

  // dropdown in the header's top-right corner: globe + current language, opens a small menu
  function buildDropdown() {
    const inner = document.querySelector('.header-inner');
    if (!inner) return;
    const wrap = document.createElement('div');
    wrap.className = 'lang-dd';
    wrap.innerHTML = `
      <button type="button" class="lang-trigger" aria-haspopup="menu" aria-expanded="false" aria-controls="lang-menu"
        aria-label="Language · 语言 · மொழி">
        <svg class="lang-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"
          aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>
        <span class="lang-current">EN</span>
        <svg class="lang-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
          stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
      </button>
      <ul class="lang-menu" id="lang-menu" role="menu" aria-label="Language · 语言 · மொழி">
        ${LANGS.map((l, i) => `<li role="none" style="--i:${i}">
          <button type="button" class="lang-option" role="menuitemradio" aria-checked="false" data-lang="${l.code}" lang="${l.html}" tabindex="-1">
            <span class="lang-name">${l.label}</span>${l.hint ? `<span class="lang-hint" lang="en">${l.hint}</span>` : ''}
          </button></li>`).join('')}
      </ul>`;
    inner.appendChild(wrap);

    const trigger = wrap.querySelector('.lang-trigger');
    const options = [...wrap.querySelectorAll('.lang-option')];
    const isOpen = () => wrap.classList.contains('is-open');

    function open(focusCurrent) {
      // only one header panel at a time: close the phone menu if it's open
      const header = document.querySelector('.site-header');
      const navToggle = document.querySelector('.nav-toggle');
      if (header && header.classList.contains('nav-open') && navToggle) navToggle.click();
      wrap.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
      if (focusCurrent) (options.find(o => o.dataset.lang === current) || options[0]).focus();
    }
    function close(returnFocus) {
      if (!isOpen()) return;
      wrap.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
      if (returnFocus) trigger.focus();
    }

    trigger.addEventListener('click', () => (isOpen() ? close(false) : open(false)));
    trigger.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); e.stopPropagation(); open(true); }
    });
    wrap.addEventListener('keydown', e => {
      const i = options.indexOf(document.activeElement);
      if (e.key === 'Escape') { e.preventDefault(); close(true); }
      else if (i > -1 && e.key === 'ArrowDown') { e.preventDefault(); options[(i + 1) % options.length].focus(); }
      else if (i > -1 && e.key === 'ArrowUp') { e.preventDefault(); options[(i - 1 + options.length) % options.length].focus(); }
      else if (i > -1 && e.key === 'Home') { e.preventDefault(); options[0].focus(); }
      else if (i > -1 && e.key === 'End') { e.preventDefault(); options[options.length - 1].focus(); }
      else if (e.key === 'Tab') close(false);
    });
    options.forEach(o => o.addEventListener('click', () => {
      if (o.dataset.lang !== current) {
        apply(o.dataset.lang);
        try { localStorage.setItem(STORE, o.dataset.lang); } catch (err) { }
      }
      close(true);
    }));
    document.addEventListener('click', e => { if (!wrap.contains(e.target)) close(false); });
    // opening the phone menu closes this one
    const navToggle = document.querySelector('.nav-toggle');
    if (navToggle) navToggle.addEventListener('click', () => close(false));
  }

  function start() {
    buildDropdown();
    let code = 'en';
    const fromUrl = (location.search.match(/[?&]lang=(en|zh|ta)\b/) || [])[1];
    try { code = fromUrl || localStorage.getItem(STORE) || 'en'; } catch (err) { code = fromUrl || 'en'; }
    if (fromUrl) { try { localStorage.setItem(STORE, fromUrl); } catch (err) { } }
    if (!LANGS.some(l => l.code === code)) code = 'en';
    apply(code);
    document.documentElement.classList.remove('i18n-pending');
  }

  return { start, apply };
})();


// make it reachable from main.js (top-level const isn't a window property)
window.NativityI18n = NativityI18n;
