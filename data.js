/**
 * C&S — THE QUESTION CLUB (The Lyna Edition ❤️)
 * Mixed & personalized question bank with Lyna's real answers & suggested answers.
 *
 * AUTOMATIC EMAIL DELIVERY:
 * 1. Go to https://web3forms.com and enter your email to get a free Access Key.
 * 2. Paste your key below between the quotes to receive his answers by email automatically!
 */
const WEB3FORMS_ACCESS_KEY = "18b84b7c-0105-449a-ab16-3d15a1814034";

const QUIZ_CHAPTERS = [
  {
    id: "get-to-know-me",
    number: "01",
    kicker: "THE LITTLE THINGS",
    title: "Get to Know Me",
    subtitle: "Small details, big discoveries.",
    duration: "5–7 min",
    cta: "Let's play",
    variant: "paper",
    mode: "discovery",
    icon: "book",
    questions: [
      {
        prompt: "What's my favorite color?",
        options: ["Sage / Forest Green", "Olive / Mint", "Deep Crimson", "Warm Cream"],
        herAnswerIndex: 0,
        note: "Green—always my favorite."
      },
      {
        prompt: "When I'm upset, do I immediately explain what's wrong?",
        options: [
          "Not necessarily—I need time to understand my feelings first",
          "Yes, I explain everything right away",
          "I write a long paragraph immediately",
          "I forget about it in five minutes"
        ],
        herAnswerIndex: 0,
        note: "Sometimes I need time to understand my feelings before explaining them."
      },
      {
        prompt: "كي نكون مضغوطة، واش نحتاج أكثر: حلول ولا واحد يسمعلي؟",
        options: [
          "واحد يسمعلي ويفهمني قبل ما يحاول يصلح كلش",
          "حلول عملية مباشرة",
          "تغيير الموضوع تماماً",
          "نبقى وحدي بدون كلام"
        ],
        herAnswerIndex: 0,
        note: "Sometimes I just need someone to listen and understand me before trying to fix everything."
      },
      {
        prompt: "Am I more of a morning person or a night owl?",
        options: ["100% a night owl", "Late-night thinker, slow mornings", "Mostly a morning person", "Depends on the day"],
        herAnswerIndex: 0,
        note: "Night owl, no doubt."
      },
      {
        prompt: "واش هي الحاجة الصغيرة لي تقدر تفرحني بزاف؟ (Choose multiple)",
        multiSelect: true,
        options: ["A warm hug", "Chocolate", "A handwritten note", "A surprise coffee"],
        herAnswerIndices: [0, 1],
        note: "A hug and chocolate—instant happiness."
      },
      {
        prompt: "كي نسكت، هل معناها راني بخير؟",
        options: [
          "لا، ساعات يكون عندي بزاف أفكار وما نعرفش نعبر عليها",
          "إيه، ديما معناها راني بخير",
          "معناها راني نعسانة برك",
          "معناها راني مشغولة بالتليفون"
        ],
        herAnswerIndex: 0,
        note: "Not always. Sometimes I have too many thoughts and don't know how to express them."
      },
      {
        prompt: "What do I need when I doubt myself?",
        options: [
          "Reassurance, patience, and someone who believes in me",
          "Tough love and criticism",
          "To be left completely alone",
          "A distraction"
        ],
        herAnswerIndex: 0,
        note: "Reassurance, patience, and someone who believes in me."
      },
      {
        prompt: "What's one thing I could talk about for hours? (Choose multiple)",
        multiSelect: true,
        options: ["AI & technology", "Writing", "Constantine", "Movies & series"],
        herAnswerIndices: [0, 1, 2],
        note: "AI, writing, and Constantine—I could talk about all three for hours."
      },
      {
        prompt: "Do I prefer someone who gives me space or someone who checks on me?",
        options: [
          "Both—respect my space without making me feel forgotten",
          "Only give me space",
          "Check on me every 5 minutes",
          "Wait until I text first"
        ],
        herAnswerIndex: 0,
        note: "Both. I need someone who respects my space but doesn't make me feel forgotten."
      },
      {
        prompt: "What's something I really dislike?",
        options: ["Lying", "Breaking promises", "Being ignored", "Fake people"],
        herAnswerIndex: 0,
        note: "Lying—honesty is everything to me."
      }
    ]
  },
  {
    id: "would-you-rather",
    number: "02",
    kicker: "THIS OR THAT",
    title: "Would You Rather",
    subtitle: "Impossible choices for two.",
    duration: "4–6 min",
    cta: "Let's play",
    variant: "blush",
    mode: "would-you-rather",
    icon: "arrows",
    questions: [
      {
        prompt: "Would I rather have a peaceful home or a luxurious lifestyle?",
        options: ["A peaceful home", "A luxurious lifestyle"],
        herAnswerIndex: 0,
        note: "A peaceful home. Comfort and emotional security matter more to me."
      },
      {
        prompt: "نفضل راجل يسمعلي ويفهمني ولا واحد ديما يعطيني حلول؟",
        options: ["يسمعلي ويفهمني الأول", "ديما يعطيني حلول"],
        herAnswerIndex: 0,
        note: "Someone who listens and understands me first, then helps me find solutions."
      },
      {
        prompt: "Would I rather receive flowers unexpectedly or have someone remember something I mentioned months ago?",
        options: ["Receive flowers unexpectedly", "Remember something I mentioned months ago"],
        herAnswerIndex: 1,
        note: "Remembering something small I mentioned. It shows real attention."
      },
      {
        prompt: "قهوة الصباح معاك في البلكون ولا سهرة تحت النجوم؟",
        options: ["قهوة الصباح معاك في البلكون", "سهرة تحت النجوم"],
        herAnswerIndex: 0,
        note: "Morning coffee together on the balcony."
      },
      {
        prompt: "Would I rather solve an argument immediately or take time to calm down first?",
        options: ["Solve it immediately", "Take time to calm down first"],
        herAnswerIndex: 1,
        note: "Take some time to calm down, then talk honestly."
      },
      {
        prompt: "Cook dinner together or order our favorite food in pajamas?",
        options: ["Cook dinner together", "Order food in pajamas"],
        herAnswerIndex: 0,
        note: "Cooking together."
      },
      {
        prompt: "Would I rather be loved loudly or consistently?",
        options: ["Loved loudly", "Loved consistently"],
        herAnswerIndex: 1,
        note: "Consistently. I want affection I can feel through actions, not just words."
      },
      {
        prompt: "نفضل نسمع 'I understand' ولا 'Don't worry, everything will be okay'؟",
        options: ["I understand", "Don't worry, everything will be okay"],
        herAnswerIndex: 0,
        note: "I want to feel understood before being reassured."
      }
    ]
  },
  {
    id: "how-well-do-you-know-me",
    number: "03",
    kicker: "THE LOVE QUIZ",
    title: "How Well Do You Know Me?",
    subtitle: "Guess first, reveal together.",
    duration: "5–7 min",
    cta: "Let's play",
    variant: "crimson",
    mode: "scored",
    icon: "heart",
    questions: [
      {
        prompt: "واش كنت طفلة هادئة ولا شقية؟",
        options: ["هادئة (Calme)", "شقية بزاف", "على حساب الناس", "عنيدة برك"],
        herAnswerIndex: 0,
        note: "Calme!"
      },
      {
        prompt: "What do you think I needed most when I was little?",
        options: ["More games", "More quiet time", "More books", "More sweets"],
        herAnswerIndex: 0,
        note: "More games!"
      },
      {
        prompt: "Was I the kind of child who expressed her feelings easily?",
        options: ["Yes, but I chose silence", "No, never", "Yes, I told everyone everything", "Only when I was angry"],
        herAnswerIndex: 0,
        note: "Yes, but I chose silence."
      },
      {
        prompt: "What kind of relationship do I hope to have between my future husband and my family?",
        options: [
          "Everyone in his limits, with mutual respect",
          "No boundaries at all",
          "Completely distant",
          "Only formal visits"
        ],
        herAnswerIndex: 0,
        note: "Everyone in his limits."
      },
      {
        prompt: "If I suddenly became rich, what's the first thing I'd buy?",
        options: [
          "A dream PC setup with an RTX 5090",
          "The latest MacBook Pro & studio desk",
          "Plane tickets for us",
          "A dream house"
        ],
        herAnswerIndex: 0,
        note: "RTX 5090 setup, no hesitation!"
      },
      {
        prompt: "كي نتقلق، واش هي أول حاجة تبان عليا؟",
        options: ["نسكت ونحب نرقد", "نسكت ونبعد شوية", "نولي نرد باختصار", "يتبدل صوتي"],
        herAnswerIndex: 0,
        note: "I go quiet and just want to sleep it off."
      },
      {
        prompt: "What's my biggest weakness?",
        options: ["Losing you", "Overthinking everything", "Caring too much", "Being too sensitive sometimes"],
        herAnswerIndex: 0,
        note: "You're my biggest soft spot."
      },
      {
        prompt: "What kind of compliment would make me genuinely happy? (Choose multiple)",
        multiSelect: true,
        options: [
          "Telling me you're proud of me",
          "Complimenting my eyes",
          "Noticing a small effort I made",
          "Complimenting my smile"
        ],
        herAnswerIndices: [0, 1],
        note: "Being proud of me and complimenting my eyes!"
      },
      {
        prompt: "What's something I want to improve about myself?",
        options: ["Stop overthinking", "Be more patient", "Take better care of myself", "Express my feelings more easily"],
        herAnswerIndex: 0,
        note: "Working on quieting the overthinking."
      },
      {
        prompt: "If I could master one skill instantly, what would it be?",
        options: ["Being a chef for you", "Speaking multiple languages", "Photography & art", "Playing a musical instrument"],
        herAnswerIndex: 0,
        note: "Cooking amazing meals just for you!"
      }
    ]
  },
  {
    id: "deep-conversations",
    number: "04",
    kicker: "A LITTLE CLOSER",
    title: "Deep Conversations",
    subtitle: "For when midnight gets honest.",
    duration: "8–12 min",
    cta: "Let's talk",
    variant: "paper",
    mode: "open-ended",
    icon: "chat",
    questions: [
      {
        prompt: "Do you think my childhood made me the person I am today? In what ways?",
        note: "Take your time—she'll read your answer later ♡"
      },
      {
        prompt: "If you could meet little Lyna, what would you tell her?",
        note: "Write from the heart."
      },
      {
        prompt: "واش أكثر حاجة نحب تكون موجودة في دارنا في المستقبل؟",
        note: "Love, respect, warmth, communication, and peace."
      },
      {
        prompt: "What qualities do I want most in my future husband?",
        note: "Tell her what you see."
      },
      {
        prompt: "واش نحب في راجلي المستقبلي كي نكون معصبة ولا حزينة؟",
        note: "Saved just for her to read."
      },
      {
        prompt: "What do you think I overthink the most?",
        note: "Be honest—she's curious."
      },
      {
        prompt: "When I say 'It's okay', do you think it always means everything is okay?",
        note: "No wrong answers here."
      },
      {
        prompt: "What do I want my husband to understand about me that I might not always say out loud?",
        note: "Take a moment and write it out."
      },
      {
        prompt: "What does being loved properly mean to me?",
        note: "Your honest thoughts for Lyna."
      },
      {
        prompt: "What's one question you wish you could ask me but haven't yet?",
        note: "Your last deep question—ask away ♡"
      }
    ]
  }
];

