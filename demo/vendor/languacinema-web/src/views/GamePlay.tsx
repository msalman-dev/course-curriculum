'use client';

import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useParams, useSearchParams } from '@/lib/router';
import { CloudOff, Compass, Construction } from 'lucide-react';
import { PageSpinner } from '@/components/ui/Spinner';
import { GameMessage } from '@/components/games/GameChrome';
import { useGameText } from '@/components/games/session';
import { api } from '@/lib/api';
import { gameKind, type GameDef } from '@/lib/games';
import { WordMatchGame } from '@/components/games/WordMatchGame';
import { SentenceMasterGame } from '@/components/games/SentenceMasterGame';
import { ListenChooseGame } from '@/components/games/ListenChooseGame';
import { MemoryCardsGame } from '@/components/games/MemoryCardsGame';
import { QuickTranslateGame } from '@/components/games/QuickTranslateGame';
import { WordScrambleGame } from '@/components/games/WordScrambleGame';
import { SpeedRoundGame } from '@/components/games/SpeedRoundGame';
import { SpellItGame } from '@/components/games/SpellItGame';
import { FillTheSceneGame } from '@/components/games/FillTheSceneGame';

type GameProps = { game: GameDef; source: string; mode?: string };

const GAMES: Record<string, React.ComponentType<GameProps>> = {
  'word-match': WordMatchGame,
  'speed-round': SpeedRoundGame,
  'memory-cards': MemoryCardsGame,
  'quick-translate': QuickTranslateGame,
  'word-scramble': WordScrambleGame,
  'spell-it': SpellItGame,
  'listen-and-choose': ListenChooseGame,
  'fill-the-scene': FillTheSceneGame,
  'sentence-master': SentenceMasterGame,
};

// /games/:gameSlug/play?source=<id>&mode=<mode> — full-screen; dispatches to the game by slug.
export const GamePlay: React.FC = () => {
  const { gameSlug = '' } = useParams<{ gameSlug: string }>();
  const [params] = useSearchParams();
  const t = useTranslations('games');
  const tc = useTranslations('common');
  const gameText = useGameText();
  const [state, setState] = useState<{ slug: string; game: GameDef | null; error: 'notFound' | 'loadFailed' | null } | null>(null);

  useEffect(() => {
    let alive = true;
    api
      .getGame(gameSlug)
      .then((res) => {
        if (!alive) return;
        setState(res.success && res.data ? { slug: gameSlug, game: res.data, error: null } : { slug: gameSlug, game: null, error: 'notFound' });
      })
      .catch((e) => {
        if (!alive) return;
        const status = e?.response?.status;
        setState({ slug: gameSlug, game: null, error: status === 404 ? 'notFound' : 'loadFailed' });
      });
    return () => {
      alive = false;
    };
  }, [gameSlug]);

  if (!state || state.slug !== gameSlug) {
    return (
      <div className="min-h-dvh bg-background">
        <PageSpinner label={tc('loading')} />
      </div>
    );
  }

  const { game, error } = state;
  const Component = game ? GAMES[game.slug] : undefined;

  if (!game || !Component) {
    const name = game ? gameText.title(game) : '';
    return (
      <GameMessage
        title={name || t('meta.title')}
        icon={game ? Construction : error === 'loadFailed' ? CloudOff : Compass}
        heading={game ? t('play.comingSoon', { game: name }) : error === 'loadFailed' ? t('errors.gameLoadFailed') : t('errors.gameNotFound')}
        message={game ? t('play.notPlayable') : error === 'loadFailed' ? t('errors.checkConnection') : t('errors.pickFromList')}
        back={game ? { to: `/games/${game.slug}`, label: t('play.backToGame') } : { to: '/games', label: t('play.backToGames') }}
      />
    );
  }

  // Grammar with no source lets the server pick the first topic; word and scene games default to the mix.
  const source = params.get('source') || (gameKind(game) === 'grammar' ? '' : 'mix');
  const mode = params.get('mode') || undefined;
  return <Component key={`${game.slug}|${source}|${mode ?? ''}`} game={game} source={source} mode={mode} />;
};
