import { Puzzle, Subject } from '../types';
import { extendedPuzzleDatabase } from './extendedPuzzles';
import { 
  CrosswordPuzzle, 
  ImageScramblePuzzle, 
  RiddlePuzzle, 
  PatternPuzzle, 
  MemoryCardPuzzle,
  ExtendedPuzzle 
} from './puzzleTypes';

// Basic puzzle database
const basicPuzzles: Puzzle[] = [
  // Mathematics puzzles
  {
    id: 'math-001',
    type: 'math-problem',
    subject: 'mathematics',
    difficulty: 1,
    title: 'Simple Addition',
    description: 'Basic addition problem',
    question: 'What is 5 + 3?',
    correctAnswer: 8,
    explanation: '5 + 3 = 8. When we add 5 and 3 together, we get 8.',
    hints: ['Count on your fingers', 'Start with 5 and count up 3 more'],
    timeLimit: 30,
    points: 10,
    tags: ['addition', 'basic']
  },
  {
    id: 'math-002',
    type: 'math-problem',
    subject: 'mathematics',
    difficulty: 1,
    title: 'Simple Subtraction',
    description: 'Basic subtraction problem',
    question: 'What is 10 - 4?',
    correctAnswer: 6,
    explanation: '10 - 4 = 6. When we subtract 4 from 10, we get 6.',
    hints: ['Count backwards from 10', 'Use your fingers to help'],
    timeLimit: 30,
    points: 10,
    tags: ['subtraction', 'basic']
  },
  {
    id: 'math-003',
    type: 'math-problem',
    subject: 'mathematics',
    difficulty: 2,
    title: 'Multiplication Basics',
    description: 'Simple multiplication',
    question: 'What is 6 × 4?',
    correctAnswer: 24,
    explanation: '6 × 4 = 24. This means 6 groups of 4, or 4 + 4 + 4 + 4 + 4 + 4 = 24.',
    hints: ['Think of it as 6 groups of 4', 'You can add 4 six times'],
    timeLimit: 45,
    points: 15,
    tags: ['multiplication', 'intermediate']
  },
  {
    id: 'math-004',
    type: 'math-problem',
    subject: 'mathematics',
    difficulty: 2,
    title: 'Division Practice',
    description: 'Basic division problem',
    question: 'What is 20 ÷ 5?',
    correctAnswer: 4,
    explanation: '20 ÷ 5 = 4. This means how many groups of 5 can we make from 20.',
    hints: ['How many 5s make 20?', 'Think about multiplication: what times 5 equals 20?'],
    timeLimit: 45,
    points: 15,
    tags: ['division', 'intermediate']
  },
  {
    id: 'math-005',
    type: 'math-problem',
    subject: 'mathematics',
    difficulty: 3,
    title: 'Fraction Addition',
    description: 'Adding fractions with same denominator',
    question: 'What is 1/4 + 2/4?',
    correctAnswer: '3/4',
    explanation: '1/4 + 2/4 = 3/4. When adding fractions with the same denominator, add the numerators.',
    hints: ['Add the top numbers', 'Keep the bottom number the same'],
    timeLimit: 60,
    points: 20,
    tags: ['fractions', 'advanced']
  },
  {
    id: 'math-006',
    type: 'math-problem',
    subject: 'mathematics',
    difficulty: 3,
    title: 'Percentage Calculation',
    description: 'Calculate percentage',
    question: 'What is 25% of 80?',
    correctAnswer: 20,
    explanation: '25% of 80 = 0.25 × 80 = 20. 25% means 25 out of 100, or 1/4.',
    hints: ['25% is the same as 1/4', 'Multiply 80 by 0.25'],
    timeLimit: 60,
    points: 20,
    tags: ['percentage', 'advanced']
  },
  {
    id: 'math-007',
    type: 'math-problem',
    subject: 'mathematics',
    difficulty: 4,
    title: 'Quadratic Equation',
    description: 'Solve quadratic equation',
    question: 'Solve for x: x² - 5x + 6 = 0',
    correctAnswer: '2 or 3',
    explanation: 'x² - 5x + 6 = 0 factors to (x-2)(x-3) = 0, so x = 2 or x = 3.',
    hints: ['Try to factor the equation', 'Look for two numbers that multiply to 6 and add to -5'],
    timeLimit: 120,
    points: 30,
    tags: ['algebra', 'expert']
  },
  {
    id: 'math-008',
    type: 'math-problem',
    subject: 'mathematics',
    difficulty: 4,
    title: 'Calculus Derivative',
    description: 'Find the derivative',
    question: 'What is the derivative of f(x) = 3x² + 2x - 1?',
    correctAnswer: '6x + 2',
    explanation: 'Using the power rule: d/dx(3x²) = 6x, d/dx(2x) = 2, d/dx(-1) = 0. So f\'(x) = 6x + 2.',
    hints: ['Use the power rule', 'The derivative of x² is 2x'],
    timeLimit: 120,
    points: 30,
    tags: ['calculus', 'expert']
  },

  // Science puzzles
  {
    id: 'science-001',
    type: 'multiple-choice',
    subject: 'science',
    difficulty: 1,
    title: 'States of Matter',
    description: 'Identify states of matter',
    question: 'What are the three main states of matter?',
    options: ['Solid, Liquid, Gas', 'Hot, Cold, Warm', 'Big, Medium, Small', 'Red, Blue, Green'],
    correctAnswer: 'Solid, Liquid, Gas',
    explanation: 'The three main states of matter are solid, liquid, and gas. Matter can exist in these different forms.',
    hints: ['Think about ice, water, and steam', 'Matter can be hard, flowing, or invisible'],
    timeLimit: 45,
    points: 15,
    tags: ['matter', 'basic']
  },
  {
    id: 'science-002',
    type: 'multiple-choice',
    subject: 'science',
    difficulty: 2,
    title: 'Photosynthesis',
    description: 'Understanding plant processes',
    question: 'What do plants need for photosynthesis?',
    options: ['Sunlight, Water, Carbon Dioxide', 'Soil, Rocks, Sand', 'Music, Dancing, Singing', 'Fire, Ice, Wind'],
    correctAnswer: 'Sunlight, Water, Carbon Dioxide',
    explanation: 'Plants need sunlight, water, and carbon dioxide to make their own food through photosynthesis.',
    hints: ['Plants need energy from the sun', 'Plants breathe in a gas we breathe out'],
    timeLimit: 60,
    points: 20,
    tags: ['biology', 'plants']
  },
  {
    id: 'science-003',
    type: 'multiple-choice',
    subject: 'science',
    difficulty: 3,
    title: 'Chemical Reactions',
    description: 'Understanding chemical changes',
    question: 'What happens when iron rusts?',
    options: ['Iron combines with oxygen', 'Iron gets cold', 'Iron changes color only', 'Iron becomes magnetic'],
    correctAnswer: 'Iron combines with oxygen',
    explanation: 'Rusting is a chemical reaction where iron combines with oxygen in the presence of water to form iron oxide.',
    hints: ['Think about what causes rust', 'It involves a gas in the air'],
    timeLimit: 75,
    points: 25,
    tags: ['chemistry', 'reactions']
  },
  {
    id: 'science-004',
    type: 'multiple-choice',
    subject: 'science',
    difficulty: 4,
    title: 'Quantum Physics',
    description: 'Advanced physics concept',
    question: 'What is the uncertainty principle?',
    options: [
      'You cannot know both position and momentum precisely',
      'Energy cannot be created or destroyed',
      'Objects at rest stay at rest',
      'Every action has an equal reaction'
    ],
    correctAnswer: 'You cannot know both position and momentum precisely',
    explanation: 'Heisenberg\'s uncertainty principle states that you cannot simultaneously know both the exact position and momentum of a particle.',
    hints: ['This is about measuring particles', 'It involves position and movement'],
    timeLimit: 120,
    points: 35,
    tags: ['physics', 'quantum', 'expert']
  },

  // Logic puzzles
  {
    id: 'logic-001',
    type: 'multiple-choice',
    subject: 'logic',
    difficulty: 1,
    title: 'Pattern Recognition',
    description: 'Find the pattern',
    question: 'What comes next in the sequence: 2, 4, 6, 8, ?',
    options: ['10', '12', '9', '7'],
    correctAnswer: '10',
    explanation: 'This is a sequence of even numbers increasing by 2 each time. After 8 comes 10.',
    hints: ['Look at the difference between numbers', 'These are all even numbers'],
    timeLimit: 30,
    points: 10,
    tags: ['patterns', 'sequences']
  },
  {
    id: 'logic-002',
    type: 'multiple-choice',
    subject: 'logic',
    difficulty: 2,
    title: 'Logical Deduction',
    description: 'Use logic to solve',
    question: 'If all cats are animals, and Fluffy is a cat, what can we conclude?',
    options: ['Fluffy is an animal', 'Fluffy is not an animal', 'We cannot tell', 'Fluffy is a dog'],
    correctAnswer: 'Fluffy is an animal',
    explanation: 'This is a logical syllogism. If all cats are animals, and Fluffy is a cat, then Fluffy must be an animal.',
    hints: ['Use the given information', 'What do we know about all cats?'],
    timeLimit: 45,
    points: 15,
    tags: ['deduction', 'reasoning']
  },
  {
    id: 'logic-003',
    type: 'multiple-choice',
    subject: 'logic',
    difficulty: 3,
    title: 'Complex Logic',
    description: 'Advanced logical reasoning',
    question: 'In a group of 5 people, if everyone shakes hands with everyone else exactly once, how many handshakes occur?',
    options: ['10', '15', '20', '25'],
    correctAnswer: '10',
    explanation: 'Each person shakes hands with 4 others. That\'s 5×4=20, but we\'ve counted each handshake twice, so 20÷2=10.',
    hints: ['Each person shakes hands with how many others?', 'Be careful not to count each handshake twice'],
    timeLimit: 90,
    points: 25,
    tags: ['combinatorics', 'advanced']
  },
  {
    id: 'logic-004',
    type: 'multiple-choice',
    subject: 'logic',
    difficulty: 4,
    title: 'Propositional Logic',
    description: 'Formal logic problem',
    question: 'If P → Q and ¬Q, what can we conclude about P?',
    options: ['P is true', 'P is false', 'P is unknown', 'Q is true'],
    correctAnswer: 'P is false',
    explanation: 'This is modus tollens. If P implies Q, and Q is false, then P must be false.',
    hints: ['This is a classic logical argument form', 'If the consequence is false, what about the premise?'],
    timeLimit: 120,
    points: 35,
    tags: ['formal logic', 'expert']
  },

  // Creativity puzzles
  {
    id: 'creativity-001',
    type: 'multiple-choice',
    subject: 'creativity',
    difficulty: 1,
    title: 'Color Mixing',
    description: 'Basic color theory',
    question: 'What color do you get when you mix red and yellow?',
    options: ['Orange', 'Purple', 'Green', 'Blue'],
    correctAnswer: 'Orange',
    explanation: 'Red and yellow are primary colors that mix to create orange, a secondary color.',
    hints: ['Think about a sunset', 'This color is named after a fruit'],
    timeLimit: 30,
    points: 10,
    tags: ['colors', 'art']
  },
  {
    id: 'creativity-002',
    type: 'multiple-choice',
    subject: 'creativity',
    difficulty: 2,
    title: 'Creative Thinking',
    description: 'Alternative uses',
    question: 'What is an unusual use for a paperclip?',
    options: ['Zipper pull', 'Bookmark', 'Lock pick', 'All of the above'],
    correctAnswer: 'All of the above',
    explanation: 'Creative thinking involves finding multiple uses for common objects. Paperclips can serve many purposes beyond holding papers.',
    hints: ['Think outside the box', 'What else could this small metal wire do?'],
    timeLimit: 60,
    points: 20,
    tags: ['creativity', 'thinking']
  },
  {
    id: 'creativity-003',
    type: 'multiple-choice',
    subject: 'creativity',
    difficulty: 3,
    title: 'Artistic Composition',
    description: 'Understanding art principles',
    question: 'What is the rule of thirds in photography?',
    options: [
      'Dividing the image into nine equal parts',
      'Taking three photos',
      'Using three colors',
      'Waiting three seconds'
    ],
    correctAnswer: 'Dividing the image into nine equal parts',
    explanation: 'The rule of thirds divides an image into nine equal parts with two horizontal and two vertical lines, helping create balanced compositions.',
    hints: ['This is about composition', 'Think about dividing the frame'],
    timeLimit: 75,
    points: 25,
    tags: ['photography', 'composition']
  },
  {
    id: 'creativity-004',
    type: 'multiple-choice',
    subject: 'creativity',
    difficulty: 4,
    title: 'Design Principles',
    description: 'Advanced design theory',
    question: 'What is the golden ratio approximately equal to?',
    options: ['1.618', '2.718', '3.14159', '1.414'],
    correctAnswer: '1.618',
    explanation: 'The golden ratio (φ) is approximately 1.618 and appears frequently in art, architecture, and nature as an aesthetically pleasing proportion.',
    hints: ['This ratio appears in nature and art', 'It\'s between 1 and 2'],
    timeLimit: 90,
    points: 30,
    tags: ['design', 'mathematics', 'expert']
  }
];

