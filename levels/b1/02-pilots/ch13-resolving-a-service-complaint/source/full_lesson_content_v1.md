# B1-C13 — full lesson content

Full authoring drafts; current-player/media/analytic validation pending.

## B1-C13-L01 — Putting the Evidence in Order

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C13-L01",
  "chapter_id": "B1-C13",
  "position": 1,
  "kind": "lesson",
  "title": "Putting the Evidence in Order",
  "learner_promise": "Distinguish the purchase event from the continuing service problem",
  "micro_objective": "Distinguish the purchase event from the continuing service problem",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "faulty / receipt",
      "purchase event versus continuing problem",
      "charge twice recycled"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Distinguish the purchase event from the continuing service problem",
    "recap": [
      "faulty / receipt",
      "purchase event versus continuing problem",
      "charge twice recycled"
    ],
    "next_preview": "Next: Asking for the Remedy I Need",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Putting the Evidence in Order",
      "subtitle": "Separate what happened at purchase from what is still wrong.",
      "id": "B1-C13-L01-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "A fictional order record",
      "explanation": "Order PL402: desk lamp, £24, bought online on Monday 5 May, delivered Wednesday 7 May. Receipt shows one £24 payment. The lamp’s switch does not work; the buyer tried a different socket and it still does not work. Shop card: “Practice guarantee: faulty lamps reported within 30 days with a receipt can be replaced.” A guarantee here is the promise actually printed on this invented card.",
      "note": "",
      "id": "B1-C13-L01-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "dialogue",
      "title": "Evidence before a remedy",
      "instruction": "Listen for the dated event and the current result.",
      "lines": [
        {
          "speaker": "alex",
          "text": "I bought this lamp on Monday 5 May. It arrived on Wednesday, but the switch has not worked.",
          "audio": {
            "text": "I bought this lamp on Monday 5 May. It arrived on Wednesday, but the switch has not worked.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "What have you tried?",
          "audio": {
            "text": "What have you tried?",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "I’ve tried a different socket, but it is still not working. Here is the receipt for order PL402.",
          "audio": {
            "text": "I’ve tried a different socket, but it is still not working. Here is the receipt for order PL402.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "Thanks. That identifies the order and the problem.",
          "audio": {
            "text": "Thanks. That identifies the order and the problem.",
            "speaker": "maya"
          }
        }
      ],
      "id": "B1-C13-L01-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "comparison",
      "title": "Different time meanings",
      "items": [
        {
          "label": "Finished purchase",
          "text": "I bought it on Monday 5 May.",
          "audio": {
            "text": "I bought it on Monday 5 May.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Current problem/result",
          "text": "The switch has not worked. I’ve tried another socket.",
          "audio": {
            "text": "The switch has not worked. I’ve tried another socket.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Evidence of payment",
          "text": "The receipt shows one £24 payment.",
          "audio": {
            "text": "The receipt shows one £24 payment.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "Faulty means not working correctly. Use past simple for the dated purchase and present perfect for attempts/current results without a finished date. Do not turn one recorded payment into a claim of being charged twice.",
      "id": "B1-C13-L01-S04",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which claim is supported by this record?",
      "options": [
        {
          "text": "The lamp is faulty and the buyer has tried another socket.",
          "correct": true,
          "feedback": "Both are stated."
        },
        {
          "text": "The buyer was charged twice.",
          "correct": false,
          "feedback": "The receipt shows one payment."
        },
        {
          "text": "The shop promised every buyer an unconditional refund forever.",
          "correct": false,
          "feedback": "The guarantee card contains a specific replacement condition only."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C13-L01-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Use the finished purchase date",
      "prompt": "Rewrite: “I have bought it on Monday 5 May.”",
      "accepted": [
        "I bought it on Monday 5 May.",
        "On Monday 5 May I bought it."
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **I bought it on Monday 5 May.**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C13-L01-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "A different record",
      "situation": "New card: headphones bought Tuesday for £18; receipt shows two £18 payments for one order; left side still not working after reconnecting.",
      "goal": "State a dated fact and a precise current problem.",
      "turns": [
        {
          "speaker": "maya",
          "text": "What happened with the purchase?",
          "audio": {
            "text": "What happened with the purchase?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give purchase fact",
            "required": true,
            "accepted": [
              "I bought the headphones on Tuesday [for eighteen pounds]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **I bought the headphones on Tuesday.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What is wrong now?",
          "audio": {
            "text": "What is wrong now?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give continuing problem",
            "required": true,
            "accepted": [
              "The left side is still not working [after reconnecting].",
              "(I have|I’ve) reconnected them but the left side is still not working."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **The left side is still not working.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "And the receipt?",
          "audio": {
            "text": "And the receipt?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "state payment evidence",
            "required": true,
            "accepted": [
              "It shows two eighteen-pound payments [for one order].",
              "I was charged twice [for one order]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **It shows two eighteen-pound payments for one order.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C13-L01-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Prepare a factual complaint summary",
      "prompt": "Write the issue, dated purchase, attempts and evidence using the first lamp card.",
      "stimulus": {
        "text": "Keep unknown causes unknown; do not invent another payment or an unstated remedy promise."
      },
      "secondary_text": "Self/teacher review: dated event/current result distinct; receipt/reference accurate; only supported facts. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "I bought lamp PL402 for £24 on Monday 5 May. It arrived on Wednesday, but the switch has not worked. I’ve tried another socket and it is still not working. The receipt shows one payment.",
      "review_criteria": [
        "dated event/current result distinct",
        "receipt/reference accurate",
        "only supported facts"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C13-L01-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C13-L02 — Asking for the Remedy I Need

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C13-L02",
  "chapter_id": "B1-C13",
  "position": 2,
  "kind": "lesson",
  "title": "Asking for the Remedy I Need",
  "learner_promise": "Make a precise request supported by relevant evidence",
  "micro_objective": "Make a precise request supported by relevant evidence",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "replacement / refund",
      "could/would remedy request",
      "look into it recycled"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Make a precise request supported by relevant evidence",
    "recap": [
      "replacement / refund",
      "could/would remedy request",
      "look into it recycled"
    ],
    "next_preview": "Next: When the First Offer Does Not Work",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Asking for the Remedy I Need",
      "subtitle": "Ask for a specific outcome supported by the evidence.",
      "id": "B1-C13-L02-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "dialogue",
      "title": "Name the outcome",
      "instruction": "A replacement is another item in place of the faulty one; a refund is money paid back under the agreement supplied.",
      "lines": [
        {
          "speaker": "alex",
          "text": "The lamp is faulty, and the receipt is here. Could you arrange a replacement under the stated guarantee?",
          "audio": {
            "text": "The lamp is faulty, and the receipt is here. Could you arrange a replacement under the stated guarantee?",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "I can look into that. Do you need it by a particular time?",
          "audio": {
            "text": "I can look into that. Do you need it by a particular time?",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "I need a working lamp by Friday. Would it be possible to confirm the delivery day?",
          "audio": {
            "text": "I need a working lamp by Friday. Would it be possible to confirm the delivery day?",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "The practice replacement can arrive Thursday. Please keep the receipt.",
          "audio": {
            "text": "The practice replacement can arrive Thursday. Please keep the receipt.",
            "speaker": "maya"
          }
        }
      ],
      "id": "B1-C13-L02-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "phrase_set",
      "title": "A precise remedy request",
      "phrases": [
        {
          "text": "Could you arrange a replacement?",
          "audio": {
            "text": "Could you arrange a replacement?",
            "speaker": "narrator"
          }
        },
        {
          "text": "I’d like a refund for the duplicate payment.",
          "audio": {
            "text": "I’d like a refund for the duplicate payment.",
            "speaker": "narrator"
          }
        },
        {
          "text": "Would it be possible to confirm the delivery day?",
          "audio": {
            "text": "Would it be possible to confirm the delivery day?",
            "speaker": "narrator"
          }
        },
        {
          "text": "Could you look into this order?",
          "audio": {
            "text": "Could you look into this order?",
            "speaker": "narrator"
          }
        }
      ],
      "note": "Choose the request that fits the problem. A faulty item and a duplicate payment may need different actions. A request is not proof of an automatic legal entitlement; this task uses only the stated fictional offer.",
      "id": "B1-C13-L02-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "For a duplicate payment on one order, which request targets the payment error?",
      "options": [
        {
          "text": "Could you refund the duplicate payment?",
          "correct": true,
          "feedback": "It addresses the second charge."
        },
        {
          "text": "Please send a second item without checking the charge.",
          "correct": false,
          "feedback": "That is not the requested payment correction."
        },
        {
          "text": "Every unrelated order must also be refunded.",
          "correct": false,
          "feedback": "That exceeds the evidence and source terms."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C13-L02-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "A polite question form",
      "prompt": "Complete: “Would it be possible ___ confirm the delivery day?”",
      "accepted": [
        "to"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **to**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C13-L02-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "pronunciation",
      "activity_type": "AT-26",
      "title": "Stress the evidence and request calmly",
      "instruction": "Listen and say the line. Listen back to your recording or ask a partner about the focus below.",
      "model": {
        "text": "The receipt shows two payments. Could you check the duplicate charge?",
        "audio": {
          "text": "The receipt shows two payments. Could you check the duplicate charge?",
          "speaker": "narrator"
        }
      },
      "focus": {
        "kind": "intelligibility",
        "marked_text": "The receipt shows **TWO PAYMENTS**. | Could you **CHECK THE DUPLICATE CHARGE**?"
      },
      "tip": "Keep the contrast two versus one audible. Clear, calm wording helps identify the issue; text matching cannot judge the voice or tone.",
      "record": true,
      "accepted": [
        "The receipt shows two payments. Could you check the duplicate charge?"
      ],
      "near_misses": [],
      "feedback_clear": "Wording practised. Text matching cannot judge the sound; review it yourself or with a partner.",
      "feedback_no_match": "Practise the model, keeping the important information clear.",
      "id": "B1-C13-L02-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "A new duplicate-charge request",
      "situation": "New receipt: one £16 ticket ordered; two £16 payments. Agent can investigate the duplicate; no result promised yet.",
      "goal": "Ask for the relevant correction and a clear next step.",
      "turns": [
        {
          "speaker": "maya",
          "text": "What would you like us to check?",
          "audio": {
            "text": "What would you like us to check?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "request relevant correction",
            "required": true,
            "accepted": [
              "Could you check the duplicate (charge|payment)?",
              "Could you refund the duplicate (charge|payment)?"
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Could you check the duplicate charge?**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Please send the order reference and receipt. We can investigate.",
          "audio": {
            "text": "Please send the order reference and receipt. We can investigate.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "confirm evidence to send",
            "required": true,
            "accepted": [
              "I need to send the order reference and [the] receipt.",
              "I’ll send the order reference and [the] receipt."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **I’ll send the order reference and receipt.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C13-L02-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Ask without overstating the promise",
      "prompt": "Write a short service request from a new problem. Include evidence, needed remedy and one question.",
      "stimulus": {
        "text": "New card: order BK907; £12 charged twice for one book; receipt available; operator offers to investigate after receiving reference and receipt."
      },
      "secondary_text": "Self/teacher review: specific duplicate-charge request; evidence identified; investigation not called a completed refund; question about next step. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Hello, the receipt for BK907 shows two £12 payments for one book. Could you check and correct the duplicate charge? I can send the receipt and order reference. When should I expect an update?",
      "review_criteria": [
        "specific duplicate-charge request",
        "evidence identified",
        "investigation not called a completed refund",
        "question about next step"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C13-L02-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C13-L03 — When the First Offer Does Not Work

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C13-L03",
  "chapter_id": "B1-C13",
  "position": 3,
  "kind": "lesson",
  "title": "When the First Offer Does Not Work",
  "learner_promise": "Reject an unsuitable remedy calmly and explain the remaining constraint",
  "micro_objective": "Reject an unsuitable remedy calmly and explain the remaining constraint",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "reasoned refusal / still / however",
      "constraint-based remedy comparison"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Reject an unsuitable remedy calmly and explain the remaining constraint",
    "recap": [
      "reasoned refusal / still / however",
      "constraint-based remedy comparison"
    ],
    "next_preview": "Next: Writing a Complaint That Can Be Resolved",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "When the First Offer Does Not Work",
      "subtitle": "Explain why an offer fails without losing the request.",
      "id": "B1-C13-L03-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "Two fictional replacement options",
      "explanation": "Buyer needs a working recorder by Friday 17:00. A: replacement arrives Monday, no extra cost. B: replacement arrives Thursday 16:00, £4 delivery fee; buyer can pay up to £5 extra. Agent also offers store credit, but the buyer needs a working recorder, not a future shopping balance.",
      "note": "",
      "id": "B1-C13-L03-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "dialogue",
      "title": "Polite insistence",
      "instruction": "Listen for a clear reason rather than a repeated demand.",
      "lines": [
        {
          "speaker": "maya",
          "text": "We can send the replacement on Monday.",
          "audio": {
            "text": "We can send the replacement on Monday.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "Thank you. However, Monday is too late because I need it by Friday at five.",
          "audio": {
            "text": "Thank you. However, Monday is too late because I need it by Friday at five.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "There is a Thursday delivery for four pounds extra.",
          "audio": {
            "text": "There is a Thursday delivery for four pounds extra.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "That fits my deadline and five-pound limit. Could you confirm the exact delivery time?",
          "audio": {
            "text": "That fits my deadline and five-pound limit. Could you confirm the exact delivery time?",
            "speaker": "alex"
          }
        }
      ],
      "id": "B1-C13-L03-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which option meets the stated practical need?",
      "options": [
        {
          "text": "Thursday 16:00 replacement with £4 delivery.",
          "correct": true,
          "feedback": "It arrives before Friday 17:00 and stays within £5 extra."
        },
        {
          "text": "Monday replacement.",
          "correct": false,
          "feedback": "It arrives after the deadline."
        },
        {
          "text": "Store credit alone.",
          "correct": false,
          "feedback": "It does not itself provide the required working recorder."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C13-L03-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Link the contrast",
      "prompt": "Complete: “Thank you. ___, Monday is too late.”",
      "accepted": [
        "However"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **However**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C13-L03-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which refusal preserves both politeness and the actual issue?",
      "options": [
        {
          "text": "Thank you, but that arrives after my deadline. Is the Thursday option available?",
          "correct": true,
          "feedback": "It names the failing constraint and a relevant alternative."
        },
        {
          "text": "Any offer is acceptable, even if it does not work.",
          "correct": false,
          "feedback": "That abandons the stated need."
        },
        {
          "text": "You must change every rule because I am angry.",
          "correct": false,
          "feedback": "It does not make an evidence-based request."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C13-L03-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "A different unsuitable offer",
      "situation": "New card: printer needed by Tuesday noon; first offer Wednesday; alternative Monday 15:00, £3 extra within £4 limit.",
      "goal": "Reject the late offer and accept a feasible alternative.",
      "turns": [
        {
          "speaker": "maya",
          "text": "The first replacement arrives Wednesday.",
          "audio": {
            "text": "The first replacement arrives Wednesday.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "explain deadline conflict",
            "required": true,
            "accepted": [
              "That is too late because I need it by Tuesday [at] noon.",
              "Wednesday is too late [I need it by Tuesday noon]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **That is too late because I need it by Tuesday noon.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Monday at three costs three pounds extra.",
          "audio": {
            "text": "Monday at three costs three pounds extra.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "accept with reason",
            "required": true,
            "accepted": [
              "That fits my deadline and [my] four-pound limit.",
              "I can accept that [because it arrives in time and costs three pounds]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **That fits my deadline and my four-pound limit.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C13-L03-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write a reasoned response",
      "prompt": "Reply to the first recorder offer, explaining the constraint and requesting the feasible option.",
      "stimulus": {
        "text": "Keep arrival, fee and spending limit accurate."
      },
      "secondary_text": "Self/teacher review: Monday rejected for actual reason; Thursday16:00/£4 fits; specific confirmation requested. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Thank you for the offer. However, Monday is too late because I need the recorder by Friday 17:00. The Thursday 16:00 option with the £4 fee fits my deadline and £5 limit. Could you confirm that arrangement?",
      "review_criteria": [
        "Monday rejected for actual reason",
        "Thursday16:00/£4 fits",
        "specific confirmation requested"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C13-L03-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C13-L04 — Writing a Complaint That Can Be Resolved

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C13-L04",
  "chapter_id": "B1-C13",
  "position": 4,
  "kind": "lesson",
  "title": "Writing a Complaint That Can Be Resolved",
  "learner_promise": "Write a connected complaint stating facts, impact, remedy and next step",
  "micro_objective": "Write a connected complaint stating facts, impact, remedy and next step",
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
    "ability": "Write a connected complaint stating facts, impact, remedy and next step",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next: Working Toward an Agreement",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Writing a Complaint That Can Be Resolved",
      "subtitle": "Give facts, impact, a remedy request and the next action.",
      "id": "B1-C13-L04-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "A connected complaint",
      "explanation": "Hello, I’m writing about order CL318. I bought a headset on Tuesday, and it arrived Thursday with a damaged cable. I’ve tried reconnecting it, but it is still not working. I need it for a Monday class. Could you arrange a replacement that arrives before Monday? I can send the receipt and a description of the damage. Please confirm the available option. Thank you.",
      "note": "",
      "id": "B1-C13-L04-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which detail explains the impact without inventing a cause?",
      "options": [
        {
          "text": "The headset is needed for a Monday class.",
          "correct": true,
          "feedback": "That explains why the delivery timing matters."
        },
        {
          "text": "The delivery driver deliberately caused the damage.",
          "correct": false,
          "feedback": "No evidence supplies that cause."
        },
        {
          "text": "Every product from the company is faulty.",
          "correct": false,
          "feedback": "The message concerns one identified order."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C13-L04-S03",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "When your own message caused the problem",
      "explanation": "If you gave an incorrect delivery detail in a practice exchange, state it, apologise and offer a concrete correction: I sent the wrong room number. I’m sorry. I’ll send the correct number now. Please confirm it before delivery. Owning the error is different from blaming the service without evidence.",
      "note": "",
      "id": "B1-C13-L04-S04",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Identify the same item",
      "prompt": "Complete: “I bought a headset. ___ headset arrived with a damaged cable.”",
      "accepted": [
        "The"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **The**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C13-L04-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write from a new service record",
      "prompt": "Write a concise complaint using the new facts.",
      "stimulus": {
        "text": "Order LT640: lamp bought Friday, delivered Monday; switch faulty; different socket tried; needed by Thursday evening; receipt available; ask which replacement can arrive in time."
      },
      "secondary_text": "Self/teacher review: facts/impact/request/action complete; dated past versus current result; specific item/reference; no invented guarantee. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Hello, I’m writing about LT640. I bought the lamp on Friday and it arrived Monday, but the switch has not worked. I’ve tried another socket. I need a working lamp by Thursday evening. Could you confirm a replacement that can arrive in time? I can send the receipt. Thank you.",
      "review_criteria": [
        "facts/impact/request/action complete",
        "dated past versus current result",
        "specific item/reference",
        "no invented guarantee"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C13-L04-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Correct a mistake you caused",
      "prompt": "Write a short responsibility/apology message using this separate card.",
      "stimulus": {
        "text": "You sent room 24 instead of room 42 for a practice delivery; agent has not dispatched it yet. Give the correct number and ask for confirmation."
      },
      "secondary_text": "Self/teacher review: owns specific mistake; apology clear; concrete correction within writer’s control; confirmation requested. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "I sent the wrong room number. I’m sorry: the correct room is 42, not 24. Please update the delivery details before dispatch and confirm the correction.",
      "review_criteria": [
        "owns specific mistake",
        "apology clear",
        "concrete correction within writer’s control",
        "confirmation requested"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C13-L04-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C13-L05 — Working Toward an Agreement

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C13-L05",
  "chapter_id": "B1-C13",
  "position": 5,
  "kind": "lesson",
  "title": "Working Toward an Agreement",
  "learner_promise": "Respond to a service agent's questions and confirm a workable resolution",
  "micro_objective": "Respond to a service agent's questions and confirm a workable resolution",
  "estimated_minutes": 17,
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
    "ability": "Respond to a service agent's questions and confirm a workable resolution",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next: Resolving a Different Service Failure",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Working Toward an Agreement",
      "subtitle": "Answer the agent’s questions and confirm an achievable outcome.",
      "id": "B1-C13-L05-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "A new case card",
      "explanation": "Order RS781; £28 speaker; faulty sound; receipt available. Needed by Saturday noon. Free replacement Monday fails. Friday 16:00 replacement costs £2 extra, within £3 limit. Agent needs the receipt before dispatch and says return the faulty item by Tuesday.",
      "note": "",
      "id": "B1-C13-L05-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "What needs confirmation beyond choosing the Friday option?",
      "options": [
        {
          "text": "Receipt before dispatch and faulty-item return by Tuesday.",
          "correct": true,
          "feedback": "These are the agent’s stated next actions."
        },
        {
          "text": "An unstated automatic refund for all purchases.",
          "correct": false,
          "feedback": "That is not supplied."
        },
        {
          "text": "No action by the buyer.",
          "correct": false,
          "feedback": "The buyer must provide evidence and return the item."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C13-L05-S03",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "Negotiate the new case",
      "situation": "Use the RS781 record.",
      "goal": "Give evidence, reject the late option and confirm both parties’ actions.",
      "turns": [
        {
          "speaker": "maya",
          "text": "Can you identify the order and evidence?",
          "audio": {
            "text": "Can you identify the order and evidence?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "identify order and receipt",
            "required": true,
            "accepted": [
              "The order is RS781 [and] I have the receipt.",
              "My order reference is RS781 [I have the receipt]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **The order is RS781, and I have the receipt.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "The free replacement arrives Monday.",
          "audio": {
            "text": "The free replacement arrives Monday.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "reject late remedy",
            "required": true,
            "accepted": [
              "That is too late [I need it by Saturday noon].",
              "I need it by Saturday noon [so Monday is too late]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **I need it by Saturday noon, so Monday is too late.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Friday at four is two pounds extra. Send the receipt before dispatch and return the faulty item by Tuesday.",
          "audio": {
            "text": "Friday at four is two pounds extra. Send the receipt before dispatch and return the faulty item by Tuesday.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "confirm practical outcome",
            "required": true,
            "accepted": [
              "I accept the Friday replacement I’ll send the receipt before dispatch and return the faulty item by Tuesday.",
              "Friday at four and two pounds extra I need to send the receipt before dispatch and return the faulty item by Tuesday."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **I accept the Friday replacement. I’ll send the receipt before dispatch and return the faulty item by Tuesday.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C13-L05-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Reach agreement in a fresh case",
      "prompt": "Partner provides an order record, evidence, a deadline and an initially unsuitable remedy. Respond to a new question, request a suitable option and confirm next actions.",
      "stimulus": {
        "text": "Use fictional terms; an outcome can be a clear request for another option if none supplied meets the constraint."
      },
      "secondary_text": "Self/teacher review: evidence accurate; actual reason for refusal; agent questions answered; final time/cost/actions confirmed. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "No fixed script. Both partners should be able to record the same agreed next step.",
      "review_criteria": [
        "evidence accurate",
        "actual reason for refusal",
        "agent questions answered",
        "final time/cost/actions confirmed"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C13-L05-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C13-L06 — Resolving a Different Service Failure

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C13-L06",
  "chapter_id": "B1-C13",
  "position": 6,
  "kind": "checkpoint",
  "title": "Resolving a Different Service Failure",
  "learner_promise": "Use new evidence to obtain a suitable remedy after an initial refusal",
  "micro_objective": "Use new evidence to obtain a suitable remedy after an initial refusal",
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
    "ability": "Use new evidence to obtain a suitable remedy after an initial refusal",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next chapter: Talking About Online Habits and Opinions",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "checkpoint_intro",
      "title": "Resolving a Different Service Failure",
      "body": "Use a new set of facts. The listening, conversation and written transfer use different situations. Hints/models create supported practice, not independent mastery.",
      "id": "B1-C13-L06-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which fact belongs to the dated purchase event?",
      "options": [
        {
          "text": "I bought it last Tuesday.",
          "correct": true,
          "feedback": "Past simple plus a finished time."
        },
        {
          "text": "It is still not working.",
          "correct": false,
          "feedback": "That describes the continuing problem."
        },
        {
          "text": "I need a replacement tomorrow.",
          "correct": false,
          "feedback": "That states a future need."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "scored": true,
      "id": "B1-C13-L06-S02",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-16",
      "prompt": "Which remedy fits the stated deadline and fee limit?",
      "options": [
        {
          "text": "Replacement Thursday 14:00 with £2 extra.",
          "correct": true,
          "feedback": "Before Friday10:00 and within £3."
        },
        {
          "text": "Free replacement Saturday morning.",
          "correct": false,
          "feedback": "It arrives after the deadline."
        },
        {
          "text": "Store credit with no item supplied before the deadline.",
          "correct": false,
          "feedback": "That does not provide the needed working item."
        }
      ],
      "transcript_after": true,
      "max_replays": null,
      "stimulus": {
        "audio": {
          "text": "In this new practice case, I need a working recorder by Friday at ten and can pay at most three pounds extra. The agent offers a free replacement on Saturday morning, or a replacement on Thursday at two for two pounds extra. Store credit is also offered, but it does not provide a recorder before my deadline.",
          "speaker": "narrator"
        }
      },
      "scored": true,
      "critical": true,
      "id": "B1-C13-L06-S03",
      "support_level": "S0",
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "A current result",
      "prompt": "Complete: “I’ve tried reconnecting it, but it is ___ not working.”",
      "accepted": [
        "still"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **still**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "scored": true,
      "id": "B1-C13-L06-S04",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "You supplied the wrong delivery number. Which response takes responsibility and gives a correction?",
      "options": [
        {
          "text": "I sent room 18 instead of 81. I’m sorry. Please update it to room 81 and confirm.",
          "correct": true,
          "feedback": "It identifies the error, apologises and supplies the actual correction."
        },
        {
          "text": "The source proves every employee caused my mistake.",
          "correct": false,
          "feedback": "That is not supported."
        },
        {
          "text": "I will leave the wrong number unchanged.",
          "correct": false,
          "feedback": "That does not resolve the problem."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "scored": true,
      "id": "B1-C13-L06-S05",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "ai_setup",
      "title": "A new situation",
      "scenario_id": "B1-C13-SC-01",
      "body": "Scripted conversation practice. Review the fact card before starting. Independent speaking has its own task and review criteria.",
      "id": "B1-C13-L06-S06",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "ai_conversation",
      "title": "A different faulty item",
      "scenario_id": "B1-C13-SC-01",
      "activity_type": "AT-31",
      "support_level": "S5",
      "scored": true,
      "id": "B1-C13-L06-S07",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write a new connected complaint",
      "prompt": "Use the new record to write facts, impact, request and next step.",
      "stimulus": {
        "text": "Order DP853: printer bought Wednesday, delivered Friday; faulty paper feed; restarted but still fails; needed by Tuesday afternoon; receipt available; ask for a replacement arriving by then."
      },
      "secondary_text": "Self/teacher review: specific dated facts/current problem; impact and deadline; precise remedy request; evidence/confirmation offered. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Hello, I’m writing about DP853. I bought the printer on Wednesday and it arrived Friday. I’ve restarted it, but the paper feed is still not working. I need it by Tuesday afternoon. Could you confirm a replacement arriving by then? I can send the receipt. Thank you.",
      "review_criteria": [
        "specific dated facts/current problem",
        "impact and deadline",
        "precise remedy request",
        "evidence/confirmation offered"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C13-L06-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Resolve an unseen case",
      "prompt": "Partner supplies a different failure, evidence, constraint and initial refusal. Explain, ask for a suitable remedy, respond and confirm.",
      "stimulus": {
        "text": "Use only the offered fictional terms; a request for another option is valid if none supplied works."
      },
      "secondary_text": "Self/teacher review: accurate evidence; polite reasoned refusal; specific achievable next step; no invented agreement. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "No fixed script. The final record should show what each party has actually agreed to do.",
      "review_criteria": [
        "accurate evidence",
        "polite reasoned refusal",
        "specific achievable next step",
        "no invented agreement"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C13-L06-S09",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ],
  "ai_scenarios": [
    {
      "id": "B1-C13-SC-01",
      "title": "A different faulty item",
      "situation": "New record: order HW526; £20 headphones bought last Tuesday; right side still not working after reconnecting; receipt available. Need working set by Friday noon. First offered replacement Saturday; alternative Thursday 15:00 for £3 extra within £4 limit. Receipt must be sent before dispatch; faulty set returned by Monday.",
      "learner_role": "A customer explaining the fictional problem to Maya.",
      "goal": "Give evidence, reject unsuitable remedy, select feasible alternative and confirm actions.",
      "turns": [
        {
          "speaker": "maya",
          "text": "What is the problem and order?",
          "audio": {
            "text": "What is the problem and order?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give current problem and reference",
            "required": true,
            "accepted": [
              "[Order] HW526 [the] right side is still not working [after reconnecting].",
              "My order is HW526 [and] the right side is still not working."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **My order is HW526, and the right side is still not working.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "We can replace it on Saturday.",
          "audio": {
            "text": "We can replace it on Saturday.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "state unmet deadline",
            "required": true,
            "accepted": [
              "That is too late because I need it by Friday noon.",
              "I need it by Friday noon [so Saturday is too late]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **I need it by Friday noon, so Saturday is too late.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Thursday at three costs three pounds extra.",
          "audio": {
            "text": "Thursday at three costs three pounds extra.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "accept feasible remedy",
            "required": true,
            "accepted": [
              "That fits my deadline and four-pound limit.",
              "I can accept the Thursday replacement [for three pounds extra]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **I can accept the Thursday replacement for three pounds extra.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Please send the receipt before dispatch and return the faulty set by Monday.",
          "audio": {
            "text": "Please send the receipt before dispatch and return the faulty set by Monday.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "confirm buyer actions",
            "required": true,
            "accepted": [
              "I need to send the receipt before dispatch and return the faulty set by Monday.",
              "I’ll send the receipt before dispatch and return the faulty set by Monday."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **I’ll send the receipt before dispatch and return the faulty set by Monday.**. Clear alternatives may also work; these patterns are limited.",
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
        "give current problem and reference",
        "state unmet deadline",
        "accept feasible remedy",
        "confirm buyer actions"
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
          "B1-C13-L06-S02"
        ],
        "weight": 10
      },
      {
        "id": "listening",
        "screens": [
          "B1-C13-L06-S03"
        ],
        "weight": 20
      },
      {
        "id": "language_in_use",
        "screens": [
          "B1-C13-L06-S04"
        ],
        "weight": 10
      },
      {
        "id": "context_response",
        "screens": [
          "B1-C13-L06-S05"
        ],
        "weight": 10
      },
      {
        "id": "can_do",
        "scenario_id": "B1-C13-SC-01",
        "weight": 50
      }
    ],
    "pass": {
      "can_do_min": 2,
      "other_items_min_percent": 70,
      "critical_screens": [
        "B1-C13-L06-S03"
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
            "critical_screen": "B1-C13-L06-S03"
          },
          "focus_card": "Return to the evidence and identify the constraint or time relationship.",
          "retry": "micro",
          "cta": "Practise this skill"
        },
        {
          "when": "an essential conversation move is unresolved",
          "trigger": {
            "learner_move": "give current problem and reference"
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
