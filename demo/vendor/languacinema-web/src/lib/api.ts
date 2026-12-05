import axios from 'axios';
import type { AxiosInstance } from 'axios';
import type {
  ApiResponse,
  AuthResponse,
  LoginCredentials,
  SignupData,
  User,
  Language,
  Level,
  WordType,
  Word,
  Sentence,
  Deck,
  Card,
  Movie,
  Cue,
  FlagTarget,
  DeckCardType,
  Tree,
  TreeRow,
  TreeNode,
  TreeNodeDeck,
  UserTreeNodeProgress,
  StoryLessonItem,
  YouTubeVideo,
  PartSummary,
  PartDetail,
  PartCard,
  PartCardProgress,
  PartCardReviewBody,
  PartCardSummary,
  DuePartCard,
  PartTargetModel,
  VideoProgress,
  PartProgressDetail,
  CueProgressUpdateResult,
  CueLearningState,
  UserLanguageProfile,
  Novel,
  NovelChapter,
  NovelReadingProgress,
  AudioPreference,
  PronunciationDto,
  PronunciationContribution,
  PronunciationKind,
  PronunciationList,
  SentenceSubmission,
  TtsVoice,
} from '@/types';

import type { GameDef, GameResultInput, GameResultRow, GameRound, GameSources, GameStats, GameSummary } from '@/lib/games';

import { API_BASE_URL, mediaUrl } from '@/lib/config';
import type { AchievementProgress, LearnerStats, SessionReport, SessionResult } from '@/types/progress';

