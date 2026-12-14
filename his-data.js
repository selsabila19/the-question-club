/**
 * C&S — THE QUESTION CLUB
 * HIS SIDE OF THE STORY (5 Chapters + 7 Special Cards)
 * Every question has tailored, logical options + free space for his own words.
 */

const HIS_CHAPTERS = [
  {
    id: "the-little-boy",
    number: "01",
    title: "The Little Boy",
    subtitle: "Before you became the man I know today.",
    questions: [
      {
        prompt: "What were you like as a child: quiet, playful, stubborn or mischievous?",
        options: ["Quiet & observant", "Playful & energetic", "A little stubborn", "Mischievous"]
      },
      {
        prompt: "What's your happiest childhood memory?",
        options: ["Playing outside with friends until sunset", "Family holidays & gatherings", "A special trip or gift I'll never forget", "Simple weekends at home"]
      },
      {
        prompt: "What game or activity could keep you busy for hours?",
        options: ["Video games", "Football / outdoor sports", "Building or fixing things", "Drawing, reading or watching cartoons"]
      },
      {
        prompt: "Who did you feel closest to when you were little?",
        options: ["My mom", "My dad", "My sibling(s)", "My grandparents"]
      },
      {
        prompt: "What was your biggest childhood dream?",
        options: ["Traveling the world", "Becoming a hero / athlete", "Building something big", "Having a happy, peaceful life"]
      },
      {
        prompt: "What did you want to become when you grew up?",
        options: ["Engineer / Tech / Scientist", "Doctor / Pilot", "Footballer / Athlete", "Businessman / Entrepreneur"]
      },
      {
        prompt: "Were you comfortable expressing your feelings as a child?",
        options: ["Yes, naturally", "Not really, I kept things inside", "Only with one or two people", "I'm still learning to"]
      },
      {
        prompt: "What's something you miss about being a kid?",
        options: ["Having zero stress or responsibilities", "The simplicity of every day", "Playing without worrying about time", "Feeling carefree"]
      },
      {
        prompt: "If you could spend one day with your younger self, what would you do?",
        options: ["Tell him everything will be okay", "Play his favorite game together", "Give him a big hug & listen", "Encourage him to dream even bigger"]
      },
      {
        prompt: "Was there something you wished adults understood about you?",
        options: ["That I was trying my best", "That I felt things deeply even when quiet", "That I needed patience, not pressure", "That I had my own way of thinking"]
      },
      {
        prompt: "What's one childhood memory that still makes you smile?",
        options: ["A funny moment with my friends", "A proud moment with my parents", "A Eid / holiday morning", "A silly mistake that became a great story"]
      }
    ]
  },
  {
    id: "family-and-roots",
    number: "02",
    title: "Family & Roots",
    subtitle: "The people and moments that shaped you.",
    questions: [
      {
        prompt: "How would you describe your relationship with your family?",
        options: ["Very close & warm", "Respectful & supportive", "Quietly caring", "Complicated but loving"]
      },
      {
        prompt: "شكون أقرب شخص ليك في عائلتك؟ وعلاش؟",
        options: ["أمي", "أبي", "أخي / أختي", "كلهم قراب ليا"]
      },
      {
        prompt: "What's something your parents taught you that you still carry today?",
        options: ["Honesty & keeping my word", "Respecting others", "Working hard & staying patient", "Taking care of the people I love"]
      },
      {
        prompt: "What role do you usually have in your family?",
        options: ["The responsible / reliable one", "The calm peacemaker", "The funny one who lightens the mood", "The quiet observer"]
      },
      {
        prompt: "What's your favorite family tradition or memory?",
        options: ["Eid mornings & big family meals", "Weekend gatherings at home", "Road trips & vacations together", "Late-night talks & tea"]
      },
      {
        prompt: "Is it easy for you to talk to your family about your problems?",
        options: ["Yes, I share openly", "Sometimes, depending on the problem", "Not really, I prefer handling it alone", "Only with one specific person"]
      },
      {
        prompt: "What does being a good son mean to you?",
        options: ["Respecting & honoring my parents", "Being there for them when they need me", "Making them proud", "All of the above"]
      },
      {
        prompt: "واش هي الحاجة لي تعلمتها من عائلتك وما تحبش تنساها؟",
        options: ["الاحترام والكرامة", "التعاون والمحبة", "الصبر وقت الشدة", "الصدق في كلش"]
      },
      {
        prompt: "What's one thing you would like to do differently in your future family?",
        options: ["More open emotional communication", "More quality time together", "Less stress & more patience", "Creating new traditions"]
      },
      {
        prompt: "How important is family involvement in your personal decisions?",
        options: ["Very important—I value their advice", "I listen, then decide for myself", "I prefer keeping personal choices private", "Depends on the decision"]
      },
      {
        prompt: "What does having a peaceful home mean to you?",
        options: ["A place with zero tension & full love", "Respect, laughter & comfort", "Somewhere you can truly be yourself", "All of the above"]
      },
      {
        prompt: "What family value would you never want to lose?",
        options: ["Loyalty & standing by each other", "Respect & kindness", "Honesty", "Warmth & hospitality"]
      }
    ]
  },
  {
    id: "the-man-you-are-today",
    number: "03",
    title: "The Man You Are Today",
    subtitle: "Your thoughts, feelings and the things people don't always see.",
    questions: [
      {
        prompt: "How would you describe yourself in three words?",
        options: ["Calm, loyal & thoughtful", "Ambitious, caring & honest", "Protective, funny & deep", "Quiet, strong & observant"]
      },
      {
        prompt: "What's something people often misunderstand about you?",
        options: ["Thinking I'm cold when I'm just quiet", "Thinking nothing bothers me", "Thinking I'm always serious", "Not seeing how much I actually care"]
      },
      {
        prompt: "When you're upset, do you talk about it or keep it to yourself?",
        options: ["I keep it to myself first", "I talk about it right away", "I need a little space, then I talk", "I distract myself"]
      },
      {
        prompt: "كي تكون مضغوط، تحب تبقى وحدك ولا تحب واحد يكون معاك؟",
        options: ["نحب نبقى وحدي شوية", "نحب واحد يكون معايا ويفهمني", "على حساب الموقف", "نخرج نبدل الجو"]
      },
      {
        prompt: "What's something you're secretly proud of?",
        options: ["How far I've come on my own", "Staying kind despite hard times", "My discipline & hard work", "Being someone people can count on"]
      },
      {
        prompt: "What's one thing you're currently trying to improve about yourself?",
        options: ["Being more patient", "Expressing my feelings more", "Managing stress & overthinking", "Building better daily habits"]
      },
      {
        prompt: "What is your biggest fear at this stage of your life?",
        options: ["Not reaching my full potential", "Letting down the people I love", "Losing someone I care about", "Wasting time on the wrong things"]
      },
      {
        prompt: "Do you find it easy to trust people?",
        options: ["Yes, naturally", "Not always—it takes time", "Only with people I deeply trust", "I'm cautious at first"]
      },
      {
        prompt: "What's something that can hurt you deeply even if you don't show it?",
        options: ["Betrayal or dishonesty", "Feeling unappreciated", "Being misunderstood by someone I love", "Broken promises"]
      },
      {
        prompt: "When was the last time you felt genuinely happy?",
        options: ["Talking or spending time with you", "A quiet, peaceful moment recently", "Achieving something I worked hard for", "Laughing with people I love"]
      },
      {
        prompt: "What's something you wish you could say more often?",
        options: ["How I truly feel", "I appreciate you", "I need help / I'm tired", "I'm proud of myself"]
      },
      {
        prompt: "What makes you feel respected and appreciated?",
        options: ["Listening to me & valuing my opinion", "Noticing my efforts", "Loyalty & honesty", "Simple gratitude"]
      },
      {
        prompt: "Do you feel comfortable asking people for help?",
        options: ["Yes, when I need it", "Not really, I prefer doing things myself", "Only from people very close to me", "I'm learning to"]
      },
      {
        prompt: "What's a mistake that taught you an important lesson?",
        options: ["Trusting the wrong people", "Waiting too long to act", "Not speaking up when I should have", "Letting stress control me"]
      },
      {
        prompt: "What do you do when life doesn't go according to your plans?",
        options: ["Stay calm & adapt", "Take a step back to rethink", "Push through & work harder", "Trust that something better is coming"]
      },
      {
        prompt: "What is something you are still trying to understand about yourself?",
        options: ["Why I overthink certain things", "How to balance my heart and mind", "What truly makes me happy long-term", "How to open up more easily"]
      }
    ]
  },
  {
    id: "dreams-and-the-future",
    number: "04",
    title: "Dreams & The Future",
    subtitle: "The life you're hoping to build.",
    questions: [
      {
        prompt: "Where do you imagine yourself in five years?",
        options: ["Established in my career & married", "Living in our own peaceful home", "Traveling & growing together", "All of the above"]
      },
      {
        prompt: "What's your biggest dream, even if it sounds unrealistic?",
        options: ["Building something that changes lives", "Complete freedom to travel & live well", "Creating a legacy my family is proud of", "Living a life with zero regrets"]
      },
      {
        prompt: "What kind of life do you want to build for yourself?",
        options: ["Peaceful, stable & full of love", "Ambitious, exciting & successful", "Simple, honest & meaningful", "Balanced between work & family"]
      },
      {
        prompt: "واش النجاح بالنسبة ليك؟ المال، الراحة، العائلة ولا تحقيق الأحلام؟",
        options: ["المال", "الراحة النفسية", "العائلة", "تحقيق الأحلام", "كلهم مع بعض"]
      },
      {
        prompt: "What's one country or place you'd love to visit?",
        options: ["Switzerland / Europe", "Japan / Asia", "Mecca / Umrah together", "Somewhere tropical by the sea"]
      },
      {
        prompt: "What is something you want to achieve before turning 30?",
        options: ["Financial independence", "Marrying the right person", "Mastering my career / business", "All of the above"]
      },
      {
        prompt: "Would you prefer a calm, stable life or an adventurous one?",
        options: ["A calm, stable life", "An adventurous life", "A balanced mix of both"]
      },
      {
        prompt: "What does financial independence mean to you?",
        options: ["Peace of mind & security", "Being able to provide without stress", "Freedom to choose how we live", "All of the above"]
      },
      {
        prompt: "What's one experience you absolutely want to live?",
        options: ["Traveling the world with you", "Building our dream home from scratch", "Starting my own successful project", "Watching our future family grow"]
      },
      {
        prompt: "What kind of person do you hope to become?",
        options: ["Wiser, calmer & more patient", "A man my family always relies on", "Someone who never stops growing", "All of the above"]
      },
      {
        prompt: "What scares you most about the future?",
        options: ["Not having enough time", "Failing the people who count on me", "Regretting things I didn't try", "Losing peace of mind"]
      },
      {
        prompt: "If you could change one thing about your current life, what would it be?",
        options: ["More free time with people I love", "Less daily stress", "Being further ahead in my goals", "Nothing—I'm grateful for the journey"]
      },
      {
        prompt: "What does your ideal ordinary day look like?",
        options: ["Productive morning, peaceful evening together", "Coffee, good work & zero rush", "Laughing, cooking & relaxing at home", "Simple & stress-free"]
      },
      {
        prompt: "What would make you feel that you've truly succeeded in life?",
        options: ["A happy, peaceful home", "Making my parents & wife proud", "Living with purpose & integrity", "All of the above"]
      }
    ]
  },
  {
    id: "love-marriage-and-family",
    number: "05",
    title: "Love, Marriage & The Family You Want",
    subtitle: "The kind of man and husband you hope to become.",
    questions: [
      {
        prompt: "What does being in love mean to you?",
        options: ["Peace, trust & choosing each other", "Loyalty & deep friendship", "Caring through actions", "Feeling at home with someone"]
      },
      {
        prompt: "How do you usually show someone that you care?",
        options: ["Small thoughtful actions", "Protecting & supporting them", "Quality time & attention", "Honest words & reassurance"]
      },
      {
        prompt: "What makes you feel loved?",
        options: ["Appreciation & respect", "Effort & consistency", "Affection & warmth", "Someone truly listening to me"]
      },
      {
        prompt: "واش بالنسبة ليك أهم حاجة في العلاقة: الثقة، التفاهم، الاحترام ولا الاهتمام؟",
        options: ["الثقة", "التفاهم", "الاحترام", "الاهتمام", "كلهم مع بعض"]
      },
      {
        prompt: "What does loyalty mean to you?",
        options: ["Standing by each other in hard times", "Protecting the relationship's privacy & trust", "Never entertaining anyone else", "All of the above"]
      },
      {
        prompt: "How should two people handle disagreements?",
        options: ["Talk calmly & listen", "Take a breath, then solve it together", "Never go to sleep angry", "Respect each other's feelings"]
      },
      {
        prompt: "What kind of husband do you hope to become?",
        options: ["Loving, patient & protective", "Respectful, honest & supportive", "Playful, gentle & always present", "All of the above—and always growing"]
      },
      {
        prompt: "What do you think a wife should never have to beg her husband for?",
        options: ["Respect & kindness", "Time & attention", "Loyalty & honesty", "All of the above"]
      },
      {
        prompt: "How do you imagine dividing responsibilities in marriage?",
        options: ["As a team—helping each other", "Clear roles with flexibility", "Whoever has more energy that day steps up", "With fairness & understanding"]
      },
      {
        prompt: "What does a healthy marriage look like to you?",
        options: ["Best friends who love & respect each other", "Peaceful home & shared goals", "Communication without fear", "All of the above"]
      },
      {
        prompt: "What are your expectations about your wife's ambitions and career?",
        options: ["I fully support her dreams", "We balance career & family together", "I want her to feel fulfilled & proud", "All of the above"]
      },
      {
        prompt: "How would you support your wife when she's going through a difficult period?",
        options: ["Listen patiently & hold her", "Take care of things so she can rest", "Remind her she's not alone", "All of the above"]
      },
      {
        prompt: "What kind of father would you like to become?",
        options: ["Warm, present & understanding", "Strong, guiding & supportive", "Playful & their safe place", "Someone they're proud of"]
      },
      {
        prompt: "What values would you want your children to grow up with?",
        options: ["Honesty & respect", "Kindness & faith", "Confidence & hard work", "All of the above"]
      },
      {
        prompt: "What would you want your children to remember about their father?",
        options: ["That he always showed up for them", "That he loved their mother deeply", "That he was fair, kind & strong", "All of the above"]
      },
      {
        prompt: "How would you balance your relationship with your wife and your relationship with your family?",
        options: ["Clear boundaries & mutual respect", "Protecting our marriage's privacy", "Honoring both without neglecting either", "All of the above"]
      },
      {
        prompt: "What is something you would never want to repeat from the way you grew up?",
        options: ["Bottling up emotions", "Unnecessary strictness or pressure", "Lack of open communication", "Nothing—I'd just add more warmth"]
      },
      {
        prompt: "What does a peaceful home look like in your imagination?",
        options: ["Laughter, warm meals & zero tension", "A safe space after a long day", "Love, respect & calmness", "All of the above"]
      },
      {
        prompt: "What's one promise you would want to make to your future wife?",
        options: ["To always be honest & loyal", "To never stop trying for us", "To protect her peace & heart", "All of the above"]
      },
      {
        prompt: "What do you think is the most important thing to protect in a marriage?",
        options: ["Trust & respect", "Emotional intimacy", "Privacy & loyalty", "All of the above"]
      }
    ]
  }
];