// Riddle puzzles for variety
const riddlePuzzles: RiddlePuzzle[] = [
  {
    id: 'riddle-001',
    type: 'riddle',
    subject: 'logic',
    difficulty: 1,
    title: 'Simple Riddle',
    description: 'A fun riddle to solve',
    question: 'What has keys but no locks?',
    riddle: 'I have many keys, but I cannot open any locks. What am I?',
    correctAnswer: 'piano',
    acceptableAnswers: ['piano', 'keyboard', 'a piano'],
    explanation: 'A piano has many keys (the black and white keys you press), but it cannot open locks!',
    hints: ['It makes music', 'You press the keys to make sounds', 'It\'s a musical instrument'],
    timeLimit: 60,
    points: 15,
    tags: ['riddles', 'music']
  },
  {
    id: 'riddle-002',
    type: 'riddle',
    subject: 'logic',
    difficulty: 2,
    title: 'Time Riddle',
    description: 'Think about time',
    question: 'What gets shorter as it gets older?',
    riddle: 'I start long and get shorter with age. The more I am used, the shorter I become. What am I?',
    correctAnswer: 'candle',
    acceptableAnswers: ['candle', 'a candle'],
    explanation: 'A candle gets shorter as it burns and gets older. The wax melts away, making it shorter.',
    hints: ['It gives light', 'It melts as it\'s used', 'You might use it for birthdays'],
    timeLimit: 90,
    points: 20,
    tags: ['riddles', 'objects']
  },
  {
    id: 'riddle-003',
    type: 'riddle',
    subject: 'logic',
    difficulty: 3,
    title: 'Logic Riddle',
    description: 'A challenging riddle',
    question: 'What can travel around the world while staying in a corner?',
    riddle: 'I can travel around the world while staying in a corner. What am I?',
    correctAnswer: 'stamp',
    acceptableAnswers: ['stamp', 'a stamp', 'postage stamp'],
    explanation: 'A stamp stays in the corner of an envelope but travels around the world when mail is sent.',
    hints: ['It\'s used for mail', 'It goes on envelopes', 'It helps letters travel'],
    timeLimit: 120,
    points: 25,
    tags: ['riddles', 'travel']
  }
];

