const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const Quiz = require('../models/Quiz');
const Question = require('../models/Question');

const EXISTING_REP_QUIZ_ID = '6afd4da756254aef50599f85';
const BATCH_ID = 'batch_1794985869333_274';
const BATCH_NAME = 'Human Rights Day Quiz';
const BANNER_URL = 'https://res.cloudinary.com/ulk2jofl/image/upload/v1794985941/quiz-system/questions/images/hlrqrc4ndo3nsh8s9l8s.jpg';
const START_DATE = new Date('2026-12-13T06:30:00.000Z'); // Dec 13, 2026, 12:00 PM IST
const END_DATE = new Date('2026-12-13T07:30:00.000Z');   // Dec 13, 2026, 01:00 PM IST
const TIMING = '12:00 pm – 01:00 pm (1 Hr)';

const classes3And4Questions = [
  {
    question: 'On which date is Human Rights Day observed every year?',
    options: { A: '5 June', B: '10 December', C: '24 October', D: '15 August' },
    correctAnswer: 'B',
  },
  {
    question: 'In which year was the Universal Declaration of Human Rights (UDHR) adopted?',
    options: { A: '1945', B: '1947', C: '1948', D: '1950' },
    correctAnswer: 'C',
  },
  {
    question: 'Which international organisation adopted the Universal Declaration of Human Rights?',
    options: { A: 'UNICEF', B: 'UNESCO', C: 'United Nations', D: 'World Bank' },
    correctAnswer: 'C',
  },
  {
    question: 'How many articles are included in the Universal Declaration of Human Rights?',
    options: { A: '20', B: '25', C: '30', D: '35' },
    correctAnswer: 'C',
  },
  {
    question: 'Which of the following is considered a fundamental human right?',
    options: {
      A: 'Right to Discrimination',
      B: 'Right to Education',
      C: 'Right to Exploit Others',
      D: 'Right to Deny Justice',
    },
    correctAnswer: 'B',
  },
  {
    question: 'What does the principle of equality mean in human rights?',
    options: {
      A: 'Everyone must have the same profession.',
      B: 'Everyone deserves equal dignity and rights.',
      C: 'Only educated people deserve rights.',
      D: 'Rights depend on wealth.',
    },
    correctAnswer: 'B',
  },
  {
    question: 'Which right protects individuals from being treated unfairly because of their religion, gender or background?',
    options: {
      A: 'Right to Equality',
      B: 'Right to Property',
      C: 'Right to Travel',
      D: 'Right to Employment',
    },
    correctAnswer: 'A',
  },
  {
    question: "Which organisation primarily works to protect children's rights worldwide?",
    options: { A: 'IMF', B: 'UNICEF', C: 'WTO', D: 'WHO' },
    correctAnswer: 'B',
  },
  {
    question: "What is the minimum age of employment in any occupation under India's general child labour law, subject to specified exceptions?",
    options: { A: '12 years', B: '14 years', C: '16 years', D: '18 years' },
    correctAnswer: 'B',
  },
  {
    question: 'Which of these actions violates human rights?',
    options: {
      A: 'Providing equal opportunities',
      B: 'Protecting freedom of expression',
      C: 'Discriminating against someone based on caste',
      D: 'Ensuring access to education',
    },
    correctAnswer: 'C',
  },
  {
    question: 'A school allows only boys to participate in a science competition. Which principle is being violated?',
    options: {
      A: 'Equality and non-discrimination',
      B: 'Freedom of movement',
      C: 'Right to privacy',
      D: 'Cultural heritage',
    },
    correctAnswer: 'A',
  },
  {
    question: 'A child is forced to work instead of attending school. Which two rights are most directly affected?',
    options: {
      A: 'Right to Education and Protection from Exploitation',
      B: 'Right to Privacy and Freedom of Religion',
      C: 'Right to Property and Freedom of Movement',
      D: 'Right to Vote and Right to Information',
    },
    correctAnswer: 'A',
  },
  {
    question: 'Why are human rights called universal rights?',
    options: {
      A: 'They apply only to citizens of certain countries.',
      B: 'They belong to every human being, regardless of identity or background.',
      C: 'They are granted only to adults.',
      D: "They change according to a person's wealth.",
    },
    correctAnswer: 'B',
  },
  {
    question: "If someone shares another person's private photographs online without permission, which right may be violated?",
    options: {
      A: 'Right to Privacy',
      B: 'Right to Education',
      C: 'Right to Equality',
      D: 'Right to Work',
    },
    correctAnswer: 'A',
  },
  {
    question: 'Why is protecting human rights important for maintaining peace in society?',
    options: {
      A: 'It encourages competition between communities.',
      B: 'It ensures dignity, fairness and mutual respect.',
      C: 'It gives more power to wealthy people.',
      D: 'It prevents people from expressing opinions.',
    },
    correctAnswer: 'B',
  },
];

