(() => {
  "use strict";

  const guideKeys = [
    "title", "intro", "language", "skip", "guideNav",
    "phrases", "phraseIntro", "map", "mapIntro", "mapAlt",
    "mapCaption", "fullMap", "directions", "dictionary",
  ];
  const quizKeys = [
    "title", "intro", "start", "close", "sketch", "from", "vertical", "horizontal",
    "right", "wrong", "source", "next", "review", "results", "restart",
  ];
  const directionKeys = ["north", "east", "south", "west"];
  const keyed = (keys, values) => Object.fromEntries(keys.map((key, index) => [key, values[index]]));

  // Phrase and place notes follow the display order in travel-guide.js.
  // Directions and explanations follow the four original questions in street-directions.js.
  function travel(name, guide, phraseNotes, placeNotes, quiz) {
    return {
      name,
      guide: keyed(guideKeys, guide),
      phraseNotes,
      placeNotes,
      ...(quiz && {
        quiz: {
          directionNames: keyed(directionKeys, quiz.directions),
          labels: keyed(quizKeys, quiz.labels),
          explanations: quiz.explanations,
        },
      }),
    };
  }

  window.KYOFREEZE_TRAVEL_COPY = {
    ja: travel("日本語", [
      "旅先で出会う京ことば", "京都のお店や路地で耳にすることばと、街なかの住所の読み方を、ことはと一緒に覚えましょう。",
      "言語", "ガイド本文へ", "旅のことばガイド",
      "旅で使えることば", "店先や道案内で聞こえたことばを、ローマ字と使う場面で確かめましょう。",
      "洛中地図", "京都の中心部を歩くときの目印を3つ紹介します。", "京都中心部のイラスト地図",
      "位置は目安です。", "日本語の洛中ことば地図を開く", "住所クイズ", "京ことば辞典を開く",
    ], [
      "ありがとう。食事のあとや、助けてもろたときにも。",
      "いらっしゃい。お店に入ったとき、出迎えに聞こえることがあります。",
      "冷たい飲み水。「おひやをお願いします」と頼めます。",
      "京都の家庭料理。お店では小皿に盛られた料理を指すこともあります。",
      "一緒に来た人。「おつれさんは？」と聞かれたら、連れの人のこと。",
      "いくら？ 初対面の方には「いくらですか？」のほうが丁寧です。",
      "道の突き当たり。小さな道で案内を聞くときの目印です。",
      "それでは。「ほな、また」は顔見知りとの別れのあいさつに。",
      "細い路地。通り抜けできない住宅の路地もあるので、表示を確かめましょう。",
      "お茶漬け。「ぶぶ漬けでも」の有名な話がありますが、言葉の意味は場面や相手との関係によります。",
    ], [
      "四条通の北側を東西に延びる商店街。出入口の通り名を覚えると戻りやすくなります。",
      "鴨川の西側に沿う南北の細い通り。読み方は「ぽんとちょう」です。",
      "寺町通と御池通の交差点が目印。「寺町通御池上る」は、交差点から寺町通を北へ。",
    ]),

    en: travel("English", [
      "Kyoto phrases for your trip", "Learn the words you’ll hear in shops and lanes, and read Kyoto’s addresses with Kotoha.",
      "Language", "Skip to the guide", "Travel guide",
      "Useful phrases", "Read the original Japanese and romanization, then see when you might hear or use each expression.",
      "Central Kyoto map", "Three reference points to help you get your bearings in central Kyoto.", "Illustrated map of central Kyoto",
      "This illustration shows approximate locations.", "Open the interactive map in Japanese", "Address quiz", "Open the Japanese dictionary",
    ], [
      "Thank you. Try it after a meal or when someone helps you.",
      "Welcome. You may hear it when a shopkeeper greets you at the entrance.",
      "Cold drinking water. Ask for it with Ohiya o onegai shimasu.",
      "Kyoto-style home cooking, often served in small dishes.",
      "The person with you. A host might ask whether your companion is joining you.",
      "How much? Ikura desu ka? is a more polite way to ask a stranger.",
      "The point where a street ends. Listen for it when someone gives directions.",
      "Well then. Hona, mata means “See you” when saying goodbye to someone you know.",
      "A narrow lane. Some residential lanes are dead ends or private, so check the signs.",
      "Rice with tea poured over it. There’s a well-known story about the offer, but what it means in conversation depends on context.",
    ], [
      "The market runs east to west, north of Shijō Street. Note the street name at the entrance so you can find your way back.",
      "A narrow north–south lane on the west bank of the Kamo River. Say pon-to-chō.",
      "Find the Teramachi–Oike crossing. Teramachi-dōri Oike agaru means to go north on Teramachi Street from there.",
    ]),

    es: travel("Español", [
      "Expresiones de Kioto para tu viaje", "Descubre con Kotoha las palabras que oirás en las tiendas y callejuelas y aprende a leer las direcciones de Kioto.",
      "Idioma", "Saltar a la guía", "Guía de viaje",
      "Expresiones útiles", "Lee el japonés y su transcripción en alfabeto latino. Cada expresión incluye una situación en la que puedes oírla o usarla.",
      "Mapa del centro de Kioto", "Tres puntos de referencia para orientarte en el centro.", "Mapa ilustrado del centro de Kioto",
      "La ubicación en la ilustración es aproximada.", "Abrir el mapa interactivo en japonés", "Ejercicio de direcciones", "Abrir el diccionario en japonés",
    ], [
      "Gracias. Puedes decirlo después de comer o cuando alguien te ayuda.",
      "Bienvenido. Quizá te saluden así al entrar en una tienda.",
      "Agua fría para beber. Para pedirla, di Ohiya o onegai shimasu.",
      "Cocina casera de Kioto, que a menudo se sirve en platos pequeños.",
      "La persona que te acompaña. En un restaurante pueden preguntarte si viene contigo.",
      "¿Cuánto cuesta? Ikura desu ka? es una forma más cortés de preguntar.",
      "El final de una calle. Es una indicación que puedes oír al preguntar por el camino.",
      "Bueno, pues… Hona, mata equivale a «Hasta luego» entre conocidos.",
      "Callejón estrecho. Algunos son privados o no tienen salida; fíjate en los carteles.",
      "Arroz con té por encima. Hay una anécdota famosa sobre ofrecerlo; el sentido de la invitación depende del contexto.",
    ], [
      "El mercado va de este a oeste al norte de la calle Shijō. Fíjate en el nombre de la calle por la que entras.",
      "Callejón estrecho de norte a sur en la orilla oeste del río Kamo. Se pronuncia pon-to-chō.",
      "Busca el cruce de Teramachi con Oike. Teramachi-dōri Oike agaru indica que debes ir hacia el norte por Teramachi desde ese cruce.",
    ], {
      directions: ["Norte", "Este", "Sur", "Oeste"],
      labels: [
        "Cómo leer las direcciones de Kioto", "Lee cuatro direcciones reales y elige por dónde seguir desde el cruce.",
        "Empezar", "Cerrar el ejercicio", "Esquema del cruce con el norte arriba", "Salida", "Norte–sur", "Este–oeste",
        "¡Correcto!", "Fíjate en la dirección", "Fuente de la dirección (nueva pestaña)",
        "Siguiente dirección", "Ver el repaso", "Repaso de las direcciones", "Volver a practicar",
      ],
      explanations: [
        "Agaru significa ir al norte. Desde el cruce de Teramachi con Oike, sube por Teramachi hacia el norte. Es parte de la dirección del Ayuntamiento de Kioto.",
        "Higashi-iru significa ir al este. Desde el cruce de Shijō con Karasuma, avanza por Shijō hacia el este.",
        "Sagaru significa ir al sur. Desde el cruce de Karasuma con Oike, toma Karasuma hacia el sur. Esta indicación aparece en una dirección de Toraya-chō.",
        "Nishi-iru significa ir al oeste. Desde Sanjō con Karasuma, sigue Sanjō hacia el oeste. Al lado sur hay una estela que marca el lugar de un antiguo palacio.",
      ],
    }),

    fr: travel("Français", [
      "Des mots de Kyoto pour votre voyage", "Avec Kotoha, découvrez les mots que vous entendrez dans les boutiques et les ruelles et apprenez à lire une adresse de Kyoto.",
      "Langue", "Aller au guide", "Guide de voyage",
      "Expressions utiles", "Retrouvez les mots en japonais, leur transcription en alphabet latin et les situations où vous pouvez les entendre ou les employer.",
      "Plan du centre de Kyoto", "Trois repères pour vous orienter dans le centre.", "Plan illustré du centre de Kyoto",
      "L’emplacement indiqué est approximatif.", "Ouvrir le plan interactif en japonais", "Quiz sur les adresses", "Ouvrir le dictionnaire en japonais",
    ], [
      "Merci. Vous pouvez le dire après un repas ou pour remercier quelqu’un de son aide.",
      "Bienvenue. Vous pouvez entendre ce mot en entrant dans une boutique.",
      "De l’eau fraîche. Pour en demander, dites Ohiya o onegai shimasu.",
      "Cuisine familiale de Kyoto, souvent servie en petites portions.",
      "La personne qui vous accompagne. Au restaurant, on peut vous demander si elle vous rejoint.",
      "Combien ça coûte ? Ikura desu ka? est une façon plus polie de poser la question.",
      "Le bout de la rue. Un repère utile quand on vous indique votre chemin.",
      "Eh bien, alors… Hona, mata veut dire « À plus tard » quand on se quitte entre connaissances.",
      "Une ruelle étroite. Certaines ruelles sont privées ou sans issue ; regardez les panneaux.",
      "Du riz arrosé de thé. Une anecdote célèbre raconte ce que l’offre peut sous-entendre ; le sens dépend de la situation.",
    ], [
      "Le marché s’étend d’est en ouest au nord de la rue Shijō. Retenez le nom de la rue par laquelle vous entrez.",
      "Une ruelle étroite orientée nord–sud sur la rive ouest de la rivière Kamo. Prononcez pon-to-chō.",
      "Repérez le carrefour Teramachi–Oike. Teramachi-dōri Oike agaru indique d’aller vers le nord sur la rue Teramachi depuis ce carrefour.",
    ], {
      directions: ["Nord", "Est", "Sud", "Ouest"],
      labels: [
        "Lire les adresses de Kyoto", "Lisez quatre adresses réelles et choisissez la direction à prendre depuis le carrefour.",
        "Commencer", "Fermer l’exercice", "Schéma du carrefour, le nord en haut", "Départ", "Nord–sud", "Est–ouest",
        "C’est dans cette direction", "Vérifiez la direction", "Source de l’adresse (nouvel onglet)",
        "Adresse suivante", "Voir le récapitulatif", "Récapitulatif des directions", "Recommencer",
      ],
      explanations: [
        "Agaru signifie aller vers le nord. Au carrefour Teramachi–Oike, suivez la rue Teramachi vers le nord. C’est une partie de l’adresse de la mairie de Kyoto.",
        "Higashi-iru signifie aller vers l’est. Depuis le carrefour Shijō–Karasuma, suivez la rue Shijō vers l’est.",
        "Sagaru signifie aller vers le sud. Au carrefour Karasuma–Oike, suivez la rue Karasuma vers le sud. Cette indication figure dans une adresse de Toraya-chō.",
        "Nishi-iru signifie aller vers l’ouest. Depuis Sanjō–Karasuma, suivez la rue Sanjō vers l’ouest. Une borne en pierre du côté sud signale le site d’un ancien palais.",
      ],
    }),

    de: travel("Deutsch", [
      "Wörter für deine Kyoto-Reise", "Entdecke mit Kotoha, was du in Kyotos Läden und Gassen hörst und wie man die Adressen der Stadt liest.",
      "Sprache", "Zum Reiseführer springen", "Reiseführer",
      "Nützliche Ausdrücke", "Lies die japanischen Wörter in Originalschrift und Umschrift. Jedes Beispiel zeigt dir, wann du es hören oder verwenden kannst.",
      "Karte von Kyotos Innenstadt", "Drei Orientierungspunkte für einen Spaziergang durch die Innenstadt.", "Illustrierte Karte von Kyotos Innenstadt",
      "Die dargestellten Standorte sind ungefähre Angaben.", "Interaktive Karte auf Japanisch öffnen", "Adressquiz", "Das japanische Wörterbuch öffnen",
    ], [
      "Danke. Das kannst du nach dem Essen sagen oder wenn dir jemand geholfen hat.",
      "Willkommen. So kannst du beim Betreten eines Geschäfts begrüßt werden.",
      "Kaltes Trinkwasser. Mit Ohiya o onegai shimasu kannst du darum bitten.",
      "Hausmannskost aus Kyoto, oft in kleinen Portionen serviert.",
      "Deine Begleitung. Im Restaurant kann man dich fragen, ob diese Person noch dazukommt.",
      "Wie viel kostet das? Ikura desu ka? ist die höflichere Frage.",
      "Das Ende einer Straße. Darauf solltest du bei einer Wegbeschreibung achten.",
      "Also dann. Hona, mata heißt unter Bekannten so viel wie „Bis bald“.",
      "Eine schmale Gasse. Manche sind privat oder enden als Sackgasse. Achte auf die Schilder.",
      "Reis, der mit Tee übergossen wird. Um das Angebot rankt sich eine bekannte Anekdote. Was es im Gespräch bedeutet, hängt von der Situation ab.",
    ], [
      "Die Marktstraße verläuft nördlich der Shijō-Straße von Ost nach West. Merke dir den Straßennamen am Eingang.",
      "Eine enge Gasse am Westufer des Kamo, die von Norden nach Süden verläuft. Sprich den Namen pon-to-chō aus.",
      "Suche die Kreuzung Teramachi–Oike. Teramachi-dōri Oike agaru weist dich von dort auf der Teramachi-Straße nach Norden.",
    ], {
      directions: ["Norden", "Osten", "Süden", "Westen"],
      labels: [
        "Adressen in Kyoto lesen", "Lies vier echte Adressen und wähle die Richtung, in die du von der Kreuzung gehen musst.",
        "Übung starten", "Übung schließen", "Skizze der Kreuzung mit Norden oben", "Start", "Nord–Süd", "Ost–West",
        "Die Richtung stimmt", "Prüfe die Richtung", "Quelle der Adresse (neuer Tab)",
        "Nächste Adresse", "Zur Übersicht", "Richtungen im Überblick", "Noch einmal üben",
      ],
      explanations: [
        "Agaru bedeutet nach Norden. Folge an der Kreuzung Teramachi–Oike der Teramachi-Straße nach Norden. So lautet ein Teil der Adresse des Rathauses von Kyoto.",
        "Higashi-iru bedeutet nach Osten. Folge ab der Kreuzung Shijō–Karasuma der Shijō-Straße nach Osten.",
        "Sagaru bedeutet nach Süden. Folge an der Kreuzung Karasuma–Oike der Karasuma-Straße nach Süden. Diese Angabe kommt in einer Adresse in Toraya-chō vor.",
        "Nishi-iru bedeutet nach Westen. Folge ab Sanjō–Karasuma der Sanjō-Straße nach Westen. An der Südseite erinnert ein Stein an einen ehemaligen Palast.",
      ],
    }),

    "zh-Hant": travel("繁體中文", [
      "京都旅遊用語", "跟著言葉認識在京都店家與巷弄裡會聽見的詞語，練習看懂當地地址。",
      "語言", "跳至指南", "旅遊指南",
      "實用用語", "看日文原詞、羅馬拼音和使用情境，逛街吃飯時就更容易聽懂。",
      "京都市中心地圖", "用這三個地標在京都市中心辨認方向。", "京都市中心插畫地圖",
      "插畫中的位置僅供參考。", "開啟日文互動地圖", "京都地址小測驗", "開啟日文辭典",
    ], [
      "謝謝。用餐後或受到幫助時都可以說。",
      "歡迎光臨。踏進店門時，可能會聽到這句招呼。",
      "冰涼的飲用水。想點水，可以說 Ohiya o onegai shimasu。",
      "京都家常菜。在餐廳常以小碟盛裝。",
      "同行的人。店員可能會問你的同伴是否也會來。",
      "多少錢？向不熟悉的人問價時，可以用更客氣的 Ikura desu ka?",
      "路的盡頭。聽人指路時，留意這個詞。",
      "那就先這樣。熟人道別時說 Hona, mata，就是「下次見」。",
      "狹窄的巷弄。有些是私有通道或走不通，請先看看標示。",
      "茶泡飯。京都有一則關於邀人吃茶泡飯的趣聞，實際意思要看語境與彼此的關係。",
    ], [
      "市場位於四條通北側，沿東西方向延伸。記下入口的街名，回程比較好找。",
      "沿著鴨川西岸南北延伸的窄巷，讀音是 pon-to-chō。",
      "先找寺町通與御池通的交叉口。看到 Teramachi-dōri Oike agaru，就沿著寺町通往北走。",
    ], {
      directions: ["北", "東", "南", "西"],
      labels: [
        "看懂京都的地址", "讀四個真實地址，選出要從路口往哪個方向走。",
        "開始練習", "關閉練習", "上方為北的路口示意圖", "起點", "南北向", "東西向",
        "方向正確", "再確認方向", "地址來源（新分頁）", "下一個地址", "看複習摘要", "方向複習", "再練一次",
      ],
      explanations: [
        "Agaru 代表往北。從寺町通與御池通的路口，沿寺町通向北走。這是京都市役所地址的一部分。",
        "Higashi-iru 代表往東。從四條通與烏丸通的路口，沿四條通向東走。",
        "Sagaru 代表往南。從烏丸通與御池通的路口，沿烏丸通向南走。虎屋町的地址也會用到這個寫法。",
        "Nishi-iru 代表往西。從三條通與烏丸通的路口，沿三條通向西走。路的南側有一座標示昔日御所遺址的石碑。",
      ],
    }),

    "zh-Hans": travel("简体中文", [
      "京都旅行常用语", "和言叶一起认识在京都店铺和小巷里会听到的词语，学会看懂当地地址。",
      "语言", "跳到指南正文", "旅行指南",
      "实用用语", "看看日文原词、罗马字读音和使用场景，下次听到时就更容易理解。",
      "京都市中心地图", "用这三个地标在京都市中心辨认方向。", "京都市中心插画地图",
      "插画中的位置仅供参考。", "打开日文互动地图", "京都地址小测验", "打开日文词典",
    ], [
      "谢谢。吃完饭或受到帮助时都可以说。",
      "欢迎光临。走进店铺时，店员可能会这样打招呼。",
      "凉的饮用水。想要一杯水，可以说 Ohiya o onegai shimasu。",
      "京都家常菜，在餐厅里常用小碟盛装。",
      "同行的人。餐厅店员可能会问你的同伴是否也要来。",
      "多少钱？向不熟悉的人问价时，可以用更客气的 Ikura desu ka?",
      "路的尽头。听人指路时留意这个词。",
      "那就先这样。熟人道别时说 Hona, mata，意思是“下次见”。",
      "狭窄的小巷。有些是私人通道或走不通，先看看标识。",
      "茶泡饭。京都有个关于请客人吃茶泡饭的趣谈，实际意思要看场合和彼此的关系。",
    ], [
      "市场在四条通北侧，沿东西方向延伸。记一下入口的街名，回程更容易找到。",
      "沿鸭川西岸南北延伸的窄巷，读作 pon-to-chō。",
      "先找到寺町通和御池通的交叉口。Teramachi-dōri Oike agaru 指从这里沿寺町通向北走。",
    ], {
      directions: ["北", "东", "南", "西"],
      labels: [
        "读懂京都地址", "读四个真实地址，选出从路口出发的方向。",
        "开始练习", "关闭练习", "上北下南的路口示意图", "起点", "南北向", "东西向",
        "方向正确", "再确认一下方向", "地址来源（新标签页）", "下一个地址", "查看复习摘要", "方向复习", "再练一次",
      ],
      explanations: [
        "Agaru 表示往北。从寺町通与御池通的交叉口，沿寺町通往北走。这是京都市政府地址的一部分。",
        "Higashi-iru 表示往东。从四条通与乌丸通的路口，沿四条通往东走。",
        "Sagaru 表示往南。从乌丸通与御池通的路口，沿乌丸通向南走。虎屋町的地址里也有这种写法。",
        "Nishi-iru 表示往西。从三条通与乌丸通的路口，沿三条通向西走。路南侧有一座标示旧宫址的石碑。",
      ],
    }),

    ko: travel("한국어", [
      "교토 여행에서 만나는 말", "코토하와 함께 교토의 가게와 골목에서 들리는 말을 익히고, 교토 주소 읽는 법도 배워 보세요.",
      "언어", "가이드 본문으로 이동", "여행 가이드",
      "여행에 유용한 표현", "일본어 원문과 로마자 표기를 읽고, 어떤 상황에서 듣거나 쓸 수 있는지 살펴보세요.",
      "교토 중심부 지도", "교토 중심부를 걸을 때 방향을 잡기 좋은 세 곳을 소개합니다.", "교토 중심부 그림 지도",
      "그림 속 위치는 실제와 조금 다를 수 있습니다.", "일본어로 된 지도 열기", "주소 퀴즈", "일본어 사전 열기",
    ], [
      "고맙습니다. 맛있게 먹은 뒤나 도움을 받았을 때 쓸 수 있어요.",
      "어서 오세요. 가게에 들어설 때 들을 수 있는 인사예요.",
      "차가운 마실 물. 물을 부탁할 때는 Ohiya o onegai shimasu라고 해 보세요.",
      "교토의 가정식. 식당에서는 작은 접시에 담아 내는 경우가 많아요.",
      "함께 온 사람. 식당에서 일행이 더 오는지 물을 때 들을 수 있어요.",
      "얼마예요? 처음 만난 사람에게는 Ikura desu ka?가 더 공손해요.",
      "길의 끝. 길을 물어볼 때 이 말을 들으면 골목이 끝나는 곳을 찾으세요.",
      "그럼 이만. 아는 사람과 헤어질 때 Hona, mata라고 하면 ‘또 봐요’라는 뜻이에요.",
      "좁은 골목. 사유지이거나 막다른 곳도 있으니 표지판을 먼저 확인하세요.",
      "밥에 차를 부어 먹는 음식. 권하는 말에 관한 유명한 이야기가 있지만, 실제 뜻은 상황과 관계에 따라 달라요.",
    ], [
      "시조도리 북쪽에서 동서로 이어지는 시장이에요. 들어갈 때 입구의 길 이름을 기억해 두면 돌아오기 쉬워요.",
      "가모강 서쪽을 따라 남북으로 길게 이어진 좁은 길이에요. pon-to-chō라고 읽어요.",
      "데라마치도리와 오이케도리가 만나는 교차로를 찾아보세요. Teramachi-dōri Oike agaru는 그곳에서 데라마치도리를 따라 북쪽으로 가라는 뜻이에요.",
    ], {
      directions: ["북쪽", "동쪽", "남쪽", "서쪽"],
      labels: [
        "교토 주소 읽기", "실제 주소 네 개를 읽고 교차로에서 어느 쪽으로 가야 할지 골라 보세요.",
        "연습 시작", "연습 닫기", "북쪽을 위에 놓은 교차로 그림", "출발", "남북 방향", "동서 방향",
        "맞는 방향이에요", "방향을 확인해 보세요", "주소 출처 (새 탭)", "다음 주소", "복습 보기", "방향 복습", "다시 연습하기",
      ],
      explanations: [
        "Agaru는 북쪽을 뜻해요. 데라마치와 오이케가 만나는 곳에서 데라마치도리를 따라 북쪽으로 가세요. 교토시청 주소에 쓰이는 표현이에요.",
        "Higashi-iru는 동쪽을 뜻해요. 시조와 가라스마가 만나는 곳에서 시조도리를 따라 동쪽으로 가세요.",
        "Sagaru는 남쪽을 뜻해요. 가라스마와 오이케가 만나는 곳에서 가라스마도리를 따라 남쪽으로 가세요. 도라야초의 주소에서도 볼 수 있어요.",
        "Nishi-iru는 서쪽을 뜻해요. 산조와 가라스마가 만나는 곳에서 산조도리를 따라 서쪽으로 가세요. 길 남쪽에 옛 궁터를 알리는 돌 표지가 있어요.",
      ],
    }),

    it: travel("Italiano", [
      "Parole di Kyoto per il tuo viaggio", "Scopri con Kotoha le parole che sentirai nei negozi e nei vicoli e impara a leggere gli indirizzi di Kyoto.",
      "Lingua", "Vai alla guida", "Guida di viaggio",
      "Espressioni utili", "Leggi l’originale giapponese e la trascrizione in caratteri latini, poi scopri in quali situazioni si usa.",
      "Mappa del centro di Kyoto", "Tre punti di riferimento per orientarti in centro.", "Mappa illustrata del centro di Kyoto",
      "La posizione sulla mappa è indicativa.", "Apri la mappa interattiva in giapponese", "Quiz sugli indirizzi", "Apri il dizionario in giapponese",
    ], [
      "Grazie. Puoi dirlo dopo un pasto o quando qualcuno ti dà una mano.",
      "Benvenuto. Potresti sentirlo quando entri in un negozio.",
      "Acqua fresca da bere. Per chiederla, di’ Ohiya o onegai shimasu.",
      "Cucina casalinga di Kyoto, spesso servita in piccoli piatti.",
      "La persona che ti accompagna. Al ristorante potrebbero chiederti se si unirà a te.",
      "Quanto costa? Ikura desu ka? è un modo più cortese per chiederlo.",
      "Il punto in cui finisce una strada. È un riferimento utile quando chiedi indicazioni.",
      "Bene, allora… Hona, mata significa «Ci vediamo» tra persone che si conoscono.",
      "Un vicolo stretto. Alcuni sono privati o senza uscita: fai attenzione ai cartelli.",
      "Riso bagnato con tè. Un aneddoto famoso riguarda l’offerta di questo piatto, ma il senso dell’invito dipende dalla situazione.",
    ], [
      "Il mercato corre da est a ovest a nord di via Shijō. Ricorda il nome della via da cui entri.",
      "Un vicolo stretto da nord a sud sulla riva occidentale del fiume Kamo. Si pronuncia pon-to-chō.",
      "Cerca l’incrocio fra Teramachi e Oike. Teramachi-dōri Oike agaru indica di seguire Teramachi verso nord a partire da lì.",
    ], {
      directions: ["Nord", "Est", "Sud", "Ovest"],
      labels: [
        "Leggere gli indirizzi di Kyoto", "Leggi quattro indirizzi reali e scegli dove andare partendo dall’incrocio.",
        "Inizia", "Chiudi l’esercizio", "Schema dell’incrocio con il nord in alto", "Partenza", "Nord–sud", "Est–ovest",
        "Direzione giusta", "Controlla la direzione", "Fonte dell’indirizzo (nuova scheda)",
        "Prossimo indirizzo", "Vedi il riepilogo", "Riepilogo delle direzioni", "Riprova",
      ],
      explanations: [
        "Agaru significa andare a nord. Dall’incrocio tra Teramachi e Oike, segui Teramachi verso nord. È parte dell’indirizzo del municipio di Kyoto.",
        "Higashi-iru significa andare a est. Dall’incrocio tra Shijō e Karasuma, prosegui verso est su Shijō.",
        "Sagaru significa andare a sud. Dall’incrocio tra Karasuma e Oike, segui Karasuma verso sud. Si trova anche in un indirizzo di Toraya-chō.",
        "Nishi-iru significa andare a ovest. Dall’incrocio tra Sanjō e Karasuma, segui Sanjō verso ovest. Sul lato sud c’è una pietra che indica il sito di un antico palazzo.",
      ],
    }),

    "pt-BR": travel("Português (Brasil)", [
      "Expressões de Quioto para a sua viagem", "Com a Kotoha, conheça as palavras que você vai ouvir nas lojas e ruelas e aprenda a ler os endereços de Quioto.",
      "Idioma", "Pular para o guia", "Guia de viagem",
      "Expressões úteis", "Veja o japonês original, a romanização e as situações em que você pode ouvir ou usar cada expressão.",
      "Mapa do centro de Quioto", "Três pontos de referência para se orientar no centro.", "Mapa ilustrado do centro de Quioto",
      "Os locais na ilustração são aproximados.", "Abrir o mapa interativo em japonês", "Quiz de endereços", "Abrir o dicionário em japonês",
    ], [
      "Obrigado ou obrigada. Use depois de uma refeição ou quando alguém ajudar você.",
      "Boas-vindas. Você pode ouvir essa saudação ao entrar em uma loja.",
      "Água fria para beber. Para pedir, diga Ohiya o onegai shimasu.",
      "Comida caseira de Quioto, geralmente servida em pequenas porções.",
      "A pessoa que está com você. Num restaurante, podem perguntar se ela também vem.",
      "Quanto custa? Ikura desu ka? é uma maneira mais educada de fazer a pergunta.",
      "O ponto onde a rua termina. Pode aparecer quando alguém explica o caminho.",
      "Então, até mais. Hona, mata é uma despedida entre conhecidos.",
      "Viela estreita. Algumas são particulares ou sem saída. Preste atenção às placas.",
      "Arroz com chá por cima. Há uma história famosa sobre oferecer esse prato, mas o sentido depende da situação.",
    ], [
      "O mercado vai de leste a oeste, ao norte da rua Shijō. Guarde o nome da rua por onde entrou.",
      "Uma viela de norte a sul na margem oeste do rio Kamo. Pronuncia-se pon-to-chō.",
      "Procure o cruzamento de Teramachi com Oike. Teramachi-dōri Oike agaru quer dizer seguir pela rua Teramachi rumo ao norte a partir dali.",
    ], {
      directions: ["Norte", "Leste", "Sul", "Oeste"],
      labels: [
        "Leia endereços de Quioto", "Leia quatro endereços reais e escolha para onde seguir a partir do cruzamento.",
        "Começar", "Fechar exercício", "Diagrama do cruzamento com o norte no topo", "Saída", "Norte–sul", "Leste–oeste",
        "Direção certa", "Confira a direção", "Fonte do endereço (nova aba)",
        "Próximo endereço", "Ver resumo", "Resumo das direções", "Praticar de novo",
      ],
      explanations: [
        "Agaru indica o norte. No cruzamento de Teramachi com Oike, siga pela rua Teramachi rumo ao norte. É parte do endereço da prefeitura de Quioto.",
        "Higashi-iru indica o leste. No cruzamento de Shijō com Karasuma, siga pela rua Shijō rumo ao leste.",
        "Sagaru indica o sul. No cruzamento de Karasuma com Oike, siga pela rua Karasuma rumo ao sul. A expressão aparece num endereço de Toraya-chō.",
        "Nishi-iru indica o oeste. No cruzamento de Sanjō com Karasuma, siga pela rua Sanjō rumo ao oeste. No lado sul, uma pedra marca o local de um antigo palácio.",
      ],
    }),

    th: travel("ไทย", [
      "คำที่ได้ยินเมื่อเที่ยวเกียวโต", "ไปกับโคโตฮะเพื่อรู้จักคำที่ได้ยินตามร้านค้าและตรอกเล็ก ๆ แล้วลองอ่านที่อยู่ในเกียวโต",
      "ภาษา", "ข้ามไปยังเนื้อหาคู่มือ", "คู่มือเที่ยวเกียวโต",
      "คำและสำนวนที่ใช้ได้จริง", "ดูคำภาษาญี่ปุ่น คำอ่านอักษรโรมัน และสถานการณ์ที่อาจได้ยินหรือใช้แต่ละคำ",
      "แผนที่ใจกลางเกียวโต", "จุดสังเกตสามแห่งสำหรับเดินเที่ยวใจกลางเมือง", "แผนที่ภาพวาดใจกลางเกียวโต",
      "ตำแหน่งในภาพเป็นเพียงจุดอ้างอิงโดยประมาณ", "เปิดแผนที่แบบโต้ตอบภาษาญี่ปุ่น", "แบบทดสอบอ่านที่อยู่", "เปิดพจนานุกรมภาษาญี่ปุ่น",
    ], [
      "ขอบคุณ ใช้พูดหลังรับประทานอาหารหรือเมื่อมีคนช่วยเหลือ",
      "ยินดีต้อนรับ อาจได้ยินจากเจ้าของร้านเมื่อเดินเข้าไป",
      "น้ำดื่มเย็น เวลาขอน้ำลองพูดว่า Ohiya o onegai shimasu",
      "อาหารบ้าน ๆ แบบเกียวโต มักเสิร์ฟในจานเล็ก ๆ",
      "คนที่มาด้วยกัน พนักงานร้านอาหารอาจถามว่าเพื่อนร่วมทางจะตามมาหรือไม่",
      "ราคาเท่าไร ถ้าถามคนที่ไม่คุ้นเคย ใช้ Ikura desu ka? จะสุภาพกว่า",
      "สุดทาง เป็นคำบอกจุดสังเกตเวลาถามทาง",
      "ถ้าอย่างนั้น… Hona, mata แปลว่าไว้เจอกัน ใช้ลาคนที่รู้จัก",
      "ตรอกแคบ บางตรอกเป็นทางส่วนบุคคลหรือทางตัน ควรดูป้ายก่อนเข้า",
      "ข้าวราดชา เกียวโตมีเรื่องเล่าเกี่ยวกับการชวนกินเมนูนี้ แต่ความหมายของคำชวนขึ้นอยู่กับสถานการณ์และความสัมพันธ์",
    ], [
      "ตลาดทอดแนวตะวันออก–ตะวันตก อยู่ทางเหนือของถนนชิโจ จำชื่อถนนตรงทางเข้าไว้เผื่อเดินย้อนกลับ",
      "ตรอกแคบทอดตัวแนวเหนือ–ใต้ทางฝั่งตะวันตกของแม่น้ำคาโมะ อ่านว่า pon-to-chō",
      "มองหาสี่แยกเทรามาจิกับโออิเคะ Teramachi-dōri Oike agaru หมายถึงให้ออกเดินทางไปทางเหนือตามถนนเทรามาจิ",
    ], {
      directions: ["เหนือ", "ตะวันออก", "ใต้", "ตะวันตก"],
      labels: [
        "อ่านที่อยู่ในเกียวโต", "อ่านที่อยู่จริงสี่แห่ง แล้วเลือกทิศที่จะไปจากสี่แยก",
        "เริ่มฝึก", "ปิดแบบฝึก", "ภาพสี่แยกโดยทิศเหนืออยู่ด้านบน", "จุดเริ่ม", "เหนือ–ใต้", "ตะวันออก–ตะวันตก",
        "ถูกทิศแล้ว", "ลองดูทิศอีกครั้ง", "แหล่งอ้างอิงที่อยู่ (แท็บใหม่)",
        "ที่อยู่ถัดไป", "ดูสรุป", "สรุปทิศทาง", "ฝึกอีกครั้ง",
      ],
      explanations: [
        "Agaru หมายถึงไปทางเหนือ จากสี่แยกเทรามาจิกับโออิเคะ ให้ไปทางเหนือตามถนนเทรามาจิ คำนี้อยู่ในที่อยู่ของศาลาว่าการนครเกียวโต",
        "Higashi-iru หมายถึงไปทางตะวันออก จากสี่แยกชิโจกับคาราสุมะ ให้ไปทางตะวันออกตามถนนชิโจ",
        "Sagaru หมายถึงไปทางใต้ จากสี่แยกคาราสุมะกับโออิเคะ ให้ไปทางใต้ตามถนนคาราสุมะ พบคำนี้ในที่อยู่แถวโทระยะโจ",
        "Nishi-iru หมายถึงไปทางตะวันตก จากสี่แยกซันโจกับคาราสุมะ ให้ไปทางตะวันตกตามถนนซันโจ ทางฝั่งใต้มีหลักหินบอกตำแหน่งพระราชวังเก่า",
      ],
    }),

    id: travel("Bahasa Indonesia", [
      "Ungkapan untuk jalan-jalan di Kyoto", "Bersama Kotoha, kenali kata-kata yang terdengar di toko dan gang, lalu pelajari cara membaca alamat di Kyoto.",
      "Bahasa", "Langsung ke panduan", "Panduan perjalanan",
      "Ungkapan yang berguna", "Baca tulisan Jepang dan ejaan Latinnya, lalu cek kapan ungkapan itu biasa terdengar atau dipakai.",
      "Peta pusat Kyoto", "Tiga patokan untuk mencari arah di pusat Kyoto.", "Peta bergambar pusat Kyoto",
      "Lokasi pada ilustrasi ini hanya perkiraan.", "Buka peta interaktif dalam bahasa Jepang", "Kuis membaca alamat", "Buka kamus dalam bahasa Jepang",
    ], [
      "Terima kasih. Coba ucapkan setelah makan atau saat seseorang membantu Anda.",
      "Selamat datang. Anda mungkin mendengarnya saat masuk ke toko.",
      "Air minum dingin. Untuk memintanya, ucapkan Ohiya o onegai shimasu.",
      "Masakan rumahan khas Kyoto, sering disajikan dalam piring kecil.",
      "Orang yang datang bersama Anda. Di restoran, pelayan mungkin bertanya apakah teman Anda akan menyusul.",
      "Berapa harganya? Ikura desu ka? lebih sopan saat bertanya kepada orang yang belum dikenal.",
      "Ujung jalan. Perhatikan kata ini saat mendengarkan petunjuk arah.",
      "Kalau begitu. Hona, mata berarti ‘sampai jumpa’ saat berpamitan kepada kenalan.",
      "Gang sempit. Ada yang merupakan jalan pribadi atau buntu, jadi lihat papan petunjuk.",
      "Nasi yang disiram teh. Ada cerita terkenal tentang tawaran hidangan ini, tetapi maknanya bergantung pada situasi.",
    ], [
      "Pasar ini membentang dari timur ke barat di utara Jalan Shijō. Ingat nama jalan di pintu masuk agar mudah kembali.",
      "Gang sempit dari utara ke selatan di tepi barat Sungai Kamo. Namanya dibaca pon-to-chō.",
      "Cari persimpangan Teramachi dan Oike. Teramachi-dōri Oike agaru berarti lanjut ke utara di Jalan Teramachi dari persimpangan itu.",
    ], {
      directions: ["Utara", "Timur", "Selatan", "Barat"],
      labels: [
        "Membaca alamat di Kyoto", "Baca empat alamat asli, lalu pilih arah dari persimpangan.",
        "Mulai latihan", "Tutup latihan", "Denah persimpangan dengan utara di atas", "Mulai", "Utara–selatan", "Timur–barat",
        "Arahnya benar", "Periksa kembali arahnya", "Sumber alamat (tab baru)",
        "Alamat berikutnya", "Lihat ringkasan", "Ringkasan arah", "Latihan lagi",
      ],
      explanations: [
        "Agaru berarti ke utara. Dari persimpangan Teramachi dan Oike, ikuti Jalan Teramachi ke utara. Ini bagian dari alamat Balai Kota Kyoto.",
        "Higashi-iru berarti ke timur. Dari persimpangan Shijō dan Karasuma, ikuti Jalan Shijō ke timur.",
        "Sagaru berarti ke selatan. Dari persimpangan Karasuma dan Oike, ikuti Jalan Karasuma ke selatan. Istilah ini juga muncul pada alamat di Toraya-chō.",
        "Nishi-iru berarti ke barat. Dari persimpangan Sanjō dan Karasuma, ikuti Jalan Sanjō ke barat. Di sisi selatan ada penanda batu bekas istana.",
      ],
    }),

    vi: travel("Tiếng Việt", [
      "Từ ngữ dành cho chuyến đi Kyoto", "Cùng Kotoha tìm hiểu những từ bạn có thể nghe trong các cửa hàng và ngõ nhỏ, rồi tập đọc địa chỉ Kyoto.",
      "Ngôn ngữ", "Đến phần hướng dẫn", "Hướng dẫn du lịch",
      "Cách nói hữu ích", "Xem chữ Nhật, cách ghi bằng chữ Latinh và tình huống bạn có thể nghe hoặc dùng từng cách nói.",
      "Bản đồ trung tâm Kyoto", "Ba địa điểm làm mốc để định hướng ở trung tâm Kyoto.", "Bản đồ minh họa trung tâm Kyoto",
      "Vị trí trên hình chỉ mang tính tham khảo.", "Mở bản đồ tương tác bằng tiếng Nhật", "Câu đố đọc địa chỉ", "Mở từ điển bằng tiếng Nhật",
    ], [
      "Cảm ơn. Bạn có thể nói sau bữa ăn hoặc khi được ai đó giúp đỡ.",
      "Xin chào, mời vào. Đây là lời chào bạn có thể nghe khi bước vào một cửa hàng.",
      "Nước uống lạnh. Khi muốn xin nước, hãy nói Ohiya o onegai shimasu.",
      "Món ăn gia đình kiểu Kyoto, thường được dọn trong những đĩa nhỏ.",
      "Người đi cùng. Nhân viên nhà hàng có thể hỏi người đi cùng bạn có đến không.",
      "Bao nhiêu tiền? Ikura desu ka? là cách hỏi lịch sự hơn khi nói với người lạ.",
      "Cuối đường. Hãy để ý từ này khi nghe chỉ đường.",
      "Vậy nhé. Khi chào tạm biệt người quen, Hona, mata có nghĩa là ‘Hẹn gặp lại’.",
      "Ngõ hẹp. Một số là lối đi riêng hoặc ngõ cụt, nên hãy xem biển báo trước.",
      "Cơm chan trà. Kyoto có một giai thoại nổi tiếng về lời mời ăn món này, nhưng ý nghĩa tùy vào hoàn cảnh và mối quan hệ.",
    ], [
      "Chợ kéo dài theo hướng đông–tây, ở phía bắc phố Shijō. Hãy nhớ tên đường ở lối vào để dễ quay lại.",
      "Ngõ hẹp chạy theo hướng bắc–nam bên bờ tây sông Kamo. Tên đọc là pon-to-chō.",
      "Tìm giao lộ Teramachi và Oike. Teramachi-dōri Oike agaru nghĩa là từ đó đi về phía bắc trên phố Teramachi.",
    ], {
      directions: ["Bắc", "Đông", "Nam", "Tây"],
      labels: [
        "Đọc địa chỉ Kyoto", "Đọc bốn địa chỉ có thật và chọn hướng đi từ giao lộ.",
        "Bắt đầu", "Đóng bài tập", "Sơ đồ giao lộ, phía bắc nằm trên", "Xuất phát", "Bắc–nam", "Đông–tây",
        "Đúng hướng", "Kiểm tra lại hướng", "Nguồn địa chỉ (thẻ mới)", "Địa chỉ tiếp theo", "Xem phần ôn tập", "Ôn tập hướng đi", "Luyện tập lại",
      ],
      explanations: [
        "Agaru nghĩa là đi về phía bắc. Từ giao lộ Teramachi và Oike, đi về phía bắc trên phố Teramachi. Đây là một phần địa chỉ của Tòa thị chính Kyoto.",
        "Higashi-iru nghĩa là đi về phía đông. Từ giao lộ Shijō và Karasuma, đi về phía đông trên phố Shijō.",
        "Sagaru nghĩa là đi về phía nam. Từ giao lộ Karasuma và Oike, đi về phía nam trên phố Karasuma. Cách viết này có trong một địa chỉ ở Toraya-chō.",
        "Nishi-iru nghĩa là đi về phía tây. Từ giao lộ Sanjō và Karasuma, đi về phía tây trên phố Sanjō. Bên phía nam có bia đá đánh dấu vị trí một cung điện xưa.",
      ],
    }),

    nl: travel("Nederlands", [
      "Woorden voor je reis naar Kyoto", "Ontdek met Kotoha wat je in winkels en steegjes kunt horen en leer de adressen van Kyoto lezen.",
      "Taal", "Direct naar de gids", "Reisgids",
      "Handige uitdrukkingen", "Bekijk het Japanse origineel, de uitspraak in Latijnse letters en situaties waarin je de uitdrukking kunt horen of gebruiken.",
      "Kaart van het centrum van Kyoto", "Drie herkenningspunten om je in het centrum te oriënteren.", "Geïllustreerde kaart van het centrum van Kyoto",
      "De locaties op de kaart zijn bij benadering.", "Open de interactieve kaart in het Japans", "Adresquiz", "Open het Japanse woordenboek",
    ], [
      "Bedankt. Zeg het na een maaltijd of als iemand je heeft geholpen.",
      "Welkom. Zo kun je begroet worden als je een winkel binnenloopt.",
      "Koud drinkwater. Je kunt erom vragen met Ohiya o onegai shimasu.",
      "Typische huisgemaakte gerechten uit Kyoto, vaak geserveerd op kleine bordjes.",
      "De persoon die met je mee is. In een restaurant kunnen ze vragen of diegene nog komt.",
      "Hoeveel kost het? Ikura desu ka? is beleefder om aan een onbekende te vragen.",
      "Het einde van de straat. Let op dit woord als iemand je de weg wijst.",
      "Nou, dan… Hona, mata betekent ‘Tot ziens’ als je afscheid neemt van een bekende.",
      "Een smal steegje. Sommige steegjes zijn privé of lopen dood. Let op de bordjes.",
      "Rijst waar thee overheen is gegoten. Er is een bekende anekdote over het aanbieden ervan, maar de betekenis hangt af van de situatie.",
    ], [
      "De markt loopt van oost naar west ten noorden van de Shijō-straat. Onthoud de straatnaam bij de ingang.",
      "Een smal steegje dat van noord naar zuid loopt op de westoever van de Kamo. Spreek het uit als pon-to-chō.",
      "Zoek de kruising van Teramachi en Oike. Teramachi-dōri Oike agaru betekent dat je vanaf die kruising over Teramachi naar het noorden gaat.",
    ], {
      directions: ["Noord", "Oost", "Zuid", "West"],
      labels: [
        "Adressen lezen in Kyoto", "Lees vier echte adressen en kies de richting vanaf het kruispunt.",
        "Oefening starten", "Oefening sluiten", "Tekening van het kruispunt met het noorden boven", "Start", "Noord–zuid", "Oost–west",
        "Dat is de juiste richting", "Controleer de richting", "Bron van het adres (nieuw tabblad)",
        "Volgend adres", "Bekijk het overzicht", "Richtingen op een rij", "Nog eens oefenen",
      ],
      explanations: [
        "Agaru betekent naar het noorden. Volg de Teramachi-straat vanaf de kruising met Oike in noordelijke richting. Dit staat in het adres van het stadhuis van Kyoto.",
        "Higashi-iru betekent naar het oosten. Volg vanaf de kruising Shijō–Karasuma de Shijō-straat naar het oosten.",
        "Sagaru betekent naar het zuiden. Volg vanaf de kruising Karasuma–Oike de Karasuma-straat naar het zuiden. De term staat in een adres in Toraya-chō.",
        "Nishi-iru betekent naar het westen. Volg vanaf de kruising Sanjō–Karasuma de Sanjō-straat naar het westen. Aan de zuidkant markeert een steen de plek van een voormalig paleis.",
      ],
    }),

    pl: travel("Polski", [
      "Zwroty na podróż do Kioto", "Poznaj z Kotohą słowa, które usłyszysz w sklepach i zaułkach, oraz sposób zapisywania adresów w Kioto.",
      "Język", "Przejdź do przewodnika", "Przewodnik turystyczny",
      "Przydatne zwroty", "Sprawdź oryginalny zapis po japońsku, zapis alfabetem łacińskim i sytuacje, w których możesz usłyszeć lub użyć danego zwrotu.",
      "Mapa centrum Kioto", "Trzy punkty orientacyjne przydatne na spacerze po centrum.", "Ilustrowana mapa centrum Kioto",
      "Położenie na ilustracji jest przybliżone.", "Otwórz interaktywną mapę po japońsku", "Quiz z adresami", "Otwórz słownik w języku japońskim",
    ], [
      "Dziękuję. Możesz tak powiedzieć po posiłku lub gdy ktoś ci pomoże.",
      "Witamy. Takie powitanie możesz usłyszeć przy wejściu do sklepu.",
      "Zimna woda do picia. Żeby o nią poprosić, powiedz Ohiya o onegai shimasu.",
      "Domowa kuchnia Kioto. W restauracjach takie dania często podaje się na małych talerzykach.",
      "Osoba, z którą tu jesteś. W restauracji mogą zapytać, czy do ciebie dołączy.",
      "Ile to kosztuje? Ikura desu ka? to uprzejmiejsze pytanie, zwłaszcza do nieznajomej osoby.",
      "Koniec ulicy. Zwróć uwagę na to słowo, gdy ktoś wskazuje ci drogę.",
      "No to… Hona, mata znaczy „Do zobaczenia” i pasuje do pożegnania ze znajomą osobą.",
      "Wąski zaułek. Niektóre są prywatne lub ślepe, więc najpierw sprawdź oznaczenia.",
      "Ryż zalany herbatą. Z proponowaniem tej potrawy wiąże się znana anegdota, ale sens zaproszenia zależy od sytuacji.",
    ], [
      "Targ rozciąga się ze wschodu na zachód, na północ od ulicy Shijō. Zapamiętaj nazwę ulicy przy wejściu.",
      "Wąski zaułek na zachodnim brzegu rzeki Kamo, biegnący z północy na południe. Nazwę czyta się pon-to-chō.",
      "Znajdź skrzyżowanie Teramachi i Oike. Teramachi-dōri Oike agaru wskazuje, że stąd należy iść na północ ulicą Teramachi.",
    ], {
      directions: ["Północ", "Wschód", "Południe", "Zachód"],
      labels: [
        "Czytanie adresów w Kioto", "Przeczytaj cztery prawdziwe adresy i wybierz kierunek od skrzyżowania.",
        "Rozpocznij ćwiczenie", "Zamknij ćwiczenie", "Rysunek skrzyżowania z północą u góry", "Start", "Północ–południe", "Wschód–zachód",
        "Dobry kierunek", "Sprawdź kierunek", "Źródło adresu (nowa karta)",
        "Następny adres", "Zobacz podsumowanie", "Podsumowanie kierunków", "Spróbuj jeszcze raz",
      ],
      explanations: [
        "Agaru oznacza kierunek północny. Ze skrzyżowania Teramachi i Oike idź na północ ulicą Teramachi. To część adresu ratusza w Kioto.",
        "Higashi-iru oznacza kierunek wschodni. Ze skrzyżowania Shijō i Karasuma idź na wschód ulicą Shijō.",
        "Sagaru oznacza kierunek południowy. Ze skrzyżowania Karasuma i Oike idź na południe ulicą Karasuma. Ten zapis występuje w adresie w Toraya-chō.",
        "Nishi-iru oznacza kierunek zachodni. Ze skrzyżowania Sanjō i Karasuma idź na zachód ulicą Sanjō. Po południowej stronie kamień wskazuje miejsce dawnego pałacu.",
      ],
    }),
  };
})();
