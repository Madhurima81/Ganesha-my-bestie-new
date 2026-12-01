// GMB Learning Catalog
// Canonical source for Daily Dare + Parent Guide learning content.
// Meanings/affirmations are based on the latest GMB consolidation.
// Keep gameplay success VO, chant pronunciation, and sidebar copy in their own systems.
//
// NOTE: catalog IDs are NOT always identical to the symbol/word keys used by
// ProgressManager / scene code (which use 'belly', 'mahakaya', 'kurumedeva').
// See PROGRESS_KEY_TO_CATALOG_ID in sceneLearningMap.js for the translation —
// do not assume these keys line up 1:1 with saved progress data.

export const LEARNING_CATALOG = {
  // ─────────────────────────────────────────────────────────────
  // Symbol Mountain
  // ─────────────────────────────────────────────────────────────
  mooshika: {
    id: 'mooshika',
    type: 'symbol',
    title: 'Mooshika',
    childMeaning:
      'Big goals can move forward through small, steady steps. I can guide my busy mind and keep going.',
    affirmation: 'I can keep going, one small step at a time.',
    parent: {
      explored:
        'Your child explored how a busy mind can still move something important forward by taking one small step and staying with it.',
      ask:
        'What is something big you want to do? What could one tiny step be?',
      try:
        'Help them choose the smallest useful next step instead of solving the whole problem at once.',
      watchFor:
        'A moment when a task feels too big, or their attention starts jumping away from it.',
    },
    dareIntro: "Mooshika is Ganesha's little friend who helps guide a jumpy mind one tiny step at a time.",
    dailyTries: [
      'Pick one thing you want to do. Do just the first tiny bit today.',
      'Lots of things to do today? Pick one thing to finish first.',
      'What is one thing you started and worked on a little bit today?',
    ],
  },

  bigBelly: {
    id: 'bigBelly',
    type: 'symbol',
    title: 'Big Belly',
    childMeaning:
      'I can have different feelings at the same time and still keep going.',
    affirmation: 'I can have lots of feelings and keep going.',
    parent: {
      explored:
        'Your child explored that different feelings and experiences can fit together; they do not have to get rid of one feeling before continuing.',
      ask:
        'What was one hard feeling and one happy feeling you had today?',
      try:
        'Name two feelings that are both present without trying to fix either one immediately.',
      watchFor:
        'Mixed feelings: excitement and nervousness, happiness and disappointment, pride and worry.',
    },
    dareIntro: "Ganesha's big belly reminds us there is room inside us for all kinds of feelings.",
    dailyTries: [
      'Feeling mad or sad? Take a slow breath in, then let it out slowly.',
      'What feelings did you have today? Sometimes we feel two things at once, like happy and tired.',
      'Have you ever felt two feelings at once, like excited and a little scared?',
    ],
  },

  modak: {
    id: 'modak',
    type: 'symbol',
    title: 'Modak',
    childMeaning:
      'Trying, learning and meaningful effort can bring a good feeling inside.',
    affirmation: 'I can learn, keep trying, and find joy.',
    parent: {
      explored:
        'Your child explored that joy can come from learning and trying—not only from winning or receiving a prize.',
      ask:
        'What was hard at first, but felt good when you kept trying?',
      try:
        'Finish one small thing that takes effort, then pause and notice how it feels.',
      watchFor:
        'Quiet pride or satisfaction after practice, persistence or finally understanding something.',
    },
    dareIntro: 'Modak is a sweet treat that reminds us of the happy feeling of trying and learning.',
    dailyTries: [
      'Finish one small thing you started today. Notice how good it feels when you do it.',
      'Did you make or finish something today? Take a moment to feel proud of yourself.',
      'Think of something you learned or finished. How did you feel when you were done?',
    ],
  },

  trunk: {
    id: 'trunk',
    type: 'symbol',
    title: 'Trunk',
    childMeaning:
      'Some moments need strength. Others need gentleness. I can choose which one is needed.',
    affirmation: 'I can be strong and gentle.',
    parent: {
      explored:
        'Your child explored how the same trunk can use great strength for a heavy task and delicate control for something fragile.',
      ask:
        'What needed strength today? What needed gentleness?',
      try:
        'Find one task that needs firm effort and one that needs gentle hands.',
      watchFor:
        'Using too much force, or being too tentative when strength is actually needed.',
    },
    dareIntro: "Ganesha's trunk can lift heavy logs or pick up tiny flowers, just like knowing when to be strong or gentle.",
    dailyTries: [
      'Someone pushing or not listening? Say no in a strong voice, or ask a grown-up to help.',
      'Is someone feeling sad today? Can you use kind words or do something to help?',
      'When did you stand up for yourself or someone else today? How were you kind and caring?',
    ],
  },

  lotus: {
    id: 'lotus',
    type: 'symbol',
    title: 'Lotus',
    childMeaning:
      'Hard conditions do not stop me from growing.',
    affirmation: 'I can keep growing when things are hard.',
    parent: {
      explored:
        'Your child explored how the lotus can grow and bloom even though the mud around it does not disappear.',
      ask:
        'What is something hard you are still growing through?',
      try:
        'Choose one small action that helps them keep progressing through a difficult situation.',
      watchFor:
        'A setback, difficult practice, friendship problem or challenge that cannot be removed immediately.',
    },
    dareIntro: 'A lotus flower grows clean and bright, even in muddy water, just like how we grow through hard moments.',
    dailyTries: [
      'Try one new thing today, even if it feels hard at first.',
      "Can't do something yet? Try one more time.",
      'Has something felt too hard for you? What helped you keep trying?',
    ],
  },

  eyes: {
    id: 'eyes',
    type: 'symbol',
    title: 'Eyes',
    childMeaning:
      'I can focus on what matters instead of getting pulled by everything around me.',
    affirmation: 'I can focus on what matters.',
    parent: {
      explored:
        'Your child explored looking closely enough to notice the important thing among distractions.',
      ask:
        'What mattered most in that moment?',
      try:
        'Before starting a task, name the one thing that deserves attention first.',
      watchFor:
        'Distraction by interesting but unimportant details, noise, toys or competing tasks.',
    },
    dareIntro: "Ganesha's eyes remind us to pay attention to the things that matter.",
    dailyTries: [
      'Pick one important thing to pay attention to today.',
      "Getting distracted? Look back at what you're doing right now.",
      'Think of a time you picked what mattered most. How did you choose?',
    ],
  },

  ears: {
    id: 'ears',
    type: 'symbol',
    title: 'Ears',
    childMeaning:
      'I do not have to take in every sound or word equally. I can listen for what helps me.',
    affirmation: 'I can listen for what helps me.',
    parent: {
      explored:
        'Your child explored listening deeply and filtering useful or important information from distracting noise.',
      ask:
        'What did you hear today that was actually helpful?',
      try:
        'During one conversation or noisy moment, pause and identify the useful message.',
      watchFor:
        'Getting pulled by every sound, comment or distraction instead of the information that matters.',
    },
    dareIntro: "Ganesha's big ears remind us to listen carefully for words that help us learn and care.",
    dailyTries: [
      'Lots of noise? Listen for one helpful word.',
      'Name one kind or useful thing you heard today.',
      'Listen closely today. What helpful thing can you hear?',
    ],
  },

  tusk: {
    id: 'tusk',
    type: 'symbol',
    title: 'Tusk',
    childMeaning:
      'Something imperfect or broken can still be useful when it serves something important.',
    affirmation: 'I can use what I have to finish what I started.',
    parent: {
      explored:
        'Your child explored that value does not disappear because something is imperfect; what matters is how it can still serve an important purpose.',
      ask:
        'What do you have that could help you finish something you started?',
      try:
        'Take something limited, imperfect or not ideal and find a meaningful use for it.',
      watchFor:
        '"It\'s ruined," "I can\'t use this," or abandoning something because it is not perfect.',
    },
    dareIntro: "Ganesha's broken tusk reminds us to use what we have to finish what we started.",
    dailyTries: [
      'Use what you have to finish something you started today.',
      'Did something break while you were doing a task? Can you use something else to finish it?',
      'Think of a time something broke while you were doing a task. What did you use to finish it?',
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // Shloka River
  // ─────────────────────────────────────────────────────────────
  vakratunda: {
    id: 'vakratunda',
    type: 'shloka',
    title: 'Vakratunda',
    childMeaning:
      'When my first plan does not work, I can change it and find another way.',
    affirmation: 'I can change my plan and try another way.',
    parent: {
      explored:
        'Your child explored flexibility: a blocked path does not mean the goal has to be abandoned.',
      ask:
        'If this way does not work, what else could you try?',
      try:
        'Before helping, invite one genuinely different plan.',
      watchFor:
        'Getting stuck because something "has to" work one particular way.',
    },
    dareIntro: "Vakratunda reminds us that when something isn't working, we can try another way.",
    dailyTries: [
      'Stuck on something today? Try a different way!',
      'First plan not working? Try another way!',
      'Think of a time you changed your plan. How did it go?',
    ],
  },

  mahakaay: {
    id: 'mahakaay',
    type: 'shloka',
    title: 'Mahakaya',
    childMeaning:
      'Being big can mean having room for others, not only being physically strong.',
    affirmation: 'I can make space in my heart for others.',
    parent: {
      explored:
        'Your child explored capacity and inclusion—making space so more people can belong or come along.',
      ask:
        'Who could you make a little more space for today?',
      try:
        'Let someone else\'s idea, turn or need have room alongside their own.',
      watchFor:
        'Excluding someone, insisting only their idea can fit, or struggling to share space or attention.',
    },
    dareIntro: 'Mahakaya reminds us to include others and listen to their ideas.',
    dailyTries: [
      'Include someone in something you do today.',
      'Is someone being left out? Can you invite them to join?',
      'When did you include someone or listen to their idea today?',
    ],
  },

  suryakoti: {
    id: 'suryakoti',
    type: 'shloka',
    title: 'Suryakoti',
    childMeaning:
      'Even when things feel dark, I can look for hope and light inside me.',
    affirmation: 'I can find hope inside me.',
    parent: {
      explored:
        'Your child explored bringing light back to a difficult situation and connecting that light with hope.',
      ask:
        'What gives you a little hope when something feels difficult?',
      try:
        'In a discouraging moment, identify one thing that is still possible or helpful.',
      watchFor:
        '"Nothing will work," discouragement, or giving up because a situation feels dark.',
    },
    dareIntro: 'Suryakoti reminds us to look for something good, even when things go wrong.',
    dailyTries: [
      'Feeling sad or upset? Find one thing that makes you smile!',
      'Something went wrong? Name one thing that is still okay.',
      'Think of a time something went wrong, but things got better. What helped?',
    ],
  },

  samaprabha: {
    id: 'samaprabha',
    type: 'shloka',
    title: 'Samaprabha',
    childMeaning:
      'A first impression can be frightening or confusing. I can look closely and see what is really there.',
    affirmation: 'I can see what is really there.',
    parent: {
      explored:
        'Your child explored checking more carefully instead of letting the first scary impression decide what is true.',
      ask:
        'What did you think at first? What was really there?',
      try:
        'When something seems worrying, pause and look for actual information before deciding.',
      watchFor:
        'Jumping to a conclusion, especially from a shadow, partial view, rumour or first impression.',
    },
    dareIntro: 'Samaprabha reminds us to look carefully before deciding what something is.',
    dailyTries: [
      'Something looks scary or worrying? Look closely before you decide.',
      'Not sure what something is? Take a closer look.',
      'Think of something that looked scary at first. What was it really?',
    ],
  },

  nirvighnam: {
    id: 'nirvighnam',
    type: 'shloka',
    title: 'Nirvighnam',
    childMeaning:
      'I do not have to solve every obstacle at once. I can work through one thing at a time.',
    affirmation: 'I can solve one thing at a time.',
    parent: {
      explored:
        'Your child explored clearing several blockers by dealing with each one separately.',
      ask:
        'What is the first thing in your way?',
      try:
        'Turn a big problem into one first obstacle and one first action.',
      watchFor:
        'Overwhelm when several problems appear together.',
    },
    dareIntro: 'Nirvighnam reminds us to clear things in our way, so we can keep going one step at a time.',
    dailyTries: [
      'Something stopping you? What can you move so you can keep going?',
      "Is something stopping you today? Notice what's in your way.",
      'Think of something that was in your way. How did you clear it?',
    ],
  },

  kuruMeDeva: {
    id: 'kuruMeDeva',
    type: 'shloka',
    title: 'Kuru Me Deva',
    childMeaning:
      'Asking for help can be an active, wise choice when I need support.',
    affirmation: 'I can ask for help when I need it.',
    parent: {
      explored:
        'Your child explored recognising when help is needed, choosing someone appropriate and actually asking.',
      ask:
        'Who could help you with this?',
      try:
        'Let the child make the request themselves instead of the adult arranging help automatically.',
      watchFor:
        'Struggling silently, waiting to be rescued, or immediately demanding that someone solve everything.',
    },
    dareIntro: 'Kurumedeva is a gentle reminder that it is okay to ask for help when we need it.',
    dailyTries: [
      'Need help today? Ask clearly for what you need.',
      'Stuck on something? Tell someone who can help.',
      'Think of a time someone helped you. What got easier?',
    ],
  },

  sarvakaryeshu: {
    id: 'sarvakaryeshu',
    type: 'shloka',
    title: 'Sarvakaryeshu',
    childMeaning:
      'Ganesha\'s wisdom can be remembered in the ordinary things I do.',
    affirmation: 'I can remember Ganesha in everything I do.',
    parent: {
      explored:
        'Your child explored choosing a Ganesha symbol or idea that fits different everyday tasks.',
      ask:
        'Which Ganesha idea could help you with this?',
      try:
        'During one ordinary task, deliberately recall one symbol or shloka learning.',
      watchFor:
        'A real-life moment that mirrors a GMB experience—being stuck, distracted, needing help or facing difficulty.',
    },
    dareIntro: "Sarvakaryeshu reminds us to use Ganesha's strengths in everything we do.",
    dailyTries: [
      "Use one of Ganesha's strengths in something you do today.",
      "Feeling stuck? Use one of Ganesha's strengths, like taking a slow breath or listening.",
      "Which of Ganesha's strengths could help you next time you feel stuck?",
    ],
  },

  sarvada: {
    id: 'sarvada',
    type: 'shloka',
    title: 'Sarvada',
    childMeaning:
      'Ganesha\'s presence can be remembered through the whole day.',
    affirmation: 'Ganesha is always with me.',
    parent: {
      explored:
        'Your child explored remembering Ganesha across morning, afternoon and night—not only during the game or prayer time.',
      ask:
        'When did you remember Ganesha today?',
      try:
        'Pick one ordinary moment in the day to pause and remember Ganesha.',
      watchFor:
        'Thinking of Ganesha only as something connected to festivals, puja or the app.',
    },
    dareIntro: 'Sarvada reminds us that Ganesha is always with us.',
    dailyTries: [
      "What is one of Ganesha's strengths you used today?",
      "Which of Ganesha's strengths would you like to use more often?",
      "Think of one of Ganesha's strengths you can use today.",
    ],
  },
};

export const LEARNING_IDS = Object.keys(LEARNING_CATALOG);

export const SYMBOL_LEARNING_IDS = LEARNING_IDS.filter(
  (id) => LEARNING_CATALOG[id].type === 'symbol'
);

export const SHLOKA_LEARNING_IDS = LEARNING_IDS.filter(
  (id) => LEARNING_CATALOG[id].type === 'shloka'
);

export function getLearningById(id) {
  return LEARNING_CATALOG[id] || null;
}

export default LEARNING_CATALOG;