const SPECIAL_RANDOM_CARDS = [
  {
    id: "little-lyna",
    badge: "✦ SPECIAL CARD · THE LITTLE LYNA",
    prompt: "What do you think I would tell my younger self if I could go back in time?",
    note: "A little midnight reflection—saved for Lyna."
  },
  {
    id: "family-question",
    badge: "✦ SPECIAL CARD · THE FAMILY QUESTION",
    prompt: "What's one thing you think I want to recreate in my future family?",
    note: "Saved for her to read ♡"
  },
  {
    id: "midnight-wish",
    badge: "✦ SPECIAL CARD · THE 00:00 WISH",
    prompt: "If I could make one wish for my future family, what do you think it would be?",
    note: "A little midnight magic—saved for Lyna."
  },
  {
    id: "husband-test",
    badge: "✦ SPECIAL CARD · THE HUSBAND TEST",
    prompt: "If I have a difficult day and don't want to talk, how would I want my husband to treat me?",
    note: "Let's see how you'd care for her."
  },
  {
    id: "future-home",
    badge: "✦ SPECIAL CARD · THE FUTURE HOME",
    prompt: "Describe what you think my dream home and family life look like.",
    note: "Paint the picture for her."
  },
  {
    id: "one-never-asked",
    badge: "✦ SPECIAL CARD · THE ONE I NEVER ASKED",
    prompt: "What's something about my childhood, family, or dreams that you genuinely want to know?",
    note: "Ask her anything ♡"
  }
];
