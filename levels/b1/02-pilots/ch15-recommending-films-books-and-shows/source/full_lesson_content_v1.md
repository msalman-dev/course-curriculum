# Recommending Films, Books, and Shows

Full authoring drafts; live validation pending.

## B1-C15-L01 — Summarising without Spoilers

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C15-L01",
  "chapter_id": "B1-C15",
  "position": 1,
  "kind": "lesson",
  "title": "Summarising without Spoilers",
  "learner_promise": "Select premise and main conflict without retelling every event",
  "micro_objective": "Select premise and main conflict without retelling every event",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "plot / character / episode",
      "based on",
      "premise and conflict; present simple in summaries"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Select premise and main conflict without retelling every event",
    "recap": [
      "plot / character / episode",
      "based on",
      "premise and conflict; present simple in summaries"
    ],
    "next_preview": "Next: Explaining My Reaction",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "A Story in Two Sentences",
      "subtitle": "Give enough information to invite interest without revealing the ending.",
      "id": "B1-C15-L01-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "An original story excerpt",
      "explanation": "The Last Delivery — fictional story. Nila, a delivery worker, found a parcel outside the closed village post office. The label gave no address, only a drawing of the old bridge. She checked the clock: the final bus left in twenty minutes. Her brother wanted her to leave the parcel alone. “Someone is waiting for it,” she said. She picked it up and walked towards the bridge. The ending is deliberately not supplied.",
      "note": "",
      "id": "B1-C15-L01-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "dialogue",
      "title": "Choose the useful details",
      "instruction": "Listen for premise, conflict and what is left unknown.",
      "lines": [
        {
          "speaker": "alex",
          "text": "Have you read The Last Delivery?",
          "audio": {
            "text": "Have you read The Last Delivery?",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "Yes. I read it on Sunday. It is about a delivery worker who finds a parcel with no address. She has to decide whether to investigate it or catch her bus.",
          "audio": {
            "text": "Yes. I read it on Sunday. It is about a delivery worker who finds a parcel with no address. She has to decide whether to investigate it or catch her bus.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "Is it based on a real event?",
          "audio": {
            "text": "Is it based on a real event?",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "No. The practice card says it is invented. I can explain the main conflict without telling you how it ends.",
          "audio": {
            "text": "No. The practice card says it is invented. I can explain the main conflict without telling you how it ends.",
            "speaker": "maya"
          }
        }
      ],
      "id": "B1-C15-L01-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "phrase_set",
      "title": "Talk about a story",
      "phrases": [
        {
          "text": "The main character is Nila.",
          "audio": {
            "text": "The main character is Nila.",
            "speaker": "narrator"
          }
        },
        {
          "text": "The plot follows a difficult choice.",
          "audio": {
            "text": "The plot follows a difficult choice.",
            "speaker": "narrator"
          }
        },
        {
          "text": "It is based on an invented situation.",
          "audio": {
            "text": "It is based on an invented situation.",
            "speaker": "narrator"
          }
        },
        {
          "text": "The first episode introduces the missing address.",
          "audio": {
            "text": "The first episode introduces the missing address.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "Plot means the connected events of a story; a character is a person in it; an episode is one part of a series. A summary selects the premise and main conflict. Present simple is common for fictional plots; past simple is natural for your dated reading/viewing event. Do not call either convention a tense error.",
      "id": "B1-C15-L01-S04",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which summary is supported and avoids inventing an ending?",
      "options": [
        {
          "text": "A worker finds an unaddressed parcel and faces a choice before the last bus.",
          "correct": true,
          "feedback": "It selects the premise and conflict."
        },
        {
          "text": "Nila catches the bus after discovering a secret treasure.",
          "correct": false,
          "feedback": "The excerpt does not supply those events."
        },
        {
          "text": "The story proves all village parcels are dangerous.",
          "correct": false,
          "feedback": "That is neither a summary nor a supported claim."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C15-L01-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Identify the person clearly",
      "prompt": "Complete: “The worker ___ finds the parcel is Nila.”",
      "accepted": [
        "who",
        "that"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **who**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C15-L01-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "Summarise a different story",
      "situation": "Fictional book The Empty Stage: musician Jo arrives for a concert; the audience is missing; must decide whether to perform for one late visitor. Ending unknown.",
      "goal": "Name premise/conflict, without inventing the outcome.",
      "turns": [
        {
          "speaker": "maya",
          "text": "Who is the main character?",
          "audio": {
            "text": "Who is the main character?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "identify main character",
            "required": true,
            "accepted": [
              "The main character is Jo [a musician]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **The main character is Jo, a musician.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What choice does Jo face?",
          "audio": {
            "text": "What choice does Jo face?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "select main conflict",
            "required": true,
            "accepted": [
              "Jo has to decide whether to perform for one late visitor."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Jo has to decide whether to perform for one late visitor.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C15-L01-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write a concise plot summary",
      "prompt": "Summarise the original parcel excerpt in two sentences for someone choosing a book.",
      "stimulus": {
        "text": "No ending is supplied."
      },
      "secondary_text": "Self/teacher review: premise and conflict selected; no invented ending; relative reference clear; plot convention consistent. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Nila is a worker who finds a parcel without an address. She must decide whether to follow its clue or catch the last bus.",
      "review_criteria": [
        "premise and conflict selected",
        "no invented ending",
        "relative reference clear",
        "plot convention consistent"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C15-L01-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C15-L02 — Explaining My Reaction

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C15-L02",
  "chapter_id": "B1-C15",
  "position": 2,
  "kind": "lesson",
  "title": "Explaining My Reaction",
  "learner_promise": "Distinguish an evaluative claim from the example that supports it",
  "micro_objective": "Distinguish an evaluative claim from the example that supports it",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "-ed reaction / -ing effect",
      "surprisingly",
      "worth watching"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Distinguish an evaluative claim from the example that supports it",
    "recap": [
      "-ed reaction / -ing effect",
      "surprisingly",
      "worth watching"
    ],
    "next_preview": "Next: Matching a Recommendation to a Reader",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "A Judgement Needs an Example",
      "subtitle": "Separate the reaction from the story detail that explains it.",
      "id": "B1-C15-L02-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "dialogue",
      "title": "Two original spoken reviews",
      "instruction": "Listen for differences in taste, not one objectively correct opinion.",
      "lines": [
        {
          "speaker": "maya",
          "text": "I watched the fictional show Night Shift yesterday. I was interested in the quiet night guard. The episode was interesting because a missing key changed his routine.",
          "audio": {
            "text": "I watched the fictional show Night Shift yesterday. I was interested in the quiet night guard. The episode was interesting because a missing key changed his routine.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "I saw it on Monday. Surprisingly, I found the slow first scene relaxing, but I was bored by the long walk at the end.",
          "audio": {
            "text": "I saw it on Monday. Surprisingly, I found the slow first scene relaxing, but I was bored by the long walk at the end.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "I wasn’t bored. The final scene helped me understand the guard. I think it is worth watching if you like patient character stories.",
          "audio": {
            "text": "I wasn’t bored. The final scene helped me understand the guard. I think it is worth watching if you like patient character stories.",
            "speaker": "maya"
          }
        }
      ],
      "id": "B1-C15-L02-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "comparison",
      "title": "The person and the effect",
      "items": [
        {
          "label": "Reaction",
          "text": "I was interested / bored / surprised.",
          "audio": {
            "text": "I was interested / bored / surprised.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Effect or description",
          "text": "The episode was interesting / boring / surprising.",
          "audio": {
            "text": "The episode was interesting / boring / surprising.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Value judgement",
          "text": "It is worth watching for the character detail.",
          "audio": {
            "text": "It is worth watching for the character detail.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "For these adjective pairs, -ed usually describes a person’s reaction and -ing the effect something has. A person can also be interesting: the meaning matters, not “people always take -ed”. Surprisingly comments on an unexpected result. Worth watching means it deserves the time in the speaker’s judgement; worth + -ing here.",
      "id": "B1-C15-L02-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which detail supports Alex’s positive judgement?",
      "options": [
        {
          "text": "He found the slow opening relaxing.",
          "correct": true,
          "feedback": "That explains a benefit for his taste."
        },
        {
          "text": "Every viewer loved every scene.",
          "correct": false,
          "feedback": "The reviewers differ."
        },
        {
          "text": "The missing key proves the series won a real award.",
          "correct": false,
          "feedback": "No award evidence is supplied."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C15-L02-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Describe the reaction",
      "prompt": "Complete: “I was ___ (interest) in the guard.”",
      "accepted": [
        "interested"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **interested**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C15-L02-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Use worth with an activity",
      "prompt": "Complete: “It is worth ___ (watch).”",
      "accepted": [
        "watching"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **watching**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C15-L02-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "pronunciation",
      "activity_type": "AT-26",
      "title": "Make reaction and effect distinct",
      "instruction": "Listen and say the line. Listen back to your recording or ask a partner about the focus below.",
      "model": {
        "text": "I was interested because the character was interesting.",
        "audio": {
          "text": "I was interested because the character was interesting.",
          "speaker": "narrator"
        }
      },
      "focus": {
        "kind": "intelligibility",
        "marked_text": "I was **INTERESTED** | because the character was **INTERESTING**."
      },
      "tip": "Keep the final syllables clear enough to distinguish reaction and effect. Review a recording with a partner; a text match does not judge the sound.",
      "record": true,
      "accepted": [
        "I was interested because the character was interesting."
      ],
      "near_misses": [],
      "feedback_clear": "Wording practised. Text matching cannot judge the sound; review it yourself or with a partner.",
      "feedback_no_match": "Practise the model, keeping the important information clear.",
      "id": "B1-C15-L02-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Support a different reaction",
      "prompt": "Write a three-sentence opinion from this fictional viewing note.",
      "stimulus": {
        "text": "River Window: slow opening; detailed friendship scenes; you enjoyed the friendship but found the opening boring."
      },
      "secondary_text": "Self/teacher review: reaction/effect forms make sense; specific supporting example; qualification rather than universal claim. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "I was interested in the friendship between the neighbours. Their shared breakfast scene made the characters believable. However, I found the slow opening boring, so I would qualify my recommendation.",
      "review_criteria": [
        "reaction/effect forms make sense",
        "specific supporting example",
        "qualification rather than universal claim"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C15-L02-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C15-L03 — Matching a Recommendation to a Reader

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C15-L03",
  "chapter_id": "B1-C15",
  "position": 3,
  "kind": "lesson",
  "title": "Matching a Recommendation to a Reader",
  "learner_promise": "Recommend or qualify a recommendation for a person's stated tastes",
  "micro_objective": "Recommend or qualify a recommendation for a person's stated tastes",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "I’d recommend it to",
      "may not suit",
      "audience fit and qualification"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Recommend or qualify a recommendation for a person's stated tastes",
    "recap": [
      "I’d recommend it to",
      "may not suit",
      "audience fit and qualification"
    ],
    "next_preview": "Next: Writing a Short Review",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Recommend for This Person",
      "subtitle": "A good review can still describe the wrong choice for a particular reader.",
      "id": "B1-C15-L03-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "Two fictional choice cards",
      "explanation": "Bridge Letters: 90-minute quiet film, clear dialogue, family relationships, no chase scenes. Red Signal: 45-minute episode, fast action, several loud chase scenes, little conversation. Reader: Dana wants clear dialogue to discuss with a study partner and dislikes loud action. Both cards are fictional, with no age-rating or availability claim.",
      "note": "",
      "id": "B1-C15-L03-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "dialogue",
      "title": "A reasonable objection",
      "instruction": "Notice experience, dated example and acknowledgement.",
      "lines": [
        {
          "speaker": "alex",
          "text": "I’ve watched both. I watched Bridge Letters last Saturday. I’d recommend it to Dana because the clear conversations suit her goal.",
          "audio": {
            "text": "I’ve watched both. I watched Bridge Letters last Saturday. I’d recommend it to Dana because the clear conversations suit her goal.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "To be fair, Red Signal is shorter. Dana has limited time.",
          "audio": {
            "text": "To be fair, Red Signal is shorter. Dana has limited time.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "I see your point. But its loud action may not suit her taste. We could discuss one scene of Bridge Letters instead of requiring the whole film tonight.",
          "audio": {
            "text": "I see your point. But its loud action may not suit her taste. We could discuss one scene of Bridge Letters instead of requiring the whole film tonight.",
            "speaker": "alex"
          }
        }
      ],
      "id": "B1-C15-L03-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "phrase_set",
      "title": "Match, then qualify",
      "phrases": [
        {
          "text": "I’d recommend it to someone who enjoys quiet stories.",
          "audio": {
            "text": "I’d recommend it to someone who enjoys quiet stories.",
            "speaker": "narrator"
          }
        },
        {
          "text": "It may not suit viewers who prefer fast action.",
          "audio": {
            "text": "It may not suit viewers who prefer fast action.",
            "speaker": "narrator"
          }
        },
        {
          "text": "It is worth watching for its clear dialogue.",
          "audio": {
            "text": "It is worth watching for its clear dialogue.",
            "speaker": "narrator"
          }
        },
        {
          "text": "To be fair, the shorter episode takes less time.",
          "audio": {
            "text": "To be fair, the shorter episode takes less time.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "Recommend it to names the recipient. A reason must connect a story feature to that person’s stated goal. Acknowledge a relevant objection without pretending every constraint has disappeared.",
      "id": "B1-C15-L03-S04",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which recommendation fits Dana’s stated priorities?",
      "options": [
        {
          "text": "Bridge Letters for its clear dialogue, with a shorter scene as an option tonight.",
          "correct": true,
          "feedback": "It respects both the learning goal and time concern."
        },
        {
          "text": "Red Signal solely because shorter must mean better.",
          "correct": false,
          "feedback": "It ignores her dislike of loud action and dialogue goal."
        },
        {
          "text": "Any film is equally suitable regardless of her preferences.",
          "correct": false,
          "feedback": "The cards give relevant distinctions."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C15-L03-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Name the recipient",
      "prompt": "Complete: “I’d recommend it ___ Dana.”",
      "accepted": [
        "to"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **to**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C15-L03-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "A new audience",
      "situation": "Practice cards: Paper Garden is a calm illustrated book about friendship; Station Race is a fast noisy show. Recipient likes illustrations and quiet stories.",
      "goal": "Recommend with a reason, then respond to a shorter-format objection.",
      "turns": [
        {
          "speaker": "maya",
          "text": "Which title fits the recipient?",
          "audio": {
            "text": "Which title fits the recipient?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "recommend with audience reason",
            "required": true,
            "accepted": [
              "I’d recommend Paper Garden because the recipient likes illustrations and quiet stories."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **I’d recommend Paper Garden because the recipient likes illustrations and quiet stories.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Station Race is shorter.",
          "audio": {
            "text": "Station Race is shorter.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "acknowledge and qualify",
            "required": true,
            "accepted": [
              "I see your point [but] the noisy show may not suit the recipient.",
              "To be fair it is shorter but the noisy show may not suit the recipient."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **To be fair it is shorter, but the noisy show may not suit the recipient.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C15-L03-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write a qualified recommendation",
      "prompt": "Recommend a title to a new recipient using two relevant reasons and a qualification.",
      "stimulus": {
        "text": "Fictional cards: Small Harbour, short chapters, detailed drawings, quiet mystery; Fast Road, long chapters, fast action, no drawings. Recipient wants short illustrated reading but usually prefers action."
      },
      "secondary_text": "Self/teacher review: short chapters/drawings matched to needs; action preference acknowledged; no invented ending. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "I’d recommend Small Harbour for its short chapters and detailed drawings. To be fair, its quiet mystery may not suit your usual preference for action, but it fits the reading format you requested.",
      "review_criteria": [
        "short chapters/drawings matched to needs",
        "action preference acknowledged",
        "no invented ending"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C15-L03-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C15-L04 — Writing a Short Review

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C15-L04",
  "chapter_id": "B1-C15",
  "position": 4,
  "kind": "lesson",
  "title": "Writing a Short Review",
  "learner_promise": "Write a clear recommendation with a concise summary and supported judgement",
  "micro_objective": "Write a clear recommendation with a concise summary and supported judgement",
  "estimated_minutes": 18,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Write a clear recommendation with a concise summary and supported judgement",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next: Helping the Club Choose",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Write for a Named Reader",
      "subtitle": "Keep summary, judgement, evidence and recipient connected.",
      "id": "B1-C15-L04-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "A compact model review",
      "explanation": "For our quiet-story club, I’d recommend the fictional film Bridge Letters. It follows two relatives who discover an unfinished letter and disagree about answering it. I found the dialogue interesting because each conversation changes their understanding. The slow opening may not suit action fans, but it is worth watching for the clear speech and detailed relationship. I have left out the ending.",
      "note": "",
      "id": "B1-C15-L04-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which sentence is evidence rather than a bare judgement?",
      "options": [
        {
          "text": "Each conversation changes their understanding.",
          "correct": true,
          "feedback": "It explains what makes the dialogue interesting."
        },
        {
          "text": "It is excellent.",
          "correct": false,
          "feedback": "That is a judgement without an example."
        },
        {
          "text": "Everybody must watch it.",
          "correct": false,
          "feedback": "That is an unsupported universal recommendation."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C15-L04-S03",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "A useful review order",
      "explanation": "Name the audience and title, select the premise/conflict, state a judgement with a detail, then explain fit and one limitation. A short review does not need a full plot retelling. Keep any surprise ending out of the recommendation.",
      "note": "",
      "id": "B1-C15-L04-S04",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write a new short review",
      "prompt": "Write 90–120 words for a club that likes concise quiet mysteries. Length is guidance, not an automatic pass condition.",
      "stimulus": {
        "text": "Fictional The Missing Bench: short book with clear language; a gardener finds the meeting bench missing and tries to discover who moved it; two characters disagree about sharing the square; detailed conversations; slow middle; ending withheld."
      },
      "secondary_text": "Self/teacher review: premise/conflict concise; judgement supported; clear-language/quiet-mystery audience fit; slow-middle limitation; no invented ending. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "I’d recommend The Missing Bench to our quiet-mystery club. A gardener finds that the meeting bench has disappeared and tries to learn who moved it. Two neighbours disagree about sharing the square. The conversations are interesting because they show different reasons for wanting the same space. Its clear language and short format fit our reading goal. The slow middle may not suit everyone, but it is worth reading for the characters. I would keep the ending out of our first discussion.",
      "review_criteria": [
        "premise/conflict concise",
        "judgement supported",
        "clear-language/quiet-mystery audience fit",
        "slow-middle limitation",
        "no invented ending"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C15-L04-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Give a brief spoken preview",
      "prompt": "Tell a partner what the new book is about, one reason it fits the club and one limitation.",
      "stimulus": {
        "text": "Use the same brief, but do not read your written review aloud."
      },
      "secondary_text": "Self/teacher review: concise premise; audience reason; one limitation; ending withheld. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "No fixed script. The listener should be able to explain who the book might suit.",
      "review_criteria": [
        "concise premise",
        "audience reason",
        "one limitation",
        "ending withheld"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C15-L04-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C15-L05 — Helping the Club Choose

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C15-L05",
  "chapter_id": "B1-C15",
  "position": 5,
  "kind": "lesson",
  "title": "Helping the Club Choose",
  "learner_promise": "Respond to a preference change and justify a suitable recommendation",
  "micro_objective": "Respond to a preference change and justify a suitable recommendation",
  "estimated_minutes": 16,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Respond to a preference change and justify a suitable recommendation",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next: Recommending an Unfamiliar Story",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Adapt When a Preference Changes",
      "subtitle": "Revise the choice rather than repeat the first recommendation.",
      "id": "B1-C15-L05-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "Club options",
      "explanation": "Fictional Evening Map: 20-minute quiet episode, clear dialogue, no illustrations. Drawn Streets: 35-minute illustrated story reading, quiet plot. Club initially wants a short spoken story; later one member says pictures are needed to follow it. Tonight 40 minutes are available.",
      "note": "",
      "id": "B1-C15-L05-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "A new club requirement",
      "situation": "Initially recommend Evening Map for short spoken-story practice. Respond to Maya’s newly revealed need for pictures.",
      "goal": "Revise to a feasible option and explain the trade-off.",
      "turns": [
        {
          "speaker": "maya",
          "text": "We want a short spoken story. What fits?",
          "audio": {
            "text": "We want a short spoken story. What fits?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give initial fit",
            "required": true,
            "accepted": [
              "Evening Map fits because it is a twenty-minute episode with clear dialogue."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Evening Map fits because it is a twenty-minute episode with clear dialogue.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "One member now needs pictures to follow the story. We have forty minutes.",
          "audio": {
            "text": "One member now needs pictures to follow the story. We have forty minutes.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "adapt recommendation",
            "required": true,
            "accepted": [
              "Then I’d recommend Drawn Streets because it has illustrations [and fits the forty-minute limit]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Then I’d recommend Drawn Streets because it has illustrations and fits the forty-minute limit.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "It takes longer. Is that a problem?",
          "audio": {
            "text": "It takes longer. Is that a problem?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "acknowledge tradeoff",
            "required": true,
            "accepted": [
              "To be fair it takes thirty-five minutes but that fits our forty-minute limit."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **To be fair it takes thirty-five minutes, but that fits our forty-minute limit.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C15-L05-S03",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "What changed the recommendation?",
      "options": [
        {
          "text": "A new need for illustrations, with enough time for the longer option.",
          "correct": true,
          "feedback": "The new requirement changes which source feature matters."
        },
        {
          "text": "The first title secretly has pictures.",
          "correct": false,
          "feedback": "The card says no illustrations."
        },
        {
          "text": "Forty minutes means every story is too long.",
          "correct": false,
          "feedback": "Both durations fit, but only one has pictures."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C15-L05-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Help a different club choose",
      "prompt": "Partner supplies two fictional titles, audience tastes and a new constraint after your first suggestion. Revise or defend the choice with reasons.",
      "stimulus": {
        "text": "Avoid inventing story features to rescue your first choice."
      },
      "secondary_text": "Self/teacher review: initial fit explained; new information addressed; two relevant reasons; qualification honest. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "No fixed script. Keep a short note of the final choice and the reason it changed.",
      "review_criteria": [
        "initial fit explained",
        "new information addressed",
        "two relevant reasons",
        "qualification honest"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C15-L05-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C15-L06 — Recommending an Unfamiliar Story

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C15-L06",
  "chapter_id": "B1-C15",
  "position": 6,
  "kind": "checkpoint",
  "title": "Recommending an Unfamiliar Story",
  "learner_promise": "Give a fresh spoiler-free recommendation supported by two relevant reasons",
  "micro_objective": "Give a fresh spoiler-free recommendation supported by two relevant reasons",
  "estimated_minutes": 22,
  "support_range": [
    "S0",
    "S5"
  ],
  "target_language": {
    "core": [],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Give a fresh spoiler-free recommendation supported by two relevant reasons",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next chapter: Changing and Rearranging Plans",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "checkpoint_intro",
      "title": "Recommending an Unfamiliar Story",
      "body": "Use a new set of facts. The listening, conversation and written transfer use different situations. Hints/models create supported practice, not independent mastery.",
      "id": "B1-C15-L06-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which phrase describes a person’s reaction?",
      "options": [
        {
          "text": "I was surprised by the final conversation.",
          "correct": true,
          "feedback": "Surprised describes the reaction."
        },
        {
          "text": "The conversation was surprising.",
          "correct": false,
          "feedback": "That describes its effect."
        },
        {
          "text": "The plot follows a missing letter.",
          "correct": false,
          "feedback": "That states premise, not reaction."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "scored": true,
      "id": "B1-C15-L06-S02",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-16",
      "prompt": "Which title best fits the listener’s stated needs?",
      "options": [
        {
          "text": "Window Notes: short illustrated reading with a quiet plot.",
          "correct": true,
          "feedback": "It has both required features."
        },
        {
          "text": "Night Road: short loud action with no pictures.",
          "correct": false,
          "feedback": "Short alone does not meet the illustration/quiet requirements."
        },
        {
          "text": "Either, because the listener asked only for any short title.",
          "correct": false,
          "feedback": "The listener gave more than one need."
        }
      ],
      "transcript_after": true,
      "max_replays": null,
      "stimulus": {
        "audio": {
          "text": "For this new practice club, I need pictures to help me follow a story and I prefer a quiet plot. Window Notes is a short illustrated reading about neighbours. Night Road is a short action episode with loud scenes and no pictures. Both fit our half-hour slot.",
          "speaker": "narrator"
        }
      },
      "scored": true,
      "critical": true,
      "id": "B1-C15-L06-S03",
      "support_level": "S0",
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Keep the activity form",
      "prompt": "Complete: “The episode is worth ___ (watch).”",
      "accepted": [
        "watching"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **watching**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "scored": true,
      "id": "B1-C15-L06-S04",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which response respects an unknown ending?",
      "options": [
        {
          "text": "It follows a difficult choice, but I won’t invent or reveal how it ends.",
          "correct": true,
          "feedback": "It keeps the summary within the supplied brief."
        },
        {
          "text": "The card omits the ending, so I can claim everyone dies.",
          "correct": false,
          "feedback": "That invents a major event."
        },
        {
          "text": "A review must retell every event.",
          "correct": false,
          "feedback": "A recommendation can select only premise/conflict."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "scored": true,
      "id": "B1-C15-L06-S05",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "ai_setup",
      "title": "A new situation",
      "scenario_id": "B1-C15-SC-01",
      "body": "Scripted conversation practice. Review the fact card before starting. Independent speaking has its own task and review criteria.",
      "id": "B1-C15-L06-S06",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "ai_conversation",
      "title": "A fresh story for a reader",
      "scenario_id": "B1-C15-SC-01",
      "activity_type": "AT-31",
      "support_level": "S5",
      "scored": true,
      "id": "B1-C15-L06-S07",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Review a different story for a reader",
      "prompt": "Write a spoiler-free recommendation with two reasons and one limitation.",
      "stimulus": {
        "text": "Fictional Open Window: 60-page illustrated book, clear language, slow plot about two friends choosing whether to reopen a club; ending unknown. Reader wants illustrations and easy-to-follow speech but usually enjoys fast action."
      },
      "secondary_text": "Self/teacher review: premise concise; two source-grounded fit reasons; slow-plot limitation; no ending invented. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "I’d recommend Open Window for its illustrations and clear language. It follows two friends who disagree about reopening a club. Its slow plot may not suit your usual action preference, but its format fits your current reading goal. I would leave the ending for you to discover.",
      "review_criteria": [
        "premise concise",
        "two source-grounded fit reasons",
        "slow-plot limitation",
        "no ending invented"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C15-L06-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Recommend from an unseen brief",
      "prompt": "Partner gives a new story brief and audience; later changes one preference. Summarise, recommend with two reasons, and respond.",
      "stimulus": {
        "text": "No fixed script or automatic judgement of quality."
      },
      "secondary_text": "Self/teacher review: premise without spoilers; reasons fit recipient; new preference addressed; qualification clear. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Record the final recommendation and what evidence supports it.",
      "review_criteria": [
        "premise without spoilers",
        "reasons fit recipient",
        "new preference addressed",
        "qualification clear"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C15-L06-S09",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ],
  "ai_scenarios": [
    {
      "id": "B1-C15-SC-01",
      "title": "A fresh story for a reader",
      "situation": "Fictional cards: Blue Door is a 25-minute quiet show with clear dialogue but no pictures. Market Sketches is a 30-minute illustrated reading with quiet plot. Reader initially wants short dialogue practice; has 35 minutes. Ending of each unknown.",
      "learner_role": "A club member recommending to Maya.",
      "goal": "Give an initial reason, adapt to a newly revealed illustration need, and acknowledge duration.",
      "turns": [
        {
          "speaker": "maya",
          "text": "I want a short show with clear dialogue. What do you suggest?",
          "audio": {
            "text": "I want a short show with clear dialogue. What do you suggest?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "initial recommendation",
            "required": true,
            "accepted": [
              "I’d recommend Blue Door because it has clear dialogue [and takes twenty-five minutes]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **I’d recommend Blue Door because it has clear dialogue and takes twenty-five minutes.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "I now need illustrations to follow the story. I still have thirty-five minutes.",
          "audio": {
            "text": "I now need illustrations to follow the story. I still have thirty-five minutes.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "adapt to new requirement",
            "required": true,
            "accepted": [
              "Then I’d recommend Market Sketches because it has illustrations [and takes thirty minutes]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Then I’d recommend Market Sketches because it has illustrations and takes thirty minutes.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "But it is longer.",
          "audio": {
            "text": "But it is longer.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "qualify with time evidence",
            "required": true,
            "accepted": [
              "I see your point but thirty minutes still fits your thirty-five-minute limit."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **I see your point, but thirty minutes still fits your thirty-five-minute limit.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "mode": "checkpoint",
      "band": "B1-Early",
      "support_level": "S5",
      "characters": [
        {
          "id": "maya",
          "role": "A helpful interlocutor who asks relevant questions and supplies the authored complication."
        }
      ],
      "allowed_language": [
        "Chapter development language"
      ],
      "forbidden_topics": [],
      "success_criteria": [
        "initial recommendation",
        "adapt to new requirement",
        "qualify with time evidence"
      ],
      "not_required": [
        "one exact model wording",
        "automatic proficiency certification"
      ],
      "can_do_rubric": {
        "3": "Essential facts/moves communicated without models; bounded scripted evidence only.",
        "2": "All essential moves communicated with keyword support at most.",
        "1": "Completed using frames/models or partner help.",
        "0": "An essential fact or decision remains unresolved."
      }
    }
  ],
  "scoring": {
    "components": [
      {
        "id": "retrieval",
        "screens": [
          "B1-C15-L06-S02"
        ],
        "weight": 10
      },
      {
        "id": "listening",
        "screens": [
          "B1-C15-L06-S03"
        ],
        "weight": 20
      },
      {
        "id": "language_in_use",
        "screens": [
          "B1-C15-L06-S04"
        ],
        "weight": 10
      },
      {
        "id": "context_response",
        "screens": [
          "B1-C15-L06-S05"
        ],
        "weight": 10
      },
      {
        "id": "can_do",
        "scenario_id": "B1-C15-SC-01",
        "weight": 50
      }
    ],
    "pass": {
      "can_do_min": 2,
      "other_items_min_percent": 70,
      "critical_screens": [
        "B1-C15-L06-S03"
      ]
    }
  },
  "results": {
    "passed": {
      "title": "Checkpoint practice completed",
      "body": "Review support used and independent work separately. Scripted matching alone does not certify the chapter outcome."
    },
    "not_yet": {
      "title": "Practise the missing skill",
      "retry_targets": [
        {
          "when": "critical comprehension wrong",
          "trigger": {
            "critical_screen": "B1-C15-L06-S03"
          },
          "focus_card": "Return to the evidence and identify the constraint or time relationship.",
          "retry": "micro",
          "cta": "Practise this skill"
        },
        {
          "when": "an essential conversation move is unresolved",
          "trigger": {
            "learner_move": "initial recommendation"
          },
          "focus_card": "Use the facts, respond to the new information, then confirm.",
          "retry": "part",
          "cta": "Practise this skill"
        }
      ]
    }
  }
}
```
