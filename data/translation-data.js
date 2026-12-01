/* ============================================================
   TRANSLATION DATA — 75 chapters (Basic 20 / Hard 38 / Advance 17)
   Format for filling sentences:
   { hindi: '...', english: '...', words: ['..','..','..'] }
   words = english sentence ko space se split karke
   ============================================================ */

const translationData = {
  /* ================= BASIC — Stage 1 (Topics 1–20) ================= */
  basic: {
    name: 'Basic',
    chapters: [
      { id: 1,  title: 'Sentence Identification & Word Order', description: 'SVO vs Hindi SOV', sentences: [] },
      { id: 2,  title: 'To Be Verbs — Present', description: 'Is/Am/Are — affirmative, negative, questions', sentences: [] },
      { id: 3,  title: 'To Be Verbs — Past & Future', description: 'Was/Were/Shall be/Will be', sentences: [] },
      { id: 4,  title: "Introductory 'There'", description: 'There is/are/was/will be', sentences: [] },
      { id: 5,  title: "Introductory 'It'", description: 'Time, weather, day, date, distance', sentences: [] },
      { id: 6,  title: "Use of 'To Have' (Possession)", description: 'Has/Have/Had/Will have', sentences: [] },
      { id: 7,  title: 'Demonstratives & Articles in Context', description: 'This/That/These/Those, A/An/The', sentences: [] },
      { id: 8,  title: 'Imperative Sentences', description: 'Order, request, advice, prohibition', sentences: [] },
      { id: 9,  title: "Use of 'Let' & 'Let's'", description: 'Permission & proposals', sentences: [] },
      { id: 10, title: 'Simple Present', description: 'Habits, routines, Do/Does', sentences: [] },
      { id: 11, title: 'Present Continuous', description: 'Is/Am/Are + V-ing', sentences: [] },
      { id: 12, title: 'Present Perfect', description: 'Has/Have + V3', sentences: [] },
      { id: 13, title: 'Present Perfect Continuous', description: 'Since vs For', sentences: [] },
      { id: 14, title: 'Simple Past', description: 'Completed past events, Did + V1', sentences: [] },
      { id: 15, title: 'Past Continuous', description: 'Was/Were + V-ing', sentences: [] },
      { id: 16, title: 'Past Perfect', description: 'Before/After with Had + V3', sentences: [] },
      { id: 17, title: 'Past Perfect Continuous', description: 'Had been + V-ing', sentences: [] },
      { id: 18, title: 'Simple Future', description: 'Will / Shall + V1', sentences: [] },
      { id: 19, title: 'Future Continuous', description: 'Will be + V-ing', sentences: [] },
      { id: 20, title: 'Future Perfect & Perfect Continuous', description: 'Will have + V3 / Will have been', sentences: [] }
    ]
  },

  /* ================= HARD — Stage 2 + 3 (Topics 21–58) ================= */
  hard: {
    name: 'Hard',
    chapters: [
      { id: 21, title: 'Ability & Permission', description: 'Can, Could', sentences: [] },
      { id: 22, title: 'Be Able To (All Tenses)', description: 'Will be able to, have been able to', sentences: [] },
      { id: 23, title: 'Possibility & Blessings', description: 'May, Might, optative wishes', sentences: [] },
      { id: 24, title: 'Duty, Advice & Necessity', description: 'Should, Must, Ought to', sentences: [] },
      { id: 25, title: 'Past Modals', description: 'Should have / Could have / Must have + V3', sentences: [] },
      { id: 26, title: 'Past Habits', description: 'Used to & Would', sentences: [] },
      { id: 27, title: 'Marginals: Need & Dare', description: 'Main verb vs marginal modal', sentences: [] },
      { id: 28, title: 'Compulsion Structures', description: 'Has to / Have to / Had to / Will have to', sentences: [] },
      { id: 29, title: 'Planned Actions', description: 'Is/Am/Are/Was/Were + to', sentences: [] },
      { id: 30, title: 'Imminent Actions', description: 'About to / Going to', sentences: [] },
      { id: 31, title: 'Desire & Willingness', description: 'Want to / Would like to', sentences: [] },
      { id: 32, title: 'Fondness & Habits', description: 'Fond of / Habit of + Gerund', sentences: [] },
      { id: 33, title: 'Continuation & Repetition', description: 'Keep on / Go on', sentences: [] },
      { id: 34, title: 'Beginning & Ending Actions', description: 'Start / Begin / Stop — "lagna"', sentences: [] },
      { id: 35, title: 'Know How To', description: 'Skill & method', sentences: [] },
      { id: 36, title: 'Had Better & Would Rather', description: 'Strong advice & preference', sentences: [] },
      { id: 37, title: 'Supposed To & Bound To', description: 'Expectation, rules, certainty', sentences: [] },
      { id: 38, title: 'Exclamatory Sentences', description: 'What a, How, Alas, Hurrah, Bravo', sentences: [] },
      { id: 39, title: 'Passive Voice (All Tenses)', description: 'Object-focused sentences', sentences: [] },
      { id: 40, title: 'Passive of Modals & Imperatives', description: 'Can be done, Let it be done, You are requested', sentences: [] },
      { id: 41, title: 'Causative Verbs', description: 'Make, Get, Have, Cause', sentences: [] },
      { id: 42, title: 'Infinitives in Translation', description: 'To + V1, Too...to, Enough to', sentences: [] },
      { id: 43, title: 'Gerunds in Translation', description: 'V-ing as subject/object, worth seeing', sentences: [] },
      { id: 44, title: 'Participles', description: 'Present (-ing), Past (-ed), Perfect (Having V3)', sentences: [] },
      { id: 45, title: 'Degrees of Comparison', description: 'Positive/Comparative/Superlative, double comparatives', sentences: [] },
      { id: 46, title: 'Zero & First Conditional', description: 'If + Present → Future', sentences: [] },
      { id: 47, title: 'Second & Third Conditional', description: 'If I were..., If + Had V3 → Would have V3', sentences: [] },
      { id: 48, title: "Mixed Conditionals & 'Unless'", description: 'Unless, Lest...should, hypothetical shifts', sentences: [] },
      { id: 49, title: 'Relative Clauses', description: 'Who/Whom/Whose/Which/That', sentences: [] },
      { id: 50, title: 'Noun Clauses', description: 'That / What / Whether / If', sentences: [] },
      { id: 51, title: 'Adverbial Clauses of Time & Place', description: 'As soon as, No sooner...than, Until, While', sentences: [] },
      { id: 52, title: 'Adverbial Clauses of Reason/Result/Purpose', description: 'Because, Since, So...that, In order that', sentences: [] },
      { id: 53, title: 'Adverbial Clauses of Contrast & Concession', description: 'Although, Though, However, Despite', sentences: [] },
      { id: 54, title: 'Direct & Indirect Speech', description: 'Reporting dialogues, sequence of tenses', sentences: [] },
      { id: 55, title: 'Question Tags & Emphatic Sentences', description: "Isn't it?, Do come, It is I who...", sentences: [] },
      { id: 56, title: 'Prepositional Phrases & Fixed Prepositions', description: 'According to, On behalf of, By dint of', sentences: [] },
      { id: 57, title: 'Correlative Conjunctions', description: 'Not only...but also, Either...or, Both...and', sentences: [] },
      { id: 58, title: 'Punctuation & Capitalization', description: 'Commas, colons, semicolons, dashes', sentences: [] }
    ]
  },

  /* ================= ADVANCE — Stage 4 (Topics 59–75) ================= */
  advance: {
    name: 'Advance',
    chapters: [
      { id: 59, title: 'Idioms & Phrasal Verbs', description: 'Sense-for-sense translation', sentences: [] },
      { id: 60, title: 'Proverbs & Sayings', description: 'Might is right, All that glitters...', sentences: [] },
      { id: 61, title: 'Collocations & Natural Word Choice', description: 'Make a mistake, Take an exam, Heavy rain', sentences: [] },
      { id: 62, title: 'Subjunctive Mood & Unreal Wishes', description: 'I wish I were, As if, It is high time', sentences: [] },
      { id: 63, title: 'Inversion for Emphasis', description: 'Seldom have I seen, Never before, Not only did he', sentences: [] },
      { id: 64, title: 'Participle & Nominative Absolute', description: 'The sun having risen, the fog disappeared', sentences: [] },
      { id: 65, title: 'Cleft Sentences & Ellipsis', description: 'What I need is..., avoiding repetition', sentences: [] },
      { id: 66, title: 'Register, Tone & Politeness Levels', description: 'Formal, informal, literary, colloquial', sentences: [] },
      { id: 67, title: 'Untranslatable & Cultural Terms', description: 'Transliteration, cultural equivalents', sentences: [] },
      { id: 68, title: 'Paragraph Cohesion & Discourse Markers', description: 'Furthermore, Nevertheless, Consequently', sentences: [] },
      { id: 69, title: 'Story & Narrative Passage', description: 'Tense consistency, dialogue flow', sentences: [] },
      { id: 70, title: 'Newspaper & Journalistic Translation', description: 'Headlines, passive reporting, political terms', sentences: [] },
      { id: 71, title: 'Official, Administrative & Legal', description: 'Notices, government orders, statutory phrasing', sentences: [] },
      { id: 72, title: 'Commercial & Business Correspondence', description: 'Business letters, proposals, emails', sentences: [] },
      { id: 73, title: 'Scientific, Technical & Academic', description: 'Objective tone, passive constructions', sentences: [] },
      { id: 74, title: 'Precis & Summary Translation', description: 'Condensing while preserving meaning', sentences: [] },
      { id: 75, title: 'Common Translation Errors & Proofreading', description: 'MTI, false friends, tense drift', sentences: [] }
    ]
  }
};
