const grammarData = {

  /* ========== BASIC: Zero se strong foundation ========== */
  basic: {
    name: 'Basic',
    chapters: [
      {
        id: 1,
        title: 'English Alphabet & Sounds',
        description: '26 letters, vowels, consonants',
        content: [
          { type: 'paragraph', text: 'English mein 26 letters hain. Inme 5 vowels (A, E, I, O, U) aur 21 consonants hain. Vowels se hi sounds bante hain.' },
          { type: 'heading', text: 'Vowels (स्वर)' },
          { type: 'formula', text: 'A  E  I  O  U' },
          { type: 'heading', text: 'Consonants (व्यंजन)' },
          { type: 'paragraph', text: 'Baaki 21 letters consonants hain — B, C, D, F, G, H, J, K, L, M, N, P, Q, R, S, T, V, W, X, Y, Z.' },
          { type: 'heading', text: 'Syllable kya hai?' },
          { type: 'paragraph', text: 'Syllable = ek sound unit. Jaise "cat" mein 1 syllable, "teacher" mein 2 (tea-cher), "beautiful" mein 3 (beau-ti-ful).' }
        ]
      },
      {
        id: 2,
        title: 'What is a Sentence?',
        description: 'Subject + Verb ka basic structure',
        content: [
          { type: 'paragraph', text: 'Sentence = words ka group jo complete idea deta hai. Har sentence mein do cheezein honi chahiye: Subject (kaun) + Verb (kya kar raha).' },
          { type: 'heading', text: 'Basic Formula' },
          { type: 'formula', text: 'Subject + Verb + Object' },
          { type: 'example', text: 'Ram (Subject) eats (Verb) an apple (Object).' },
          { type: 'example', text: 'She (Subject) sings (Verb) a song (Object).' },
          { type: 'heading', text: 'Hindi vs English Word Order' },
          { type: 'paragraph', text: 'Hindi: Subject + Object + Verb — "मैं सेब खाता हूँ"' },
          { type: 'paragraph', text: 'English: Subject + Verb + Object — "I eat an apple"' },
          { type: 'list', items: [
            'Hindi SOV order follow karti hai',
            'English SVO order follow karti hai',
            'Isliye translation karte waqt verb ki jagah badalni padti hai'
          ]}
        ]
      },
      {
        id: 3,
        title: 'Is / Am / Are — To Be Verb',
        description: '"Hona" — sabse pehla verb',
        content: [
          { type: 'paragraph', text: 'Is, Am, Are English ka sabse important verb hai. Yeh "hona / hoon / ho / hai" ka matlab deta hai. Har sentence iske bina adhoora lagta hai.' },
          { type: 'heading', text: 'Formula' },
          { type: 'formula', text: 'I am  |  You are  |  He / She / It is  |  We are  |  They are' },
          { type: 'heading', text: 'Kab use karein?' },
          { type: 'list', items: [
            'Naam batane ke liye — I am Rahul',
            'Profession — She is a doctor',
            'Feeling — We are happy',
            'Identity — He is my brother',
            'Place — They are at home'
          ]},
          { type: 'heading', text: 'Negative' },
          { type: 'formula', text: 'Subject + is/am/are + not' },
          { type: 'example', text: 'I am not a teacher. / She is not busy.' },
          { type: 'heading', text: 'Questions' },
          { type: 'formula', text: 'Is/Am/Are + subject ...?' },
          { type: 'example', text: 'Are you okay? / Is he your friend?' }
        ]
      },
      {
        id: 4,
        title: 'Nouns — Naam batane wale words',
        description: 'Person, place, thing, idea',
        content: [
          { type: 'paragraph', text: 'Noun wo word hai jo kisi person, place, thing ya idea ka naam batata hai. Har sentence mein at least ek noun hota hai.' },
          { type: 'heading', text: '4 Types' },
          { type: 'list', items: [
            'Person — boy, girl, teacher, doctor',
            'Place — school, home, market, Delhi',
            'Thing — book, pen, car, phone',
            'Idea — love, happiness, freedom, beauty'
          ]},
          { type: 'heading', text: 'Countable vs Uncountable' },
          { type: 'paragraph', text: 'Countable nouns gine ja sakte hain (book → books, apple → apples). Uncountable nouns nahi gin sakte (water, milk, rice, information).' },
          { type: 'example', text: 'I have two books (countable). / I need some water (uncountable).' }
        ]
      },
      {
        id: 5,
        title: 'Pronouns — "I, You, He, She..."',
        description: 'Noun ki jagah lene wale words',
        content: [
          { type: 'paragraph', text: 'Pronoun = noun ki jagah use hone wala word. "Rahul is my friend. Rahul is smart." — baar baar Rahul nahi bolte, "He" bolte hain.' },
          { type: 'heading', text: 'Personal Pronouns' },
          { type: 'formula', text: 'Subject: I, You, He, She, It, We, They' },
          { type: 'formula', text: 'Object: me, you, him, her, it, us, them' },
          { type: 'heading', text: 'Examples' },
          { type: 'example', text: 'I am a student. (Subject)' },
          { type: 'example', text: 'She loves me. (Object)' },
          { type: 'example', text: 'They called us. (Object)' }
        ]
      },
      {
        id: 6,
        title: 'This / That / These / Those',
        description: 'Paas / door ke liye',
        content: [
          { type: 'paragraph', text: 'Yeh words kisi cheez ko point karte hain — paas ki ya door ki.' },
          { type: 'formula', text: 'Paas (near) → This (singular), These (plural)' },
          { type: 'formula', text: 'Door (far) → That (singular), Those (plural)' },
          { type: 'example', text: 'This is my book. (paas)' },
          { type: 'example', text: 'These are my books. (paas, plural)' },
          { type: 'example', text: 'That is your car. (door)' },
          { type: 'example', text: 'Those are your shoes. (door, plural)' }
        ]
      },
      {
        id: 7,
        title: 'Articles — A, An, The',
        description: 'Noun se pehle aane wale chhote words',
        content: [
          { type: 'paragraph', text: 'A, An, The — teen chhote words hain jo noun se pehle aate hain. Inse pata chalta hai ki cheez specific hai ya general.' },
          { type: 'heading', text: 'A vs An (Indefinite)' },
          { type: 'formula', text: 'a + consonant sound  |  an + vowel sound (a,e,i,o,u)' },
          { type: 'example', text: 'a book, a car, a boy  |  an apple, an hour, an umbrella' },
          { type: 'heading', text: 'The (Definite)' },
          { type: 'paragraph', text: '"The" tab jab specific cheez ki baat ho jo listener jaanta ho.' },
          { type: 'example', text: 'Give me the book (woh specific book jo pata hai)' },
          { type: 'heading', text: 'Trick' },
          { type: 'list', items: [
            'Pehli baar mention → a/an',
            'Dobara mention → the',
            'Vowel sound → an, consonant sound → a',
            'Exception: an hour (h silent), a university (yu sound)'
          ]}
        ]
      },
      {
        id: 8,
        title: 'Simple Present Tense',
        description: 'Habits, daily routine, universal truth',
        content: [
          { type: 'paragraph', text: 'Simple Present = rozana ka kaam, aadat, ya universal truth ke liye.' },
          { type: 'heading', text: 'Formula' },
          { type: 'formula', text: 'Subject + V1 (+ s/es for He/She/It)' },
          { type: 'heading', text: 'Rules' },
          { type: 'list', items: [
            'I / You / We / They → verb ki V1 form (I go)',
            'He / She / It → verb + s/es (He goes)',
            'Negative: do/does + not + V1',
            'Question: Do/Does + subject + V1?'
          ]},
          { type: 'example', text: 'I play cricket. / He plays cricket.' },
          { type: 'example', text: 'She does not like tea. / Do you know him?' },
          { type: 'heading', text: 'Time words' },
          { type: 'paragraph', text: 'Daily, every day, always, usually, often, sometimes, never — in sab ke saath simple present aata hai.' }
        ]
      },
      {
        id: 9,
        title: 'Present Continuous',
        description: '"Abhi kar raha hoon"',
        content: [
          { type: 'formula', text: 'Subject + is/am/are + V-ing' },
          { type: 'example', text: 'I am eating. / She is studying. / They are playing.' },
          { type: 'heading', text: 'Time words' },
          { type: 'paragraph', text: 'Now, right now, at the moment, currently, look!, listen! — in sab ke saath present continuous.' },
          { type: 'heading', text: 'Kab use karein?' },
          { type: 'list', items: [
            'Abhi chal raha kaam — I am writing a letter',
            'Temporary situation — He is staying with us this week',
            'Future plan — I am going to Delhi tomorrow'
          ]}
        ]
      },
      {
        id: 10,
        title: 'Was / Were — Past of "To Be"',
        description: '"Tha / Thi / The"',
        content: [
          { type: 'formula', text: 'I/He/She/It → was  |  You/We/They → were' },
          { type: 'example', text: 'I was happy. / They were at home.' },
          { type: 'heading', text: 'Negative & Question' },
          { type: 'example', text: 'He was not sick. / Were you tired?' },
          { type: 'heading', text: 'Examples with time words' },
          { type: 'list', items: [
            'Yesterday, last night, last week, in 2010 — past time words',
            'I was in Delhi last year',
            'They were very happy at the party'
          ]}
        ]
      },
      {
        id: 11,
        title: 'Simple Past',
        description: 'Complete ho chuka kaam',
        content: [
          { type: 'formula', text: 'Subject + V2 (past form)' },
          { type: 'example', text: 'I went to school. / He ate food. / They played cricket.' },
          { type: 'heading', text: 'Negative & Question' },
          { type: 'formula', text: 'did + not + V1 (negative)  |  Did + subject + V1? (question)' },
          { type: 'example', text: 'I did not go. / Did you see him?' },
          { type: 'heading', text: 'Irregular verbs (memorize)' },
          { type: 'list', items: [
            'go → went, eat → ate, come → came',
            'see → saw, take → took, give → gave',
            'make → made, write → wrote, read → read'
          ]}
        ]
      },
      {
        id: 12,
        title: 'Simple Future',
        description: '"Karunga / Karega"',
        content: [
          { type: 'formula', text: 'Subject + will + V1' },
          { type: 'example', text: 'I will go. / She will come. / They will play.' },
          { type: 'heading', text: 'Will vs Going to' },
          { type: 'list', items: [
            'Will — spontaneous decision, promise, prediction',
            'Going to — pehle se plan kiya hua kaam',
            'I will help you (abhi decide)',
            'I am going to Delhi tomorrow (planned)'
          ]}
        ]
      },
      {
        id: 13,
        title: 'Can / Could — Ability',
        description: '"Kar sakta hoon / kar sakta tha"',
        content: [
          { type: 'formula', text: 'Subject + can/could + V1' },
          { type: 'example', text: 'I can swim. / She can speak English.' },
          { type: 'example', text: 'I could swim when I was young. (past ability)' },
          { type: 'heading', text: 'Negative & Question' },
          { type: 'example', text: 'I cannot (can\'t) swim. / Can you help me?' },
          { type: 'heading', text: 'Polite request' },
          { type: 'paragraph', text: 'Could zyada polite hota hai. "Could you please help me?" — "Can you help me?" se zyada respectful.' }
        ]
      },
      {
        id: 14,
        title: 'Adjectives — Gun batane wale words',
        description: 'Quality, size, color',
        content: [
          { type: 'paragraph', text: 'Adjective noun ki quality batata hai. "A beautiful girl" — beautiful adjective hai, girl noun.' },
          { type: 'heading', text: 'Types' },
          { type: 'list', items: [
            'Quality — good, bad, beautiful, ugly',
            'Size — big, small, tall, short',
            'Age — old, new, young',
            'Color — red, blue, green',
            'Number — one, two, many, few'
          ]},
          { type: 'heading', text: 'Position' },
          { type: 'example', text: 'Before noun: a red car' },
          { type: 'example', text: 'After verb: the car is red' }
        ]
      },
      {
        id: 15,
        title: 'Prepositions — In / On / At',
        description: 'Place & time ke chhote words',
        content: [
          { type: 'paragraph', text: 'Prepositions bataate hain kahan (place) ya kab (time).' },
          { type: 'heading', text: 'Place' },
          { type: 'formula', text: 'in = andar  |  on = upar  |  at = specific point' },
          { type: 'example', text: 'in the box, on the table, at the door' },
          { type: 'heading', text: 'Time' },
          { type: 'formula', text: 'in = month/year/season  |  on = day/date  |  at = exact time' },
          { type: 'example', text: 'in May, on Monday, at 5 PM' }
        ]
      },
      {
        id: 16,
        title: 'Conjunctions — And / But / Or',
        description: 'Words jodne ke liye',
        content: [
          { type: 'paragraph', text: 'Conjunction do ideas ko jodta hai.' },
          { type: 'list', items: [
            'And — jodne ke liye (I like tea and coffee)',
            'But — ulta (I am tired but happy)',
            'Or — choice (Tea or coffee?)',
            'Because — reason (I am happy because you came)',
            'So — result (It was raining, so I stayed home)'
          ]}
        ]
      },
      {
        id: 17,
        title: 'Singular & Plural',
        description: 'Ek vs zyada',
        content: [
          { type: 'formula', text: 'Regular: +s (book → books), +es (box → boxes), y → ies (baby → babies)' },
          { type: 'heading', text: 'Irregular' },
          { type: 'list', items: [
            'man → men, woman → women',
            'child → children, person → people',
            'tooth → teeth, foot → feet',
            'mouse → mice, goose → geese'
          ]}
        ]
      },
      {
        id: 18,
        title: 'Making Questions',
        description: 'Sawaal kaise poochhein',
        content: [
          { type: 'paragraph', text: 'English mein sawaal banane ke liye helping verb pehle aata hai.' },
          { type: 'heading', text: 'Yes/No Questions' },
          { type: 'formula', text: 'Is/Am/Are/Was/Were/Do/Does/Did/Will/Can + subject + ...?' },
          { type: 'example', text: 'Are you happy? / Do you like tea? / Can you swim?' },
          { type: 'heading', text: 'Wh-Questions' },
          { type: 'formula', text: 'What / Where / When / Why / Who / How + helping verb + subject?' },
          { type: 'example', text: 'Where do you live? / What is your name? / Why are you sad?' }
        ]
      },
      {
        id: 19,
        title: 'Negatives — Not ka use',
        description: '"Nahi" kaise bolein',
        content: [
          { type: 'formula', text: 'is/am/are + not  |  do/does/did + not + V1  |  will + not  |  can + not' },
          { type: 'example', text: 'I am not tired. / He does not work here. / I will not come.' },
          { type: 'heading', text: 'Short forms' },
          { type: 'list', items: [
            "is not → isn't, are not → aren't",
            "do not → don't, does not → doesn't, did not → didn't",
            "will not → won't, cannot → can't"
          ]}
        ]
      },
      {
        id: 20,
        title: 'There is / There are',
        description: '"Koi cheez maujood hai"',
        content: [
          { type: 'formula', text: 'There is + singular  |  There are + plural' },
          { type: 'example', text: 'There is a book on the table. / There are two chairs in the room.' },
          { type: 'heading', text: 'Past & Future' },
          { type: 'example', text: 'There was a party yesterday. / There will be a meeting tomorrow.' }
        ]
      },
      /* Baaki Basic chapters (21–30) — structure ready, content add hoga */
      { id: 21, title: 'Possessive — My / Your / His / Her', description: "Apna / tumhara / uska", content: [] },
      { id: 22, title: 'Adverbs — Quickly, Slowly, Very', description: 'Kaise / kab / kitna', content: [] },
      { id: 23, title: 'Much / Many / Some / Any', description: 'Quantity words', content: [] },
      { id: 24, title: 'Like / Want / Need', description: 'Pasand, chaah, zaroorat', content: [] },
      { id: 25, title: 'Time & Date — Days, Months', description: 'Samay kaise bolein', content: [] },
      { id: 26, title: 'Imperative Sentences', description: 'Orders, requests', content: [] },
      { id: 27, title: "Let's & Let", description: 'Suggestion, permission', content: [] },
      { id: 28, title: 'Parts of Speech Overview', description: '8 parts — quick glance', content: [] },
      { id: 29, title: 'Basic Sentence Patterns', description: 'SV, SVO, SVC', content: [] },
      { id: 30, title: 'Interjections', description: 'Wow!, Oh!, Alas!', content: [] }
    ]
  },

  /* ========== HARD: Tenses complete, voice, clauses ========== */
  hard: {
    name: 'Hard',
    chapters: [
      { id: 31, title: 'Verbs Classification', description: 'Transitive, intransitive, linking, V1–V5', content: [] },
      { id: 32, title: 'Auxiliary Verbs', description: 'Be, Do, Have + modals', content: [] },
      { id: 33, title: 'Present Perfect', description: 'Has/Have + V3', content: [] },
      { id: 34, title: 'Present Perfect Continuous', description: 'Since/For', content: [] },
      { id: 35, title: 'Past Perfect', description: 'Had + V3', content: [] },
      { id: 36, title: 'Past Perfect Continuous', description: 'Had been + V-ing', content: [] },
      { id: 37, title: 'Future Continuous & Perfect', description: 'Will be / Will have', content: [] },
      { id: 38, title: 'Sequence of Tenses', description: 'Main + subordinate agreement', content: [] },
      { id: 39, title: 'Modals Part 1 — Can/Could/May/Might/Will/Would', description: 'Certainty, requests', content: [] },
      { id: 40, title: 'Modals Part 2 — Shall/Should/Must/Ought to', description: 'Duty, compulsion', content: [] },
      { id: 41, title: 'Mood of Verbs', description: 'Indicative, imperative, subjunctive', content: [] },
      { id: 42, title: 'Finite vs Non-Finite Verbs', description: 'Tensed vs untensed', content: [] },
      { id: 43, title: 'Infinitives', description: 'To + V1', content: [] },
      { id: 44, title: 'Gerunds', description: 'V-ing as noun', content: [] },
      { id: 45, title: 'Participles', description: 'Present, past, perfect', content: [] },
      { id: 46, title: 'Causative Verbs', description: 'Make/Get/Have', content: [] },
      { id: 47, title: 'Phrasal Verbs', description: 'Separable/inseparable', content: [] },
      { id: 48, title: 'Subject-Verb Agreement (Core)', description: 'Singular/plural matching', content: [] },
      { id: 49, title: 'Subject-Verb Agreement (Advanced)', description: 'Fractions, one of + plural', content: [] },
      { id: 50, title: 'Passive Voice (All Tenses)', description: 'Object focused', content: [] },
      { id: 51, title: 'Passive — Special Structures', description: 'Imperatives, modals, quasi-passive', content: [] },
      { id: 52, title: 'Direct & Indirect Speech (Assertive)', description: 'SON rule', content: [] },
      { id: 53, title: 'Direct & Indirect (Imperative, Optative)', description: 'Commands, wishes', content: [] },
      { id: 54, title: 'Conditional Sentences (All Types)', description: 'Zero, first, second, third, mixed', content: [] },
      { id: 55, title: 'Noun Clauses', description: 'As subject, object, complement', content: [] },
      { id: 56, title: 'Relative Clauses', description: 'Defining vs non-defining', content: [] },
      { id: 57, title: 'Adverb Clauses', description: '9 types', content: [] },
      { id: 58, title: 'Synthesis of Sentences', description: 'Combining simple', content: [] },
      { id: 59, title: 'Transformation (Part 1)', description: 'Affirmative↔Negative etc.', content: [] },
      { id: 60, title: 'Transformation (Part 2)', description: 'Too, degrees, parts of speech', content: [] },
      { id: 61, title: 'Transformation (Part 3)', description: 'Simple↔Compound↔Complex', content: [] },
      { id: 62, title: 'Question Tags', description: "Isn't it?, don't you?", content: [] },
      { id: 63, title: 'Negation & Double Negatives', description: 'Hardly, scarcely, seldom', content: [] },
      { id: 64, title: 'Modifiers & Placement', description: 'Squinting, misplaced', content: [] }
    ]
  },

  /* ========== ADVANCE: Stylistic mastery ========== */
  advance: {
    name: 'Advance',
    chapters: [
      { id: 65, title: 'Inversion', description: 'Seldom, never, hardly at start', content: [] },
      { id: 66, title: 'Parallelism', description: 'Balance in lists', content: [] },
      { id: 67, title: 'Ellipsis & Substitution', description: 'So do I, neither can he', content: [] },
      { id: 68, title: 'Cleft & Pseudo-Cleft', description: 'It was John who...', content: [] },
      { id: 69, title: 'Fronting & Extraposition', description: 'Emphasis movement', content: [] },
      { id: 70, title: 'Nominative Absolute', description: 'Independent noun + participle', content: [] },
      { id: 71, title: 'Punctuation Mechanics', description: 'Complete guide', content: [] },
      { id: 72, title: 'Capitalization & Spelling', description: 'British vs American', content: [] },
      { id: 73, title: 'Figures of Speech', description: 'Simile, metaphor, irony, pun', content: [] },
      { id: 74, title: 'Homophones & Paronyms', description: 'Affect/effect, accept/except', content: [] },
      { id: 75, title: 'Redundancy & Superfluous', description: 'Return back, repeat again', content: [] },
      { id: 76, title: 'Idioms & Collocations', description: 'Fixed expressions', content: [] },
      { id: 77, title: 'Cohesion & Discourse', description: 'Anaphoric, cataphoric', content: [] },
      { id: 78, title: 'Sentence Correction', description: 'Error spotting', content: [] },
      { id: 79, title: 'Sentence Improvement', description: 'Contextual fit', content: [] },
      { id: 80, title: 'Register & Style', description: 'Academic, legal, journalistic', content: [] }
    ]
  }
};
