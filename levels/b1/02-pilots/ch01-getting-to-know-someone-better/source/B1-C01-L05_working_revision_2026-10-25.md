# B1-C01-L05 — current working revision

The prior source preview is historical. This is the corrected current learner-content model; production validation remains pending.

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C01-L05",
  "chapter_id": "B1-C01",
  "position": 5,
  "kind": "lesson",
  "title": "Conversation Practice: Meeting Someone New",
  "learner_promise": "Practise a friendly exchange at a community event, with optional support.",
  "micro_objective": "Carry a friendly conversation with an unfamiliar person: answer and return a question, ask relevant follow-ups, clarify one unfamiliar expression, share a connected detail and close politely; no new core language.",
  "estimated_minutes": 11,
  "support_range": [
    "S2",
    "S4"
  ],
  "target_language": {
    "core": [],
    "exposure": [
      "urban sketching",
      "head over"
    ]
  },
  "recycled_language": [
    "open questions and follow-ups (C01)",
    "reactions (C01)",
    "usually vs these days (C01)",
    "closing a conversation (C01)",
    "Sorry, what does that mean? (A2)"
  ],
  "completion": {
    "title": "You can get to know someone new.",
    "ability": "You can respond to an unfamiliar person, ask connected follow-ups, clarify and close.",
    "recap": [
      "Yes, it is. What about you?",
      "How did you get into that?",
      "Sorry, what does that mean?",
      "It was nice talking to you."
    ],
    "next_preview": "Next: Writing a Friendly Follow-Up Message.",
    "cta": "Continue"
  },
  "screens": [
    {
      "id": "B1-C01-L05-S01",
      "type": "lesson_opening",
      "activity_type": null,
      "support_level": null,
      "scored": false,
      "critical": false,
      "cta": "Prepare",
      "authoring_note": "Source: B1-C01-L05 S01 (B1 C01 pilot v0.1).",
      "eyebrow": "Chapter 1 · Lesson 5",
      "title": "Conversation Practice: Meeting Someone New",
      "subtitle": "Practise a friendly exchange at a community event, with optional support.",
      "image": {
        "id": "b1-c01-l05-s01-hero",
        "aspect": "3:2",
        "brief": "A friendly room with tables set up for several hands-on workshops; two adult participants chatting near a table of paper and craft materials. No text in the image.",
        "characters": []
      },
      "features": [
        "Get ready with useful language",
        "A conversation with Jordan",
        "Handle a word you don't know"
      ]
    },
    {
      "id": "B1-C01-L05-S02",
      "type": "situation",
      "activity_type": null,
      "support_level": null,
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "authoring_note": "Source: B1-C01-L05 S02 (B1 C01 pilot v0.1).",
      "eyebrow": "Your goal",
      "title": "A free activity evening",
      "context": "You've arrived early for a neighbourhood activity evening. Jordan, another attendee, starts talking to you. Find out what Jordan enjoys, ask two relevant follow-up questions, share something about yourself, handle one unfamiliar detail and close naturally. You can use real or invented information.",
      "image": {
        "id": "b1-c01-l05-s02-arrival",
        "aspect": "3:2",
        "brief": "Jordan sitting at an empty workshop table early in the evening, holding a tiny paper model of a famous building and smiling at someone arriving. No text in the image.",
        "characters": [
          "jordan"
        ]
      }
    },
    {
      "id": "B1-C01-L05-S03",
      "type": "choice",
      "activity_type": "AT-13",
      "support_level": "S2",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "authoring_note": "Source: B1-C01-L05 S03 (B1 C01 pilot v0.1).",
      "prompt": "Jordan says: “Hi, is this your first time here?” Which response keeps the conversation moving?",
      "options": [
        {
          "text": "Yes, it is. What about you?",
          "correct": true,
          "feedback": "Yes. A full answer plus a return question creates the next turn."
        },
        {
          "text": "Yes.",
          "correct": false,
          "feedback": "That's correct English, but it stops the conversation. Add a return question: **Yes, it is. What about you?**"
        },
        {
          "text": "I will not answer questions.",
          "correct": false,
          "feedback": "That closes the door. Try **Yes, it is. What about you?**"
        }
      ],
      "transcript_after": false,
      "max_replays": null
    },
    {
      "id": "B1-C01-L05-S04",
      "type": "phrase_set",
      "activity_type": null,
      "support_level": "S3",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "authoring_note": "Source: B1-C01-L05 S04 (B1 C01 pilot v0.1).",
      "title": "Useful language (not a script)",
      "phrases": [
        {
          "text": "That sounds interesting.",
          "audio": {
            "text": "That sounds interesting.",
            "speaker": "narrator"
          }
        },
        {
          "text": "How did you get into that?",
          "audio": {
            "text": "How did you get into that?",
            "speaker": "narrator"
          }
        },
        {
          "text": "What do you enjoy most about it?",
          "audio": {
            "text": "What do you enjoy most about it?",
            "speaker": "narrator"
          }
        },
        {
          "text": "Sorry, what does that mean?",
          "audio": {
            "text": "Sorry, what does that mean?",
            "speaker": "narrator"
          }
        },
        {
          "text": "That's something we have in common.",
          "audio": {
            "text": "That's something we have in common.",
            "speaker": "narrator"
          }
        },
        {
          "text": "It was nice talking to you.",
          "audio": {
            "text": "It was nice talking to you.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "You don't need all of these. In the conversation, a hint can show one phrase at a time if you get stuck."
    },
    {
      "id": "B1-C01-L05-S05",
      "type": "ai_setup",
      "activity_type": null,
      "support_level": "S4",
      "scored": false,
      "critical": false,
      "cta": "Start conversation",
      "authoring_note": "Source: B1-C01-L05 S05 (B1 C01 pilot v0.1).",
      "title": "Conversation with Jordan",
      "scenario_id": "B1-C01-AI-01",
      "useful_language": [
        "How did you get into…?",
        "Sorry, what does that mean?",
        "That's something we have in common.",
        "It was nice talking to you."
      ],
      "body": "Practise the exchange through scripted turns. Use optional support when needed. This activity does not provide a live AI conversation or evaluate spontaneous speaking."
    },
    {
      "id": "B1-C01-L05-S06",
      "type": "ai_conversation",
      "activity_type": null,
      "support_level": "S4",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "authoring_note": "Source: B1-C01-L05 S05–S10 (B1 C01 pilot v0.1).",
      "scenario_id": "B1-C01-AI-01"
    },
    {
      "id": "B1-C01-L05-S07",
      "type": "speaking",
      "activity_type": "AT-36",
      "support_level": "S3",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson",
      "authoring_note": "Source: B1-C01-L05 S11 (B1 C01 pilot v0.1).",
      "title": "One more try: an unfamiliar word",
      "situation": "Replay one moment. Jordan uses an expression you might not know.",
      "partner": {
        "audio": {
          "text": "I also enjoy urban sketching.",
          "speaker": "jordan"
        }
      },
      "prompt": "Don't pretend to know. Ask what it means.",
      "support": null,
      "secondary_text": null,
      "accepted": [
        "[Sorry] [urban sketching] What does (that|it|urban sketching) mean?",
        "[Sorry] What (is|was) (that|it|urban sketching)?",
        "[Sorry] What do you mean [by urban sketching]?",
        "[Sorry] (I don't know|I haven't heard) (that|that word|that expression|urban sketching|of that|of it) [before] [What (does it mean|is it|does that mean)]?",
        "[Sorry] Can you explain [(that|it|urban sketching)]?",
        "[Sorry] Is (that|it) (like|a kind of) drawing?",
        "[Sorry] What's (that|urban sketching)?"
      ],
      "near_misses": [
        {
          "pattern": "(Really|Wow|Oh wow|No way|Oh|Nice|Oh nice|Great|Cool|Lovely|Amazing|That's (great|nice|cool|amazing|interesting|exciting|lovely|brilliant|wonderful|fantastic|fun)|How (nice|exciting|interesting|lovely|cool)|That sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool|brilliant|wonderful|relaxing|really (fun|interesting|nice|cool))|Sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool)).",
          "feedback": "Do you know what urban sketching is? If not, ask: **Sorry, what does that mean?**"
        }
      ],
      "feedback_success": "Great. Asking is better than guessing — and it keeps the conversation going.",
      "feedback_no_match": "Try: **I don’t know that expression. What does it mean?**",
      "allow_retry": true,
      "text_fallback": true
    }
  ],
  "ai_scenarios": [
    {
      "id": "B1-C01-AI-01",
      "mode": "practice",
      "band": "B1-Early",
      "title": "Meeting Jordan",
      "situation": "A free neighbourhood activity evening. You've arrived early, and Jordan, another adult attendee, starts a conversation. Jordan makes tiny paper models of famous buildings and also enjoys urban sketching.",
      "learner_role": "An attendee who wants to meet people. Real or invented personal details are fine.",
      "goal": "Find out what Jordan enjoys, ask relevant follow-up questions, clarify an unfamiliar expression, share something about yourself and close naturally.",
      "characters": [
        {
          "id": "jordan",
          "role": "Another attendee. Curious, approachable, short natural sentences; not a teacher during the conversation."
        }
      ],
      "support_level": "S4",
      "allowed_language": [
        "What about you?",
        "How did you get into that?",
        "What do you enjoy most about it?",
        "Sorry, what does that mean?",
        "I enjoy …",
        "That's something we have in common.",
        "It was nice talking to you."
      ],
      "forbidden_topics": [
        "real names, contact details or location",
        "personal photos",
        "confrontation"
      ],
      "turns": [
        {
          "speaker": "jordan",
          "move": "open the conversation",
          "text": "Hi! I'm Jordan. Is this your first time at this event?",
          "audio": {
            "text": "Hi! I'm Jordan. Is this your first time at this event?",
            "speaker": "jordan"
          }
        },
        {
          "learner": {
            "move": "answer and return the question",
            "required": true,
            "accepted": [
              "[(Hi|Hello|Hey)] [Jordan] [(I'm|My name's|My name is) {name}] [Nice to meet you] (Yes|Yeah|No|Not really) [(it is|it's my first time|it isn't|it's not|I came (once|last month|before))] (What about you|And you|How about you|Is it your first time [too]|Have you been here before|Do you come here often)?"
            ],
            "near_misses": [
              {
                "pattern": "[(Hi|Hello|Hey)] [Jordan] [(I'm|My name's|My name is) {name}] [Nice to meet you] (Yes|Yeah|No|Not really) [(it is|it's my first time|it isn't|it's not|I came (once|last month|before))].",
                "feedback": "Good answer. Now return the question: **Yes, it is. What about you?**"
              }
            ],
            "feedback_no_match": "Answer, then return the question: **Yes, it is. What about you?**",
            "branches": []
          }
        },
        {
          "speaker": "jordan",
          "move": "reveal an interest",
          "text": "I came once before. I make tiny paper models of famous buildings. I started a few months ago.",
          "audio": {
            "text": "I came once before. I make tiny paper models of famous buildings. I started a few months ago.",
            "speaker": "jordan"
          }
        },
        {
          "learner": {
            "move": "ask a relevant follow-up",
            "required": true,
            "accepted": [
              "[(Really|Wow|Oh wow|No way|Oh|Nice|Oh nice|Great|Cool|Lovely|Amazing|That's (great|nice|cool|amazing|interesting|exciting|lovely|brilliant|wonderful|fantastic|fun)|How (nice|exciting|interesting|lovely|cool)|That sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool|brilliant|wonderful|relaxing|really (fun|interesting|nice|cool))|Sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool))] [(Really|Wow|Oh wow|No way|Oh|Nice|Oh nice|Great|Cool|Lovely|Amazing|That's (great|nice|cool|amazing|interesting|exciting|lovely|brilliant|wonderful|fantastic|fun)|How (nice|exciting|interesting|lovely|cool)|That sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool|brilliant|wonderful|relaxing|really (fun|interesting|nice|cool))|Sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool))] (How did you get into (it|that|making [paper] models|paper models)|Which (building|model) did you make first|What was your first (model|building)|What (buildings|models) have you made|What's your favourite (model|building) [so far]|How long does it take [to make one]|Is it (difficult|hard|fun)|What do you (enjoy|like|love) [the] most about (it|making them|making [paper] models)|Why did you start [(making them|it)]|What made you start [(making them|it)]|Where do you make them|How did you start|Which buildings do you make|How big are they)?"
            ],
            "near_misses": [
              {
                "pattern": "(Really|Wow|Oh wow|No way|Oh|Nice|Oh nice|Great|Cool|Lovely|Amazing|That's (great|nice|cool|amazing|interesting|exciting|lovely|brilliant|wonderful|fantastic|fun)|How (nice|exciting|interesting|lovely|cool)|That sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool|brilliant|wonderful|relaxing|really (fun|interesting|nice|cool))|Sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool)) [(Really|Wow|Oh wow|No way|Oh|Nice|Oh nice|Great|Cool|Lovely|Amazing|That's (great|nice|cool|amazing|interesting|exciting|lovely|brilliant|wonderful|fantastic|fun)|How (nice|exciting|interesting|lovely|cool)|That sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool|brilliant|wonderful|relaxing|really (fun|interesting|nice|cool))|Sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool))].",
                "feedback": "Good reaction. Add a question about the models: **That sounds interesting. How did you get into that?**"
              }
            ],
            "feedback_no_match": "Ask about the models: **That sounds interesting. How did you get into that?**",
            "branches": []
          }
        },
        {
          "speaker": "jordan",
          "move": "introduce an unfamiliar expression",
          "text": "I tried one with my nephew, then joined a local group. I also enjoy urban sketching.",
          "audio": {
            "text": "I tried one with my nephew, then joined a local group. I also enjoy urban sketching.",
            "speaker": "jordan"
          }
        },
        {
          "learner": {
            "move": "clarify the unfamiliar expression",
            "required": true,
            "accepted": [
              "[Sorry] [urban sketching] What does (that|it|urban sketching) mean?",
              "[Sorry] What (is|was) (that|it|urban sketching)?",
              "[Sorry] What do you mean [by urban sketching]?",
              "[Sorry] (I don't know|I haven't heard) (that|that word|that expression|urban sketching|of that|of it) [before] [What (does it mean|is it|does that mean)]?",
              "[Sorry] Can you explain [(that|it|urban sketching)]?",
              "[Sorry] Is (that|it) (like|a kind of) drawing?",
              "[Sorry] What's (that|urban sketching)?"
            ],
            "near_misses": [
              {
                "pattern": "(Really|Wow|Oh wow|No way|Oh|Nice|Oh nice|Great|Cool|Lovely|Amazing|That's (great|nice|cool|amazing|interesting|exciting|lovely|brilliant|wonderful|fantastic|fun)|How (nice|exciting|interesting|lovely|cool)|That sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool|brilliant|wonderful|relaxing|really (fun|interesting|nice|cool))|Sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool)).",
                "feedback": "Do you know what urban sketching is? If not, ask: **Sorry, what does that mean?**"
              }
            ],
            "feedback_no_match": "Ask what it means: **Sorry, what does that mean?**",
            "branches": []
          }
        },
        {
          "speaker": "jordan",
          "move": "explain and ask about the learner",
          "text": "It's drawing buildings or streets while you're out in the city. I usually draw in a small notebook. What do you enjoy doing outside work or study?",
          "audio": {
            "text": "It's drawing buildings or streets while you're out in the city. I usually draw in a small notebook. What do you enjoy doing outside work or study?",
            "speaker": "jordan"
          }
        },
        {
          "learner": {
            "move": "share a connected detail",
            "required": true,
            "accepted": [
              "[(Really|Wow|Oh wow|No way|Oh|Nice|Oh nice|Great|Cool|Lovely|Amazing|That's (great|nice|cool|amazing|interesting|exciting|lovely|brilliant|wonderful|fantastic|fun)|How (nice|exciting|interesting|lovely|cool)|That sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool|brilliant|wonderful|relaxing|really (fun|interesting|nice|cool))|Sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool))] [(I don't draw but|I'm not very good at drawing but)] I [really] (enjoy|like|love) (reading|cooking|baking|drawing|painting|running|swimming|cycling|hiking|walking|dancing|singing|gardening|photography|taking photos|taking pictures|making bread|making videos|playing (football|tennis|basketball|volleyball|chess|cards|board games|video games|games|the guitar|the piano|the drums|music)|watching (films|movies|football|series|TV)|listening to (music|podcasts)|travelling|traveling|writing|yoga|doing yoga|fishing|knitting|sewing|climbing|going to the gym|learning languages|making models|sport|sports|football|basketball|tennis|music|art|films|movies|books|video games|games|nature|exploring the city|visiting museums|meeting new people|volunteering) [(too|as well)] [(We both like (interesting|old) buildings|We both (like|notice) small details|That's something we have in common|We have something in common)].",
              "[(Really|Wow|Oh wow|No way|Oh|Nice|Oh nice|Great|Cool|Lovely|Amazing|That's (great|nice|cool|amazing|interesting|exciting|lovely|brilliant|wonderful|fantastic|fun)|How (nice|exciting|interesting|lovely|cool)|That sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool|brilliant|wonderful|relaxing|really (fun|interesting|nice|cool))|Sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool))] [(I don't draw but|I'm not very good at drawing but)] I [really] (enjoy|like|love) (discovering new (places|parts of the city)|exploring the city|walking around the city|old buildings|visiting museums|learning new things|taking photos of (old streets|buildings|old buildings)) [(too|as well)] [(We both like (interesting|old) buildings|We both (like|notice) small details|That's something we have in common|We have something in common)].",
              "[(Really|Wow|Oh wow|No way|Oh|Nice|Oh nice|Great|Cool|Lovely|Amazing|That's (great|nice|cool|amazing|interesting|exciting|lovely|brilliant|wonderful|fantastic|fun)|How (nice|exciting|interesting|lovely|cool)|That sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool|brilliant|wonderful|relaxing|really (fun|interesting|nice|cool))|Sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool))] I'm (into|interested in) (reading|cooking|baking|drawing|painting|running|swimming|cycling|hiking|walking|dancing|singing|gardening|photography|taking photos|taking pictures|making bread|making videos|playing (football|tennis|basketball|volleyball|chess|cards|board games|video games|games|the guitar|the piano|the drums|music)|watching (films|movies|football|series|TV)|listening to (music|podcasts)|travelling|traveling|writing|yoga|doing yoga|fishing|knitting|sewing|climbing|going to the gym|learning languages|making models|sport|sports|football|basketball|tennis|music|art|films|movies|books|video games|games|nature|exploring the city|visiting museums|meeting new people|volunteering) [(We both like (interesting|old) buildings|We both (like|notice) small details|That's something we have in common|We have something in common)]."
            ],
            "near_misses": [
              {
                "pattern": "(reading|cooking|baking|drawing|painting|running|swimming|cycling|hiking|walking|dancing|singing|gardening|photography|taking photos|taking pictures|making bread|making videos|playing (football|tennis|basketball|volleyball|chess|cards|board games|video games|games|the guitar|the piano|the drums|music)|watching (films|movies|football|series|TV)|listening to (music|podcasts)|travelling|traveling|writing|yoga|doing yoga|fishing|knitting|sewing|climbing|going to the gym|learning languages|making models|sport|sports|football|basketball|tennis|music|art|films|movies|books|video games|games|nature|exploring the city|visiting museums|meeting new people|volunteering).",
                "feedback": "Use a full sentence: **I enjoy taking photos of old streets.**"
              }
            ],
            "feedback_no_match": "Share something about yourself: **I enjoy taking photos of old streets.**",
            "branches": []
          }
        },
        {
          "speaker": "jordan",
          "move": "announce the close",
          "text": "Nice! We both like noticing things around us. Oh — the next activity is about to start. I should head over.",
          "audio": {
            "text": "Nice! We both like noticing things around us. Oh — the next activity is about to start. I should head over.",
            "speaker": "jordan"
          }
        },
        {
          "learner": {
            "move": "close the conversation",
            "required": true,
            "accepted": [
              "[(Oh|OK|Okay|No problem|Of course|Sure|Ah|Right)] (It was|It's been) [(really|so|very)] (nice|lovely|great|good) (talking to you|meeting you|chatting [with you]|to meet you) [(Enjoy the activity|I hope you have fun|Have fun)] [(See you (next time|later|soon|around|next week|there)|Bye|Goodbye|Bye for now|Take care|Have fun|Have a (good|great|nice) (day|evening|time)|Maybe (we'll|we will|we can) (chat|talk) again [(soon|later|next time)]|Hope to see you (again|soon))].",
              "[(Oh|OK|Okay|No problem|Of course|Sure|Ah|Right)] (Nice|Lovely|Great|Good) (talking to you|meeting you|to meet you|chatting [with you]) [(Enjoy the activity|Have fun)] [(See you (next time|later|soon|around|next week|there)|Bye|Goodbye|Bye for now|Take care|Have fun|Have a (good|great|nice) (day|evening|time)|Maybe (we'll|we will|we can) (chat|talk) again [(soon|later|next time)]|Hope to see you (again|soon))].",
              "[(Oh|OK|Okay|No problem|Of course|Sure|Ah|Right)] (Enjoy the activity|I hope you have fun|Have fun) [(It was|It's been) [(really|so|very)] (nice|lovely|great|good) (talking to you|meeting you|chatting [with you]|to meet you)] [(See you (next time|later|soon|around|next week|there)|Bye|Goodbye|Bye for now|Take care|Have fun|Have a (good|great|nice) (day|evening|time)|Maybe (we'll|we will|we can) (chat|talk) again [(soon|later|next time)]|Hope to see you (again|soon))]."
            ],
            "near_misses": [
              {
                "pattern": "(What|Which) (other|more) (things|buildings) do you (make|draw)?",
                "feedback": "Jordan needs to go now. Close kindly: **It was nice meeting you. Enjoy the activity!**"
              }
            ],
            "feedback_no_match": "Close kindly: **It was nice meeting you. Enjoy the activity!**",
            "branches": []
          }
        },
        {
          "speaker": "jordan",
          "move": "close",
          "text": "You too! Maybe we'll chat again later.",
          "audio": {
            "text": "You too! Maybe we'll chat again later.",
            "speaker": "jordan"
          }
        }
      ],
      "off_script": [
        {
          "when": "learner asks a different relevant question about Jordan's hobby",
          "response": "answer briefly and continue"
        },
        {
          "when": "learner pretends to know what urban sketching is",
          "response": "ask whether they have ever tried it, then explain briefly"
        },
        {
          "when": "learner shares a hobby that isn't shared",
          "response": "accept a different connection, such as curiosity or interest in places"
        },
        {
          "when": "learner asks another long question after the close",
          "response": "say gently: I'd love to chat more later, but I need to go now"
        },
        {
          "when": "learner is silent or says something unrelated",
          "response": "follow the support ladder"
        }
      ],
      "success_criteria": [
        "learner answered and returned the opening question",
        "learner asked a follow-up tied to what Jordan said",
        "learner asked about the unfamiliar expression instead of pretending",
        "learner shared a connected personal detail",
        "learner closed politely when Jordan had to go"
      ],
      "not_required": [
        "real personal information",
        "the exact question How did you get into…?",
        "a shared hobby"
      ],
      "can_do_rubric": {
        "3": "all required turns matched with no support beyond replay",
        "2": "all required turns matched; highest support step used was a keyword hint or less",
        "1": "all required turns matched only after a frame or model answer",
        "0": "one or more required turns never matched"
      },
      "feedback_success": "Great conversation! You kept it moving, followed what Jordan said, checked an unfamiliar expression and closed naturally.",
      "feedback_examples": {
        "strength": [
          "You asked a follow-up that came straight from what Jordan said.",
          "You asked what urban sketching meant instead of guessing."
        ],
        "improvement": [
          {
            "when": "follow-up not connected to Jordan's answer",
            "text": "Ask about what Jordan just said, for example: **Which building did you make first?**"
          },
          {
            "when": "unfamiliar expression not clarified",
            "text": "After Jordan mentioned sketching, try: **Sorry, what does that mean?**"
          }
        ]
      },
      "retry_variation": {
        "characters": {
          "jordan": "jules"
        },
        "details": "Jules restores old radios and also mentions geocaching as the unfamiliar expression."
      }
    }
  ]
}
```