/** Called when an authenticated request comes back 401 (expired or revoked session). */
let unauthorizedHandler: (() => void) | null = null;
export const setUnauthorizedHandler = (handler: (() => void) | null) => {
  unauthorizedHandler = handler;
};

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
      withCredentials: true,
    });

    // The session is an httpOnly cookie set by the API, so requests carry no token header.
    this.client.interceptors.response.use(
      (response) => response,
      (error: any) => {
        if (error.response?.status === 401 && !String(error.config?.url ?? '').match(/\/(login|signup|logout)$/)) {
          unauthorizedHandler?.();
        }
        return Promise.reject(error);
      }
    );
  }

  /** The configured HTTP client (same origin, cookie session, 401 handling) for typed API modules. */
  get http(): AxiosInstance {
    return this.client;
  }

  // Auth APIs
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const { data } = await this.client.post<AuthResponse>('/login', credentials);
    return data;
  }

  async signup(signupData: SignupData): Promise<AuthResponse> {
    const { data } = await this.client.post<AuthResponse>('/signup', signupData);
    return data;
  }

  async logout(): Promise<void> {
    await this.client.post('/logout');
  }

  async getCurrentUser(): Promise<ApiResponse<User>> {
    const { data } = await this.client.get<ApiResponse<User>>('/me');
    return data;
  }

  async updateCurrentUser(updates: Partial<User>): Promise<ApiResponse<User>> {
    const { data } = await this.client.put<ApiResponse<User>>('/me', updates);
    return data;
  }

  /** Deletes the signed-in learner's own account (the password confirms it). */
  async deleteMyAccount(password: string): Promise<ApiResponse<void>> {
    const { data } = await this.client.delete<ApiResponse<void>>('/me', { data: { password } });
    return data;
  }

  /** Everything stored about the signed-in learner. */
  async exportMyData(): Promise<ApiResponse<Record<string, unknown>>> {
    const { data } = await this.client.get<ApiResponse<Record<string, unknown>>>('/me/export');
    return data;
  }

  async getMyLanguageProfiles(): Promise<ApiResponse<UserLanguageProfile[]>> {
    const { data } = await this.client.get<ApiResponse<UserLanguageProfile[]>>('/me/language-profiles');
    return data;
  }

  async updateMyLanguageProfile(
    targetLanguageId: string,
    updates: { level_id?: string; daily_goal_minutes?: number }
  ): Promise<ApiResponse<UserLanguageProfile>> {
    const { data } = await this.client.put<ApiResponse<UserLanguageProfile>>(
      `/me/language-profiles/${targetLanguageId}`,
      updates
    );
    return data;
  }

  // Language APIs
  async getLanguages(): Promise<ApiResponse<Language[]>> {
    const { data } = await this.client.get<ApiResponse<Language[]>>('/languages');
    return data;
  }

  async getLanguageById(id: string): Promise<ApiResponse<Language>> {
    const { data } = await this.client.get<ApiResponse<Language>>(`/languages/${id}`);
    return data;
  }

  // Level APIs
  async getLevels(): Promise<ApiResponse<Level[]>> {
    const { data } = await this.client.get<ApiResponse<Level[]>>('/levels');
    return data;
  }

  async getLevelById(id: string): Promise<ApiResponse<Level>> {
    const { data } = await this.client.get<ApiResponse<Level>>(`/levels/${id}`);
    return data;
  }

  // Word Type APIs
  async getWordTypes(): Promise<ApiResponse<WordType[]>> {
    const { data } = await this.client.get<ApiResponse<WordType[]>>('/word_types');
    return data;
  }

  // Word APIs
  async getWords(params?: {
    target_language_id?: string;
    level_id?: string;
    word_type_id?: string;
    search?: string;
    page?: number;
    limit?: number;
  }, opts?: { signal?: AbortSignal }): Promise<ApiResponse<Word[]>> {
    const { data } = await this.client.get<ApiResponse<Word[]>>('/words', { params, signal: opts?.signal });
    return data;
  }

  /** `source_language_id`: a guest's language, so `translation` is chosen for them (signed in, the profile's wins). */
  async getWordById(id: string, params?: { source_language_id?: string }): Promise<ApiResponse<Word>> {
    const { data } = await this.client.get<ApiResponse<Word>>(`/words/${id}`, params ? { params } : undefined);
    return data;
  }

  async getWordTranslations(wordId: string): Promise<ApiResponse<Array<{
    _id: string;
    text: string;
    target_language_id: string | { _id: string; name: string; abbreviation: string };
  }>>> {
    const { data } = await this.client.get<ApiResponse<any[]>>(`/words/${wordId}/translations`);
    return data;
  }

  // Sentence APIs
  async getSentences(params?: {
    target_language_id?: string;
    level_abbreviation?: string;
    search?: string;
    sort?: 'created_at' | 'target_text';
    order?: 'asc' | 'desc';
    page?: number;
    limit?: number;
  }, opts?: { signal?: AbortSignal }): Promise<ApiResponse<Sentence[]>> {
    const { data } = await this.client.get<ApiResponse<Sentence[]>>('/sentences', { params, signal: opts?.signal });
    return data;
  }

  async getSentenceById(id: string, params?: { source_language_id?: string }): Promise<ApiResponse<Sentence>> {
    const { data } = await this.client.get<ApiResponse<Sentence>>(`/sentences/${id}`, { params });
    return data;
  }

  async getSentenceTranslations(sentenceId: string): Promise<ApiResponse<any[]>> {
    const { data } = await this.client.get<ApiResponse<any[]>>(`/sentences/${sentenceId}/translations`);
    return data;
  }

  // Deck APIs
  async getDecks(params?: {
    target_language_id?: string;
    level_id?: string;
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<ApiResponse<Deck[]>> {
    const { data } = await this.client.get<ApiResponse<Deck[]>>('/decks', { params });
    return data;
  }

  async getDeckById(id: string): Promise<ApiResponse<Deck>> {
    const { data } = await this.client.get<ApiResponse<Deck>>(`/decks/${id}`);
    return data;
  }

  async createDeck(deck: Partial<Deck>): Promise<ApiResponse<Deck>> {
    const { data } = await this.client.post<ApiResponse<Deck>>('/decks', deck);
    return data;
  }

  async updateDeck(id: string, updates: Partial<Deck>): Promise<ApiResponse<Deck>> {
    const { data } = await this.client.put<ApiResponse<Deck>>(`/decks/${id}`, updates);
    return data;
  }

  async deleteDeck(id: string): Promise<ApiResponse<void>> {
    const { data } = await this.client.delete<ApiResponse<void>>(`/decks/${id}`);
    return data;
  }

  // Card APIs
  async getCards(deckId: string): Promise<ApiResponse<Card[]>> {
    const { data } = await this.client.get<ApiResponse<Card[]>>(`/cards?deck_id=${deckId}`);
    return data;
  }

  async getCardById(id: string): Promise<ApiResponse<Card>> {
    const { data } = await this.client.get<ApiResponse<Card>>(`/cards/${id}`);
    return data;
  }

  async createCard(card: Partial<Card>): Promise<ApiResponse<Card>> {
    const { data } = await this.client.post<ApiResponse<Card>>('/cards', card);
    return data;
  }

  async updateCard(id: string, updates: Partial<Card>): Promise<ApiResponse<Card>> {
    const { data } = await this.client.put<ApiResponse<Card>>(`/cards/${id}`, updates);
    return data;
  }

  async deleteCard(id: string): Promise<ApiResponse<void>> {
    const { data } = await this.client.delete<ApiResponse<void>>(`/cards/${id}`);
    return data;
  }

  // Deck Card Type APIs
  async getDeckCardTypes(): Promise<ApiResponse<DeckCardType[]>> {
    const { data } = await this.client.get<ApiResponse<DeckCardType[]>>('/deck_card_types');
    return data;
  }

  // Movie APIs
  async getMovies(params?: {
    target_language_id?: string;
    genre?: string;
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<ApiResponse<Movie[]>> {
    const { data } = await this.client.get<ApiResponse<Movie[]>>('/movies', { params });
    return data;
  }

  async getMovieById(id: string): Promise<ApiResponse<Movie>> {
    const { data } = await this.client.get<ApiResponse<Movie>>(`/movies/${id}`);
    return data;
  }

  // Novel APIs
  async getNovels(params?: {
    target_language_id?: string;
    level_id?: string;
    category?: string;
    published?: boolean;
    search?: string;
    limit?: number;
    skip?: number;
  }): Promise<ApiResponse<Novel[]>> {
    const { data } = await this.client.get<ApiResponse<Novel[]>>('/novels', { params });
    return data;
  }

  async getNovelById(id: string): Promise<ApiResponse<Novel>> {
    const { data } = await this.client.get<ApiResponse<Novel>>(`/novels/${id}`);
    return data;
  }

  async getNovelChapters(novelId: string, publishedOnly = true): Promise<ApiResponse<NovelChapter[]>> {
    const { data } = await this.client.get<ApiResponse<NovelChapter[]>>('/novel-chapters', {
      params: { novel_id: novelId, ...(publishedOnly && { published: true }) },
    });
    return data;
  }

  async getNovelChapterById(id: string): Promise<ApiResponse<NovelChapter>> {
    const { data } = await this.client.get<ApiResponse<NovelChapter>>(`/novel-chapters/${id}`);
    return data;
  }

  async getNovelReadingProgress(novelId: string): Promise<ApiResponse<NovelReadingProgress | null>> {
    const { data } = await this.client.get<ApiResponse<NovelReadingProgress | null>>(`/novels/${novelId}/progress`);
    return data;
  }

  async updateNovelReadingProgress(
    novelId: string,
    progress: { chapter_id: string; cue_id?: string | null }
  ): Promise<ApiResponse<NovelReadingProgress>> {
    const { data } = await this.client.put<ApiResponse<NovelReadingProgress>>(
      `/novels/${novelId}/progress`,
      progress
    );
    return data;
  }

  // Cue APIs
  async getCues(params?: {
    target_model?: string;
    target_id?: string;
    limit?: number;
    skip?: number;
    populate?: string;
    search?: string;
  }): Promise<ApiResponse<any>> {
    const { data } = await this.client.get<ApiResponse<any>>('/cues', { params });
    return data;
  }

  async getCueWithWordAssociations(cueId: string): Promise<ApiResponse<any>> {
    const { data } = await this.client.get<ApiResponse<any>>(`/cues/${cueId}/word-associations`);
    return data;
  }

  async getCueById(id: string): Promise<ApiResponse<any>> {
    const { data } = await this.client.get<ApiResponse<any>>(`/cues/${id}`);
    return data;
  }

  async getCueTranslations(cueId: string): Promise<ApiResponse<any[]>> {
    const { data} = await this.client.get<ApiResponse<any[]>>(`/cues/${cueId}/translations`);
    return data;
  }

  // CueAnnotation APIs
  async getCueAnnotations(params?: {
    cue_id?: string;
    target_language_id?: string; // Filter by target language
    annotation_type?: string;
    is_active?: boolean;
    populate?: string; // e.g., 'translations' to include translations
  }): Promise<ApiResponse<any>> {
    const { data } = await this.client.get<ApiResponse<any>>('/cue-annotations', { params });
    return data;
  }

  // Flagged Translation APIs. A flag names what the learner was shown (its target, ARCHITECTURE.md §9.1).
  async flagTranslation(target: FlagTarget, reason?: string): Promise<ApiResponse<any>> {
    const { data } = await this.client.post<ApiResponse<any>>('/flagged-translations', { target, reason });
    return data;
  }

  async checkTranslationFlagged(target: FlagTarget): Promise<ApiResponse<{ flagged: boolean; flag?: any }>> {
    const { data } = await this.client.get<ApiResponse<{ flagged: boolean; flag?: any }>>('/flagged-translations/check', {
      params: { kind: target.kind, id: target.id, ...(target.entry_id ? { entry_id: target.entry_id } : {}) },
    });
    return data;
  }

  // Deck Cards
  async addWordToReview(params: { word_id: string; deck_id?: string | null; card_type_slug?: string }): Promise<ApiResponse<any>> {
    const { data } = await this.client.post<ApiResponse<any>>('/cards/add-word-to-review', params);
    return data;
  }

  async checkWordInReview(wordId: string): Promise<ApiResponse<{ inReview: boolean; card: any; cards?: any[] }>> {
    const { data } = await this.client.get<ApiResponse<{ inReview: boolean; card: any; cards?: any[] }>>(`/cards/check-word-in-review/${wordId}`);
    return data;
  }

  async checkWordsInReview(wordIds: string[]): Promise<ApiResponse<{ reviewMap: Record<string, string> }>> {
    const { data } = await this.client.post<ApiResponse<{ reviewMap: Record<string, string> }>>('/cards/check-words-in-review', { wordIds });
    return data;
  }

  async removeWordFromReview(cardId: string): Promise<ApiResponse<any>> {
    const { data } = await this.client.delete<ApiResponse<any>>(`/cards/remove-word-from-review/${cardId}`);
    return data;
  }

  async moveWordToDeck(params: { word_id: string; new_deck_id: string; card_type_slugs?: string[] }): Promise<ApiResponse<any>> {
    const { data } = await this.client.post<ApiResponse<any>>('/cards/move-word-to-deck', params);
    return data;
  }

  async getUserDecks(params?: { target_language_id?: string; archived?: boolean }): Promise<ApiResponse<Deck[]>> {
    const { data } = await this.client.get<ApiResponse<Deck[]>>('/decks', { params });
    return data;
  }

  async getDeckProgress(): Promise<ApiResponse<Record<string, {
    totalCards: number;
    newCards: number;
    pastDue: number;
    caughtUp: number;
    learned: number;
    progressPercent: number;
  }>>> {
    const { data } = await this.client.get<ApiResponse<Record<string, any>>>('/decks/progress');
    return data;
  }

  async submitCardReview(cardId: string, difficulty: 'hard' | 'good'): Promise<ApiResponse<any>> {
    const { data } = await this.client.post<ApiResponse<any>>(`/cards/${cardId}/review`, { difficulty });
    return data;
  }

  /** The cards to study now (due by default), resolved for the flashcard player. */
  async getStudySession(
    deckId: string,
    params?: { filter?: 'due' | 'pastDue' | 'caughtUp' | 'learned' | 'new' | 'all'; limit?: number },
    signal?: AbortSignal
  ): Promise<ApiResponse<import('@/components/decks/types').StudySession>> {
    const { data } = await this.client.get(`/decks/${deckId}/study`, { params, signal });
    return data;
  }

  /** A sample of a shared deck's cards, shown before copying it. */
  async getDeckPreview(deckId: string, signal?: AbortSignal): Promise<ApiResponse<import('@/components/decks/types').DeckPreview>> {
    const { data } = await this.client.get(`/decks/${deckId}/preview`, { signal });
    return data;
  }

  /** The learner's own flashcard (front = question, back = answer) in one of their decks. */
  async addCustomCard(deckId: string, card: { front_text: string; back_text: string }): Promise<ApiResponse<Card>> {
    const { data } = await this.client.post<ApiResponse<Card>>(`/decks/${deckId}/cards`, card);
    return data;
  }

  async getCardsByDeck(deckId: string, params?: { page?: number; limit?: number }): Promise<ApiResponse<any[]>> {
    const { data } = await this.client.get<ApiResponse<any[]>>(`/cards/deck/${deckId}`, { params });
    return data;
  }

  async getDeckCardTypeById(cardTypeId: string): Promise<ApiResponse<any>> {
    const { data } = await this.client.get<ApiResponse<any>>(`/deck_card_types/${cardTypeId}`);
    return data;
  }

  /** A URL for one file the viewer may see: its public URL, or a short-lived one for a private file. */
  async getMediaAccess(mediaId: string): Promise<ApiResponse<{ url: string; expires_at: string | null }>> {
    const { data } = await this.client.post<ApiResponse<{ url: string; expires_at: string | null }>>(`/media/${mediaId}/access`);
    return data;
  }

  async addSentenceToReview(params: { sentence_id: string; deck_id?: string | null; card_type_slug?: string }): Promise<ApiResponse<any>> {
    const { data} = await this.client.post<ApiResponse<any>>('/cards/add-sentence-to-review', params);
    return data;
  }

  async checkSentenceInReview(sentenceId: string): Promise<ApiResponse<{ inReview: boolean; cards: any[] }>> {
    const { data } = await this.client.get<ApiResponse<{ inReview: boolean; cards: any[] }>>(`/cards/check-sentence-in-review/${sentenceId}`);
    return data;
  }

  async removeSentenceFromReview(sentenceId: string, cardTypeSlugs: string[]): Promise<ApiResponse<any>> {
    const { data } = await this.client.delete<ApiResponse<any>>(`/cards/remove-sentence-from-review/${sentenceId}`, {
      data: { card_type_slugs: cardTypeSlugs }
    });
    return data;
  }

  // Cue Review APIs
  async addCueToReview(params: { cue_id: string; deck_id?: string | null; card_type_slug?: string }): Promise<ApiResponse<any>> {
    const { data } = await this.client.post<ApiResponse<any>>('/cards/add-cue-to-review', params);
    return data;
  }

  async checkCueInReview(cueId: string): Promise<ApiResponse<{ inReview: boolean; cards: any[] }>> {
    const { data } = await this.client.get<ApiResponse<{ inReview: boolean; cards: any[] }>>(`/cards/check-cue-in-review/${cueId}`);
    return data;
  }

  async removeCueFromReview(cueId: string, cardTypeSlugs?: string[]): Promise<ApiResponse<any>> {
    const { data } = await this.client.delete<ApiResponse<any>>(`/cards/remove-cue-from-review/${cueId}`, {
      data: { card_type_slugs: cardTypeSlugs }
    });
    return data;
  }

  // Tree APIs
  async getTrees(params?: { language_id?: string; level_id?: string }): Promise<ApiResponse<Tree[]>> {
    const { data } = await this.client.get<ApiResponse<Tree[]>>('/trees', { params });
    return data;
  }

  async getTreeById(id: string): Promise<ApiResponse<Tree>> {
    const { data } = await this.client.get<ApiResponse<Tree>>(`/trees/${id}`);
    return data;
  }

  async getTreeRows(params?: { tree_id?: string }): Promise<ApiResponse<TreeRow[]>> {
    const { data } = await this.client.get<ApiResponse<TreeRow[]>>('/tree-rows', { params });
    return data;
  }

  async getTreeRow(id: string): Promise<ApiResponse<TreeRow & { tree_id: string | { _id: string } }>> {
    const { data } = await this.client.get<ApiResponse<TreeRow & { tree_id: string | { _id: string } }>>(`/tree-rows/${id}`);
    return data;
  }

  async getTreeNodes(params?: { tree_row_id?: string }): Promise<ApiResponse<TreeNode[]>> {
    const { data } = await this.client.get<ApiResponse<TreeNode[]>>('/tree-nodes', { params });
    return data;
  }

  async getTreeNodeDecks(params?: { tree_node_id?: string }): Promise<ApiResponse<TreeNodeDeck[]>> {
    const { data } = await this.client.get<ApiResponse<TreeNodeDeck[]>>('/tree-node-decks', { params });
    return data;
  }

  // Story lesson items (new tree-node teaching content)
  async getStoryLessonItems(treeNodeId: string): Promise<ApiResponse<StoryLessonItem[]>> {
    const { data } = await this.client.get<ApiResponse<StoryLessonItem[]>>('/story-lesson-items', {
      params: { tree_node_id: treeNodeId },
    });
    return data;
  }

  async submitStoryLessonItemReview(
    itemId: string,
    payload: { difficulty: 'hard' | 'good'; correct?: boolean }
  ): Promise<ApiResponse<any>> {
    const { data } = await this.client.post<ApiResponse<any>>(`/story-lesson-items/${itemId}/review`, payload);
    return data;
  }

  async getTreeNode(treeNodeId: string): Promise<ApiResponse<TreeNode>> {
    const { data } = await this.client.get<ApiResponse<TreeNode>>(`/tree-nodes/${treeNodeId}`);
    return data;
  }

  // Cached TTS for one line of an authored lesson screen (fixed voice per course character).
  async getLessonScreenAudio(
    screenId: string,
    audio: { text: string; speaker: string },
    slow = false
  ): Promise<ApiResponse<{ audioUrl: string }>> {
    const { data } = await this.client.get<ApiResponse<{ audioUrl: string }>>(`/lesson-screens/${screenId}/audio`, {
      params: { text: audio.text, speaker: audio.speaker, ...(slow ? { slow: 1 } : {}) },
    });
    return data;
  }

  // Progress APIs
  async getTreeWithProgress(treeId: string): Promise<ApiResponse<Tree>> {
    const { data } = await this.client.get<ApiResponse<Tree>>(`/progress/tree/${treeId}`);
    return data;
  }

  async getUserProgress(params?: { tree_id?: string; tree_row_id?: string }): Promise<ApiResponse<UserTreeNodeProgress[]>> {
    const { data } = await this.client.get<ApiResponse<UserTreeNodeProgress[]>>('/progress', { params });
    return data;
  }

  async getTreeNodeProgress(treeNodeId: string): Promise<ApiResponse<UserTreeNodeProgress>> {
    const { data } = await this.client.get<ApiResponse<UserTreeNodeProgress>>(`/progress/node/${treeNodeId}`);
    return data;
  }

  async updateTreeNodeProgress(treeNodeId: string, updates: {
    progress?: number;
    is_completed?: boolean;
    time_spent?: number;
    score?: number;
    mastery_state?: 'mastered' | 'passed' | 'not_yet';
  }): Promise<ApiResponse<UserTreeNodeProgress>> {
    const { data } = await this.client.put<ApiResponse<UserTreeNodeProgress>>(`/progress/node/${treeNodeId}`, updates);
    return data;
  }

  async startTreeNode(treeNodeId: string): Promise<ApiResponse<UserTreeNodeProgress>> {
    const { data } = await this.client.post<ApiResponse<UserTreeNodeProgress>>(`/progress/node/${treeNodeId}/start`);
    return data;
  }

  async initializeTreeProgress(treeId: string): Promise<ApiResponse<UserTreeNodeProgress>> {
    const { data } = await this.client.post<ApiResponse<UserTreeNodeProgress>>(`/progress/tree/${treeId}/initialize`);
    return data;
  }

  // YouTube Video APIs
  async getYouTubeVideos(params?: {
    target_language_id?: string;
    category?: string;
    search?: string;
    level_id?: string;
    is_active?: boolean;
    limit?: number;
    skip?: number;
  }): Promise<ApiResponse<YouTubeVideo[]>> {
    const { data } = await this.client.get<ApiResponse<YouTubeVideo[]>>('/youtube-videos', { params });
    return data;
  }

  async getYouTubeVideoById(id: string): Promise<ApiResponse<YouTubeVideo>> {
    const { data } = await this.client.get<ApiResponse<YouTubeVideo>>(`/youtube-videos/${id}`);
    return data;
  }

  async getYouTubeVideoCues(videoId: string, params?: {
    limit?: number;
    skip?: number;
  }): Promise<ApiResponse<Cue[]>> {
    const { data } = await this.client.get<ApiResponse<Cue[]>>(`/youtube-videos/${videoId}/cues`, { params });
    return data;
  }

  // Parts APIs (server-defined study segments)
  async getParts(params: {
    target_model: PartTargetModel;
    target_id: string;
    is_active?: boolean;
  }): Promise<ApiResponse<PartSummary[]>> {
    const { data } = await this.client.get<ApiResponse<PartSummary[]>>('/parts', { params });
    return data;
  }

  async getPartById(id: string): Promise<ApiResponse<PartDetail>> {
    const { data } = await this.client.get<ApiResponse<PartDetail>>(`/parts/${id}`);
    return data;
  }

  // Virtual "Unassigned Segments" group: cues not in any part. Returned in the
  // same shape as a part (plus summary counts) so the study page can reuse it.
  async getUnassignedSegments(params: {
    target_model: PartTargetModel;
    target_id: string;
  }): Promise<ApiResponse<PartDetail & { item_count: number; cue_count: number; start_time: number | null; end_time: number | null }>> {
    const { data } = await this.client.get<ApiResponse<any>>('/parts/unassigned', { params });
    return data;
  }

  async generateParts(params: {
    target_model: PartTargetModel;
    target_id: string;
    chunk_size?: number;
    replace?: boolean;
  }): Promise<ApiResponse<PartSummary[]>> {
    const { data } = await this.client.post<ApiResponse<PartSummary[]>>('/parts/generate', params);
    return data;
  }

  // Part study cards: the authored card list study mode plays. Independent of
  // the part's cues — an empty list means study falls back to those cues.
  async getPartCards(partId: string): Promise<ApiResponse<PartCard[]>> {
    const { data } = await this.client.get<ApiResponse<PartCard[]>>('/part-cards', {
      params: { part_id: partId },
    });
    return data;
  }

  async submitPartCardReview(
    cardId: string,
    body: PartCardReviewBody
  ): Promise<ApiResponse<PartCardProgress | null>> {
    const { data } = await this.client.post<ApiResponse<PartCardProgress | null>>(
      `/part-cards/${cardId}/review`,
      body
    );
    return data;
  }

  // Staged lessons: per-part required-work progress, for Start / Resume.
  async getPartCardSummary(partIds: string[]): Promise<ApiResponse<PartCardSummary[]>> {
    const { data } = await this.client.get<ApiResponse<PartCardSummary[]>>('/part-cards/summary', {
      params: { part_ids: partIds.join(',') },
    });
    return data;
  }

  // The caller's due production cards across every part of one movie/video.
  async getDuePartCards(targetId: string): Promise<ApiResponse<DuePartCard[]>> {
    const { data } = await this.client.get<ApiResponse<DuePartCard[]>>('/part-cards/due', {
      params: { target_id: targetId },
    });
    return data;
  }

  // Study progress APIs (per-cue learning state, aggregated per part).
  // All require an authenticated user; guard callers on isAuthenticated.

  // Whole-target overview: every part's aggregate + an overall roll-up. The
  // target is a movie, YouTube video or novel chapter — progress derives from
  // the cues either way, so one endpoint serves all three.
  async getTargetProgress(targetId: string): Promise<ApiResponse<VideoProgress>> {
    const { data } = await this.client.get<ApiResponse<VideoProgress>>(
      `/study-progress/targets/${targetId}`
    );
    return data;
  }

  // Single part's progress + the per-cue states it was derived from.
  // partId may be a real id or the literal 'unassigned' (then pass the target id).
  async getPartProgress(
    partId: string,
    targetId?: string
  ): Promise<ApiResponse<PartProgressDetail>> {
    const { data } = await this.client.get<ApiResponse<PartProgressDetail>>(
      `/study-progress/parts/${partId}`,
      { params: targetId ? { target_id: targetId } : undefined }
    );
    return data;
  }

  // Update one cue's learning state (explicit state and/or SRS grade). The
  // server recomputes the parent part(s) and returns the affected aggregates.
  async updateCueProgress(
    cueId: string,
    body: { state?: CueLearningState; grade?: 'hard' | 'good' }
  ): Promise<ApiResponse<CueProgressUpdateResult>> {
    const { data } = await this.client.put<ApiResponse<CueProgressUpdateResult>>(
      `/study-progress/cues/${cueId}`,
      body
    );
    return data;
  }

  // Sentence Submission APIs
  /**
   * Propose a sentence. JSON, or multipart when a recording of it is attached (behind the
   * pronunciation-contributions flag): `recording`, the accent spoken and the accepted terms version.
   */
  async submitSentence(
    submission: {
      word_id: string;
      target_text: string;
      source_text?: string;
      target_language_id: string;
      source_language_id?: string;
    },
    recording?: { file: Blob; filename: string; locale: string; consent_version: string } | null
  ): Promise<ApiResponse<SentenceSubmission & { existing_sentence_id?: string | null }>> {
    if (!recording) {
      const { data } = await this.client.post<ApiResponse<any>>('/sentence-submissions', submission);
      return data;
    }
    const form = new FormData();
    for (const [key, value] of Object.entries(submission)) if (value !== undefined && value !== '') form.append(key, value);
    form.append('locale', recording.locale);
    form.append('consent_version', recording.consent_version);
    form.append('recording', recording.file, recording.filename);
    const { data } = await this.client.post<ApiResponse<any>>('/sentence-submissions', form, { headers: { 'Content-Type': 'multipart/form-data' } });
    return data;
  }

  /** The learner corrects a pending submission (a recording of the old text is withdrawn by the server). */
  async editSentenceSubmission(id: string, updates: { target_text?: string; source_text?: string | null }): Promise<ApiResponse<SentenceSubmission>> {
    const { data } = await this.client.patch<ApiResponse<SentenceSubmission>>(`/sentence-submissions/${id}`, updates);
    return data;
  }

  async withdrawSentenceSubmission(id: string): Promise<ApiResponse<SentenceSubmission>> {
    const { data } = await this.client.post<ApiResponse<SentenceSubmission>>(`/sentence-submissions/${id}/withdraw`);
    return data;
  }

  async getUserSentenceSubmissions(params?: {
    status?: SentenceSubmission['status'];
    word_id?: string;
    page?: number;
    limit?: number;
  }): Promise<ApiResponse<SentenceSubmission[]>> {
    const { data } = await this.client.get<ApiResponse<SentenceSubmission[]>>('/sentence-submissions/my-submissions', { params });
    return data;
  }

  async getWordSubmissions(wordId: string): Promise<ApiResponse<SentenceSubmission[]>> {
    const { data } = await this.client.get<ApiResponse<SentenceSubmission[]>>(`/sentence-submissions/word/${wordId}`);
    return data;
  }

  // Pronunciation contributions (behind PRONUNCIATION_CONTRIBUTIONS on the server)
  async getContributionTerms(): Promise<ApiResponse<{ enabled: boolean; version: string }>> {
    const { data } = await this.client.get<ApiResponse<{ enabled: boolean; version: string }>>('/contributions/pronunciations/terms');
    return data;
  }

  /** Send a recording of a word or sentence for review (multipart, field `recording`). */
  async contributePronunciation(input: {
    target_kind: PronunciationKind;
    target_id: string;
    locale: string;
    consent_version: string;
    file: Blob;
    filename: string;
  }): Promise<ApiResponse<{ _id: string; status: string }>> {
    const form = new FormData();
    form.append('target_kind', input.target_kind);
    form.append('target_id', input.target_id);
    form.append('locale', input.locale);
    form.append('consent_version', input.consent_version);
    form.append('recording', input.file, input.filename);
    const { data } = await this.client.post<ApiResponse<{ _id: string; status: string }>>('/contributions/pronunciations', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  }

  // Dashboard Stats
  async getDashboardStats(): Promise<ApiResponse<LearnerStats>> {
    const { data } = await this.client.get<ApiResponse<LearnerStats>>('/dashboard/stats');
    return data;
  }

  /** Records a study session; the server awards its XP and reports streak, goal and achievements. Prefer `useReportSession()`. */
  async recordActivity(activity: SessionReport): Promise<ApiResponse<SessionResult>> {
    const { data } = await this.client.post<ApiResponse<SessionResult>>('/dashboard/activity', activity);
    return data;
  }

  async getAchievements(): Promise<ApiResponse<{ achievements: AchievementProgress[] }>> {
    const { data } = await this.client.get<ApiResponse<{ achievements: AchievementProgress[] }>>('/dashboard/achievements');
    return data;
  }

  async getActivityHistory(days: number = 30): Promise<ApiResponse<any[]>> {
    const { data } = await this.client.get<ApiResponse<any[]>>('/dashboard/activity/history', {
      params: { days },
    });
    return data;
  }

  // Word Progress
  async getWordProgress(wordId: string): Promise<ApiResponse<{
    is_learned: boolean;
    learned_at?: string;
    review_count: number;
    last_reviewed_at?: string;
  }>> {
    const { data } = await this.client.get<ApiResponse<any>>(`/word-progress/${wordId}`);
    return data;
  }

  async markWordAsLearned(wordId: string, isLearned: boolean): Promise<ApiResponse<{
    is_learned: boolean;
    learned_at?: string;
    review_count: number;
    last_reviewed_at?: string;
  }>> {
    const { data } = await this.client.put<ApiResponse<any>>(`/word-progress/${wordId}/learn`, {
      is_learned: isLearned,
    });
    return data;
  }

  async checkWordsLearnedStatus(wordIds: string[]): Promise<ApiResponse<{ learnedWordIds: string[] }>> {
    const { data } = await this.client.post<ApiResponse<{ learnedWordIds: string[] }>>('/word-progress/check-learned-status', { wordIds });
    return data;
  }

  async getLearnedWords(params?: {
    page?: number;
    limit?: number;
  }): Promise<ApiResponse<any[]>> {
    const { data } = await this.client.get<ApiResponse<any[]>>('/word-progress/learned', { params });
    return data;
  }

  async getLearnedWordsCount(): Promise<ApiResponse<{ count: number }>> {
    const { data } = await this.client.get<ApiResponse<{ count: number }>>('/word-progress/learned/count');
    return data;
  }

  // Leaderboard
  async getLeaderboard(params?: {
    limit?: number;
    period?: 'week' | 'month' | 'all';
  }): Promise<ApiResponse<{
    leaderboard: Array<{
      rank: number;
      _id: string;
      name: string;
      level: string;
      total_xp: number;
      total_time: number;
      words_reviewed: number;
      active_days: number;
      is_current_user: boolean;
    }>;
    current_user: {
      rank: number;
      _id: string;
      name: string;
      level: string;
      total_xp: number;
      total_time: number;
      words_reviewed: number;
      active_days: number;
      is_current_user: boolean;
    };
    period: string;
  }>> {
    const { data } = await this.client.get<ApiResponse<any>>('/dashboard/leaderboard', { params });
    return data;
  }

  // Reviews Due
  async getReviewsDue(): Promise<ApiResponse<{
    reviews_due: number;
    total_cards: number;
  }>> {
    const { data } = await this.client.get<ApiResponse<any>>('/dashboard/reviews-due');
    return data;
  }

  /** The learner's own recordings, newest first, each with a short-lived playback URL. */
  async getMyPronunciationContributions(params?: { limit?: number; target?: { kind: 'word' | 'sentence'; id: string } }): Promise<ApiResponse<PronunciationContribution[]>> {
    const { data } = await this.client.get<ApiResponse<PronunciationContribution[]>>('/contributions/pronunciations/mine', {
      params: { limit: params?.limit ?? 100, ...(params?.target ? { target_kind: params.target.kind, target_id: params.target.id } : {}) },
    });
    return data;
  }

  async withdrawPronunciationContribution(id: string): Promise<ApiResponse<PronunciationContribution>> {
    const { data } = await this.client.post<ApiResponse<PronunciationContribution>>(`/contributions/pronunciations/${id}/withdraw`);
    return data;
  }

  // Pronunciations, voices and speech
  /** Every published recording and curated voice of a word or sentence, with the viewer's default. */
  async getPronunciations(kind: PronunciationKind, id: string): Promise<ApiResponse<PronunciationList>> {
    const { data } = await this.client.get<ApiResponse<PronunciationList>>(`/pronunciations/${kind}/${id}`);
    return data;
  }

  /** A playable pronunciation now: the chosen voice (generated and cached on first use) or the viewer's default. */
  async playPronunciation(kind: PronunciationKind, id: string, voice?: string | null): Promise<ApiResponse<PronunciationDto>> {
    const { data } = await this.client.post<ApiResponse<PronunciationDto>>(`/pronunciations/${kind}/${id}/play`, voice ? { voice } : {});
    return data;
  }

  /** Signed in only. Guests keep their preference in local storage. */
  async getAudioPreferences(): Promise<ApiResponse<AudioPreference[]>> {
    const { data } = await this.client.get<ApiResponse<AudioPreference[]>>('/pronunciations/preferences');
    return data;
  }

  async setAudioPreference(pref: { language: string; locale?: string | null; voice_id?: string | null; rate?: number }): Promise<ApiResponse<AudioPreference[]>> {
    const { data } = await this.client.put<ApiResponse<AudioPreference[]>>('/pronunciations/preferences', pref);
    return data;
  }

  /** Curated voices of a language (language code, e.g. "en"), or with `all` the full catalog. */
  async getVoices(language: string, all = false): Promise<ApiResponse<{ default_voice: string | null; voices: TtsVoice[] }>> {
    const { data } = await this.client.get<ApiResponse<{ default_voice: string | null; voices: TtsVoice[] }>>('/tts/voices', {
      params: { language, all: all ? 'true' : undefined },
    });
    return data;
  }

  /** Speech for free text (conjugation forms, translations, own cards). `language` is a code such as "en". */
  async speak(text: string, language: string, voice?: string): Promise<ApiResponse<{ url: string; audioUrl: string; voice: string; locale: string }>> {
    const { data } = await this.client.post<ApiResponse<{ url: string; audioUrl: string; voice: string; locale: string }>>('/tts/speak', {
      text,
      language: language.toLowerCase(),
      ...(voice ? { voice } : {}),
    });
    return data;
  }

  // Exercises
  async getExerciseById(id: string): Promise<ApiResponse<any>> {
    const { data } = await this.client.get<ApiResponse<any>>(`/exercises/${id}`);
    return data;
  }

  // Deck Sharing & Clone
  async shareDeck(id: string): Promise<ApiResponse<{ _id: string; shared: boolean }>> {
    const { data } = await this.client.put<ApiResponse<any>>(`/decks/${id}/share`);
    return data;
  }

  async getSharedDecks(params?: {
    target_language_id?: string;
    search?: string;
    page?: number;
    limit?: number;
  }, signal?: AbortSignal): Promise<ApiResponse<Deck[]>> {
    const { data } = await this.client.get<ApiResponse<Deck[]>>('/decks/shared', { params, signal });
    return data;
  }

  async cloneDeck(id: string): Promise<ApiResponse<any>> {
    const { data } = await this.client.post<ApiResponse<any>>(`/decks/${id}/clone`);
    return data;
  }

  // Deck Export & Import
  async exportDeck(id: string): Promise<any> {
    const { data } = await this.client.get(`/decks/${id}/export`);
    return data;
  }

  async importDeck(importData: any): Promise<ApiResponse<any>> {
    const { data } = await this.client.post<ApiResponse<any>>('/decks/import', importData);
    return data;
  }

  // ---- Games ----
  async getGames(params?: { category?: string }): Promise<ApiResponse<GameDef[]>> {
    const { data } = await this.client.get<ApiResponse<GameDef[]>>('/games', { params: { is_active: true, ...params } });
    return data;
  }

  async getGame(idOrSlug: string): Promise<ApiResponse<GameDef>> {
    const { data } = await this.client.get<ApiResponse<GameDef>>(`/games/${idOrSlug}`);
    return data;
  }

  async getGameSources(idOrSlug: string): Promise<ApiResponse<GameSources>> {
    const { data } = await this.client.get<ApiResponse<GameSources>>(`/games/${idOrSlug}/sources`);
    return data;
  }

  async getGameRound<T extends GameRound = GameRound>(idOrSlug: string, params: { source?: string; mode?: string; size?: number }): Promise<ApiResponse<T>> {
    const { data } = await this.client.get<ApiResponse<T>>(`/games/${idOrSlug}/round`, { params });
    return data;
  }

  async getGameItemAudio(item: string, slow = false): Promise<ApiResponse<{ audioUrl: string }>> {
    const { data } = await this.client.get<ApiResponse<{ audioUrl: string }>>('/games/audio', { params: { item, slow: slow ? 1 : undefined } });
    return data;
  }

  async submitGameResult(gameId: string, result: GameResultInput): Promise<ApiResponse<any>> {
    const { data } = await this.client.post<ApiResponse<any>>(`/games/${gameId}/results`, result);
    return data;
  }

  async getMyGameStats(gameId: string): Promise<ApiResponse<GameStats>> {
    const { data } = await this.client.get<ApiResponse<GameStats>>(`/games/${gameId}/stats`);
    return data;
  }

  async getMyRecentGameResults(gameId: string, limit = 5): Promise<ApiResponse<GameResultRow[]>> {
    const { data } = await this.client.get<ApiResponse<GameResultRow[]>>(`/games/${gameId}/results/me`, { params: { limit } });
    return data;
  }

  async getMyGamesSummary(): Promise<ApiResponse<Record<string, GameSummary>>> {
    const { data } = await this.client.get<ApiResponse<Record<string, GameSummary>>>('/games/me/summary');
    return data;
  }

  /** Full URL of a server media path (absolute R2/CDN URLs pass through). */
  getFullAudioUrl(audioPath: string): string {
    return mediaUrl(audioPath);
  }
}

export const api = new ApiClient();
export default api;