// Pattern puzzles for visual thinking
const patternPuzzles: PatternPuzzle[] = [
  {
    id: 'pattern-001',
    type: 'pattern-sequence',
    subject: 'logic',
    difficulty: 1,
    title: 'Number Pattern',
    description: 'Find the missing number',
    question: 'What number comes next in this pattern?',
    sequence: ['1', '3', '5', '7', '?'],
    missingIndex: 4,
    options: ['9', '8', '10', '11'],
    explanation: 'This is a sequence of odd numbers. Each number increases by 2: 1, 3, 5, 7, 9.',
    hints: ['Look at the difference between numbers', 'These are all odd numbers', 'Add 2 to the last number'],
    timeLimit: 45,
    points: 15,
    tags: ['patterns', 'numbers']
  },
  {
    id: 'pattern-002',
    type: 'pattern-sequence',
    subject: 'logic',
    difficulty: 2,
    title: 'Shape Pattern',
    description: 'Identify the pattern in shapes',
    question: 'What shape comes next?',
    sequence: ['○', '□', '○', '□', '?'],
    missingIndex: 4,
    options: ['○', '□', '△', '◇'],
    explanation: 'This pattern alternates between circle and square: circle, square, circle, square, circle.',
    hints: ['Look for alternating shapes', 'The pattern repeats every two shapes', 'What came before the last square?'],
    timeLimit: 60,
    points: 20,
    tags: ['patterns', 'shapes']
  },
  {
    id: 'pattern-003',
    type: 'pattern-sequence',
    subject: 'logic',
    difficulty: 3,
    title: 'Complex Pattern',
    description: 'Advanced pattern recognition',
    question: 'What comes next in this sequence?',
    sequence: ['2', '6', '18', '54', '?'],
    missingIndex: 4,
    options: ['162', '108', '72', '216'],
    explanation: 'Each number is multiplied by 3: 2×3=6, 6×3=18, 18×3=54, 54×3=162.',
    hints: ['Look at how each number relates to the previous one', 'Try multiplication', 'Each number is 3 times the previous'],
    timeLimit: 90,
    points: 25,
    tags: ['patterns', 'multiplication']
  }
];

