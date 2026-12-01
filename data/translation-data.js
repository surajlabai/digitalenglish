const translationData = {

  /* ========== BASIC: Zero se shuru, daily bolne wale sentences ========== */
  basic: {
    name: 'Basic',
    chapters: [
      {
        id: 1,
        title: 'Is / Am / Are — Pehli English',
        description: '"Hoon / Ho / Hai" — sabse basic',
        sentences: [
          { hindi: 'मैं एक छात्र हूँ।',          english: 'I am a student',           words: ['I','am','a','student'] },
          { hindi: 'तुम बहुत अच्छे हो।',        english: 'You are very good',        words: ['You','are','very','good'] },
          { hindi: 'वह मेरा दोस्त है।',          english: 'He is my friend',           words: ['He','is','my','friend'] },
          { hindi: 'वह मेरी बहन है।',            english: 'She is my sister',          words: ['She','is','my','sister'] },
          { hindi: 'यह मेरी किताब है।',          english: 'This is my book',           words: ['This','is','my','book'] },
          { hindi: 'हम लोग खुश हैं।',            english: 'We are happy',              words: ['We','are','happy'] },
          { hindi: 'वे लोग शिक्षक हैं।',          english: 'They are teachers',         words: ['They','are','teachers'] }
        ]
      },
      {
        id: 2,
        title: 'Is / Am / Are — Negative & Questions',
        description: '"Nahi hoon" / "Kya hoon?"',
        sentences: [
          { hindi: 'मैं शिक्षक नहीं हूँ।',        english: 'I am not a teacher',       words: ['I','am','not','a','teacher'] },
          { hindi: 'वह मेरा भाई नहीं है।',        english: 'He is not my brother',     words: ['He','is','not','my','brother'] },
          { hindi: 'क्या तुम ठीक हो?',            english: 'Are you okay',             words: ['Are','you','okay'] },
          { hindi: 'क्या वह तुम्हारी बहन है?',    english: 'Is she your sister',       words: ['Is','she','your','sister'] },
          { hindi: 'क्या वे छात्र हैं?',           english: 'Are they students',        words: ['Are','they','students'] }
        ]
      },
      {
        id: 3,
        title: 'Was / Were — Past mein "tha / the"',
        description: 'Kal ki baat — "tha, thi, the"',
        sentences: [
          { hindi: 'मैं कल बीमार था।',           english: 'I was sick yesterday',      words: ['I','was','sick','yesterday'] },
          { hindi: 'वह कल स्कूल में थी।',         english: 'She was in school yesterday', words: ['She','was','in','school','yesterday'] },
          { hindi: 'वे लोग वहाँ थे।',              english: 'They were there',           words: ['They','were','there'] },
          { hindi: 'क्या तुम कल घर पर थे?',       english: 'Were you at home yesterday', words: ['Were','you','at','home','yesterday'] },
          { hindi: 'हम लोग खुश नहीं थे।',         english: 'We were not happy',        words: ['We','were','not','happy'] }
        ]
      },
      {
        id: 4,
        title: 'Will be — Future mein "hoga / honge"',
        description: 'Kal/aanewale ki baat',
        sentences: [
          { hindi: 'मैं कल घर पर रहूँगा।',        english: 'I will be at home tomorrow', words: ['I','will','be','at','home','tomorrow'] },
          { hindi: 'वह कल स्कूल में होगी।',       english: 'She will be in school tomorrow', words: ['She','will','be','in','school','tomorrow'] },
          { hindi: 'हम लोग कल फ्री होंगे।',       english: 'We will be free tomorrow', words: ['We','will','be','free','tomorrow'] },
          { hindi: 'क्या तुम कल आओगे?',           english: 'Will you come tomorrow',    words: ['Will','you','come','tomorrow'] }
        ]
      },
      {
        id: 5,
        title: 'Have / Has — "Mere paas hai"',
        description: 'Possession — kisi cheez ka hona',
        sentences: [
          { hindi: 'मेरे पास एक कार है।',         english: 'I have a car',              words: ['I','have','a','car'] },
          { hindi: 'उसके पास दो भाई हैं।',        english: 'He has two brothers',       words: ['He','has','two','brothers'] },
          { hindi: 'उसके पास एक किताब है।',      english: 'She has a book',            words: ['She','has','a','book'] },
          { hindi: 'हमारे पास एक कुत्ता है।',    english: 'We have a dog',             words: ['We','have','a','dog'] },
          { hindi: 'क्या तुम्हारे पास पैसे हैं?',  english: 'Do you have money',         words: ['Do','you','have','money'] }
        ]
      },
      {
        id: 6,
        title: 'Simple Present — Rozana ki baat',
        description: 'Daily routine, habits',
        sentences: [
          { hindi: 'मैं रोज़ सुबह 6 बजे उठता हूँ।',  english: 'I wake up at 6 AM every morning', words: ['I','wake','up','at','6','AM','every','morning'] },
          { hindi: 'वह रोज़ ऑफिस जाता है।',         english: 'He goes to office daily',   words: ['He','goes','to','office','daily'] },
          { hindi: 'वह रोज़ स्कूल जाती है।',        english: 'She goes to school daily',  words: ['She','goes','to','school','daily'] },
          { hindi: 'हम रोज़ इंग्लिश पढ़ते हैं।',    english: 'We study English every day', words: ['We','study','English','every','day'] },
          { hindi: 'क्या तुम रोज़ व्यायाम करते हो?', english: 'Do you exercise daily',     words: ['Do','you','exercise','daily'] }
        ]
      },
      {
        id: 7,
        title: 'Present Continuous — "Abhi kar raha hoon"',
        description: 'Abhi chal raha kaam',
        sentences: [
          { hindi: 'मैं अभी खाना खा रहा हूँ।',      english: 'I am eating food now',      words: ['I','am','eating','food','now'] },
          { hindi: 'वह अभी पढ़ रहा है।',           english: 'He is studying now',        words: ['He','is','studying','now'] },
          { hindi: 'वे लोग खेल रहे हैं।',           english: 'They are playing',          words: ['They','are','playing'] },
          { hindi: 'क्या तुम सो रहे हो?',            english: 'Are you sleeping',          words: ['Are','you','sleeping'] }
        ]
      },
      {
        id: 8,
        title: 'Simple Past — "Kal kiya tha"',
        description: 'Complete ho chuka kaam',
        sentences: [
          { hindi: 'मैं कल बाज़ार गया।',           english: 'I went to the market yesterday', words: ['I','went','to','the','market','yesterday'] },
          { hindi: 'उसने एक पत्र लिखा।',           english: 'He wrote a letter',         words: ['He','wrote','a','letter'] },
          { hindi: 'हमने खाना खाया।',              english: 'We ate food',               words: ['We','ate','food'] },
          { hindi: 'क्या तुम कल आए थे?',            english: 'Did you come yesterday',    words: ['Did','you','come','yesterday'] }
        ]
      },
      {
        id: 9,
        title: 'Simple Future — "Main karunga"',
        description: 'Aage ka plan',
        sentences: [
          { hindi: 'मैं कल दिल्ली जाऊँगा।',         english: 'I will go to Delhi tomorrow', words: ['I','will','go','to','Delhi','tomorrow'] },
          { hindi: 'वह मुझे कॉल करेगा।',            english: 'He will call me',           words: ['He','will','call','me'] },
          { hindi: 'हम लोग खेलेंगे।',               english: 'We will play',              words: ['We','will','play'] }
        ]
      },
      {
        id: 10,
        title: 'Imperative — "Karo / Karo na"',
        description: 'Order, request, advice',
        sentences: [
          { hindi: 'दरवाज़ा बंद करो।',              english: 'Close the door',            words: ['Close','the','door'] },
          { hindi: 'कृपया पानी दो।',                english: 'Please give me water',      words: ['Please','give','me','water'] },
          { hindi: 'शोर मत करो।',                   english: "Don't make noise",          words: ["Don't",'make','noise'] },
          { hindi: 'यहाँ मत आओ।',                  english: 'Do not come here',          words: ['Do','not','come','here'] }
        ]
      },
      {
        id: 11,
        title: "Let & Let's — Ijaazat / Suggestion",
        description: '"Mujhe karne do" / "Chalo karein"',
        sentences: [
          { hindi: 'मुझे जाने दो।',                  english: 'Let me go',                 words: ['Let','me','go'] },
          { hindi: 'चलो खेलते हैं।',                 english: "Let's play",                words: ["Let's",'play'] },
          { hindi: 'उसे बोलने दो।',                  english: 'Let him speak',             words: ['Let','him','speak'] },
          { hindi: 'चलो घर चलते हैं।',               english: "Let's go home",             words: ["Let's",'go','home'] }
        ]
      },
      {
        id: 12,
        title: 'Can / Could — "Kar sakta hoon"',
        description: 'Ability & permission',
        sentences: [
          { hindi: 'मैं तैर सकता हूँ।',              english: 'I can swim',                words: ['I','can','swim'] },
          { hindi: 'वह अंग्रेज़ी बोल सकता है।',      english: 'He can speak English',      words: ['He','can','speak','English'] },
          { hindi: 'क्या तुम मेरी मदद कर सकते हो?',  english: 'Can you help me',           words: ['Can','you','help','me'] },
          { hindi: 'क्या आप मेरी मदद कर सकते हैं?',  english: 'Could you help me',         words: ['Could','you','help','me'] }
        ]
      },
      {
        id: 13,
        title: 'Want to / Would like to — "Karna chahta hoon"',
        description: 'Ichchha / desire',
        sentences: [
          { hindi: 'मैं पानी पीना चाहता हूँ।',       english: 'I want to drink water',     words: ['I','want','to','drink','water'] },
          { hindi: 'मैं एक किताब चाहता हूँ।',       english: 'I want a book',             words: ['I','want','a','book'] },
          { hindi: 'मुझे चाय पसंद है।',              english: 'I would like tea',          words: ['I','would','like','tea'] },
          { hindi: 'वह घर जाना चाहता है।',           english: 'He wants to go home',       words: ['He','wants','to','go','home'] }
        ]
      },
      {
        id: 14,
        title: 'There is / There are — "Koi cheez hai"',
        description: 'Kisi jagah kuch hona',
        sentences: [
          { hindi: 'मेज़ पर एक किताब है।',          english: 'There is a book on the table', words: ['There','is','a','book','on','the','table'] },
          { hindi: 'बगीचे में फूल हैं।',             english: 'There are flowers in the garden', words: ['There','are','flowers','in','the','garden'] },
          { hindi: 'कमरे में दो कुर्सियाँ हैं।',     english: 'There are two chairs in the room', words: ['There','are','two','chairs','in','the','room'] }
        ]
      },
      {
        id: 15,
        title: 'It is — Time / Weather / Day',
        description: '"It" ka use — samay/mausam',
        sentences: [
          { hindi: 'आज बहुत गर्मी है।',              english: 'It is very hot today',      words: ['It','is','very','hot','today'] },
          { hindi: 'अभी 5 बजे हैं।',                english: 'It is 5 o clock now',       words: ['It','is','5','o','clock','now'] },
          { hindi: 'आज सोमवार है।',                 english: 'It is Monday today',        words: ['It','is','Monday','today'] },
          { hindi: 'बारिश हो रही है।',              english: 'It is raining',             words: ['It','is','raining'] }
        ]
      }
    ]
  },

  /* ========== HARD: Tenses complete, modals, passive, clauses ========== */
  hard: {
    name: 'Hard',
    chapters: [
      { id: 16, title: 'Present Perfect — "Kar chuka hoon"',          description: 'Have/Has + V3', sentences: [] },
      { id: 17, title: 'Present Perfect Continuous — "Kar raha hoon"', description: 'Since/For + has been V-ing', sentences: [] },
      { id: 18, title: 'Past Perfect — "Kar chuka tha"',              description: 'Had + V3, before/after', sentences: [] },
      { id: 19, title: 'Past Perfect Continuous',                     description: 'Had been + V-ing', sentences: [] },
      { id: 20, title: 'Future Continuous — "Kar raha hoga"',         description: 'Will be + V-ing', sentences: [] },
      { id: 21, title: 'Future Perfect — "Kar chuka hoga"',           description: 'Will have + V3', sentences: [] },
      { id: 22, title: 'Should / Must / Ought to',                    description: 'Salah, majboori, kartavya', sentences: [] },
      { id: 23, title: 'May / Might — "Shayad"',                      description: 'Possibility, permission', sentences: [] },
      { id: 24, title: 'Have to / Has to / Had to — "Karna padta hai"', description: 'Compulsion', sentences: [] },
      { id: 25, title: 'Used to — "Pehle karta tha"',                 description: 'Past habit', sentences: [] },
      { id: 26, title: 'Past Modals — "Hona chahiye tha"',             description: 'Should have / Could have / Must have', sentences: [] },
      { id: 27, title: 'Had better / Would rather',                    description: 'Strong advice & preference', sentences: [] },
      { id: 28, title: 'Supposed to / Bound to',                      description: 'Rules, expectation', sentences: [] },
      { id: 29, title: 'About to / Going to',                         description: 'Hone wala hai', sentences: [] },
      { id: 30, title: 'Be able to — "Kar paana"',                    description: 'Can ka formal version', sentences: [] },
      { id: 31, title: 'Fond of / Habit of',                          description: 'Pasand, aadat + V-ing', sentences: [] },
      { id: 32, title: 'Keep on / Go on — "Karte rehna"',             description: 'Continuation', sentences: [] },
      { id: 33, title: 'Passive Voice — Basic',                       description: 'Object pe focus', sentences: [] },
      { id: 34, title: 'Passive of Modals',                           description: 'Can be done, should be done', sentences: [] },
      { id: 35, title: 'Causative Verbs',                             description: 'Make/Get/Have — "karwana"', sentences: [] },
      { id: 36, title: 'Infinitives (to + V1)',                       description: 'Too...to, enough to', sentences: [] },
      { id: 37, title: 'Gerunds (V-ing as noun)',                     description: 'Worth seeing, no use', sentences: [] },
      { id: 38, title: 'Participles',                                 description: 'Present -ing, Past -ed, Perfect Having V3', sentences: [] },
      { id: 39, title: 'Degrees of Comparison',                       description: 'Better, best, the more...the more', sentences: [] },
      { id: 40, title: 'Zero & First Conditional',                    description: 'If + present → future', sentences: [] },
      { id: 41, title: 'Second & Third Conditional',                  description: 'If I were, would have V3', sentences: [] },
      { id: 42, title: 'Mixed Conditionals',                          description: 'Unless, lest...should', sentences: [] },
      { id: 43, title: 'Relative Clauses',                            description: 'Who, whom, whose, which, that', sentences: [] },
      { id: 44, title: 'Noun Clauses',                                description: 'That, what, whether', sentences: [] },
      { id: 45, title: 'Time Clauses',                                description: 'As soon as, no sooner...than, until', sentences: [] },
      { id: 46, title: 'Reason, Purpose, Result Clauses',             description: 'Because, so that, in order to', sentences: [] },
      { id: 47, title: 'Contrast Clauses',                            description: 'Although, though, however, despite', sentences: [] },
      { id: 48, title: 'Direct & Indirect Speech',                    description: 'He said that...', sentences: [] },
      { id: 49, title: 'Question Tags',                               description: "Isn't it?, don't you?", sentences: [] },
      { id: 50, title: 'Exclamatory Sentences',                       description: 'What a, How, Alas, Hurrah', sentences: [] }
    ]
  },

  /* ========== ADVANCE: Style, idioms, passages ========== */
  advance: {
    name: 'Advance',
    chapters: [
      { id: 51, title: 'Idioms & Phrasal Verbs',                 description: 'Sense-for-sense translation', sentences: [] },
      { id: 52, title: 'Proverbs & Sayings',                     description: 'Might is right, All that glitters...', sentences: [] },
      { id: 53, title: 'Collocations',                           description: 'Make a mistake, heavy rain', sentences: [] },
      { id: 54, title: 'Subjunctive Mood',                       description: 'I wish I were, As if, It is high time', sentences: [] },
      { id: 55, title: 'Inversion for Emphasis',                 description: 'Seldom have I seen, Never before', sentences: [] },
      { id: 56, title: 'Nominative Absolute',                    description: 'The sun having risen...', sentences: [] },
      { id: 57, title: 'Cleft & Pseudo-Cleft',                   description: 'What I need is..., It was John who...', sentences: [] },
      { id: 58, title: 'Register, Tone & Politeness',            description: 'Formal, informal, literary', sentences: [] },
      { id: 59, title: 'Cultural & Untranslatable Terms',        description: 'Transliteration, equivalents', sentences: [] },
      { id: 60, title: 'Cohesion & Discourse Markers',           description: 'Furthermore, nevertheless, consequently', sentences: [] },
      { id: 61, title: 'Story Translation',                      description: 'Narrative flow, tense consistency', sentences: [] },
      { id: 62, title: 'Newspaper Translation',                  description: 'Headlines, passive reporting', sentences: [] },
      { id: 63, title: 'Legal & Administrative Translation',     description: 'Notices, government orders', sentences: [] },
      { id: 64, title: 'Business Correspondence',                description: 'Business letters, emails', sentences: [] },
      { id: 65, title: 'Technical & Academic Passages',          description: 'Objective tone, terminology', sentences: [] },
      { id: 66, title: 'Precis & Summary',                       description: 'Condensing while preserving meaning', sentences: [] },
      { id: 67, title: 'Common Errors & Proofreading',           description: 'MTI, false friends, tense drift', sentences: [] }
    ]
  }
};
