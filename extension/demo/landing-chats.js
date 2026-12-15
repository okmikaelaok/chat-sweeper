globalThis.liveDemoChats = {
  "Planning a weekend in Kyoto": [
    {
      ask: "I have two days in Kyoto in November. What should I prioritize?",
      reply: [
        "November is peak autumn color, so plan around the maples and go early to beat the crowds.",
        {
          list: [
            "Day 1 morning: Fushimi Inari before 8 am, then walk down through the quieter upper gates.",
            "Day 1 afternoon: Kiyomizu-dera and the Sannenzaka slopes, with tea in Gion at dusk.",
            "Day 2 morning: Arashiyama bamboo grove at opening, then Tenryu-ji garden.",
            "Day 2 afternoon: Eikando for the evening maple light-up.",
          ],
        },
        {
          image: "chat-kyoto.svg",
          alt: "Illustration of a red torii gate under autumn maples at sunset",
          caption: "Fushimi Inari's gates are calmest before 8 am.",
        },
      ],
    },
    {
      ask: "Is a one-day bus pass worth it?",
      reply: [
        "Usually not anymore. Most sights on this plan are easier by train, and an IC card such as ICOCA covers both trains and buses without planning ahead.",
      ],
    },
  ],
  "Ideas for the next chapter": [
    {
      ask: "My mystery novel stalls after the detective finds the letter. What could happen next?",
      reply: [
        "A few directions that keep the tension up:",
        {
          list: [
            "The letter is a forgery, and the real question becomes who wanted it found.",
            "The person who wrote it walks back into town the same evening.",
            "The detective hides the letter from her partner, creating a secret she has to carry.",
          ],
        },
        "The third option gives you conflict between characters, not just more clues.",
      ],
    },
  ],
  "A better morning routine": [
    {
      ask: "I keep snoozing my alarm. How do I build a morning routine that sticks?",
      reply: [
        "Start smaller than feels useful. A routine you keep beats a perfect one you skip.",
        {
          list: [
            "Put the alarm across the room so getting up is the first step.",
            "Drink a glass of water before checking your phone.",
            "Pick one anchor habit, like a ten-minute walk, and keep it for two weeks before adding more.",
          ],
        },
      ],
    },
  ],
  "Portfolio website inspiration": [
    {
      ask: "What makes a UX portfolio stand out to hiring managers?",
      reply: [
        "Clarity over decoration. Reviewers often skim each case study for under a minute.",
        {
          list: [
            "Lead each project with the problem, your role and the outcome.",
            "Show your process with one or two key artifacts, not every sketch.",
            "End with what you learned or would do differently.",
          ],
        },
        "Three strong case studies are better than eight thin ones.",
      ],
    },
  ],
  "Holiday packing checklist": [
    {
      ask: "Can you make a packing list for a week at my parents' place in December?",
      reply: [
        "Here's a compact list for a cold-weather family visit:",
        {
          list: [
            "Layers: two sweaters, thermal top, warm socks",
            "Indoor slippers and comfy clothes for long evenings",
            "Chargers, a power strip and headphones",
            "Wrapped gifts, plus tape and a few spare gift bags",
            "Medications and a small first-aid kit",
          ],
        },
      ],
    },
  ],
  "Explain CSS grid like I'm five": [
    {
      ask: "Explain CSS grid like I'm five.",
      reply: [
        "Imagine an ice cube tray. Grid lets you draw the tray first, then drop each thing into the cubes you choose.",
        {
          code: ".tray {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 8px;\n}",
        },
        "That makes three equal columns. Every child of .tray slides into the next empty cube, row by row.",
      ],
    },
  ],
  "Sourdough starter troubleshooting": [
    {
      ask: "My sourdough starter smells like nail polish remover. Did I kill it?",
      reply: [
        "No, it's just hungry. That acetone smell means the yeast ran out of food.",
        {
          list: [
            "Discard all but about 50 g.",
            "Feed it 50 g flour and 50 g water, twice a day.",
            "Keep it somewhere warm, around 24 °C.",
          ],
        },
        {
          image: "chat-sourdough.svg",
          alt: "Illustration of a bubbly sourdough starter in a jar next to a loaf",
          caption:
            "Ready when it doubles within 4 to 6 hours and smells pleasantly sour.",
        },
      ],
    },
  ],
  "Thesis outline feedback": [
    {
      ask: "Here's my thesis outline: intro, literature review, method, results, discussion. Anything missing?",
      reply: [
        "The structure is solid. Two things reviewers often look for:",
        {
          list: [
            "A short section on research questions right after the introduction, so the reader knows what each chapter answers.",
            "Limitations as its own subsection inside the discussion, not a sentence at the end.",
          ],
        },
        "Also check that every result maps back to a research question.",
      ],
    },
  ],
  "Birthday gift ideas for my sister": [
    {
      ask: "My sister loves cooking and plants. Gift ideas around 50 euros?",
      reply: [
        "Some ideas that combine both:",
        {
          list: [
            "A windowsill herb kit with basil, thyme and chives",
            "A good chef's knife or a ceramic mortar and pestle",
            "A cookbook focused on vegetables, with a handwritten note inside",
          ],
        },
      ],
    },
  ],
  "Refactor this React component": [
    {
      ask: "This component re-fetches on every render. How do I fix it?",
      reply: [
        "Move the fetch into an effect that only runs when the user ID changes:",
        {
          code: "useEffect(() => {\n  let active = true;\n  loadUser(userId).then((user) => {\n    if (active) setUser(user);\n  });\n  return () => {\n    active = false;\n  };\n}, [userId]);",
        },
        "The active flag ignores responses that arrive after the user ID changed.",
      ],
    },
  ],
  "Weekly meal prep plan": [
    {
      ask: "Give me a vegetarian meal prep plan for five workdays.",
      reply: [
        "Cook three bases on Sunday and mix them through the week:",
        {
          list: [
            "Roasted chickpeas and sweet potato",
            "A big pot of lentil soup",
            "Quinoa with lemon and herbs",
          ],
        },
        "Pair them with fresh greens each day so lunches don't feel repetitive.",
      ],
    },
  ],
  "How do design tokens work?": [
    {
      ask: "How do design tokens work?",
      reply: [
        "A token is a named design decision. You name the value once and reuse the name everywhere.",
        {
          code: ":root {\n  --blue-600: #2563eb;\n  --info: var(--blue-600);\n  --card-number: var(--info);\n}",
        },
        "Raw value, then meaning, then component. Change --info and every component using it follows.",
      ],
    },
  ],
  "Cover letter for a UX role": [
    {
      ask: "Can you help me open a cover letter for a UX engineer role?",
      reply: [
        "Lead with the overlap between design and code, since that's the role:",
        {
          quote:
            "I design interfaces and then build them, so the decisions I make in Figma survive all the way to production.",
        },
        "Follow it with one concrete project where that mattered.",
      ],
    },
  ],
  "Learning TypeScript generics": [
    {
      ask: "When should I use generics in TypeScript?",
      reply: [
        "When a function works the same for many types but you want to keep the exact type.",
        {
          code: 'function first<T>(items: T[]): T | undefined {\n  return items[0];\n}\n\nconst name = first(["Ada", "Linus"]);',
        },
        "Here name is a string, not any. The generic carries the type through.",
      ],
    },
  ],
  "Houseplants for low light": [
    {
      ask: "Which houseplants survive in a dark north-facing room?",
      reply: [
        "These handle low light well:",
        {
          list: [
            "Snake plant: almost impossible to kill",
            "ZZ plant: glossy leaves, very drought tolerant",
            "Pothos: trails nicely from a shelf",
            "Cast iron plant: the name says it all",
          ],
        },
        {
          image: "chat-houseplants.svg",
          alt: "Illustration of a snake plant, a pothos and a ZZ plant on a shelf",
          caption:
            "Water less often in low light; soggy soil is the main risk.",
        },
      ],
    },
  ],
  "Budget spreadsheet formulas": [
    {
      ask: "How do I total my spending per category in a spreadsheet?",
      reply: [
        "Use SUMIF with the category column, the category name and the amount column:",
        { code: '=SUMIF(B2:B200, "Groceries", C2:C200)' },
        "Put the category names in a column and reference those cells instead of typing each name.",
      ],
    },
  ],
  "Summarize this research paper": [
    {
      ask: "Summarize this paper on dark patterns in cookie banners.",
      reply: [
        "In short: the authors reviewed 1,000 banners and found most made rejecting cookies harder than accepting them.",
        {
          list: [
            "Reject options were often hidden behind a second screen.",
            "Pre-ticked boxes were still common despite regulation.",
            "Simple equal-weight buttons raised rejection rates sharply.",
          ],
        },
      ],
    },
  ],
  "Running plan for a 10K": [
    {
      ask: "I can run 5K. How do I get to 10K in eight weeks?",
      reply: [
        "Three runs a week, increasing the long run by about 1 km each week:",
        {
          list: [
            "Tuesday: easy 4 to 5 km",
            "Thursday: intervals, like 6 × 400 m",
            "Sunday: long run, from 6 km up to 10 km",
          ],
        },
        "Take week five a little easier so your legs can catch up.",
      ],
    },
  ],
  "Names for a board game cafe": [
    {
      ask: "Brainstorm names for a cozy board game cafe.",
      reply: [
        {
          list: [
            "Meeple & Mug",
            "The Rolling Bean",
            "Second Turn",
            "Tiles and Tea",
            "Critical Brew",
          ],
        },
        "Meeple & Mug is short, friendly and tells people both halves of the idea.",
      ],
    },
  ],
  "Fix my git merge conflict": [
    {
      ask: "Git says I have a merge conflict in styles.css. What now?",
      reply: [
        "Open the file and look for the conflict markers. Keep the lines you want, delete the markers, then finish the merge:",
        { code: "git add styles.css\ngit commit" },
        "If it gets messy, git merge --abort takes you back to before the merge.",
      ],
    },
  ],
  "Accessible color palettes": [
    {
      ask: "How do I check if my color palette is accessible?",
      reply: [
        "Check contrast for every text and background pair you actually use:",
        {
          list: [
            "Normal text needs at least 4.5:1.",
            "Large text and icons need at least 3:1.",
            "Never rely on color alone to show meaning.",
          ],
        },
        {
          image: "chat-palette.svg",
          alt: "Illustration of five color swatches with contrast ratings",
          caption:
            "Darker shades of the same hue often pass where the base color fails.",
        },
      ],
    },
  ],
  "Interview questions to practice": [
    {
      ask: "What questions should I practice for a UX interview?",
      reply: [
        {
          list: [
            "Walk me through a project you're proud of.",
            "Tell me about a time research changed your design.",
            "How do you handle feedback you disagree with?",
            "How do you work with developers?",
          ],
        },
        "Prepare one story per question using situation, action and result.",
      ],
    },
  ],
  "Bike commute gear list": [
    {
      ask: "What do I need to start commuting by bike in autumn?",
      reply: [
        {
          list: [
            "Front and rear lights, plus a spare battery",
            "A waterproof jacket and pannier bag",
            "Fenders, so the rain stays on the road",
            "A small pump and a patch kit",
          ],
        },
        "Lights matter most: autumn mornings get dark fast.",
      ],
    },
  ],
  "Write a haiku about rain": [
    {
      ask: "Write a haiku about rain.",
      reply: [
        {
          quote:
            "Soft rain on the roof\nthe kettle starts its quiet song\nno need to go out",
        },
      ],
    },
  ],
  "Compare note-taking apps": [
    {
      ask: "Obsidian, Notion or Apple Notes for a student?",
      reply: [
        {
          list: [
            "Obsidian: local files and linked notes, great for long-term knowledge.",
            "Notion: databases and sharing, great for group projects.",
            "Apple Notes: fastest to capture, but little structure.",
          ],
        },
        "If you write a thesis, Obsidian's links between notes pay off quickly.",
      ],
    },
  ],
  "Python script to rename files": [
    {
      ask: "Write a Python script that adds a date prefix to every photo in a folder.",
      reply: [
        {
          code: 'from datetime import date\nfrom pathlib import Path\n\nprefix = date.today().isoformat()\nfor photo in Path("photos").glob("*.jpg"):\n    photo.rename(photo.with_name(f"{prefix}_{photo.name}"))',
        },
        "Try it on a copy of the folder first, since renames can't be undone.",
      ],
    },
  ],
  "Wedding toast draft": [
    {
      ask: "Help me start a short wedding toast for my best friend.",
      reply: [
        {
          quote:
            "I've known Anna since we were seven, when she lent me her favorite pencil and never asked for it back. Today I get to watch her give something much bigger: her whole heart.",
        },
        "Keep the whole toast under three minutes and end by raising a glass to both of them.",
      ],
    },
  ],
  "Moving checklist": [
    {
      ask: "I'm moving in a month. What should I do first?",
      reply: [
        {
          list: [
            "Book movers or a van now; weekends fill up fast.",
            "Start decluttering one room per weekend.",
            "Update your address with the bank, employer and post office.",
            "Pack a first-night box: kettle, towels, chargers and bedding.",
          ],
        },
      ],
    },
  ],
  "Explain semantic versioning": [
    {
      ask: "What do the numbers in version 2.4.1 mean?",
      reply: [
        "They're MAJOR.MINOR.PATCH:",
        {
          list: [
            "2 is the major version: it changes when something breaks.",
            "4 is the minor version: new features that don't break anything.",
            "1 is the patch: bug fixes only.",
          ],
        },
      ],
    },
  ],
  "Ideas for a cozy reading nook": [
    {
      ask: "I have a small corner by the window. How do I make it a reading nook?",
      reply: [
        "A small corner works well. Focus on comfort and light:",
        {
          list: [
            "A deep armchair or floor cushion with a throw blanket",
            "A warm lamp for evenings, around 2700 K",
            "A narrow shelf or basket within arm's reach",
            "A small side table for tea",
          ],
        },
        {
          image: "chat-reading-nook.svg",
          alt: "Illustration of an armchair by a window with a lamp, plant and bookshelf",
          caption: "Warm light and one soft texture do most of the work.",
        },
      ],
    },
  ],
  "Translate a menu from Finnish": [
    {
      ask: "Translate: lohikeitto, karjalanpiirakka, korvapuusti.",
      reply: [
        {
          list: [
            "Lohikeitto: creamy salmon soup with potatoes and dill",
            "Karjalanpiirakka: Karelian pie, a rye crust filled with rice porridge",
            "Korvapuusti: cinnamon bun, literally a slap on the ear",
          ],
        },
        "Try the pie with egg butter on top, the classic way.",
      ],
    },
  ],
  "Storybook controls question": [
    {
      ask: "Why does Storybook say Invalid arg name when I save a story?",
      reply: [
        "Arg names must be valid JavaScript identifiers. Rename keys like discovered-card-bg to camelCase:",
        { code: 'args: {\n  discoveredCardBg: "#eff6ff",\n}' },
        "Use argTypes name for a friendly label in the Controls panel.",
      ],
    },
  ],
  "Workout playlist suggestions": [
    {
      ask: "Suggest songs for a 30-minute workout that builds up.",
      reply: [
        {
          list: [
            "Warm-up: Dreams by Fleetwood Mac",
            "Building: Mr. Brightside by The Killers",
            "Peak: Titanium by David Guetta and Sia",
            "Cool-down: Holocene by Bon Iver",
          ],
        },
        "Aim for songs around 120 to 130 BPM in the middle section.",
      ],
    },
  ],
  "Dark mode vs light mode research": [
    {
      ask: "Is dark mode actually easier to read?",
      reply: [
        "Research mostly says no for reading: light backgrounds tend to give better reading speed and accuracy for people with typical vision.",
        "Dark mode helps in dim rooms and can save battery on OLED screens. Offering both, and following the system setting, is the safest choice.",
      ],
    },
  ],
  "Podcast episode outline": [
    {
      ask: "Outline a 20-minute podcast episode about learning to code as a designer.",
      reply: [
        {
          list: [
            "0 to 2 min: the moment I decided to learn code",
            "2 to 8 min: what was harder and easier than expected",
            "8 to 15 min: one project from idea to shipped",
            "15 to 20 min: three tips for designers starting now",
          ],
        },
      ],
    },
  ],
  "Camping trip food plan": [
    {
      ask: "Food plan for two people, two nights of camping, no fridge.",
      reply: [
        {
          list: [
            "Breakfasts: oats with dried fruit and instant coffee",
            "Lunches: wraps with hummus, hard cheese and cucumbers",
            "Dinners: one-pot pasta with pesto, and chili from cans",
            "Snacks: trail mix, apples and chocolate",
          ],
        },
        "Pre-measure everything at home in zip bags to save space.",
      ],
    },
  ],
  "Regex for email validation": [
    {
      ask: "Give me a regex to validate email addresses.",
      reply: [
        "Keep it simple: check for something, an @, and a dot after it.",
        { code: "/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/" },
        "The only real test is sending a confirmation email.",
      ],
    },
  ],
  "Garden layout for tomatoes": [
    {
      ask: "How should I lay out six tomato plants in a 2 × 3 m bed?",
      reply: [
        "Plant them in two rows of three, about 60 cm apart, with basil and marigolds in between.",
        {
          image: "chat-tomato-garden.svg",
          alt: "Illustration of a garden bed with two rows of tomato plants and basil between them",
          caption: "Leave a path down the middle so you can reach every plant.",
        },
        "Stake them at planting time; it's much harder once they're tall.",
      ],
    },
  ],
  "Mentor meeting agenda": [
    {
      ask: "Help me prepare for my first mentor meeting.",
      reply: [
        {
          list: [
            "Share where you are now and where you want to be in a year.",
            "Bring two specific questions, not general advice requests.",
            "Agree on how often to meet and how to follow up.",
          ],
        },
        "Send a short thank-you with one takeaway afterward.",
      ],
    },
  ],
  "Debug a flaky test": [
    {
      ask: "My test passes locally but fails in CI about half the time.",
      reply: [
        "That usually means timing. Wait for the result instead of a fixed delay:",
        {
          code: 'await waitFor(() =>\n  expect(screen.getByText("Saved")).toBeVisible(),\n);',
        },
        "Also check for tests that share state, and run the suite in random order to find them.",
      ],
    },
  ],
};
