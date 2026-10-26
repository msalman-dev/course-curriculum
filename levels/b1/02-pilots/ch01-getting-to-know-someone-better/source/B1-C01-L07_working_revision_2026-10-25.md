# B1-C01-L07 — current working revision

The prior source preview is historical. This is the corrected current learner-content model; production validation remains pending.

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C01-L07",
  "chapter_id": "B1-C01",
  "position": 7,
  "kind": "checkpoint",
  "title": "Checkpoint: Make a New Connection",
  "learner_promise": "Show that you can make a new connection: listen, follow up, react, share and close.",
  "micro_objective": "Demonstrate the Chapter 1 can-do in a fresh transfer situation: a new person (Tariq), a new domain (community sports podcasts), a plan that may change and a partner who has to leave.",
  "estimated_minutes": 12,
  "support_range": [
    "S0",
    "S5"
  ],
  "target_language": {
    "core": [],
    "exposure": [
      "there is no recording"
    ]
  },
  "recycled_language": [
    "What kinds of … do you enjoy? (C01)",
    "How did you get into …? (C01)",
    "That sounds … / That makes sense. (C01)",
    "Actually, … (C01)",
    "I usually … / These days, I'm … (C01)",
    "It was nice talking to you. (C01)"
  ],
  "completion": {
    "title": "Checkpoint complete",
    "ability": "You finished the Chapter 1 checkpoint.",
    "recap": [
      "ask relevant open questions",
      "follow new information",
      "react with empathy",
      "share something about yourself",
      "close naturally"
    ],
    "next_preview": "Next: Chapter 2 — Keeping Conversations Clear",
    "cta": "Continue"
  },
  "screens": [
    {
      "id": "B1-C01-L07-S01",
      "type": "checkpoint_intro",
      "activity_type": null,
      "support_level": null,
      "scored": false,
      "critical": false,
      "cta": "Start checkpoint",
      "authoring_note": "Source: B1-C01-L07 S01 (B1 C01 pilot v0.1).",
      "title": "Your Chapter 1 checkpoint",
      "subtitle": "Make a New Connection",
      "body": "You meet someone new at a library language exchange. Listen, respond and keep the conversation moving with friendly questions, interested reactions, a little about your life and a natural goodbye. You may invent personal information.",
      "image": {
        "id": "b1-c01-l07-s01-library",
        "aspect": "3:2",
        "brief": "A public-library lounge with people talking in pairs around small tables, bookshelves behind them, a relaxed evening language-exchange atmosphere. No text in the image.",
        "characters": []
      }
    },
    {
      "id": "B1-C01-L07-S02",
      "type": "choice",
      "activity_type": "AT-13",
      "support_level": "S0",
      "scored": true,
      "critical": false,
      "cta": "Continue",
      "authoring_note": "Source: B1-C01-L07 S02 (B1 C01 pilot v0.1).",
      "prompt": "Someone tells you this. Which is the best open follow-up if you want to learn about their interest?",
      "stimulus": {
        "text": "I often listen to podcasts while travelling to work."
      },
      "options": [
        {
          "text": "What kinds of podcasts do you enjoy?",
          "correct": true,
          "feedback": "Correct. It's on topic and invites the speaker to say more."
        },
        {
          "text": "Is travelling to work good, yes or no?",
          "correct": false,
          "feedback": "That gets a one-word answer. The best open follow-up is **What kinds of podcasts do you enjoy?**"
        },
        {
          "text": "Where is your nearest supermarket?",
          "correct": false,
          "feedback": "That changes the topic. The best open follow-up is **What kinds of podcasts do you enjoy?**"
        }
      ],
      "transcript_after": false,
      "max_replays": null
    },
    {
      "id": "B1-C01-L07-S03",
      "type": "choice",
      "activity_type": "AT-16",
      "support_level": "S0",
      "scored": true,
      "critical": true,
      "cta": "Continue",
      "authoring_note": "Source: B1-C01-L07 S03 (B1 C01 pilot v0.1).",
      "prompt": "Listen to Tariq. Which summary is accurate?",
      "stimulus": {
        "audio": {
          "text": "I'm preparing a short interview with a retired coach about the local basketball team. The coach was away this week, so there is no recording. We plan to meet on Saturday.",
          "speaker": "tariq"
        }
      },
      "options": [
        {
          "text": "He plans to interview the coach on Saturday; there is no recording.",
          "correct": true,
          "feedback": "Correct. You told a planned interview apart from a finished recording."
        },
        {
          "text": "He recorded the coach's interview last Saturday.",
          "correct": false,
          "feedback": "The key words were **there is no recording** and **plan to meet**: the interview is still planned."
        },
        {
          "text": "The coach refused to talk about the team.",
          "correct": false,
          "feedback": "The coach was away, not refusing. Tariq **has no recording** and **plans to meet** on Saturday."
        }
      ],
      "transcript_after": true,
      "max_replays": 1
    },
    {
      "id": "B1-C01-L07-S04",
      "type": "reorder",
      "activity_type": "AT-08",
      "support_level": "S0",
      "scored": true,
      "critical": false,
      "cta": "Continue",
      "authoring_note": "Source: B1-C01-L07 S04 (B1 C01 pilot v0.1).",
      "prompt": "You want to know how Tariq became interested in this kind of audio programme. Put the words in order.",
      "mode": "words",
      "items": [
        "podcasts",
        "get",
        "How",
        "sports",
        "you",
        "into",
        "did"
      ],
      "correct_orders": [
        [
          "How",
          "did",
          "you",
          "get",
          "into",
          "sports",
          "podcasts"
        ]
      ],
      "feedback_correct": "Correct. **How did you get into sports podcasts?**",
      "feedback_incorrect": "The question is **How did you get into sports podcasts?** — after did, use the base verb get."
    },
    {
      "id": "B1-C01-L07-S05",
      "type": "choice",
      "activity_type": "AT-13",
      "support_level": "S0",
      "scored": true,
      "critical": false,
      "cta": "Continue",
      "authoring_note": "Source: B1-C01-L07 S05 (B1 C01 pilot v0.1).",
      "prompt": "Choose the most appropriate response.",
      "stimulus": {
        "text": "It's my first time interviewing anyone, so I'm a little nervous."
      },
      "options": [
        {
          "text": "That makes sense. What are you most nervous about?",
          "correct": true,
          "feedback": "Correct. You acknowledged the feeling and asked a relevant question."
        },
        {
          "text": "So you've been interviewing people for years.",
          "correct": false,
          "feedback": "It's his first time, so that's a false assumption. The best response is **That makes sense. What are you most nervous about?**"
        },
        {
          "text": "That's not important. Let's talk about food.",
          "correct": false,
          "feedback": "That dismisses his feeling. The best response is **That makes sense. What are you most nervous about?**"
        }
      ],
      "transcript_after": false,
      "max_replays": null
    },
    {
      "id": "B1-C01-L07-S06",
      "type": "ai_setup",
      "activity_type": null,
      "support_level": "S5",
      "scored": false,
      "critical": false,
      "cta": "Start conversation",
      "authoring_note": "Source: B1-C01-L07 S06 (B1 C01 pilot v0.1).",
      "title": "Conversation checkpoint",
      "scenario_id": "B1-C01-AI-02",
      "useful_language": []
    },
    {
      "id": "B1-C01-L07-S07",
      "type": "ai_conversation",
      "activity_type": null,
      "support_level": "S5",
      "scored": true,
      "critical": false,
      "cta": "See results",
      "authoring_note": "Source: B1-C01-L07 S06 (B1 C01 pilot v0.1).",
      "scenario_id": "B1-C01-AI-02"
    }
  ],
  "ai_scenarios": [
    {
      "id": "B1-C01-AI-02",
      "mode": "checkpoint",
      "band": "B1-Early",
      "title": "Meet Tariq at the language exchange",
      "situation": "A free public-library language exchange. Tariq is a new visitor who listens to community sports podcasts and is preparing his own short interview with a retired coach about the local basketball team. There is no recording. You have never met.",
      "learner_role": "A visitor at the language exchange. Real or invented personal details are fine.",
      "goal": "Ask two relevant follow-up questions, react to Tariq's news, share something about yourself and close naturally when he has to go.",
      "characters": [
        {
          "id": "tariq",
          "role": "A new visitor. Friendly, a little nervous about his first interview; short clear sentences."
        }
      ],
      "support_level": "S5",
      "allowed_language": [
        "What kinds of … do you enjoy?",
        "What made you interested in …?",
        "That makes sense.",
        "That sounds difficult.",
        "I enjoy …",
        "It was nice talking to you.",
        "Good luck with your interview."
      ],
      "forbidden_topics": [
        "real names, contact details or location",
        "confrontation",
        "expert-level sports knowledge"
      ],
      "turns": [
        {
          "speaker": "tariq",
          "move": "open the conversation",
          "text": "Hi, I'm Tariq. Is this your first time at a language exchange?",
          "audio": {
            "text": "Hi, I'm Tariq. Is this your first time at a language exchange?",
            "speaker": "tariq"
          }
        },
        {
          "learner": {
            "move": "answer and return the question",
            "required": false,
            "accepted": [
              "[(Hi|Hello|Hey)] [Tariq] [(I'm|My name's|My name is) {name}] [Nice to meet you] (Yes|Yeah|No|Not really) [(it is|it's my first time|it isn't|it's not|I (come|came) (often|sometimes|before|last week|every week)|I've been before)] [(What about you|And you|How about you|Is it your first time [too]|Have you been here before|Do you come here often)?]"
            ],
            "near_misses": [
              {
                "pattern": "[(Hi|Hello|Hey)] [Tariq] [(I'm|My name's|My name is) {name}] [Nice to meet you].",
                "feedback": "Answer his question: **Yes, it is. What about you?**"
              }
            ],
            "feedback_no_match": "Answer and return the question: **Yes, it is. What about you?**",
            "branches": []
          }
        },
        {
          "speaker": "tariq",
          "move": "share an interest",
          "text": "It's my second time. I come because I listen to a lot of community sports podcasts. They help my English.",
          "audio": {
            "text": "It's my second time. I come because I listen to a lot of community sports podcasts. They help my English.",
            "speaker": "tariq"
          }
        },
        {
          "learner": {
            "move": "ask a first relevant follow-up",
            "required": true,
            "accepted": [
              "[(Really|Wow|Oh wow|No way|Oh|Nice|Oh nice|Great|Cool|Lovely|Amazing|That's (great|nice|cool|amazing|interesting|exciting|lovely|brilliant|wonderful|fantastic|fun)|How (nice|exciting|interesting|lovely|cool)|That sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool|brilliant|wonderful|relaxing|really (fun|interesting|nice|cool))|Sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool))] [(Really|Wow|Oh wow|No way|Oh|Nice|Oh nice|Great|Cool|Lovely|Amazing|That's (great|nice|cool|amazing|interesting|exciting|lovely|brilliant|wonderful|fantastic|fun)|How (nice|exciting|interesting|lovely|cool)|That sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool|brilliant|wonderful|relaxing|really (fun|interesting|nice|cool))|Sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool))] (What (kind|kinds|sort) of (podcasts|sports podcasts|sports) do you (enjoy|like|listen to)|How did you get into (them|it|that|sports podcasts|podcasts)|What made you interested in (them|it|sports podcasts|podcasts)|What do you (like|enjoy|love) [the] most about (them|it|sports podcasts|podcasts)|Which (podcast|podcasts|one) do you (like|listen to) [the] most|What's your favourite (podcast|one)|Which sports do you (like|follow)|When do you listen [to them]|Why do you (like|enjoy) (them|sports podcasts|podcasts)|How do they help your English|What are they about)?"
            ],
            "near_misses": [
              {
                "pattern": "(Really|Wow|Oh wow|No way|Oh|Nice|Oh nice|Great|Cool|Lovely|Amazing|That's (great|nice|cool|amazing|interesting|exciting|lovely|brilliant|wonderful|fantastic|fun)|How (nice|exciting|interesting|lovely|cool)|That sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool|brilliant|wonderful|relaxing|really (fun|interesting|nice|cool))|Sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool)) [(Really|Wow|Oh wow|No way|Oh|Nice|Oh nice|Great|Cool|Lovely|Amazing|That's (great|nice|cool|amazing|interesting|exciting|lovely|brilliant|wonderful|fantastic|fun)|How (nice|exciting|interesting|lovely|cool)|That sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool|brilliant|wonderful|relaxing|really (fun|interesting|nice|cool))|Sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool))].",
                "feedback": "Good reaction. Now ask about his interest: **Really? What made you interested in sports podcasts?**"
              },
              {
                "pattern": "Where do you (live|work)?",
                "feedback": "Stay with what Tariq said — the podcasts: **What made you interested in sports podcasts?**"
              }
            ],
            "feedback_no_match": "Ask about his interest: **Really? What made you interested in sports podcasts?**",
            "branches": []
          }
        },
        {
          "speaker": "tariq",
          "move": "add new information",
          "text": "I like stories about local teams and how they started. Actually, I'm making my own short podcast now. I hope to interview a retired coach about our local basketball team this Saturday.",
          "audio": {
            "text": "I like stories about local teams and how they started. Actually, I'm making my own short podcast now. I hope to interview a retired coach about our local basketball team this Saturday.",
            "speaker": "tariq"
          }
        },
        {
          "learner": {
            "move": "ask a second follow-up about the new information",
            "required": true,
            "accepted": [
              "[(Really|Wow|Oh wow|No way|Oh|Nice|Oh nice|Great|Cool|Lovely|Amazing|That's (great|nice|cool|amazing|interesting|exciting|lovely|brilliant|wonderful|fantastic|fun)|How (nice|exciting|interesting|lovely|cool)|That sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool|brilliant|wonderful|relaxing|really (fun|interesting|nice|cool))|Sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool))] [(Really|Wow|Oh wow|No way|Oh|Nice|Oh nice|Great|Cool|Lovely|Amazing|That's (great|nice|cool|amazing|interesting|exciting|lovely|brilliant|wonderful|fantastic|fun)|How (nice|exciting|interesting|lovely|cool)|That sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool|brilliant|wonderful|relaxing|really (fun|interesting|nice|cool))|Sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool))] (What will you ask (him|the coach)|What questions will you ask [(him|the coach)]|What does (he|the coach) remember|How did you (meet|find) (him|the coach)|How long did (he|the coach) (work|coach) [(there|for the team)]|Where will you (meet|record) [(him|it)]|Where are you going to (meet|record) [(him|it)]|What is your podcast about|What's your podcast called|How long will (it|the interview|the podcast) be|Who will listen to it|Why did you choose (him|the coach)|Is (he|the coach) famous|When will you (finish|share|publish) it|How did you get the interview|Are you excited|How did the team start|Is the team good|What do you want to (know|learn) from (him|the coach))?"
            ],
            "near_misses": [
              {
                "pattern": "[(Really|Wow|Oh wow|No way|Oh|Nice|Oh nice|Great|Cool|Lovely|Amazing|That's (great|nice|cool|amazing|interesting|exciting|lovely|brilliant|wonderful|fantastic|fun)|How (nice|exciting|interesting|lovely|cool)|That sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool|brilliant|wonderful|relaxing|really (fun|interesting|nice|cool))|Sounds (fun|great|nice|lovely|interesting|exciting|amazing|cool))] (What (kind|kinds|sort) of (podcasts|sports podcasts|sports) do you (enjoy|like|listen to)|How did you get into (them|it|that|sports podcasts|podcasts)|What made you interested in (them|it|sports podcasts|podcasts)|What do you (like|enjoy|love) [the] most about (them|it|sports podcasts|podcasts)|Which (podcast|podcasts|one) do you (like|listen to) [the] most|What's your favourite (podcast|one)|Which sports do you (like|follow)|When do you listen [to them]|Why do you (like|enjoy) (them|sports podcasts|podcasts)|How do they help your English|What are they about)?",
                "feedback": "You asked about the podcasts already. Tariq has new news — ask about the interview: **What will you ask the coach?**"
              }
            ],
            "feedback_no_match": "Ask about his new plan: **That sounds exciting. What will you ask the coach?**",
            "branches": []
          }
        },
        {
          "speaker": "tariq",
          "move": "share a worry and a change",
          "text": "It's my first time interviewing anyone, so I'm a little nervous. And actually, he might be away again, so I may have to change the date.",
          "audio": {
            "text": "It's my first time interviewing anyone, so I'm a little nervous. And actually, he might be away again, so I may have to change the date.",
            "speaker": "tariq"
          }
        },
        {
          "learner": {
            "move": "react with empathy",
            "required": true,
            "accepted": [
              "[(Oh|Ah|Well)] (That makes sense|I understand|I'm sure you'll be (fine|great)|You'll be (fine|great)|Don't worry|Oh no|That's a shame|What a shame|That sounds (difficult|stressful|frustrating|hard|tricky|annoying)|That's (difficult|annoying|frustrating|a pity|hard|tricky|understandable)|Good luck|Oh I see|I see|I hope (he can come|it works out|the coach can come|you can do it on Saturday)|Being nervous is normal|It's normal to be nervous) [(That makes sense|I understand|I'm sure you'll be (fine|great)|You'll be (fine|great)|Don't worry|Oh no|That's a shame|What a shame|That sounds (difficult|stressful|frustrating|hard|tricky|annoying)|That's (difficult|annoying|frustrating|a pity|hard|tricky|understandable)|Good luck|Oh I see|I see|I hope (he can come|it works out|the coach can come|you can do it on Saturday)|Being nervous is normal|It's normal to be nervous)] [(That makes sense|I understand|I'm sure you'll be (fine|great)|You'll be (fine|great)|Don't worry|Oh no|That's a shame|What a shame|That sounds (difficult|stressful|frustrating|hard|tricky|annoying)|That's (difficult|annoying|frustrating|a pity|hard|tricky|understandable)|Good luck|Oh I see|I see|I hope (he can come|it works out|the coach can come|you can do it on Saturday)|Being nervous is normal|It's normal to be nervous)] [(What are you most nervous about|Would you ask someone else|Will you change the date|Will you wait [for him]|What will you do [if he's away]|Can you do it online|When could you do it instead|Could you ask someone else|Is there another coach|Have you got a plan B|Do you have a plan B|Can you call him)?]"
            ],
            "near_misses": [
              {
                "pattern": "[So] you've (done|had) (lots of|many) interviews [before].",
                "feedback": "It's his **first** interview. Acknowledge how he feels: **That makes sense. Would you ask someone else?**"
              },
              {
                "pattern": "That's not important.",
                "feedback": "That dismisses his worry. Show you understand: **Oh, that sounds difficult. Would you ask someone else?**"
              }
            ],
            "feedback_no_match": "Show you understand: **Oh, that sounds difficult. Would you ask someone else?**",
            "branches": []
          }
        },
        {
          "speaker": "tariq",
          "move": "ask about the learner",
          "text": "Maybe. I'll see. Anyway, what kinds of local activities interest you?",
          "audio": {
            "text": "Maybe. I'll see. Anyway, what kinds of local activities interest you?",
            "speaker": "tariq"
          }
        },
        {
          "learner": {
            "move": "share a connected personal detail",
            "required": true,
            "accepted": [
              "[(Well|Oh|Hmm)] [I'm not really into sports but] I [really] (enjoy|like|love) (reading|cooking|baking|drawing|painting|running|swimming|cycling|hiking|walking|dancing|singing|gardening|photography|taking photos|taking pictures|making bread|making videos|playing (football|tennis|basketball|volleyball|chess|cards|board games|video games|games|the guitar|the piano|the drums|music)|watching (films|movies|football|series|TV)|listening to (music|podcasts)|travelling|traveling|writing|yoga|doing yoga|fishing|knitting|sewing|climbing|going to the gym|learning languages|making models|sport|sports|football|basketball|tennis|music|art|films|movies|books|video games|games|nature|exploring the city|visiting museums|meeting new people|volunteering|stories about people who start local clubs|local (football|basketball|sports|music|history|events|markets|clubs)|watching local (football|basketball|sports|games)|community events|going to concerts|book clubs) [(too|as well)] [(What about you|And you|How about you|Is it your first time [too]|Have you been here before|Do you come here often|Do you play (basketball|any sports) [too])]?",
              "[(Well|Oh|Hmm)] I'm (interested in|into) (reading|cooking|baking|drawing|painting|running|swimming|cycling|hiking|walking|dancing|singing|gardening|photography|taking photos|taking pictures|making bread|making videos|playing (football|tennis|basketball|volleyball|chess|cards|board games|video games|games|the guitar|the piano|the drums|music)|watching (films|movies|football|series|TV)|listening to (music|podcasts)|travelling|traveling|writing|yoga|doing yoga|fishing|knitting|sewing|climbing|going to the gym|learning languages|making models|sport|sports|football|basketball|tennis|music|art|films|movies|books|video games|games|nature|exploring the city|visiting museums|meeting new people|volunteering|local history|local sports|local music|community events|cooking classes) [(What about you|And you|How about you|Is it your first time [too]|Have you been here before|Do you come here often|Do you play (basketball|any sports) [too])]?",
              "[(Well|Oh|Hmm)] I (play|go to|help at|volunteer at) (basketball|football|tennis|volleyball|a local club|the local library|a book club|a community garden|a food market|concerts) [(with friends|at the weekend|every week|sometimes)] [(with friends|at the weekend|every week|sometimes)] [(What about you|And you|How about you|Is it your first time [too]|Have you been here before|Do you come here often|Do you play (basketball|any sports) [too])]?"
            ],
            "near_misses": [
              {
                "pattern": "(reading|cooking|baking|drawing|painting|running|swimming|cycling|hiking|walking|dancing|singing|gardening|photography|taking photos|taking pictures|making bread|making videos|playing (football|tennis|basketball|volleyball|chess|cards|board games|video games|games|the guitar|the piano|the drums|music)|watching (films|movies|football|series|TV)|listening to (music|podcasts)|travelling|traveling|writing|yoga|doing yoga|fishing|knitting|sewing|climbing|going to the gym|learning languages|making models|sport|sports|football|basketball|tennis|music|art|films|movies|books|video games|games|nature|exploring the city|visiting museums|meeting new people|volunteering).",
                "feedback": "Use a full sentence: **I enjoy stories about people who start local clubs.**"
              }
            ],
            "feedback_no_match": "Share something about yourself: **I enjoy stories about people who start local clubs.**",
            "branches": []
          }
        },
        {
          "speaker": "tariq",
          "move": "announce the close",
          "text": "Nice. We could talk about that next time. Oh, the next group is starting. I should join them.",
          "audio": {
            "text": "Nice. We could talk about that next time. Oh, the next group is starting. I should join them.",
            "speaker": "tariq"
          }
        },
        {
          "learner": {
            "move": "close naturally",
            "required": true,
            "accepted": [
              "[(Oh|OK|Okay|No problem|Of course|Sure|Ah|Right)] (It was|It's been) [(really|so|very)] (nice|lovely|great|good) (talking to you|meeting you|chatting [with you]|to meet you) [(Good luck with (your interview|the interview|your podcast|the podcast)|Enjoy the (next group|group)|Have fun|I hope the interview goes well)] [(See you (next time|later|soon|around|next week|there)|Bye|Goodbye|Bye for now|Take care|Have fun|Have a (good|great|nice) (day|evening|time)|Maybe (we'll|we will|we can) (chat|talk) again [(soon|later|next time)]|Hope to see you (again|soon))].",
              "[(Oh|OK|Okay|No problem|Of course|Sure|Ah|Right)] (Nice|Lovely|Great|Good) (talking to you|meeting you|to meet you|chatting [with you]) [(Good luck with (your interview|the interview|your podcast|the podcast)|Enjoy the (next group|group)|Have fun|I hope the interview goes well)] [(See you (next time|later|soon|around|next week|there)|Bye|Goodbye|Bye for now|Take care|Have fun|Have a (good|great|nice) (day|evening|time)|Maybe (we'll|we will|we can) (chat|talk) again [(soon|later|next time)]|Hope to see you (again|soon))].",
              "[(Oh|OK|Okay|No problem|Of course|Sure|Ah|Right)] (Good luck with (your interview|the interview|your podcast|the podcast)|Enjoy the (next group|group)|Have fun|I hope the interview goes well) [(It was|It's been) [(really|so|very)] (nice|lovely|great|good) (talking to you|meeting you|chatting [with you]|to meet you)] [(See you (next time|later|soon|around|next week|there)|Bye|Goodbye|Bye for now|Take care|Have fun|Have a (good|great|nice) (day|evening|time)|Maybe (we'll|we will|we can) (chat|talk) again [(soon|later|next time)]|Hope to see you (again|soon))]."
            ],
            "near_misses": [
              {
                "pattern": "(What|Which) (other|more) podcasts do you (like|listen to)?",
                "feedback": "Tariq needs to go. Close kindly: **Nice talking to you. Enjoy the next group!**"
              }
            ],
            "feedback_no_match": "Close kindly: **Nice talking to you. Enjoy the next group!**",
            "branches": []
          }
        },
        {
          "speaker": "tariq",
          "move": "close",
          "text": "Thanks! See you next week.",
          "audio": {
            "text": "Thanks! See you next week.",
            "speaker": "tariq"
          }
        }
      ],
      "off_script": [
        {
          "when": "learner asks another relevant question about the podcasts or the interview",
          "response": "answer briefly and continue"
        },
        {
          "when": "learner misunderstands the plan",
          "response": "restate once in simpler words; never give ready-made scored questions"
        },
        {
          "when": "learner is silent or says something unrelated",
          "response": "follow the support ladder"
        }
      ],
      "success_criteria": [
        "learner asked a relevant first follow-up about Tariq's interest",
        "learner asked a different follow-up after the new information",
        "learner reacted to Tariq's nerves or changed plan with interest or empathy",
        "learner shared a connected personal preference or experience",
        "learner closed naturally when Tariq had to leave"
      ],
      "not_required": [
        "real personal information",
        "basketball knowledge",
        "producing present perfect"
      ],
      "can_do_rubric": {
        "3": "all required turns matched with no support beyond replay",
        "2": "all required turns matched; highest support step used was a keyword hint or less",
        "1": "all required turns matched only after a frame or model answer",
        "0": "one or more required turns never matched"
      },
      "feedback_examples": {
        "strength": [
          "You followed Tariq's new information instead of repeating your first question.",
          "You noticed how Tariq felt and responded kindly."
        ],
        "improvement": [
          {
            "when": "second follow-up repeated the first",
            "text": "After new information, ask about it: **What will you ask the coach?**"
          },
          {
            "when": "no reaction to the nerves or the changed date",
            "text": "Acknowledge the feeling first: **That makes sense. Would you ask someone else?**"
          }
        ]
      },
      "retry_variation": {
        "characters": {
          "tariq": "jules"
        },
        "details": "A new visitor who runs a neighbourhood book swap and wants to record an uncle's travel story next week, but they haven't agreed on a time yet."
      }
    }
  ],
  "scoring": {
    "components": [
      {
        "id": "retrieval",
        "screens": [
          "B1-C01-L07-S02"
        ],
        "weight": 10
      },
      {
        "id": "listening",
        "screens": [
          "B1-C01-L07-S03"
        ],
        "weight": 20
      },
      {
        "id": "language_in_use",
        "screens": [
          "B1-C01-L07-S04"
        ],
        "weight": 10
      },
      {
        "id": "context_response",
        "screens": [
          "B1-C01-L07-S05"
        ],
        "weight": 10
      },
      {
        "id": "can_do",
        "scenario_id": "B1-C01-AI-02",
        "weight": 50
      }
    ],
    "pass": {
      "can_do_min": 2,
      "other_items_min_percent": 70,
      "critical_screens": [
        "B1-C01-L07-S03"
      ]
    }
  },
  "results": {
    "mastered": {
      "title": "Excellent work",
      "body": "You listened, asked relevant questions, reacted with care, shared something about yourself and closed naturally — with no help."
    },
    "passed": {
      "title": "You can make a new connection",
      "can_do_list": [
        "Ask relevant open follow-up questions",
        "Follow new information in a conversation",
        "React to news and feelings",
        "Share a connected personal detail",
        "Close a conversation naturally"
      ],
      "cta": "Continue",
      "secondary_cta": "Review Chapter 1"
    },
    "not_yet": {
      "title": "One more conversation skill to practise",
      "retry_targets": [
        {
          "when": "can_do below 2 because the first follow-up was missing",
          "trigger": {
            "learner_move": "ask a first relevant follow-up"
          },
          "focus_card": "What kinds of books do people bring?",
          "retry": "part",
          "cta": "Practise that skill"
        },
        {
          "when": "can_do below 2 because the second follow-up didn't follow the new information",
          "trigger": {
            "learner_move": "ask a second follow-up about the new information"
          },
          "focus_card": "New information → a new question: What will you ask him?",
          "retry": "part",
          "cta": "Practise that skill"
        },
        {
          "when": "can_do below 2 because the learner didn't react to the nerves or the changed plan",
          "trigger": {
            "learner_move": "react with empathy"
          },
          "focus_card": "That sounds stressful. What part worries you most?",
          "retry": "part",
          "cta": "Practise that skill"
        },
        {
          "when": "can_do below 2 because no personal detail was shared",
          "trigger": {
            "learner_move": "share a connected personal detail"
          },
          "focus_card": "I enjoy … — share something, then let them answer.",
          "retry": "part",
          "cta": "Practise that skill"
        },
        {
          "when": "can_do below 2 because the conversation wasn't closed naturally",
          "trigger": {
            "learner_move": "close naturally"
          },
          "focus_card": "Nice talking to you. Enjoy the next group!",
          "retry": "part",
          "cta": "Practise that skill"
        },
        {
          "when": "critical listening item wrong: planned interview confused with a finished recording",
          "trigger": {
            "critical_screen": "B1-C01-L07-S03"
          },
          "focus_card": "Planned vs finished: there is no recording + plan to meet = still planned.",
          "retry": "micro",
          "cta": "Practise that skill"
        }
      ]
    }
  }
}
```
