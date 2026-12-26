/* Attachment response reflection: all answers and scoring remain in this page. */
(async function () {
  'use strict';

  var TOTAL_SCENARIOS = 10;
  var TYPING_DELAY = 140;
  var NEXT_SCENARIO_DELAY = 180;
  var TYPES = ['secure', 'anxious', 'avoidant', 'fearful'];
  var ALLOWED_SOURCES = ['direct', 'en_avoidant_guide_primary', 'fr_attachment_guide_primary', 'clarity_board', 'red_flag_retirement', 'blog_sticky_cta', 'blog_quick_check'];
  var ALLOWED_SURFACES = ['direct', 'intro_button', 'en_avoidant_guide_primary', 'fr_attachment_guide_primary', 'clarity_header', 'clarity_footer', 'blog_sticky_cta', 'blog_quick_check'];

  var BASE_COPY = {
    badge: 'Private reflection',
    title: 'Attachment response reflection',
    subtitle: 'What do your choices lean toward today?',
    description: 'Choose the reply closest to what you might actually send in 10 relationship situations.',
    infoScenarios: '10 scenarios',
    infoTime: 'About 3 min',
    infoStorage: 'Answers stay in this browser',
    boundary: 'Research tools such as the ECR-R use 36 items to measure attachment anxiety and avoidance. This 10-scenario activity is not the ECR-R, not a validated assessment, not a diagnosis, and not a prediction about your relationship.',
    start: 'Start the private reflection',
    resultLabel: 'Your current answer pattern',
    resultSummary: 'Among four response groups, this appeared most often in this run. It describes these 10 choices—not who you are or why you respond this way.',
    practiceHeading: 'One small experiment',
    practice: 'Before the next similar moment, name one feeling and one need. Then try one direct sentence instead of guessing, chasing, or disappearing.',
    resultBoundary: 'Treat this as a prompt, not a label. Answers can change by person, situation, mood, and time. No answer or result is sent in analytics or placed in a share link.',
    nextLabel: 'Next private step',
    nextTitle: 'Name what is under the reaction',
    nextAction: 'Open Emotion Iceberg',
    copy: 'Copy neutral link',
    retake: 'Reflect again',
    copied: 'Neutral link copied',
    aboutToggle: 'What this activity can and cannot tell you',
    aboutHeading: 'A reflection, not an attachment measure',
    aboutCopy: 'Adult attachment research commonly studies two continuous dimensions: anxiety and avoidance. Four labels can be derived from dimensions, but a short custom scenario activity cannot establish a stable type, explain your childhood, or diagnose a condition.'
  };

  var COPY = {
    en: {},
    ko: {
      badge: '비공개 자기성찰', title: '애착 반응 패턴 돌아보기', subtitle: '오늘 내 선택은 어느 쪽에 가까울까요?',
      description: '관계 속 10가지 상황에서 실제로 보낼 법한 답을 골라보세요.', infoScenarios: '10개 상황', infoTime: '약 3분', infoStorage: '응답은 이 브라우저에만 유지',
      boundary: 'ECR-R 같은 연구 도구는 36문항으로 애착 불안과 회피를 측정합니다. 이 10개 상황 활동은 ECR-R, 검증된 평가, 진단, 관계 예측이 아닙니다.',
      start: '비공개 성찰 시작', resultLabel: '이번 응답에서 두드러진 패턴',
      resultSummary: '네 가지 응답군 중 이번 선택에서 가장 자주 나타난 경향입니다. 10개 선택을 요약할 뿐, 당신이 어떤 사람인지나 원인을 설명하지 않습니다.',
      practiceHeading: '작은 실험 하나', practice: '비슷한 순간이 오면 감정 하나와 필요 하나를 먼저 이름 붙이고, 추측하거나 매달리거나 사라지는 대신 직접적인 한 문장을 말해보세요.',
      resultBoundary: '결과를 꼬리표가 아닌 질문거리로 사용하세요. 상대·상황·기분·시간에 따라 달라질 수 있으며, 응답과 결과는 분석 도구나 공유 링크로 전송되지 않습니다.',
      copy: '중립 링크 복사', retake: '다시 돌아보기', copied: '중립 링크를 복사했어요',
      aboutToggle: '이 활동이 알려줄 수 있는 것과 없는 것', aboutHeading: '애착 측정이 아닌 자기성찰',
      aboutCopy: '성인 애착 연구는 보통 불안과 회피라는 두 연속 차원을 살펴봅니다. 네 범주는 이 차원에서 파생할 수 있지만, 짧은 자체 상황 활동은 고정된 유형·어린 시절 원인·진단을 확정할 수 없습니다.'
    },
    zh: {
      badge: '私密反思', title: '依恋反应模式反思', subtitle: '今天的选择更偏向哪种反应？',
      description: '在10个关系情境中，选择最接近你真实回复的一项。', infoScenarios: '10个情境', infoTime: '约3分钟', infoStorage: '答案仅留在此浏览器',
      boundary: 'ECR-R等研究工具用36个题目测量依恋焦虑与回避。本活动只有10个情境，不是ECR-R、经验证的评估、诊断或关系预测。',
      start: '开始私密反思', resultLabel: '本次答案中较突出的模式',
      resultSummary: '在四组反应中，这一组在本次选择里出现最多。它只概括这10个答案，并不能定义你或解释原因。',
      practiceHeading: '一个小实验', practice: '下次遇到类似时刻，先说出一种感受和一种需要，再用一句直接的话表达，而不是猜测、追问或消失。',
      resultBoundary: '把结果当作提示，而不是标签。答案会随对象、情境、心情和时间变化；答案与结果不会发送到分析系统或分享链接。',
      copy: '复制中性链接', retake: '再次反思', copied: '已复制中性链接',
      aboutToggle: '这个活动能与不能告诉你的事', aboutHeading: '这是反思，不是依恋测量',
      aboutCopy: '成人依恋研究通常考察焦虑与回避两个连续维度。四种标签可由维度推导，但简短的自制情境活动无法确定稳定类型、解释童年或作出诊断。'
    },
    ja: {
      badge: '非公開の振り返り', title: '愛着反応パターンの振り返り', subtitle: '今日の選択はどの反応に近いでしょう？',
      description: '関係の10場面で、実際に送りそうな返事を選んでください。', infoScenarios: '10場面', infoTime: '約3分', infoStorage: '回答はこのブラウザ内のみ',
      boundary: 'ECR-Rなどの研究尺度は36項目で愛着不安と回避を測ります。この10場面の活動はECR-R、検証済み評価、診断、関係の予測ではありません。',
      start: '非公開で始める', resultLabel: '今回の回答で目立ったパターン',
      resultSummary: '4つの反応群のうち、今回もっとも多かった傾向です。10の選択をまとめるだけで、あなた自身や理由を決めるものではありません。',
      practiceHeading: '小さな実験を一つ', practice: '似た場面の前に、感情を一つ、必要を一つ言葉にし、推測・追跡・沈黙の代わりに直接的な一文を伝えてみましょう。',
      resultBoundary: 'ラベルではなく問いのきっかけとして使ってください。相手、状況、気分、時間で変わり、回答や結果は分析や共有リンクに送られません。',
      copy: '中立リンクをコピー', retake: 'もう一度振り返る', copied: '中立リンクをコピーしました',
      aboutToggle: 'この活動で分かること・分からないこと', aboutHeading: '愛着測定ではなく振り返り',
      aboutCopy: '成人愛着研究では通常、不安と回避という二つの連続次元を扱います。四分類を導くことはできますが、短い独自場面活動で安定した型、幼少期の原因、診断を確定することはできません。'
    },
    es: {
      badge: 'Reflexión privada', title: 'Reflexión sobre respuestas de apego', subtitle: '¿Hacia qué respuesta se inclinan hoy tus elecciones?',
      description: 'Elige la respuesta que más se parezca a la que enviarías en 10 situaciones de pareja.', infoScenarios: '10 situaciones', infoTime: 'Unos 3 min', infoStorage: 'Las respuestas quedan en este navegador',
      boundary: 'Instrumentos de investigación como el ECR-R usan 36 ítems para medir ansiedad y evitación. Esta actividad de 10 situaciones no es el ECR-R, una evaluación validada, un diagnóstico ni una predicción de pareja.',
      start: 'Empezar la reflexión privada', resultLabel: 'Patrón destacado en estas respuestas',
      resultSummary: 'De cuatro grupos de respuesta, este apareció más en esta sesión. Resume 10 elecciones; no define quién eres ni por qué respondes así.',
      practiceHeading: 'Un pequeño experimento', practice: 'Antes de un momento parecido, nombra una emoción y una necesidad. Luego prueba una frase directa en vez de adivinar, perseguir o desaparecer.',
      resultBoundary: 'Úsalo como pregunta, no como etiqueta. Puede cambiar según la persona, situación, ánimo y momento. Ninguna respuesta ni resultado se envía a analítica o a un enlace compartido.',
      copy: 'Copiar enlace neutral', retake: 'Reflexionar otra vez', copied: 'Enlace neutral copiado',
      aboutToggle: 'Lo que esta actividad puede y no puede decir', aboutHeading: 'Reflexión, no medición del apego',
      aboutCopy: 'La investigación adulta suele estudiar dos dimensiones continuas: ansiedad y evitación. Se pueden derivar cuatro etiquetas, pero una actividad breve propia no establece un tipo estable, una causa infantil ni un diagnóstico.'
    },
    pt: {
      badge: 'Reflexão privada', title: 'Reflexão sobre respostas de apego', subtitle: 'Para que lado suas escolhas apontam hoje?',
      description: 'Escolha a resposta mais parecida com o que você enviaria em 10 situações de relacionamento.', infoScenarios: '10 situações', infoTime: 'Cerca de 3 min', infoStorage: 'Respostas ficam neste navegador',
      boundary: 'Instrumentos como o ECR-R usam 36 itens para medir ansiedade e evitação. Esta atividade de 10 situações não é o ECR-R, uma avaliação validada, diagnóstico ou previsão do relacionamento.',
      start: 'Iniciar reflexão privada', resultLabel: 'Padrão em destaque nestas respostas',
      resultSummary: 'Entre quatro grupos, este apareceu mais nesta rodada. Ele resume 10 escolhas; não define quem você é nem por que responde assim.',
      practiceHeading: 'Um pequeno experimento', practice: 'Antes de um momento parecido, nomeie um sentimento e uma necessidade. Depois tente uma frase direta em vez de adivinhar, insistir ou sumir.',
      resultBoundary: 'Use como pergunta, não como rótulo. Pode mudar conforme pessoa, situação, humor e tempo. Respostas e resultados não vão para análises nem para o link compartilhado.',
      copy: 'Copiar link neutro', retake: 'Refletir novamente', copied: 'Link neutro copiado',
      aboutToggle: 'O que esta atividade pode e não pode dizer', aboutHeading: 'Reflexão, não medida de apego',
      aboutCopy: 'A pesquisa adulta costuma estudar duas dimensões contínuas: ansiedade e evitação. Quatro rótulos podem ser derivados, mas uma atividade curta própria não estabelece tipo estável, causa infantil ou diagnóstico.'
    },
    de: {
      badge: 'Private Reflexion', title: 'Reflexion über Bindungsreaktionen', subtitle: 'Wozu neigen deine Antworten heute?',
      description: 'Wähle in 10 Beziehungssituationen die Antwort, die du am ehesten senden würdest.', infoScenarios: '10 Situationen', infoTime: 'Etwa 3 Min.', infoStorage: 'Antworten bleiben in diesem Browser',
      boundary: 'Forschungsinstrumente wie der ECR-R messen Bindungsangst und Vermeidung mit 36 Items. Diese 10 Situationen sind weder ECR-R noch validierte Bewertung, Diagnose oder Beziehungsprognose.',
      start: 'Private Reflexion starten', resultLabel: 'Auffälliges Muster dieser Antworten',
      resultSummary: 'Von vier Antwortgruppen kam diese in diesem Durchgang am häufigsten vor. Sie fasst 10 Entscheidungen zusammen und definiert weder dich noch deren Ursache.',
      practiceHeading: 'Ein kleines Experiment', practice: 'Benenne vor einem ähnlichen Moment ein Gefühl und ein Bedürfnis. Probiere dann einen direkten Satz statt zu raten, zu drängen oder zu verschwinden.',
      resultBoundary: 'Nutze dies als Frage, nicht als Etikett. Antworten ändern sich mit Person, Situation, Stimmung und Zeit. Keine Antwort und kein Ergebnis wird an Analytics oder einen Freigabelink gesendet.',
      copy: 'Neutralen Link kopieren', retake: 'Noch einmal reflektieren', copied: 'Neutraler Link kopiert',
      aboutToggle: 'Was diese Aktivität sagen kann und was nicht', aboutHeading: 'Reflexion, kein Bindungsmaß',
      aboutCopy: 'Die Bindungsforschung untersucht meist zwei kontinuierliche Dimensionen: Angst und Vermeidung. Vier Kategorien lassen sich ableiten, doch eine kurze eigene Aktivität bestimmt weder stabilen Typ noch Kindheitsursache oder Diagnose.'
    },
    fr: {
      badge: 'Réflexion privée', title: 'Réflexion sur les réponses d’attachement', subtitle: 'Vers quelle réponse penchent vos choix aujourd’hui ?',
      description: 'Choisissez la réponse que vous enverriez le plus probablement dans 10 situations relationnelles.', infoScenarios: '10 situations', infoTime: 'Environ 3 min', infoStorage: 'Réponses gardées dans ce navigateur',
      boundary: 'Des outils de recherche comme l’ECR-R utilisent 36 items pour mesurer anxiété et évitement. Cette activité de 10 situations n’est ni l’ECR-R, ni une évaluation validée, un diagnostic ou une prédiction relationnelle.',
      start: 'Commencer la réflexion privée', resultLabel: 'Tendance de ces réponses',
      resultSummary: 'Parmi quatre groupes, celui-ci apparaît le plus dans cette session. Il résume 10 choix sans définir qui vous êtes ni leur cause.',
      practiceHeading: 'Une petite expérience', practice: 'Avant une situation semblable, nommez une émotion et un besoin. Essayez ensuite une phrase directe plutôt que de deviner, poursuivre ou disparaître.',
      resultBoundary: 'Utilisez ce résultat comme question, pas comme étiquette. Il varie selon la personne, la situation, l’humeur et le temps. Réponses et résultat ne sont envoyés ni à l’analytique ni au lien partagé.',
      copy: 'Copier le lien neutre', retake: 'Réfléchir à nouveau', copied: 'Lien neutre copié',
      aboutToggle: 'Ce que cette activité peut et ne peut pas dire', aboutHeading: 'Une réflexion, pas une mesure de l’attachement',
      aboutCopy: 'La recherche adulte étudie surtout deux dimensions continues : anxiété et évitement. Quatre catégories peuvent en être dérivées, mais une courte activité maison ne détermine ni type stable, ni cause infantile, ni diagnostic.'
    },
    id: {
      badge: 'Refleksi privat', title: 'Refleksi respons keterikatan', subtitle: 'Ke arah mana pilihanmu condong hari ini?',
      description: 'Pilih balasan yang paling mungkin kamu kirim dalam 10 situasi hubungan.', infoScenarios: '10 situasi', infoTime: 'Sekitar 3 menit', infoStorage: 'Jawaban tetap di browser ini',
      boundary: 'Alat riset seperti ECR-R memakai 36 butir untuk mengukur kecemasan dan penghindaran. Aktivitas 10 situasi ini bukan ECR-R, penilaian tervalidasi, diagnosis, atau ramalan hubungan.',
      start: 'Mulai refleksi privat', resultLabel: 'Pola yang menonjol pada jawaban ini',
      resultSummary: 'Dari empat kelompok respons, ini paling sering muncul pada sesi ini. Ini hanya merangkum 10 pilihan, bukan menetapkan siapa dirimu atau penyebabnya.',
      practiceHeading: 'Satu eksperimen kecil', practice: 'Sebelum momen serupa, sebutkan satu perasaan dan satu kebutuhan. Lalu coba satu kalimat langsung daripada menebak, mengejar, atau menghilang.',
      resultBoundary: 'Gunakan sebagai bahan tanya, bukan label. Jawaban dapat berubah menurut orang, situasi, suasana hati, dan waktu. Jawaban serta hasil tidak dikirim ke analitik atau tautan berbagi.',
      copy: 'Salin tautan netral', retake: 'Refleksi lagi', copied: 'Tautan netral disalin',
      aboutToggle: 'Yang dapat dan tidak dapat dijelaskan aktivitas ini', aboutHeading: 'Refleksi, bukan pengukuran keterikatan',
      aboutCopy: 'Riset keterikatan dewasa biasanya mempelajari dua dimensi berkelanjutan: kecemasan dan penghindaran. Empat label dapat diturunkan, tetapi aktivitas singkat buatan sendiri tidak menetapkan tipe stabil, penyebab masa kecil, atau diagnosis.'
    },
    tr: {
      badge: 'Özel yansıtma', title: 'Bağlanma tepkileri üzerine düşünme', subtitle: 'Bugünkü seçimlerin hangi tepkiye yaklaşıyor?',
      description: '10 ilişki durumunda gerçekten göndereceğin yanıta en yakın olanı seç.', infoScenarios: '10 durum', infoTime: 'Yaklaşık 3 dk', infoStorage: 'Yanıtlar bu tarayıcıda kalır',
      boundary: 'ECR-R gibi araştırma araçları bağlanma kaygısı ve kaçınmayı 36 maddeyle ölçer. Bu 10 durum ECR-R, doğrulanmış değerlendirme, tanı veya ilişki tahmini değildir.',
      start: 'Özel yansıtmayı başlat', resultLabel: 'Bu yanıtlarda öne çıkan örüntü',
      resultSummary: 'Dört yanıt grubundan bu turda en sık bu görüldü. Yalnızca 10 seçimi özetler; kim olduğunu veya nedenini belirlemez.',
      practiceHeading: 'Küçük bir deney', practice: 'Benzer bir andan önce bir duygu ve bir ihtiyaç adlandır. Tahmin etmek, peşinden gitmek ya da kaybolmak yerine doğrudan bir cümle dene.',
      resultBoundary: 'Bunu etiket değil soru olarak kullan. Kişi, durum, ruh hali ve zamana göre değişebilir. Yanıtlar ve sonuç analitiğe ya da paylaşım bağlantısına gönderilmez.',
      copy: 'Nötr bağlantıyı kopyala', retake: 'Yeniden düşün', copied: 'Nötr bağlantı kopyalandı',
      aboutToggle: 'Bu etkinliğin söyleyebilecekleri ve söyleyemeyecekleri', aboutHeading: 'Bağlanma ölçümü değil, yansıtma',
      aboutCopy: 'Yetişkin bağlanma araştırması çoğunlukla kaygı ve kaçınma adlı iki sürekli boyutu inceler. Dört etiket türetilebilir; ancak kısa ve özel bir etkinlik kalıcı tip, çocukluk nedeni veya tanı belirleyemez.'
    },
    ru: {
      badge: 'Личная рефлексия', title: 'Рефлексия реакций привязанности', subtitle: 'К чему склоняются ваши ответы сегодня?',
      description: 'Выберите наиболее вероятный ответ в 10 ситуациях отношений.', infoScenarios: '10 ситуаций', infoTime: 'Около 3 минут', infoStorage: 'Ответы остаются в браузере',
      boundary: 'Исследовательские шкалы вроде ECR-R используют 36 пунктов для измерения тревоги и избегания. Эти 10 ситуаций — не ECR-R, не валидированная оценка, не диагноз и не прогноз отношений.',
      start: 'Начать личную рефлексию', resultLabel: 'Паттерн, заметный в этих ответах',
      resultSummary: 'Из четырёх групп эта встречалась чаще в данном прохождении. Она описывает 10 выборов, но не определяет вас и причины ваших реакций.',
      practiceHeading: 'Один небольшой эксперимент', practice: 'Перед похожим моментом назовите одно чувство и одну потребность. Затем попробуйте одну прямую фразу вместо догадок, преследования или исчезновения.',
      resultBoundary: 'Используйте результат как вопрос, а не ярлык. Ответы меняются с человеком, ситуацией, настроением и временем. Ответы и результат не отправляются в аналитику или ссылку.',
      copy: 'Скопировать нейтральную ссылку', retake: 'Пройти ещё раз', copied: 'Нейтральная ссылка скопирована',
      aboutToggle: 'Что это упражнение может и не может показать', aboutHeading: 'Рефлексия, а не измерение привязанности',
      aboutCopy: 'Исследования привязанности взрослых обычно рассматривают две непрерывные шкалы: тревогу и избегание. Четыре категории можно вывести, но короткое авторское упражнение не определяет устойчивый тип, причины детства или диагноз.'
    },
    hi: {
      badge: 'निजी आत्मचिंतन', title: 'लगाव प्रतिक्रियाओं पर आत्मचिंतन', subtitle: 'आज आपके चुनाव किस प्रतिक्रिया की ओर झुकते हैं?',
      description: 'रिश्ते की 10 स्थितियों में वह जवाब चुनें जो आप सच में भेज सकते हैं।', infoScenarios: '10 स्थितियाँ', infoTime: 'लगभग 3 मिनट', infoStorage: 'जवाब इसी ब्राउज़र में रहते हैं',
      boundary: 'ECR-R जैसे शोध उपकरण लगाव की चिंता और दूरी को 36 मदों से मापते हैं। यह 10-स्थिति गतिविधि ECR-R, प्रमाणित आकलन, निदान या रिश्ते की भविष्यवाणी नहीं है।',
      start: 'निजी आत्मचिंतन शुरू करें', resultLabel: 'इन जवाबों में उभरा पैटर्न',
      resultSummary: 'चार प्रतिक्रिया समूहों में यह इस बार सबसे अधिक दिखा। यह केवल 10 चुनावों का सार है; यह आपको या उसके कारण को परिभाषित नहीं करता।',
      practiceHeading: 'एक छोटा प्रयोग', practice: 'अगली समान स्थिति से पहले एक भावना और एक ज़रूरत का नाम लें। अनुमान लगाने, पीछा करने या गायब होने के बजाय एक सीधा वाक्य कहें।',
      resultBoundary: 'इसे सवाल की तरह लें, लेबल की तरह नहीं। व्यक्ति, स्थिति, मनोदशा और समय से जवाब बदल सकते हैं। जवाब या नतीजा एनालिटिक्स अथवा साझा लिंक में नहीं भेजा जाता।',
      copy: 'तटस्थ लिंक कॉपी करें', retake: 'फिर आत्मचिंतन करें', copied: 'तटस्थ लिंक कॉपी हुआ',
      aboutToggle: 'यह गतिविधि क्या बता सकती है और क्या नहीं', aboutHeading: 'आत्मचिंतन, लगाव का माप नहीं',
      aboutCopy: 'वयस्क लगाव शोध आम तौर पर चिंता और दूरी की दो निरंतर दिशाएँ देखता है। चार श्रेणियाँ निकाली जा सकती हैं, पर छोटी स्वनिर्मित गतिविधि स्थिर प्रकार, बचपन का कारण या निदान तय नहीं कर सकती।'
    }
  };

  var TYPE_NAMES = {
    en: ['Steady-and-direct', 'Reassurance-seeking', 'Distance-seeking', 'Approach-and-retreat'],
    ko: ['안정적이고 직접적인 반응', '확인을 구하는 반응', '거리를 두는 반응', '다가감과 물러남이 섞인 반응'],
    zh: ['稳定而直接', '寻求确认', '保持距离', '靠近与退缩交替'],
    ja: ['安定して直接的', '安心確認を求める', '距離を求める', '接近と後退が混ざる'],
    es: ['Estable y directa', 'Búsqueda de seguridad', 'Búsqueda de distancia', 'Acercamiento y retirada'],
    pt: ['Estável e direta', 'Busca de reafirmação', 'Busca de distância', 'Aproximação e recuo'],
    de: ['Stabil und direkt', 'Bestätigung suchend', 'Distanz suchend', 'Annäherung und Rückzug'],
    fr: ['Stable et directe', 'En quête de réassurance', 'En quête de distance', 'Approche et retrait'],
    id: ['Stabil dan langsung', 'Mencari kepastian', 'Mencari jarak', 'Mendekat lalu mundur'],
    tr: ['Dengeli ve doğrudan', 'Güvence arayan', 'Mesafe arayan', 'Yaklaşan ve geri çekilen'],
    ru: ['Устойчивый и прямой', 'Ищущий подтверждения', 'Ищущий дистанции', 'Сближение и отступление'],
    hi: ['स्थिर और सीधी', 'भरोसा खोजने वाली', 'दूरी खोजने वाली', 'पास आना और पीछे हटना']
  };
  // The order on screen changes per message, so a position never gives the group away.
  var ORDERS = [[2, 0, 3, 1], [1, 3, 0, 2], [3, 1, 2, 0], [0, 2, 1, 3], [1, 0, 3, 2], [3, 2, 0, 1], [2, 3, 1, 0], [0, 1, 2, 3], [3, 0, 2, 1], [1, 2, 3, 0]];
  var KEYS = ['a', 'b', 'c', 'd'];
  var LETTER = ['s', 'a', 'v', 'f'];

  try {
    await i18n.loadTranslations(i18n.currentLang);
    i18n.updateUI();

    var currentScenario = 0;
    var answers = [];
    var primary = -1;
    var other = -1;
    var openGroup = -1;
    var sent = {};
    var isAnimating = false;
    var autoStartConsumed = false;
    var launch = getLaunchParams();

    var startScreen = document.getElementById('start-screen');
    var chatScreen = document.getElementById('chat-screen');
    var resultScreen = document.getElementById('result-screen');
    var startBtn = document.getElementById('start-btn');
    var chatArea = document.getElementById('chat-area');
    var replyHint = document.getElementById('reply-hint');
    var replyOptions = document.getElementById('reply-options');
    var chatCounter = document.getElementById('chat-counter');
    var phoneStatus = document.getElementById('phone-status');
    var statusTime = document.getElementById('status-time');
    var themeToggle = document.getElementById('theme-toggle');
    var langSelect = document.getElementById('lang-select');
    var retakeBtn = document.getElementById('retake-btn');
    var aboutDetails = document.getElementById('about-details');

    function pick(value, allowed, fallback) {
      return allowed.indexOf(value) !== -1 ? value : fallback;
    }

    function getLaunchParams() {
      try {
        var params = new URLSearchParams(window.location.search || '');
        var sourceHint = params.get('source') || params.get('surface') || 'direct';
        return {
          shouldStart: params.get('start') === '1',
          source: pick(sourceHint, ALLOWED_SOURCES, 'direct'),
          surface: pick(params.get('surface') || 'direct', ALLOWED_SURFACES, 'direct')
        };
      } catch (error) {
        return { shouldStart: false, source: 'direct', surface: 'direct' };
      }
    }

    function eventContext(surface) {
      return {
        event_category: 'attachment_reflection',
        lang: i18n.currentLang || 'en',
        source: launch.source,
        surface: pick(surface || launch.surface, ALLOWED_SURFACES, 'direct')
      };
    }

    function trackEvent(name, params) {
      if (sent[name]) return;
      sent[name] = true;
      var payload = params || {};
      if (typeof gtag === 'function') gtag('event', name, payload);
      else {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push(Object.assign({ event: name }, payload));
      }
    }

    function localeCopy() {
      return Object.assign({}, BASE_COPY, COPY[i18n.currentLang] || COPY.en);
    }

    function setText(id, value) {
      var node = document.getElementById(id);
      if (node) node.textContent = value;
    }

    function names() {
      return TYPE_NAMES[i18n.currentLang] || TYPE_NAMES.en;
    }

    function applyReflectionCopy() {
      var copy = localeCopy();
      setText('reflection-badge', copy.badge);
      setText('reflection-title', copy.title);
      setText('reflection-subtitle', copy.subtitle);
      setText('reflection-description', copy.description);
      setText('reflection-info-scenarios', copy.infoScenarios);
      setText('reflection-info-time', copy.infoTime);
      setText('reflection-info-storage', copy.infoStorage);
      setText('reflection-boundary', copy.boundary);
      setText('start-btn', i18n.t('v2.start'));
      setText('result-label', copy.resultLabel);
      setText('result-boundary', copy.resultBoundary);
      setText('retake-btn', copy.retake);
      setText('about-toggle', copy.aboutToggle);
      setText('about-heading', copy.aboutHeading);
      setText('about-copy', copy.aboutCopy);
      document.title = copy.title + ' | DopaBrain';
      var meta = document.querySelector('meta[name="description"]');
      if (meta) meta.content = copy.description + ' ' + copy.boundary;
      document.querySelectorAll('[data-next]').forEach(function (card) {
        card.setAttribute('href', '/' + card.getAttribute('data-next') + '/?lang=' + encodeURIComponent(i18n.currentLang || 'en') + '&source=attachment_style');
      });
      if (primary >= 0) renderResult();
    }

    function initTheme() {
      var saved = localStorage.getItem('theme');
      document.documentElement.setAttribute('data-theme', saved === 'light' ? 'light' : 'dark');
    }

    function showScreen(screen) {
      [startScreen, chatScreen, resultScreen].forEach(function (item) { item.classList.remove('active'); });
      screen.classList.add('active');
      window.scrollTo(0, 0);
    }

    function startReflection(surface) {
      answers = [];
      primary = -1;
      isAnimating = false;
      trackEvent('attachment_reflection_start', Object.assign(eventContext(surface), { scenario_count: TOTAL_SCENARIOS }));
      openScenario(0, true);
      showScreen(chatScreen);
    }

    function line(index, part) {
      return i18n.t('scenarios.s' + (index + 1) + '.' + part);
    }

    function addContext(index) {
      var node = document.createElement('div');
      node.className = 'chat-context';
      var text = document.createElement('span');
      text.textContent = line(index, 'context');
      node.appendChild(text);
      chatArea.appendChild(node);
    }

    // Each message is one history entry, so the phone's back button goes to the previous one.
    function openScenario(index, push) {
      if (push) history.pushState({ step: index }, '');
      currentScenario = index;
      chatCounter.textContent = (index + 1) + ' / ' + TOTAL_SCENARIOS;
      replyOptions.classList.add('hidden');
      replyHint.style.display = 'none';
      chatArea.replaceChildren();
      for (var i = 0; i < index; i += 1) {
        addContext(i);
        addBubble(line(i, 'partnerMsg'), 'incoming');
        addBubble(line(i, 'options.' + KEYS[answers[i]]), 'outgoing');
      }
      addContext(index);
      isAnimating = true;
      showTypingIndicator();
      window.clearTimeout(openScenario.timer);
      openScenario.timer = window.setTimeout(function () {
        removeTypingIndicator();
        addBubble(line(index, 'partnerMsg'), 'incoming');
        showReplyOptions(index);
        isAnimating = false;
      }, TYPING_DELAY);
    }

    function showTypingIndicator() {
      phoneStatus.textContent = i18n.t('chat.typing') || 'typing...';
      var node = document.createElement('div');
      node.id = 'typing-indicator';
      node.className = 'typing-indicator';
      node.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
      chatArea.appendChild(node);
      scrollChat();
    }

    function removeTypingIndicator() {
      var node = document.getElementById('typing-indicator');
      if (node) node.remove();
      phoneStatus.textContent = i18n.t('chat.online') || 'online';
    }

    function addBubble(text, kind) {
      var bubble = document.createElement('div');
      bubble.className = 'chat-bubble ' + (kind === 'incoming' ? 'bubble-incoming' : 'bubble-outgoing bubble-sending');
      bubble.textContent = text;
      chatArea.appendChild(bubble);
      scrollChat();
    }

    function showReplyOptions(index) {
      replyOptions.replaceChildren();
      ORDERS[index].forEach(function (group) {
        var button = document.createElement('button');
        button.className = 'reply-btn' + (answers[index] === group ? ' selected' : '');
        button.type = 'button';
        button.textContent = line(index, 'options.' + KEYS[group]);
        button.addEventListener('click', function () { selectReply(index, group, button); });
        replyOptions.appendChild(button);
      });
      replyHint.style.display = 'block';
      replyOptions.classList.remove('hidden');
      scrollChat();
    }

    function selectReply(index, group, button) {
      if (isAnimating) return;
      isAnimating = true;
      answers[index] = group;
      replyOptions.querySelectorAll('.reply-btn').forEach(function (b) { b.disabled = true; b.classList.toggle('selected', b === button); });
      addBubble(button.textContent, 'outgoing');
      window.setTimeout(function () {
        isAnimating = false;
        if (index < TOTAL_SCENARIOS - 1) { openScenario(index + 1, true); return; }
        var count = counts();
        primary = count.indexOf(Math.max.apply(null, count));
        other = -1;
        openGroup = primary;
        history.pushState({ step: 'result' }, '');
        renderResult();
        showScreen(resultScreen);
        trackEvent('attachment_reflection_complete', Object.assign(eventContext(launch.surface), { scenario_count: TOTAL_SCENARIOS }));
      }, NEXT_SCENARIO_DELAY);
    }

    function counts() {
      return TYPES.map(function (_, group) { return answers.filter(function (a) { return a === group; }).length; });
    }

    // Groups that share the highest count are all named; nothing is picked for the person in a tie.
    function top() {
      var count = counts();
      return count.map(function (n, group) { return n === count[primary] ? group : -1; }).filter(function (group) { return group >= 0; });
    }
    function title() {
      return top().map(function (group) { return names()[group]; }).join(' + ');
    }

    function el(tag, className, text) {
      var node = document.createElement(tag);
      if (className) node.className = className;
      if (text) node.textContent = text;
      return node;
    }

    // Two paper birds on a wire. The red one is the person answering; the space between them is the pattern.
    function birds(group) {
      function bird(x, y, look, body, wing) {
        return '<g transform="translate(' + x + ' ' + y + ') scale(' + look + ' 1)"><path d="M-46 6L-78 -8L-70 14L-80 26L-40 24Z" fill="' + wing + '"/><path d="M-50 10Q-44 -44 6 -46Q50 -44 48 4Q44 44 0 44Q-40 42 -50 10Z" fill="' + body + '"/><path d="M-14 44Q-24 8 16 6Q46 8 42 22Q34 44 0 44Z" fill="#FBD9C8"/><path d="M-42 4Q-20 -14 4 6Q-4 32 -34 28Z" fill="' + wing + '"/><path d="M46 -18L70 -8L45 2Z" fill="#F0B43C"/><circle cx="24" cy="-18" r="11" fill="#fff"/><circle cx="27" cy="-17" r="5" fill="#3B0F1F"/></g><path d="M' + (x - 8) + ' ' + (y + 43) + 'v13M' + (x + 8) + ' ' + (y + 43) + 'v13" stroke="#3B0F1F" stroke-width="4"/>';
      }
      var red = ['#C2183F', '#7E1230'], blue = ['#2C5FA8', '#1C3A6B'];
      function heart(x, y, k, c) { return '<path transform="translate(' + x + ' ' + y + ') scale(' + k + ')" d="M0 8C-16 -4 -10 -16 0 -8C10 -16 16 -4 0 8Z" fill="' + c + '"/>'; }
      function note(x, y, c) { return '<rect x="' + x + '" y="' + y + '" width="46" height="30" rx="6" fill="#fff" stroke="' + c + '" stroke-width="3"/><path d="M' + (x + 10) + ' ' + (y + 12) + 'h26M' + (x + 10) + ' ' + (y + 20) + 'h16" stroke="' + c + '" stroke-width="3" stroke-linecap="round"/>'; }
      var body = [
        heart(200, 38, 1.6, '#C2183F') + bird(140, 126, 1, red[0], red[1]) + bird(262, 126, -1, blue[0], blue[1]),
        note(116, 18, '#C2183F') + note(172, 38, '#C2183F') + note(226, 16, '#C2183F') + bird(150, 126, 1, red[0], red[1]) + bird(318, 126, -1, blue[0], blue[1]),
        note(188, 60, '#2C5FA8') + bird(92, 126, -1, red[0], red[1]) + bird(312, 126, -1, blue[0], blue[1]),
        '<path d="M168 62q34 -40 66 -8m0 0l-3 -17m3 17l-17 0M236 92q-28 24 -56 4m0 0l4 16m-4 -16l16 -2" fill="none" stroke="#C2183F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="9 8"/>' + bird(108, 126, 1, red[0], red[1]) + bird(306, 126, -1, blue[0], blue[1])
      ][group];
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 210" width="400" height="210"><rect width="400" height="210" fill="#F9D3DA"/><path d="M0 178Q200 190 400 178" fill="none" stroke="#3B0F1F" stroke-width="4"/>' + body + '</svg>';
    }

    function renderResult() {
      var copy = localeCopy();
      var count = counts();
      var picture = document.getElementById('result-picture');
      picture.innerHTML = birds(primary);
      picture.firstChild.setAttribute('aria-hidden', 'true');
      setText('result-type', title());
      setText('result-desc', copy.resultSummary);
      setText('result-need', i18n.t('v2.needs.' + primary));
      setText('result-look', top().slice(0, 2).map(function (group) { return i18n.t('v2.looks.' + group); }).join(' '));
      setText('result-say', i18n.t('v2.says.' + primary));
      renderCounts(count);
      renderWhen();
      renderScene(copy);
      renderPair();
      renderReplies();
    }

    function renderCounts(count) {
      var box = document.getElementById('result-counts');
      box.replaceChildren.apply(box, TYPES.map(function (_, group) {
        var item = el('li');
        var button = el('button', 'count-row');
        button.type = 'button';
        button.setAttribute('aria-expanded', String(openGroup === group));
        var bar = el('span', 'count-bar');
        bar.appendChild(el('span')).style.width = (count[group] * 10) + '%';
        button.append(el('span', 'count-name', names()[group]), el('strong', '', count[group] + ' / ' + TOTAL_SCENARIOS), bar);
        button.addEventListener('click', function () {
          openGroup = openGroup === group ? -1 : group;
          renderCounts(count);
          box.children[group].firstChild.focus({ preventScroll: true });
        });
        item.appendChild(button);
        if (openGroup === group) item.appendChild(el('p', 'count-text', i18n.t('v2.looks.' + group)));
        return item;
      }));
    }

    // Scenes with a kind message or an invitation, and scenes with a complaint, a worry or a wish for distance.
    var WARM = [2, 3, 7, 9];
    var TENSE = [0, 1, 4, 5, 6, 8];

    function renderWhen() {
      document.getElementById('result-when').replaceChildren.apply(document.getElementById('result-when'), [['warm', WARM], ['tense', TENSE]].map(function (part) {
        var count = TYPES.map(function (_, group) { return part[1].filter(function (i) { return answers[i] === group; }).length; });
        var most = Math.max.apply(null, count);
        var leading = [0, 1, 2, 3].filter(function (group) { return count[group] === most; });
        var box = el('div', 'when-part');
        box.appendChild(el('h3', '', i18n.t('v2.when.' + part[0])));
        box.appendChild(el('p', 'when-counts', [0, 1, 2, 3].filter(function (group) { return count[group]; })
          .sort(function (x, y) { return count[y] - count[x]; })
          .map(function (group) { return names()[group] + ' ' + count[group] + '/' + part[1].length; }).join(' · ')));
        // Three or more kinds in a tie say nothing about the moment, so nothing is read into it.
        (leading.length > 2 ? [i18n.t('v2.when.spread')] : leading.map(function (group) { return i18n.t('v2.when.' + part[0] + 'Looks.' + group); }))
          .forEach(function (text) { box.appendChild(el('p', '', text)); });
        return box;
      }));
    }

    function sceneNodes(i) {
      var steady = el('p', 'reply-steady');
      steady.append(el('strong', '', i18n.t('v2.steady')), document.createTextNode(line(i, 'options.a')));
      return [el('span', 'reply-context', line(i, 'context')), el('p', 'reply-them', line(i, 'partnerMsg')), el('p', 'reply-mine', line(i, 'options.' + KEYS[answers[i]]))].concat(answers[i] === 0 ? [] : [steady]);
    }

    // One of the person's own replies, from the group they chose most; the general exercise only when every reply was steady.
    function renderScene(copy) {
      var box = document.getElementById('result-advice');
      var order = TENSE.concat(WARM).filter(function (i) { return answers[i] !== 0; });
      var pick = order.filter(function (i) { return top().indexOf(answers[i]) >= 0; })[0];
      if (pick === undefined) pick = order[0];
      setText('practice-heading', pick === undefined ? copy.practiceHeading : i18n.t('v2.when.scene'));
      box.replaceChildren.apply(box, pick === undefined ? [el('p', '', copy.practice)] : [el('p', '', i18n.t('v2.when.sceneLead'))].concat(sceneNodes(pick)));
    }

    function renderPair() {
      var box = document.getElementById('pair-options');
      box.replaceChildren.apply(box, TYPES.map(function (_, group) {
        var button = el('button', 'pair-btn', names()[group]);
        button.type = 'button';
        button.setAttribute('aria-pressed', String(other === group));
        button.addEventListener('click', function () {
          other = group;
          trackEvent('attachment_reflection_pair', eventContext('direct'));
          renderPair();
          box.children[group].focus({ preventScroll: true });
        });
        return button;
      }));
      var out = document.getElementById('pair-result');
      out.replaceChildren();
      if (other < 0) return;
      out.append(el('p', 'pair-main', i18n.t('v2.pairs.' + LETTER[Math.min(primary, other)] + LETTER[Math.max(primary, other)])), el('h3', '', i18n.t('v2.theyNeed')), el('p', '', i18n.t('v2.needs.' + other)));
    }

    function renderReplies() {
      var box = document.getElementById('replies-list');
      box.replaceChildren.apply(box, answers.map(function (group, i) {
        var item = el('li');
        item.append.apply(item, sceneNodes(i));
        return item;
      }));
    }

    function scrollChat() {
      window.requestAnimationFrame(function () { chatArea.scrollTop = chatArea.scrollHeight; });
    }

    function neutralShareUrl() {
      var url = new URL('https://dopabrain.com/attachment-style/');
      url.searchParams.set('lang', i18n.currentLang || 'en');
      return url.toString();
    }

    function copyText(text, done) {
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text, done); });
      else fallbackCopy(text, done);
    }

    // The message and the address are the same for everyone; neither carries an answer.
    function sendTest() {
      var copy = localeCopy();
      var text = copy.title + ': ' + copy.description;
      function done(method) { trackEvent('attachment_reflection_share', Object.assign(eventContext('direct'), { method: method })); }
      if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
        navigator.share({ text: text, url: neutralShareUrl() }).then(function () { done('native'); }).catch(function () {});
        return;
      }
      copyText(text + ' ' + neutralShareUrl(), function () { showToast(copy.copied); done('copy'); });
    }

    function wrap(ctx, text, width) {
      var parts = /[\u3040-\u30ff\u4e00-\u9fff]/.test(text) ? Array.from(text) : text.split(/(?<= )/);
      var lines = [''];
      parts.forEach(function (part) {
        var next = lines[lines.length - 1] + part;
        if (ctx.measureText(next.trimEnd()).width > width && lines[lines.length - 1]) lines.push(part);
        else lines[lines.length - 1] = next;
      });
      return lines.map(function (l) { return l.trim(); });
    }

    async function saveCard() {
      try {
        var canvas = document.createElement('canvas');
        canvas.width = 1080; canvas.height = 1350;
        var x = canvas.getContext('2d');
        x.fillStyle = '#FBE3E7'; x.fillRect(0, 0, 1080, 1350);
        for (var i = -2; i < 30; i += 1) {
          x.fillStyle = i % 2 ? '#2C5FA8' : '#C2183F';
          [0, 1322].forEach(function (y) { x.beginPath(); x.moveTo(i * 44 + 14, y); x.lineTo(i * 44 + 38, y); x.lineTo(i * 44 + 24, y + 28); x.lineTo(i * 44, y + 28); x.fill(); });
        }
        x.fillStyle = '#fff'; x.fillRect(60, 80, 960, 1190);
        var image = new Image();
        image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(birds(primary));
        await image.decode();
        x.drawImage(image, 84, 104, 912, 479);
        x.fillStyle = '#A81236'; x.font = '700 32px system-ui, sans-serif'; x.fillText(localeCopy().title, 104, 660, 870);
        x.fillStyle = '#3B0F1F'; x.font = '800 60px "Gowun Batang", Georgia, "Noto Serif", serif';
        var y = 740;
        wrap(x, title(), 870).slice(0, 2).forEach(function (l) { x.fillText(l, 104, y); y += 72; });
        y += 16;
        counts().forEach(function (n, group) {
          x.fillStyle = '#54283A'; x.font = '600 28px system-ui, sans-serif';
          x.fillText(names()[group], 104, y, 420); x.fillText(n + ' / 10', 900, y);
          x.fillStyle = '#F2C4CB'; x.fillRect(540, y - 22, 330, 24);
          x.fillStyle = n === counts()[primary] ? '#C2183F' : '#2C5FA8'; x.fillRect(540, y - 22, 33 * n, 24);
          y += 50;
        });
        y += 22; x.fillStyle = '#54283A'; x.font = '400 32px system-ui, sans-serif';
        wrap(x, i18n.t('v2.looks.' + primary), 870).slice(0, 3).forEach(function (l) { x.fillText(l, 104, y); y += 46; });
        x.fillStyle = '#A81236'; x.font = '700 34px system-ui, sans-serif'; x.fillText('dopabrain.com/attachment-style', 104, 1236);
        var url = canvas.toDataURL('image/png');
        trackEvent('attachment_reflection_card', eventContext('direct'));
        if (!window.matchMedia('(pointer: coarse)').matches) {
          var a = document.createElement('a');
          a.href = url; a.download = 'attachment-reflection.png'; a.click();
          return;
        }
        document.getElementById('card-image').src = url;
        document.getElementById('card-image').alt = title();
        document.getElementById('card-dialog').showModal();
      } catch (error) { console.warn('card', error); }
    }

    function showToast(message) {
      var old = document.querySelector('.toast');
      if (old) old.remove();
      var toast = document.createElement('div');
      toast.className = 'toast';
      toast.textContent = message;
      document.body.appendChild(toast);
      window.requestAnimationFrame(function () { toast.classList.add('show'); });
      window.setTimeout(function () {
        toast.classList.remove('show');
        window.setTimeout(function () { toast.remove(); }, 300);
      }, 1800);
    }

    startBtn.addEventListener('click', function () { startReflection('intro_button'); });
    retakeBtn.addEventListener('click', function () {
      trackEvent('attachment_reflection_restart', eventContext('direct'));
      showScreen(startScreen);
    });
    document.getElementById('chat-back').addEventListener('click', function () { if (!isAnimating) history.back(); });
    window.addEventListener('popstate', function (event) {
      var step = event.state && event.state.step;
      if (step === 'result' && primary >= 0) { showScreen(resultScreen); return; }
      if (typeof step === 'number' && answers.length >= step) { showScreen(chatScreen); openScenario(step, false); return; }
      window.clearTimeout(openScenario.timer);
      showScreen(startScreen);
    });
    document.querySelectorAll('[data-send]').forEach(function (button) { button.addEventListener('click', sendTest); });
    document.getElementById('save-card').addEventListener('click', saveCard);
    document.getElementById('card-close').addEventListener('click', function () { document.getElementById('card-dialog').close(); });
    document.getElementById('copy-say').addEventListener('click', function () {
      copyText(document.getElementById('result-say').textContent, function () {
        showToast('✓');
        trackEvent('attachment_reflection_phrase', eventContext('direct'));
      });
    });
    document.getElementById('replies').addEventListener('toggle', function () { trackEvent('attachment_reflection_replies', eventContext('direct')); });

    function fallbackCopy(text, done) {
      var input = document.createElement('textarea');
      input.value = text;
      input.setAttribute('readonly', '');
      document.body.appendChild(input);
      input.select();
      var success = false;
      try { success = document.execCommand('copy'); } catch (error) { success = false; }
      input.remove();
      if (success) done();
    }

    // The same four tests for every result, so a click never says which result it came from.
    document.querySelectorAll('[data-next]').forEach(function (card) {
      card.addEventListener('click', function () {
        var slug = card.getAttribute('data-next');
        trackEvent('attachment_reflection_related_click', Object.assign(eventContext('direct'), { target_slug: slug, is_hero: card.classList.contains('next-main') }));
      });
    });
    aboutDetails.addEventListener('toggle', function () {
      if (aboutDetails.open) trackEvent('attachment_reflection_evidence_open', eventContext('direct'));
    });
    themeToggle.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    });
    langSelect.value = i18n.currentLang;
    langSelect.addEventListener('change', async function () {
      await i18n.setLanguage(this.value);
      applyReflectionCopy();
      if (chatScreen.classList.contains('active')) openScenario(currentScenario, false);
    });

    function updateClock() {
      var now = new Date();
      statusTime.textContent = now.getHours() + ':' + String(now.getMinutes()).padStart(2, '0');
    }

    initTheme();
    applyReflectionCopy();
    updateClock();
    window.setInterval(updateClock, 30000);
    var loader = document.getElementById('app-loader');
    if (loader) loader.classList.add('hidden');

    window.setTimeout(function () {
      if (document.visibilityState === 'visible') trackEvent('attachment_reflection_view', eventContext(launch.surface));
    }, 500);

    if (launch.shouldStart) {
      window.setTimeout(function () {
        if (autoStartConsumed || !startScreen.classList.contains('active')) return;
        autoStartConsumed = true;
        startReflection(launch.surface);
      }, 250);
    }
  } catch (error) {
    console.error('Attachment reflection init error:', error);
    var loader = document.getElementById('app-loader');
    if (loader) loader.classList.add('hidden');
  }
})();
