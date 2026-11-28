// Reads lesson and chapter files from every level of the curriculum (levels/*/02-pilots/*/data and
// levels/de/*/02-pilots/*/data), so scripts can find any lesson or chapter by its id.
import fs from 'node:fs';
import path from 'node:path';

export function loadCurriculum(root) {
  const lessons = new Map();
  const chapters = new Map();
  const dataDirs = [];
  const walk = (dir, depth) => {
    if (depth > 5 || !fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const full = path.join(dir, entry.name);
      if (entry.name === 'data' && dir.includes(`${path.sep}02-pilots${path.sep}`)) dataDirs.push(full);
      else if (!['00-canonical', '99-archive', '01-curriculum-development', 'node_modules'].includes(entry.name)) walk(full, depth + 1);
    }
  };
  walk(path.join(root, 'levels'), 0);
  for (const dir of dataDirs) {
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json'))) {
      let doc;
      try {
        doc = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
      } catch {
        continue;
      }
      if (doc.schema_version === 'lc-lesson/0.2') lessons.set(doc.id, { doc, file: path.join(dir, f) });
      if (doc.schema_version === 'lc-chapter/0.2') chapters.set(doc.id, { doc, file: path.join(dir, f) });
    }
  }
  return { lessons, chapters };
}

/**
 * Resolves an id to the lessons it covers: a lesson id gives that lesson; a chapter id gives the
 * chapter's lessons in teaching order (the chapter file's order, or the lesson positions).
 */
export function resolve(curriculum, id) {
  const lesson = curriculum.lessons.get(id);
  if (lesson) {
    const chapter = curriculum.chapters.get(lesson.doc.chapter_id)?.doc ?? null;
    return { kind: 'lesson', chapter, lessons: [lesson.doc] };
  }
  const chapter = curriculum.chapters.get(id)?.doc ?? null;
  const order = chapter?.lessons ?? [...curriculum.lessons.values()].map((l) => l.doc).filter((l) => l.chapter_id === id).sort((a, b) => a.position - b.position).map((l) => l.id);
  const lessons = order.map((lid) => curriculum.lessons.get(lid)?.doc).filter(Boolean);
  if (!lessons.length) return null;
  return { kind: 'chapter', chapter, lessons };
}