// Memory card puzzles
const memoryPuzzles: MemoryCardPuzzle[] = [
  {
    id: 'memory-001',
    type: 'memory-cards',
    subject: 'logic',
    difficulty: 1,
    title: 'Animal Pairs',
    description: 'Match the animal pairs',
    question: 'Find all the matching animal pairs',
    cards: [
      { id: 'cat1', content: '🐱', matched: false },
      { id: 'cat2', content: '🐱', matched: false },
      { id: 'dog1', content: '🐶', matched: false },
      { id: 'dog2', content: '🐶', matched: false },
      { id: 'bird1', content: '🐦', matched: false },
      { id: 'bird2', content: '🐦', matched: false },
      { id: 'fish1', content: '🐠', matched: false },
      { id: 'fish2', content: '🐠', matched: false }
    ],
    maxFlipped: 2,
    explanation: 'Great memory! You found all the animal pairs by remembering where each animal was located.',
    hints: ['Try to remember where you saw each animal', 'Start with corners and edges', 'Focus on one type of animal at a time'],
    timeLimit: 120,
    points: 20,
    tags: ['memory', 'animals']
  },
  {
    id: 'memory-002',
    type: 'memory-cards',
    subject: 'logic',
    difficulty: 2,
    title: 'Number Pairs',
    description: 'Match the number pairs',
    question: 'Find all the matching number pairs',
    cards: [
      { id: 'num1-1', content: '1', matched: false },
      { id: 'num1-2', content: '1', matched: false },
      { id: 'num2-1', content: '2', matched: false },
      { id: 'num2-2', content: '2', matched: false },
      { id: 'num3-1', content: '3', matched: false },
      { id: 'num3-2', content: '3', matched: false },
      { id: 'num4-1', content: '4', matched: false },
      { id: 'num4-2', content: '4', matched: false },
      { id: 'num5-1', content: '5', matched: false },
      { id: 'num5-2', content: '5', matched: false }
    ],
    maxFlipped: 2,
    explanation: 'Excellent! You successfully matched all the number pairs using your memory skills.',
    hints: ['Numbers are easier to remember than pictures', 'Try to create a mental map', 'Group similar numbers together in your mind'],
    timeLimit: 150,
    points: 25,
    tags: ['memory', 'numbers']
  }
];