const HIS_SPECIAL_CARDS = [
  {
    id: "his-little-boy",
    badge: "✦ JUST BETWEEN US · THE LITTLE BOY",
    prompt: "What would little you think about the person you've become?"
  },
  {
    id: "his-unfinished-dream",
    badge: "✦ JUST BETWEEN US · THE UNFINISHED DREAM",
    prompt: "Is there a dream you gave up on but still think about sometimes?"
  },
  {
    id: "his-never-say",
    badge: "✦ JUST BETWEEN US · THE THING YOU NEVER SAY",
    prompt: "What's something you rarely tell anyone about yourself?"
  },
  {
    id: "his-0000",
    badge: "✦ JUST BETWEEN US · THE 00:00 QUESTION",
    prompt: "If you could make one wish for your future, what would it be?"
  },
  {
    id: "his-future-father",
    badge: "✦ JUST BETWEEN US · THE FUTURE FATHER",
    prompt: "What is one thing you want your children to learn from you?"
  },
  {
    id: "his-future-self",
    badge: "✦ JUST BETWEEN US · THE LETTER TO YOUR FUTURE SELF",
    prompt: "Write a short message to the man you hope to become."
  },
  {
    id: "his-question-for-me",
    badge: "✦ JUST BETWEEN US · THE QUESTION FOR ME",
    prompt: "What's something you want me to understand about you that you've never explained?"
  }
];
