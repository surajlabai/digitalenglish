/* ============================================================
   GRAMMAR DATA — 80 chapters (Basic 30 / Hard 34 / Advance 16)
   Format for filling content blocks:
   { type: 'heading' | 'paragraph' | 'formula' | 'example' | 'list', ... }
   list uses: { type: 'list', items: ['..','..'] }
   ============================================================ */

const grammarData = {
  /* ================= BASIC — Module 1 + 2 (Topics 1–30) ================= */
  basic: {
    name: 'Basic',
    chapters: [
      { id: 1,  title: 'Alphabet, Letters & Phonetics Basics', description: 'Vowels, consonants, syllables, spelling rules', content: [] },
      { id: 2,  title: 'Words, Morphemes & Word Formation', description: 'Roots, prefixes, suffixes, compounding', content: [] },
      { id: 3,  title: 'Phrases & Their Types', description: 'Noun, verb, adjective, adverb, prepositional phrases', content: [] },
      { id: 4,  title: 'Clauses & Their Types', description: 'Independent vs dependent clause', content: [] },
      { id: 5,  title: 'The Sentence: Parts & Elements', description: 'Subject, predicate, objects, complement, adjunct', content: [] },
      { id: 6,  title: 'Kinds of Sentences (By Function)', description: 'Assertive, interrogative, imperative, optative, exclamatory', content: [] },
      { id: 7,  title: 'Kinds of Sentences (By Structure)', description: 'Simple, compound, complex, compound-complex', content: [] },
      { id: 8,  title: 'Overview of Parts of Speech', description: 'All 8 parts of speech by function', content: [] },
      { id: 9,  title: 'Basic Sentence Patterns', description: 'SV, SVO, SVC, SVA, SVOO, SVOC', content: [] },
      { id: 10, title: 'Articles (Indefinite & Definite)', description: 'A, An, The; phonetic rules', content: [] },
      { id: 11, title: 'Omission & Repetition of Articles', description: 'Zero article rules', content: [] },
      { id: 12, title: 'Determiners & Quantifiers', description: 'Some, any, much, many, few, little, each, every', content: [] },
      { id: 13, title: 'Nouns: Classification', description: 'Proper, common, collective, material, abstract', content: [] },
      { id: 14, title: 'Nouns: Number', description: 'Regular/irregular plurals, foreign plurals', content: [] },
      { id: 15, title: 'Nouns: Gender', description: 'Masculine, feminine, common, neuter', content: [] },
      { id: 16, title: 'Nouns: Case', description: "Nominative, objective, vocative, possessive ('s vs of)", content: [] },
      { id: 17, title: 'Pronouns: Personal & Possessive', description: 'Subject/object forms, 231 & 123 rule', content: [] },
      { id: 18, title: 'Pronouns: Reflexive & Emphatic', description: '-self/-selves forms, verbs taking/avoiding them', content: [] },
      { id: 19, title: 'Pronouns: Demonstrative, Indefinite, Distributive', description: 'This/that, one/none/somebody, each/either/neither', content: [] },
      { id: 20, title: 'Pronouns: Relative & Interrogative', description: 'Who vs whom, whose, which, that', content: [] },
      { id: 21, title: 'Adjectives: Kinds & Positions', description: 'Quality, quantity, number, attributive vs predicative', content: [] },
      { id: 22, title: 'Order of Adjectives (OSASCOMP)', description: 'Opinion, size, age, shape, color, origin, material, purpose', content: [] },
      { id: 23, title: 'Degrees of Comparison', description: 'Positive, comparative, superlative, Latin comparatives', content: [] },
      { id: 24, title: 'Adverbs: Kinds & Formation', description: 'Manner, place, time, frequency, degree, reason', content: [] },
      { id: 25, title: 'Position & Order of Adverbs', description: 'MPT rule, hard vs hardly, late vs lately', content: [] },
      { id: 26, title: 'Prepositions: Simple, Compound, Phrasal', description: 'Place, time, direction, agency, instrument', content: [] },
      { id: 27, title: 'Fixed & Appropriate Prepositions', description: 'Prepositions after nouns, adjectives, verbs', content: [] },
      { id: 28, title: 'Conjunctions: Coordinating & Correlative', description: 'FANBOYS, Not only...but also, No sooner...than', content: [] },
      { id: 29, title: 'Conjunctions: Subordinating', description: 'Time, cause, purpose, condition, concession', content: [] },
      { id: 30, title: 'Interjections & Discourse Particles', description: 'Joy, sorrow, surprise, approval, attention', content: [] }
    ]
  },

  /* ================= HARD — Module 3 + 4 (Topics 31–64) ================= */
  hard: {
    name: 'Hard',
    chapters: [
      { id: 31, title: 'Verbs: Classification & Forms', description: 'Transitive, intransitive, linking, V1–V5', content: [] },
      { id: 32, title: 'Auxiliary Verbs (Primary & Modal)', description: 'Be, Do, Have, characteristics of modals', content: [] },
      { id: 33, title: 'Stative vs. Dynamic Verbs', description: 'Perception, emotion, possession, thought', content: [] },
      { id: 34, title: 'Present Tense (All 4 Aspects)', description: 'Simple, continuous, perfect, perfect continuous', content: [] },
      { id: 35, title: 'Past Tense (All 4 Aspects)', description: 'Sequence of past events', content: [] },
      { id: 36, title: 'Future Tense (All 4 Aspects)', description: 'Will/shall, going to, future perfect', content: [] },
      { id: 37, title: 'Sequence of Tenses', description: 'Main + subordinate clause agreement', content: [] },
      { id: 38, title: 'Modal Auxiliaries (Part 1)', description: 'Can, could, may, might, will, would', content: [] },
      { id: 39, title: 'Modal Auxiliaries (Part 2)', description: 'Shall, should, must, ought to, used to, need, dare', content: [] },
      { id: 40, title: 'Mood of Verbs', description: 'Indicative, imperative, subjunctive', content: [] },
      { id: 41, title: 'Finite vs. Non-Finite Verbs', description: 'Tensed vs untensed verbals', content: [] },
      { id: 42, title: 'The Infinitive', description: 'To-infinitive, bare, split, perfect, passive', content: [] },
      { id: 43, title: 'The Gerund', description: 'Verbal noun, possessive before gerund', content: [] },
      { id: 44, title: 'The Participle', description: 'Present -ing, past -ed, perfect having V3, dangling', content: [] },
      { id: 45, title: 'Causative & Factitive Verbs', description: 'Make, let, have, get, help', content: [] },
      { id: 46, title: 'Phrasal Verbs & Prepositional Verbs', description: 'Separable/inseparable, idiomatic meanings', content: [] },
      { id: 47, title: 'Subject-Verb Agreement (Core)', description: 'Compound subjects, collective nouns, either/neither', content: [] },
      { id: 48, title: 'Subject-Verb Agreement (Advanced)', description: 'Fractions, percentages, one of + plural, a number vs the number', content: [] },
      { id: 49, title: 'Active & Passive Voice (Tense Rules)', description: 'Conversion across 8 active tenses', content: [] },
      { id: 50, title: 'Active & Passive Voice (Special)', description: 'Imperatives, interrogatives, modals, quasi-passive', content: [] },
      { id: 51, title: 'Direct & Indirect Speech (Assertive & Interrogative)', description: 'SON rule, yes/no & Wh-questions', content: [] },
      { id: 52, title: 'Direct & Indirect Speech (Imperative, Optative, Exclamatory)', description: 'Commands, requests, wishes, exclamations', content: [] },
      { id: 53, title: 'Conditional Sentences (All Types)', description: 'Zero, first, second, third, mixed; inversion', content: [] },
      { id: 54, title: 'Subordinate Noun Clauses', description: 'As subject, object, complement, apposition', content: [] },
      { id: 55, title: 'Subordinate Adjective (Relative) Clauses', description: 'Defining vs non-defining, reduced relatives', content: [] },
      { id: 56, title: 'Subordinate Adverb Clauses', description: '9 types — time, place, reason, purpose, result, condition, concession, comparison, manner', content: [] },
      { id: 57, title: 'Synthesis of Sentences', description: 'Combining simple into compound/complex', content: [] },
      { id: 58, title: 'Transformation (Part 1)', description: 'Affirmative↔Negative, Assertive↔Interrogative, ↔Exclamatory', content: [] },
      { id: 59, title: 'Transformation (Part 2)', description: 'Removing/adding Too, degrees of comparison, parts of speech', content: [] },
      { id: 60, title: 'Transformation (Part 3)', description: 'Simple ↔ Compound ↔ Complex', content: [] },
      { id: 61, title: 'Question Tags & Short Responses', description: 'Positive/negative tags, exceptions', content: [] },
      { id: 62, title: 'Negation & Double Negatives', description: 'Hardly, scarcely, barely, seldom; avoiding double negatives', content: [] },
      { id: 63, title: 'Apposition & Parenthetical Elements', description: 'Restrictive vs non-restrictive appositives', content: [] },
      { id: 64, title: 'Modifiers & Placement Rules', description: 'Squinting, misplaced, only/even/just placement', content: [] }
    ]
  },

  /* ================= ADVANCE — Module 5 (Topics 65–80) ================= */
  advance: {
    name: 'Advance',
    chapters: [
      { id: 65, title: 'Inversion (Partial & Complete)', description: 'Seldom, never, hardly at start; So/Neither', content: [] },
      { id: 66, title: 'Parallelism', description: 'Balance in lists, comparisons, paired conjunctions', content: [] },
      { id: 67, title: 'Ellipsis & Substitution', description: 'So do I, neither can he, one/ones', content: [] },
      { id: 68, title: 'Cleft & Pseudo-Cleft Sentences', description: 'It was John who..., What matters is...', content: [] },
      { id: 69, title: 'Fronting & Extraposition', description: 'Emphasis fronting, anticipatory It', content: [] },
      { id: 70, title: 'Nominative Absolute Construction', description: 'Independent noun + participle', content: [] },
      { id: 71, title: 'Punctuation Mechanics', description: 'Period, comma, semicolon, colon, apostrophe, hyphen, em-dash', content: [] },
      { id: 72, title: 'Capitalization & Spelling Conventions', description: 'Title case, British vs American spelling', content: [] },
      { id: 73, title: 'Figures of Speech & Literary Devices', description: 'Simile, metaphor, personification, hyperbole, irony', content: [] },
      { id: 74, title: 'Confusing Words (Homophones & Paronyms)', description: 'Affect/effect, accept/except, principle/principal', content: [] },
      { id: 75, title: 'Redundancy & Superfluous Expressions', description: 'Return back, repeat again, final conclusion', content: [] },
      { id: 76, title: 'Idioms, Proverbs & Collocations', description: 'Verb-noun, adj-noun, adv-adj pairings', content: [] },
      { id: 77, title: 'Cohesion, Coherence & Discourse Markers', description: 'Anaphoric/cataphoric, transitional adverbs', content: [] },
      { id: 78, title: 'Sentence Correction & Error Spotting', description: 'Checklist for grammatical/structural errors', content: [] },
      { id: 79, title: 'Sentence Improvement & Cloze Mechanics', description: 'Contextual word choice, stylistic conciseness', content: [] },
      { id: 80, title: 'Register, Style & Formal vs. Informal', description: 'Academic, legal, journalistic, conversational norms', content: [] }
    ]
  }
};
