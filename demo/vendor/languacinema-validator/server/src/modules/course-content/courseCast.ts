// Recurring course characters per content language: the stable ASCII id used in content, the
// name learners see, and the one TTS voice that character always speaks with (decision D15).
//
// German cast: canonical syllabus §4 rule 10 / decision A7. The full character sheet (ages, roles,
// personality, visual and voice briefs) is in
// resources/course-curriculum/levels/de/a1/00-canonical/de_a1_cast_sheet_v1.md — keep both in step.
// English keeps its original voice map in lessonAudio.ts (COURSE_VOICES) and is not listed here.

export interface CastMember {
  /** Stable machine id used as `speaker` in content: lowercase ASCII, no umlauts. */
  id: string;
  /** Name shown to learners; may carry umlauts and a title ("Frau Brandt"). */
  display_name: string;
  /** edge-tts voice; always of the course language. */
  voice: string;
}

export const GERMAN_NARRATOR_VOICE = 'de-DE-KatjaNeural';

export const GERMAN_CAST: readonly CastMember[] = [
  // Fellow learner in the evening German course; du.
  { id: 'mateo', display_name: 'Mateo', voice: 'de-DE-KillianNeural' },
  // Mateo's flatmate, local, apprentice bike mechanic; du.
  { id: 'lena', display_name: 'Lena', voice: 'de-DE-AmalaNeural' },
  // Retired librarian, the learner's downstairs neighbour; Sie.
  { id: 'brandt', display_name: 'Frau Brandt', voice: 'de-DE-SeraphinaMultilingualNeural' },
  // Course coordinator at the Volkshochschule office; Sie.
  { id: 'demir', display_name: 'Herr Demir', voice: 'de-DE-ConradNeural' },
];

/** The German cast member with this id, or undefined. */
export const germanCastMember = (id: string): CastMember | undefined => GERMAN_CAST.find((c) => c.id === id);
