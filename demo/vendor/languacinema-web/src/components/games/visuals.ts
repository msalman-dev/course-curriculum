import {
  Layers,
  Trophy,
  Headphones,
  Languages,
  Shuffle,
  Link2,
  Star,
  BookOpen,
  List,
  CheckCircle2,
  Clock,
  Gamepad2,
  Image as ImageIcon,
  Volume2,
  Zap,
  Keyboard,
  Film,
  Eye,
  Brain,
  PenLine,
  Ear,
  Puzzle,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { GameSkill } from '@/lib/games';

const GAME_ICONS: Record<string, LucideIcon> = {
  cards: Layers,
  layers: Layers,
  trophy: Trophy,
  headphones: Headphones,
  translate: Languages,
  shuffle: Shuffle,
  link: Link2,
  star: Star,
  book: BookOpen,
  list: List,
  check: CheckCircle2,
  clock: Clock,
  image: ImageIcon,
  audio: Volume2,
  zap: Zap,
  keyboard: Keyboard,
  film: Film,
};

export const getGameIcon = (key?: string | null): LucideIcon => (key && GAME_ICONS[key]) || Gamepad2;

/**
 * A game's own colour, as a small categorical accent: the icon tile only (tinted background,
 * coloured icon). Never for text or buttons.
 */
const GAME_TILES: Record<string, string> = {
  purple: 'bg-purple-500/15 text-purple-600 dark:text-purple-300',
  green: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300',
  blue: 'bg-blue-500/15 text-blue-600 dark:text-blue-300',
  teal: 'bg-teal-500/15 text-teal-600 dark:text-teal-300',
  amber: 'bg-amber-500/15 text-amber-600 dark:text-amber-300',
  rose: 'bg-rose-500/15 text-rose-600 dark:text-rose-300',
};

export const gameTile = (color?: string | null): string => GAME_TILES[color || 'purple'] || GAME_TILES.purple!;

// Soft circles behind a source / topic emoji (a theme's own colour).
const ACCENT_BG: Record<string, string> = {
  green: 'bg-green-500/15',
  blue: 'bg-blue-500/15',
  amber: 'bg-amber-500/15',
  sky: 'bg-sky-500/15',
  gray: 'bg-muted',
  yellow: 'bg-yellow-500/15',
  rose: 'bg-rose-500/15',
  purple: 'bg-purple-500/15',
  indigo: 'bg-indigo-500/15',
  teal: 'bg-teal-500/15',
  orange: 'bg-orange-500/15',
  pink: 'bg-pink-500/15',
};

export const getTopicAccentBg = (accent?: string | null): string => ACCENT_BG[accent || 'gray'] || 'bg-muted';

export const SKILL_ICONS: Record<GameSkill, LucideIcon> = {
  recognise: Eye,
  recall: Brain,
  spell: PenLine,
  listen: Ear,
  grammar: Puzzle,
};

export type WordMatchModeId = 'word-translation' | 'image-word' | 'word-meaning' | 'audio-word';

/** Word Match modes, in picker order. Labels live in messages: games.modes.<id>.{title,short,description}. */
export const WORD_MATCH_MODES: { id: WordMatchModeId; icon: LucideIcon }[] = [
  { id: 'word-translation', icon: Languages },
  { id: 'image-word', icon: ImageIcon },
  { id: 'word-meaning', icon: BookOpen },
  { id: 'audio-word', icon: Volume2 },
];

export const wordMatchMode = (id?: string | null) => WORD_MATCH_MODES.find((m) => m.id === id);