// Combine all puzzles
const allPuzzles: ExtendedPuzzle[] = [
  ...basicPuzzles,
  ...riddlePuzzles,
  ...patternPuzzles,
  ...memoryPuzzles,
  ...extendedPuzzleDatabase
];

// Age-appropriate filtering function
function filterPuzzlesByAge(puzzles: ExtendedPuzzle[], ageGroup: 'child' | 'teen' | 'adult'): ExtendedPuzzle[] {
  switch (ageGroup) {
    case 'child':
      return puzzles.filter(p => p.difficulty <= 2);
    case 'teen':
      return puzzles.filter(p => p.difficulty <= 3);
    case 'adult':
      return puzzles; // Adults can access all difficulty levels
    default:
      return puzzles;
  }
}

// Main puzzle generation function with improved logic
export function getAdaptivePuzzles(
  difficulty: number,
  subjects: Subject[],
  count: number,
  ageGroup: 'child' | 'teen' | 'adult' = 'adult'
): ExtendedPuzzle[] {
  console.log(`Generating puzzles: difficulty=${difficulty}, subjects=${subjects.join(',')}, count=${count}, ageGroup=${ageGroup}`);
  
  // Filter puzzles by age group first
  const ageAppropriate = filterPuzzlesByAge(allPuzzles, ageGroup);
  
  // Filter by subjects and difficulty
  let availablePuzzles = ageAppropriate.filter(puzzle => {
    const matchesSubject = subjects.includes(puzzle.subject);
    const matchesDifficulty = puzzle.difficulty === difficulty;
    return matchesSubject && matchesDifficulty;
  });

  console.log(`Found ${availablePuzzles.length} puzzles matching criteria`);

  // If we don't have enough puzzles at the exact difficulty, expand the range
  if (availablePuzzles.length < count) {
    console.log(`Not enough puzzles at difficulty ${difficulty}, expanding range`);
    
    // Try difficulty ±1
    const expandedPuzzles = ageAppropriate.filter(puzzle => {
      const matchesSubject = subjects.includes(puzzle.subject);
      const matchesDifficulty = Math.abs(puzzle.difficulty - difficulty) <= 1;
      return matchesSubject && matchesDifficulty;
    });
    
    availablePuzzles = expandedPuzzles;
    console.log(`Expanded search found ${availablePuzzles.length} puzzles`);
  }

  // If still not enough, try any difficulty for the subjects
  if (availablePuzzles.length < count) {
    console.log(`Still not enough puzzles, using any difficulty for subjects`);
    
    availablePuzzles = ageAppropriate.filter(puzzle => 
      subjects.includes(puzzle.subject)
    );
    
    console.log(`Final search found ${availablePuzzles.length} puzzles`);
  }

  // Shuffle and select the requested number
  const shuffled = [...availablePuzzles].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, Math.min(count, shuffled.length));
  
  console.log(`Returning ${selected.length} puzzles`);
  
  // Ensure we have valid puzzles
  const validPuzzles = selected.filter(puzzle => puzzle && puzzle.type);
  
  if (validPuzzles.length === 0) {
    console.error('No valid puzzles generated, creating fallback puzzle');
    // Create a fallback puzzle to prevent crashes
    const fallbackPuzzle: Puzzle = {
      id: 'fallback-001',
      type: 'multiple-choice',
      subject: subjects[0] || 'mathematics',
      difficulty: Math.min(difficulty, 2),
      title: 'Quick Question',
      description: 'A simple question to get started',
      question: 'What is 2 + 2?',
      options: ['3', '4', '5', '6'],
      correctAnswer: '4',
      explanation: '2 + 2 = 4. This is basic addition.',
      hints: ['Count on your fingers', 'It\'s an even number'],
      timeLimit: 30,
      points: 10,
      tags: ['basic', 'fallback']
    };
    return [fallbackPuzzle];
  }
  
  return validPuzzles;
}

// Export puzzle database for other uses
export { allPuzzles, basicPuzzles };