const classes5And6Questions = [
  {
    question: 'Which article of the Universal Declaration of Human Rights protects freedom of thought, conscience and religion?',
    options: { A: 'Article 3', B: 'Article 18', C: 'Article 21', D: 'Article 25' },
    correctAnswer: 'B',
  },
  {
    question: 'Which human right protects individuals from torture and cruel, inhuman or degrading treatment?',
    options: {
      A: 'Right to Privacy',
      B: 'Right to Property',
      C: 'Protection from Torture',
      D: 'Right to Employment',
    },
    correctAnswer: 'C',
  },
  {
    question: 'What does freedom of expression allow individuals to do?',
    options: {
      A: 'Share opinions and ideas peacefully.',
      B: 'Spread false information without responsibility.',
      C: 'Prevent others from expressing opinions.',
      D: 'Violate the privacy of others.',
    },
    correctAnswer: 'A',
  },
  {
    question: 'Which right allows people to gather peacefully to express their views or support a cause?',
    options: {
      A: 'Right to Nationality',
      B: 'Right to Peaceful Assembly',
      C: 'Right to Property',
      D: 'Right to Education',
    },
    correctAnswer: 'B',
  },
  {
    question: 'Which human right ensures that every person can belong to a country as a recognised citizen?',
    options: {
      A: 'Right to Nationality',
      B: 'Right to Leisure',
      C: 'Right to Work',
      D: 'Right to Privacy',
    },
    correctAnswer: 'A',
  },
  {
    question: 'What is the main purpose of the right to a fair trial?',
    options: {
      A: 'To ensure that only wealthy people receive justice.',
      B: 'To allow punishment without investigation.',
      C: 'To ensure that legal cases are heard fairly and impartially.',
      D: 'To prevent people from defending themselves.',
    },
    correctAnswer: 'C',
  },
  {
    question: 'Which international convention specifically focuses on protecting the rights of children?',
    options: {
      A: 'Convention on the Rights of the Child (CRC)',
      B: 'Paris Climate Agreement',
      C: 'Geneva Convention on Climate Change',
      D: 'Kyoto Protocol',
    },
    correctAnswer: 'A',
  },
  {
    question: 'In which year was the United Nations Convention on the Rights of the Child adopted?',
    options: { A: '1975', B: '1985', C: '1989', D: '1995' },
    correctAnswer: 'C',
  },
  {
    question: 'According to the Convention on the Rights of the Child, who is generally considered a child?',
    options: {
      A: 'A person below 14 years',
      B: 'A person below 16 years',
      C: 'A person below 18 years',
      D: 'A person below 21 years',
    },
    correctAnswer: 'C',
  },
  {
    question: "Which of the following is an example of respecting another person's human rights?",
    options: {
      A: 'Forcing others to follow your beliefs.',
      B: 'Listening respectfully to different opinions.',
      C: 'Excluding people because of their language.',
      D: 'Preventing others from making choices.',
    },
    correctAnswer: 'B',
  },
  {
    question: 'What does the right to seek asylum protect?',
    options: {
      A: 'The right to avoid paying taxes.',
      B: 'The right to seek protection in another country from persecution.',
      C: 'The right to travel without documents.',
      D: 'The right to own property in every country.',
    },
    correctAnswer: 'B',
  },
  {
    question: 'Which of the following is an essential element of the right to work?',
    options: {
      A: 'Forced employment',
      B: 'Unfair wages',
      C: 'Safe working conditions',
      D: 'Discrimination at the workplace',
    },
    correctAnswer: 'C',
  },
  {
    question: 'A journalist is threatened for peacefully reporting facts about a public issue. Which freedom is most directly affected?',
    options: {
      A: 'Freedom of Expression',
      B: 'Right to Nationality',
      C: 'Right to Leisure',
      D: 'Right to Property',
    },
    correctAnswer: 'A',
  },
  {
    question: 'Which of the following best describes human dignity?',
    options: {
      A: "A person's worth depends on their wealth.",
      B: 'Every person deserves respect simply because they are human.',
      C: 'Only powerful people deserve respect.',
      D: 'Respect should depend on educational qualifications.',
    },
    correctAnswer: 'B',
  },
  {
    question: 'What is the primary responsibility of the United Nations Human Rights Council?',
    options: {
      A: 'Managing international trade',
      B: 'Promoting and protecting human rights worldwide',
      C: 'Regulating international sports',
      D: 'Controlling the economies of countries',
    },
    correctAnswer: 'B',
  },
];

