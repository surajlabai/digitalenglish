const grammarData = {
  basic: {
    name: 'Basic',
    chapters: [
      {
        id: 1,
        title: 'Articles — a, an, the',
        content: [
          { type: 'paragraph', text: 'Articles chhote words hain jo noun se pehle aate hain. Inhe samajhna English grammar ka pehla kadam hai.' },
          { type: 'heading',   text: 'Rule 1: "a" vs "an"' },
          { type: 'formula',   text: 'a + consonant sound  |  an + vowel sound (a, e, i, o, u)' },
          { type: 'example',   text: 'a book, a car, an apple, an hour' },
          { type: 'heading',   text: 'Rule 2: "the" (Definite Article)' },
          { type: 'paragraph', text: '"the" tab use hota hai jab baat kisi specific cheez ki ho jo listener pehle se jaanta ho.' },
          { type: 'example',   text: 'Give me the book (woh specific book jo pata hai).' },
          { type: 'heading',   text: 'Quick Tips' },
          { type: 'list',      items: [
            'Vowel sound se pehle "an" — an apple, an hour (silent h)',
            'Consonant sound se pehle "a" — a university (yu sound)',
            'Pehli baar koi cheez mention ho to "a/an", dobara "the"'
          ]}
        ]
      }
    ]
  },

  hard: {
    name: 'Hard',
    chapters: [
      {
        id: 1,
        title: 'Present Perfect vs Past Simple',
        content: [
          { type: 'heading',   text: 'Present Perfect' },
          { type: 'formula',   text: 'has/have + past participle' },
          { type: 'paragraph', text: 'Jab kaam abhi tak complete ho chuka ho lekin uska time na bataya jaaye.' },
          { type: 'example',   text: 'I have finished my homework. (Kab? nahi bataya)' },
          { type: 'heading',   text: 'Past Simple' },
          { type: 'formula',   text: 'subject + verb (2nd form)' },
          { type: 'paragraph', text: 'Jab specific time bataya jaaye.' },
          { type: 'example',   text: 'I finished my homework yesterday.' }
        ]
      }
    ]
  },

  advance: {
    name: 'Advance',
    chapters: [
      {
        id: 1,
        title: 'Conditionals — Type 2 & 3',
        content: [
          { type: 'heading',   text: 'Type 2 (Unreal present)' },
          { type: 'formula',   text: 'If + past simple,  subject + would + verb' },
          { type: 'example',   text: 'If I had money, I would buy a car.' },
          { type: 'heading',   text: 'Type 3 (Unreal past)' },
          { type: 'formula',   text: 'If + had + past participle,  subject + would have + past participle' },
          { type: 'example',   text: 'If I had studied, I would have passed.' }
        ]
      }
    ]
  }
};
