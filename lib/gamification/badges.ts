export type BadgeCategory = 'study' | 'titles' | 'exams' | 'streaks';

export interface Badge {
  id: string;
  name: string;
  description: string;
  category: BadgeCategory;
  xpReward: number;
  icon: string; // Emoji char or Lucide icon name
  criteria: {
    type: 'articles_completed' | 'title_completed' | 'exam_taken' | 'exam_score' | 'streak_days';
    value: number;
    meta?: string; // e.g. titleId for title completions
  };
}

export const BADGES: Badge[] = [
  // --- STUDY BADGES (4) ---
  {
    id: 'first_step',
    name: 'Primer Paso',
    description: 'Completa tu primer artículo de la Constitución.',
    category: 'study',
    xpReward: 50,
    icon: '🦶',
    criteria: { type: 'articles_completed', value: 1 }
  },
  {
    id: 'dedicated_student',
    name: 'Estudiante Dedicado',
    description: 'Completa 10 artículos de la Constitución.',
    category: 'study',
    xpReward: 100,
    icon: '📚',
    criteria: { type: 'articles_completed', value: 10 }
  },
  {
    id: 'advanced_scholar',
    name: 'Conocedor Avanzado',
    description: 'Completa 50 artículos.',
    category: 'study',
    xpReward: 300,
    icon: '🎓',
    criteria: { type: 'articles_completed', value: 50 }
  },
  {
    id: 'master_scholar',
    name: 'Maestro Constitucional',
    description: 'Completa todos los 169 artículos.',
    category: 'study',
    xpReward: 1000,
    icon: '👑',
    criteria: { type: 'articles_completed', value: 169 }
  },

  // --- TITLE BADGES (11) ---
  {
    id: 'title_preliminar',
    name: 'Base Fundamental',
    description: 'Completa el Título Preliminar.',
    category: 'titles',
    xpReward: 150,
    icon: '🏛️',
    criteria: { type: 'title_completed', value: 1, meta: 'tituloPreliminar' }
  },
  {
    id: 'title_1',
    name: 'Defensor de Derechos',
    description: 'Completa el Título I: Derechos y Deberes Fundamentales.',
    category: 'titles',
    xpReward: 300,
    icon: '⚖️',
    criteria: { type: 'title_completed', value: 1, meta: 'titulo1' }
  },
  {
    id: 'title_2',
    name: 'Leal a la Corona',
    description: 'Completa el Título II: La Corona.',
    category: 'titles',
    xpReward: 200,
    icon: '👑',
    criteria: { type: 'title_completed', value: 1, meta: 'titulo2' }
  },
  {
    id: 'title_3',
    name: 'Parlamentario',
    description: 'Completa el Título III: Las Cortes Generales.',
    category: 'titles',
    xpReward: 250,
    icon: '🗳️',
    criteria: { type: 'title_completed', value: 1, meta: 'titulo3' }
  },
  {
    id: 'title_4',
    name: 'Ejecutivo',
    description: 'Completa el Título IV: Gobierno y Administración.',
    category: 'titles',
    xpReward: 200,
    icon: '💼',
    criteria: { type: 'title_completed', value: 1, meta: 'titulo4' }
  },
  {
    id: 'title_5',
    name: 'Diplomático',
    description: 'Completa el Título V: Relaciones Gobierno-Cortes.',
    category: 'titles',
    xpReward: 150,
    icon: '🤝',
    criteria: { type: 'title_completed', value: 1, meta: 'titulo5' }
  },
  {
    id: 'title_6',
    name: 'Juez Supremo',
    description: 'Completa el Título VI: Poder Judicial.',
    category: 'titles',
    xpReward: 200,
    icon: '🔨',
    criteria: { type: 'title_completed', value: 1, meta: 'titulo6' }
  },
  {
    id: 'title_7',
    name: 'Economista',
    description: 'Completa el Título VII: Economía y Hacienda.',
    category: 'titles',
    xpReward: 150,
    icon: '💰',
    criteria: { type: 'title_completed', value: 1, meta: 'titulo7' }
  },
  {
    id: 'title_8',
    name: 'Autonomista',
    description: 'Completa el Título VIII: Organización Territorial.',
    category: 'titles',
    xpReward: 250,
    icon: '🗺️',
    criteria: { type: 'title_completed', value: 1, meta: 'titulo8' }
  },
  {
    id: 'title_9',
    name: 'Constitucionalista',
    description: 'Completa el Título IX: Tribunal Constitucional.',
    category: 'titles',
    xpReward: 200,
    icon: '📜',
    criteria: { type: 'title_completed', value: 1, meta: 'titulo9' }
  },
  {
    id: 'title_10',
    name: 'Reformista',
    description: 'Completa el Título X: Reforma Constitucional.',
    category: 'titles',
    xpReward: 150,
    icon: '🔧',
    criteria: { type: 'title_completed', value: 1, meta: 'titulo10' }
  },

  // --- EXAM BADGES (6) ---
  {
    id: 'first_exam',
    name: 'Primer Examen',
    description: 'Completa tu primer examen.',
    category: 'exams',
    xpReward: 50,
    icon: '📝',
    criteria: { type: 'exam_taken', value: 1 }
  },
  {
    id: 'exam_passed',
    name: 'Aprobado',
    description: 'Aprueba un examen con al menos 50% de aciertos.',
    category: 'exams',
    xpReward: 100,
    icon: '✅',
    criteria: { type: 'exam_score', value: 50 }
  },
  {
    id: 'exam_notable',
    name: 'Notable Alto',
    description: 'Consigue más de un 80% en un examen.',
    category: 'exams',
    xpReward: 150,
    icon: '🌟',
    criteria: { type: 'exam_score', value: 80 }
  },
  {
    id: 'score_perfect',
    name: 'Matrícula de Honor',
    description: 'Consigue un 100% en un examen.',
    category: 'exams',
    xpReward: 300,
    icon: '💯',
    criteria: { type: 'exam_score', value: 100 }
  },
  {
    id: 'exam_veteran',
    name: 'Perseverante',
    description: 'Completa 10 exámenes.',
    category: 'exams',
    xpReward: 150,
    icon: '🛡️',
    criteria: { type: 'exam_taken', value: 10 }
  },
  {
    id: 'exam_expert',
    name: 'Experto Examinado',
    description: 'Completa 50 exámenes.',
    category: 'exams',
    xpReward: 500,
    icon: '⚔️',
    criteria: { type: 'exam_taken', value: 50 }
  },

  // --- STREAK BADGES (3) ---
  {
    id: 'streak_3',
    name: 'Racha de 3',
    description: 'Estudia 3 días seguidos.',
    category: 'streaks',
    xpReward: 100,
    icon: '🔥',
    criteria: { type: 'streak_days', value: 3 }
  },
  {
    id: 'streak_7',
    name: 'Semana Perfecta',
    description: 'Estudia 7 días seguidos.',
    category: 'streaks',
    xpReward: 300,
    icon: '🗓️',
    criteria: { type: 'streak_days', value: 7 }
  },
  {
    id: 'streak_30',
    name: 'Hábito de Acero',
    description: 'Estudia 30 días seguidos.',
    category: 'streaks',
    xpReward: 1000,
    icon: '⛓️‍💥',
    criteria: { type: 'streak_days', value: 30 }
  }
];

export const getBadgesByCategory = () => {
  const grouped: Record<string, Badge[]> = {};
  BADGES.forEach(b => {
    if (!grouped[b.category]) grouped[b.category] = [];
    grouped[b.category].push(b);
  });
  return grouped;
};