const classes7And8Questions = [
  {
    question: 'Which article of the UDHR states that everyone has the right to rest and leisure, including reasonable limits on working hours?',
    options: { A: 'Article 20', B: 'Article 24', C: 'Article 27', D: 'Article 30' },
    correctAnswer: 'B',
  },
  {
    question: 'What does the right to social security aim to provide?',
    options: {
      A: 'Protection against financial and social hardships',
      B: 'Free international travel',
      C: 'Ownership of private companies',
      D: 'Unlimited working hours',
    },
    correctAnswer: 'A',
  },
  {
    question: 'Which principle ensures that men and women receive equal pay for equal work?',
    options: {
      A: 'Equal remuneration',
      B: 'Religious freedom',
      C: 'Freedom of movement',
      D: 'Cultural independence',
    },
    correctAnswer: 'A',
  },
  {
    question: 'Which article of the UDHR protects the right to own property individually or jointly with others?',
    options: { A: 'Article 15', B: 'Article 17', C: 'Article 22', D: 'Article 29' },
    correctAnswer: 'B',
  },
  {
    question: 'What does the principle of presumption of innocence mean?',
    options: {
      A: 'Every accused person is automatically guilty.',
      B: 'A person is considered innocent until proven guilty according to law.',
      C: 'Every crime must receive the same punishment.',
      D: 'A person cannot defend themselves in court.',
    },
    correctAnswer: 'B',
  },
  {
    question: 'Which article of the Indian Constitution abolishes untouchability?',
    options: { A: 'Article 14', B: 'Article 17', C: 'Article 19', D: 'Article 21' },
    correctAnswer: 'B',
  },
  {
    question: 'Under which article of the Indian Constitution is the right to constitutional remedies guaranteed?',
    options: { A: 'Article 21', B: 'Article 25', C: 'Article 32', D: 'Article 44' },
    correctAnswer: 'C',
  },
  {
    question: 'What does the right to participate in cultural life allow individuals to do?',
    options: {
      A: 'Enjoy arts and participate in scientific progress',
      B: 'Control the cultural practices of others',
      C: 'Restrict access to public libraries',
      D: 'Prevent others from learning languages',
    },
    correctAnswer: 'A',
  },
  {
    question: 'A person is arrested without a valid legal basis. Which human rights protection is most directly relevant?',
    options: {
      A: 'Protection against arbitrary arrest and detention',
      B: 'Right to Leisure',
      C: 'Right to Nationality',
      D: 'Right to Cultural Participation',
    },
    correctAnswer: 'A',
  },
  {
    question: 'Which right protects individuals from being punished for an act that was not a crime when it was committed?',
    options: {
      A: 'Protection from Retroactive Criminal Punishment',
      B: 'Right to Property',
      C: 'Right to Education',
      D: 'Freedom of Assembly',
    },
    correctAnswer: 'A',
  },
  {
    question: 'Which of the following is included in the right to an adequate standard of living under the UDHR?',
    options: {
      A: 'Food, clothing, housing and medical care',
      B: 'Luxury vehicles and private aircraft',
      C: 'Unlimited personal wealth',
      D: 'Free ownership of businesses',
    },
    correctAnswer: 'A',
  },
  {
    question: 'What does the right to form and join trade unions help workers do?',
    options: {
      A: 'Negotiate collectively for their interests',
      B: 'Avoid all workplace responsibilities',
      C: 'Prevent others from getting employment',
      D: 'Control government institutions',
    },
    correctAnswer: 'A',
  },
  {
    question: 'Which article of the UDHR states that marriage should be entered into only with the free and full consent of the intending spouses?',
    options: { A: 'Article 12', B: 'Article 16', C: 'Article 21', D: 'Article 26' },
    correctAnswer: 'B',
  },
  {
    question: 'Which article of the UDHR states that everyone has the right to leave any country, including their own, and to return to their country?',
    options: { A: 'Article 10', B: 'Article 13', C: 'Article 19', D: 'Article 23' },
    correctAnswer: 'B',
  },
  {
    question: 'What does Article 29 of the UDHR emphasise regarding individuals?',
    options: {
      A: 'They have duties towards the community in which they live.',
      B: 'They must follow only the opinions of others.',
      C: 'They have no responsibilities towards society.',
      D: 'They can ignore the rights of other people.',
    },
    correctAnswer: 'A',
  },
];

