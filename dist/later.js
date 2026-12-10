const later = (() => {
  const sources = {
    planning: ["ADB · Economic Analysis of Water Supply Projects, chapter 9", "https://ppp.worldbank.org/sites/default/files/2022-05/handbook-for-economic-analysis-of-water-supply-projects.pdf#page=208"],
    constitution: ["Lawphil · 1987 Philippine Constitution", "https://lawphil.net/consti/cons1987.html"],
    history: ["Library of Congress · Primary source analysis guides", "https://www.loc.gov/programs/teachers/getting-started-with-primary-sources/guides/"],
    argument: ["Library of Congress · Claim, evidence and reasoning", "https://blogs.loc.gov/teachers/2022/05/using-claim-evidence-and-reasoning-cer-with-primary-source-analysis/"],
    design: ["W3C · Understanding the use of color", "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color"],
    assessment: ["DepEd · Classroom assessment guidelines", "https://www.deped.gov.ph/wp-content/uploads/2015/04/DO_s2015_08.pdf"],
    research: ["OpenStax · Research methods", "https://openstax.org/books/introduction-sociology-3e/pages/2-2-research-methods"],
    practice: ["DepEd · Philippine Professional Standards for Teachers", "https://www.deped.gov.ph/wp-content/uploads/2017/08/DO_s2017_042.pdf"]
  };
  const topics = [
    {
      year: 3, title: "Comparative Economic Planning", group: "Economics",
      notes: [
        "Compare two proposals against the same objective, population and time horizon. A cheap project can still make poor use of scarce funds if it delivers little benefit.",
        "For a proposed water system, estimate what households would spend and how far they would travel with and without the project. The difference helps identify its incremental benefits.",
        "Trace who gains and who pays. A connection fee can keep a low-income family from accessing a service even when the project yields a net benefit across the town."
      ],
      question: "A water project benefits the town overall. Which evidence best tests whether low-income households share those gains?",
      choices: ["The project's total construction budget", "Connection rates and net costs by household income", "The number of pipes ordered"], answer: 1,
      why: "Breaking outcomes down by income reveals who can access the service and how the costs affect each group.", ref: "planning"
    },
    {
      year: 3, title: "Comparative Government and Politics", group: "Government",
      notes: [
        "Compare institutions by asking who selects officeholders, how long they serve and who can check their decisions. An office title alone tells you little about its powers.",
        "In the Philippine presidential system, Articles VI and VII place national legislative and executive powers in distinct institutions. Congress ordinarily passes bills, and the President may sign or veto them.",
        "A constitutional check gives another institution a defined role. Congress can override a presidential veto with the constitutionally required two-thirds vote in each chamber."
      ],
      question: "Which comparison best reveals how two countries distribute political power?",
      choices: ["Compare the names of their executive offices", "Count ceremonial occasions in each capital", "Trace who passes, rejects and can reconsider a bill"], answer: 2,
      why: "Following one decision through each system identifies who can make it and who can constrain it.", ref: "constitution"
    },
    {
      year: 3, title: "Law-Related Studies", group: "Government",
      notes: [
        "Read a constitutional provision closely enough to identify the right, its holder and the government action it addresses. Article III, section 4 covers expression, peaceful assembly and petition.",
        "A hypothetical class asks permission to present a petition about a public transport stop. Identify the planned conduct and the public authority's response before selecting a provision.",
        "Separate the factual question of what happened from the legal question of which protection is relevant. The wording and circumstances matter when applying a general rule."
      ],
      question: "Residents peacefully submit a written grievance to the government. Which Article III protection most directly describes this act?",
      choices: ["Petition for redress of grievances", "Privacy of communications", "Freedom of abode"], answer: 0,
      why: "Section 4 expressly protects the ability to petition the government for redress of grievances.", ref: "constitution"
    },
    {
      year: 3, title: "Teaching Approaches in Social Studies", group: "Teaching methods",
      notes: [
        "Give learners an unfamiliar photograph of a market and ask them to describe three visible details. Then invite an interpretation and the detail that supports it.",
        "A photograph can record stalls and signs from one angle at one moment. A claim about the income of every vendor requires additional evidence.",
        "Close the inquiry by asking which source could test the class's interpretation. A dated market register, another photograph or an interview answers different questions."
      ],
      question: "A learner says a crowded market photograph proves the town was prosperous. Which follow-up best deepens inquiry?",
      choices: ["Ask the class to copy the conclusion", "Ask which details support prosperity and what else could explain the crowd", "Ask for an exact income estimate from the image"], answer: 1,
      why: "The prompt connects an inference to observations and invites the class to consider another explanation.", ref: "history"
    },
    {
      year: 3, title: "Integrative Methods in Araling Panlipunan", group: "Teaching methods",
      notes: [
        "Use a shared question to connect disciplines. To ask how a new road might change a market, combine geographic evidence about routes with economic evidence about travel costs.",
        "Build an argument in three parts. State a claim, select evidence relevant to it and explain the reasoning that connects the evidence to the claim.",
        "A shorter route on a map supports a claim about distance. A claim about what vendors actually paid needs fare records, receipts or interviews as well."
      ],
      question: "Which task integrates geography and economics around a single question?",
      choices: ["Label rivers and then recite a list of currencies", "Copy a trade map without interpreting it", "Use route maps and fare records to explain a change in market access"], answer: 2,
      why: "The map and fare records contribute different evidence to the same explanation.", ref: "argument"
    },
    {
      year: 3, title: "Producing Social Studies Materials", group: "Teaching methods",
      notes: [
        "Design a map around the decision learners must make. Supply the place names, data date and legend needed to interpret the pattern.",
        "Where a map uses color to show flood exposure, pair each category with a label or distinctive pattern. Learners can then decode the map in grayscale.",
        "Test a printed copy with a classmate. Ask them to identify one high-exposure area and explain the symbol they used. A wrong answer can uncover a legend problem."
      ],
      question: "A flood map distinguishes three levels only by red, orange and green. Which revision preserves the information in grayscale?",
      choices: ["Add distinct patterns for the three levels and key them in the legend", "Increase the size of the title", "Use a brighter shade of each color"], answer: 0,
      why: "Patterns carry the category information even when the reader cannot distinguish the colors.", ref: "design"
    },
    {
      year: 3, title: "Assessment in the Social Sciences", group: "Assessment",
      notes: [
        "Start with the intended skill. If students must defend an interpretation, collect an argument that shows which evidence they used and how they interpreted it.",
        "An analytic rubric scores dimensions separately. For a historical argument, evaluate the claim, relevance of evidence and explanation of the link.",
        "Formative assessment changes a teaching or learning decision while improvement is still possible. Use a draft paragraph to decide which skill to model next."
      ],
      question: "A class gives accurate facts but seldom explains how they support its claims. Which response uses the evidence formatively?",
      choices: ["File the drafts and begin a new topic", "Model one evidence-to-claim link and let students revise", "Give full reasoning marks for factual accuracy"], answer: 1,
      why: "The teacher addresses the observed gap while students can still improve the assessed work.", ref: "assessment"
    },
    {
      year: 3, title: "Research in Social Studies", group: "Research",
      notes: [
        "Define the population before choosing a sample. A survey about travel to campus might target all commuters, while a poll on one jeepney route reaches only some of them.",
        "Select a method that matches the question. A survey can estimate how often a barrier occurs, while an interview can explore how a student experiences it.",
        "Look for who is missing from the data. Describe the limits of a convenience sample before applying its results to a broader population."
      ],
      question: "A researcher surveys one jeepney queue at 7 a.m. What is the clearest limitation on a claim about all PSU commuters?",
      choices: ["Travel experiences cannot be studied through surveys", "A larger sample from this queue would always represent the campus", "Other routes, travel modes and class schedules may be missing"], answer: 2,
      why: "Where and when recruitment occurs shapes who has a chance to participate.", ref: "research"
    },
    {
      year: 4, title: "Field Study 1 · Classroom Observation", group: "Field study",
      notes: [
        "Choose one observable question before an AP lesson, such as who cites a source during discussion. Define what counts as a citation.",
        "Time-stamp the event and record the words or action. For example, after a map prompt, three groups cited the legend and one guessed a route.",
        "Use a separate reflection to propose an explanation. In a mentor conference, ask what further evidence would help distinguish difficulty reading the legend from unfamiliarity with the place."
      ],
      question: "Which field note gives a mentor the clearest evidence about source use?",
      choices: ["After the map prompt, three of four groups named the legend symbol", "Most students love geography", "The activity was obviously too easy"], answer: 0,
      why: "The note names an observable action and provides its context and frequency.", ref: "practice"
    },
    {
      year: 4, title: "Field Study 2 · Guided Participation", group: "Field study",
      notes: [
        "Plan a small teaching role with the cooperating teacher. Agree on the learning objective, the group you will support and the evidence you will collect.",
        "During a population-map activity, ask learners to read the legend, compare two places and explain the difference. Record which step first creates difficulty.",
        "Debrief with anonymized examples. Ask the mentor whether a clearer legend, more modeling or different grouping would address the specific difficulty."
      ],
      question: "Your group misreads the same map symbol during guided practice. What is the most informative next move?",
      choices: ["Complete the remaining questions for them", "Ask them to show how they matched the symbol to the legend", "Assign a new map before discussing the error"], answer: 1,
      why: "Watching the decoding step reveals the source of confusion and guides the support you offer.", ref: "practice"
    },
    {
      year: 4, title: "Teaching Internship · Lesson Design", group: "Internship",
      notes: [
        "Write an outcome that describes what learners will demonstrate, such as comparing two accounts of the same historical event using one detail from each.",
        "Model the skill on a short pair of sources, guide practice with a second pair and design an independent task at a similar level of difficulty.",
        "Align the exit task with the outcome. A pupil who remembers both dates still needs an opportunity to show how the accounts agree or differ."
      ],
      question: "Which exit task directly tests the ability to compare two eyewitness accounts?",
      choices: ["Recall each author's birth year", "Define the term eyewitness", "Describe one difference and support it with a detail from each account"], answer: 2,
      why: "The response makes the comparison visible and supplies evidence from both sources.", ref: "history"
    },
    {
      year: 4, title: "Teaching Internship · Feedback and Reteaching", group: "Internship",
      notes: [
        "Read exit slips for patterns. In a class comparing prices across years, several learners might treat the price of one product as the whole cost of living.",
        "Give feedback that names a concrete revision. Ask learners to identify the other goods and services a household buys before generalizing from a single price.",
        "After reteaching, give a fresh example that requires the same reasoning. Compare the explanations to see who can transfer the idea independently."
      ],
      question: "Which follow-up gives the strongest evidence that reteaching improved reasoning?",
      choices: ["Students apply the idea correctly to a fresh example and explain their choice", "Students repeat the teacher's example immediately", "Students report that they enjoyed the lesson"], answer: 0,
      why: "A fresh example checks transfer, and the explanation reveals the reasoning behind the answer.", ref: "assessment"
    },
    {
      year: 4, title: "Teaching Internship · Reflective Portfolio", group: "Internship",
      notes: [
        "Choose an artifact that answers a teaching question. An anonymized pair of learner drafts can show how a pupil used feedback on a historical claim.",
        "Annotate the change using a specific criterion, such as whether the second draft connects its evidence to the claim. Record what still needs improvement.",
        "Use the pattern to select one adjustment for your next lesson. Discuss alternative explanations with your mentor before attributing every change to the intervention."
      ],
      question: "Which portfolio entry best supports a claim that feedback helped learners interpret evidence?",
      choices: ["A teaching timetable with attendance totals", "Paired anonymized drafts with feedback and criterion-based annotations", "A photograph of the class listening"], answer: 1,
      why: "The entry connects the feedback to observable changes in the targeted skill.", ref: "practice"
    }
  ];
  return topics.map(({ref, ...topic}) => ({
    ...topic, source: sources[ref][0], url: sources[ref][1]
  }));
})();
