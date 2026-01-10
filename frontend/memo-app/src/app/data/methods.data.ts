import { Method } from './methods.model';

export const METHODS: Method[] = [
  {
    id: 'memory-palace',
    category: 'spatial',
    title: 'Memory Palace',
    shortDescription: 'Places information in familiar locations to aid recall.'
  },
  {
    id: 'journey-method',
    category: 'spatial',
    title: 'Journey Method',
    shortDescription: 'Uses a mental journey through locations to remember sequences.'
  },
  {
    id: 'active-recall',
    category: 'retrieval',
    title: 'Active Recall',
    shortDescription: 'Forces the brain to retrieve information without cues.'
  },
  {
    id: 'free-recall',
    category: 'retrieval',
    title: 'Free Recall',
    shortDescription: 'Recalling everything you know about a topic without prompts.'
  },
  {
    id: 'spaced-repetition',
    category: 'scheduling',
    title: 'Spaced Repetition',
    shortDescription: 'Reviews information at increasing time intervals.'
  },
  {
    id: 'leitner-system',
    category: 'scheduling',
    title: 'Leitner System',
    shortDescription: 'Uses flashcard boxes to manage spaced review.'
  },
  {
    id: 'mnemonics',
    category: 'association',
    title: 'Mnemonics',
    shortDescription: 'Encodes information using memorable phrases or images.'
  },
  {
    id: 'peg-system',
    category: 'association',
    title: 'Peg System',
    shortDescription: 'Associates numbers with images to remember ordered lists.'
  },
  {
    id: 'interleaving',
    category: 'practice-structure',
    title: 'Interleaving',
    shortDescription: 'Mixes different topics or skills during practice.'
  },
  {
    id: 'varied-practice',
    category: 'practice-structure',
    title: 'Varied Practice',
    shortDescription: 'Practices skills under different conditions.'
  }
];