const quizDataByClass = {
  'Class 3': classes3And4Questions,
  'Class 4': classes3And4Questions,
  'Class 5': classes5And6Questions,
  'Class 6': classes5And6Questions,
  'Class 7': classes7And8Questions,
  'Class 8': classes7And8Questions,
};

async function seed() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB successfully.');

    const classes = ['Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8'];
    let totalQuestionsInserted = 0;
    let totalQuizzesConfigured = 0;

    const existingPlaceholder = await Quiz.findById(EXISTING_REP_QUIZ_ID);

    for (let i = 0; i < classes.length; i++) {
      const className = classes[i];
      const isRepresentative = i === 0;
      const isFeaturedOnPortal = isRepresentative;
      const questions = quizDataByClass[className];

      let quiz = null;
      if (isRepresentative && existingPlaceholder) {
        quiz = existingPlaceholder;
        console.log(`Reusing existing representative quiz ${quiz._id} for ${className}`);
      } else {
        quiz = await Quiz.findOne({
          scheduleBatchId: BATCH_ID,
          targetClass: className,
        });
      }

      const quizFields = {
        name: `${BATCH_NAME} - ${className}`,
        subjectId: null,
        targetClass: className,
        classes: [className],
        numberOfQuestions: questions.length,
        totalScore: questions.length,
        timePerQuestion: 40,
        passingPercentage: 50,
        status: 'Published',
        description:
          'Celebrate Human Rights Day with an educational quiz exploring fundamental human rights, equality, dignity, child rights, the UDHR, and constitutional protections.',
        instructions: '15 Multiple Choice Questions. Language of the quiz – English.',
        contactInfo: '+91 92174 78822',
        language: 'en',
        startDate: START_DATE,
        endDate: END_DATE,
        timing: TIMING,
        durationMinutes: 60,
        bannerUrl: BANNER_URL,
        scheduleBatchId: BATCH_ID,
        batchName: BATCH_NAME,
        isRepresentative,
        isFeaturedOnPortal,
        showTiming: true,
        scheduleStatus: 'Upcoming',
      };

      if (!quiz) {
        quiz = await Quiz.create(quizFields);
        console.log(`Created new Quiz for ${className} with ID: ${quiz._id}`);
      } else {
        Object.assign(quiz, quizFields);
        await quiz.save();
        console.log(`Updated Quiz for ${className} with ID: ${quiz._id}`);
      }

      totalQuizzesConfigured++;

      const delResult = await Question.deleteMany({ quizId: quiz._id });
      console.log(`  Deleted ${delResult.deletedCount} old questions for ${className}`);

      const questionDocs = questions.map((q) => ({
        quizId: quiz._id,
        subjectId: null,
        question: q.question,
        options: q.options,
        correctAnswer: q.correctAnswer,
        explanation: '',
      }));

      const inserted = await Question.insertMany(questionDocs);
      console.log(`  Inserted ${inserted.length} questions for ${className}.`);
      totalQuestionsInserted += inserted.length;
    }

    console.log('\n======================================================');
    console.log('HUMAN RIGHTS DAY QUIZ 2026 SEEDED!');
    console.log(`Total Quizzes Configured: ${totalQuizzesConfigured}`);
    console.log(`Total Questions Inserted: ${totalQuestionsInserted}`);
    console.log('======================================================\n');

    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
}

seed();
