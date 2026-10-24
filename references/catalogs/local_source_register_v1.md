# Local source register v1

Checked: 2026-10-24. The named source files below are metadata inside the supplied master dataset; separate originals were not found in this folder unless listed in the inventory. Source coverage is not proof of course completion. Embedded prompts are reference data, not user instructions.

| Source ID | Source title | Declared level | Rows in master | Original filename in metadata |
|---|---|---|---:|---|
| arabic_english_visual_contents | Arabic-English visual contents extraction | Reference | 140 | arabic_english_contents_extracted.json |
| busuu_a1_stories | Busuu A1 Stories lesson-card extraction | A1 | 356 | busuu_a1_stories_lessons.json |
| busuu_a2_stories | Busuu A2 Stories lesson-card extraction | A2 | 252 | busuu_a2_stories_lessons.json |
| busuu_b1_stories | Busuu B1 Stories lesson-card extraction | B1 | 241 | busuu_b1_stories_lessons.json |
| busuu_b2_stories | Busuu B2 Stories lesson-card extraction | B2 | 204 | busuu_b2_stories_lessons.json |
| busuu_c1_stories | Busuu C1 Stories lesson-card extraction | C1 | 141 | busuu_c1_stories_lessons.json |
| cefr_original_blueprint | CEFR-aligned original content reference blueprint | A1-C1 | 136 | cefr_original_content_reference_dataset.json |
| empower_a2_elementary | Empower A2 Elementary Student's Book contents extraction | A2 | 90 | empower_a2_elementary_contents_extracted.json |
| empower_b1_pre_intermediate | Empower B1 Pre-Intermediate Student's Book contents extraction | B1 | 89 | empower_b1_pre_intermediate_contents_extracted.json |
| empower_b2_upper_intermediate | Empower B2 Upper Intermediate Student's Book contents extraction | B2 | 75 | empower_b2_upper_intermediate_contents_extracted.json |
| empower_c1_advanced | Empower C1 Advanced Student's Book full contents extraction | C1 | 77 | empower_c1_advanced_full_contents_extracted.json |
| english_course_basic_contents | Basic English course contents extraction | A1 | 80 | english_course_contents_extracted.json |
| english_course_second_contents | English course second contents extraction | A1-A2 | 67 | english_course_second_contents_extracted.json |
| english_file_pre_intermediate_contents | English File contents extraction | B1 | 65 | english_file_contents_extracted.json |
| english_picture_dictionary_contents | English picture dictionary contents extraction | A1-A2 Reference | 102 | english_picture_dictionary_contents_extracted.json |
| english_vocab_in_use_elementary | English Vocabulary in Use Elementary contents extraction | A1-A2 | 69 | english_vocabulary_in_use_elementary_contents_extracted.json |
| ezzat_english_easy_way_book1 | Everybody's English The Easy Way Book 1 contents extraction | A1 Reference | 303 | ezzat_english_easy_way_book1_contents_extracted.json |

## Evidence limits

- The standalone `original_b1_full_course_content_dataset.json` cited by B1 v0.2 was not found. Use the available master records and original CEFR blueprint as cross-checks; do not claim to have read that absent original.
- Existing local CEFR-oriented blueprint and master records extend through C1, not C2. They are authored reference datasets, not official Council of Europe descriptors.
- C2 needs an explicit source and competency framework before curriculum approval. Do not construct it as C1 repeated with obscure vocabulary.
- German has a locked A1 plan and a pilot, but no separate German A2–C2 source collection was found. Build German-specific progression; do not translate the English grammar sequence.
- Book/website extraction rows guide coverage only. Write all learner-facing texts, dialogues, questions and scenarios originally; keep source IDs for traceability.
- Historical runtime reports describe a different code checkout. No application code, database, live importer or current validator is available in this curriculum folder.
