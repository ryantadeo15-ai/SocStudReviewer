// Original SocStud practice units. Course names follow the national BSEd specialization framework.
const specialization = [
  {
    year: 2, group: "Trends and Issues in Social Studies", title: "Checking the source of a public claim",
    notes: [
      "Suppose a post says local bus fares doubled. Write down the route, dates and passenger category before searching. Without these details, two accurate prices can describe different trips.",
      "Read laterally by leaving the post and investigating its publisher through independent sources. Then trace the specific figure to its original fare table or announcement.",
      "Compare the effective dates and the same fare category. Three accounts sharing one screenshot provide one piece of evidence about the fare change."
    ],
    question: "Which evidence would best test a claim about a fare increase on one route?",
    choices: ["Three reposts from the same commuter group", "Two dated fare schedules for the same route and passenger category", "The operator’s fare for a longer route"],
    answer: 1, why: "Matched schedules isolate the change over time. Reposts can repeat the same error, and another route introduces a difference in distance.",
    source: "Digital Inquiry Group · Teaching lateral reading", url: "https://cor.inquirygroup.org/curriculum/collections/teaching-lateral-reading/"
  },
  {
    year: 2, group: "Trends and Issues in Social Studies", title: "Evaluating images in public debate",
    notes: [
      "A genuine photograph can acquire a misleading caption. In a classroom discussion about river flooding, ask learners to separate what they see from what the caption claims about location and date.",
      "Trace a photograph to its earliest verifiable appearance, inspect its original caption, and compare landmarks with other evidence. A new posting date establishes when someone shared the image.",
      "A useful correction says exactly which part of the claim the evidence contradicts. An old photo attached to a new event leaves open the separate question of whether that event occurred."
    ],
    question: "An image presented as evidence of today's flood appeared in a report five years ago. Which conclusion can the class defend?",
    choices: ["The image cannot establish today's flooding", "No flooding happened today", "The earlier report must also be false"],
    answer: 0, why: "The earlier appearance challenges the date attributed to the image. Determining today's conditions requires independent, current evidence.",
    source: "UNESCO · Media and information literacy curriculum", url: "https://www.unesco.org/mil4teachers/en/curriculum"
  },
  {
    year: 2, group: "Places and Landscape in a Changing World", title: "Reading change along the Pasig-Potrero",
    notes: [
      "After Pinatubo's 1991 eruption, rain carried loose volcanic debris through river valleys. Deposition altered channels. A map made before the eruption can therefore describe a different physical landscape from one drawn later.",
      "To compare two images, identify a common landmark and match their scale and orientation. Trace the visible channels in both. Record each image date and distinguish a visible change from an explanation for it.",
      "A shifted channel may raise questions about a crossing or farmland. To investigate those consequences, add dated road and land-use records and accounts from people using the area."
    ],
    question: "Two aligned images show a channel farther west in the later image. Which inference follows directly from the images?",
    choices: ["A bridge was permanently abandoned", "The visible channel occupied a different position on the two dates", "Every farm nearby lost the same area of land"],
    answer: 1, why: "Images can establish a change in channel position. Bridge use and farm losses require additional evidence about people, structures and land holdings.",
    source: "NASA · Space radar image of Mount Pinatubo", url: "https://science.nasa.gov/photojournal/space-radar-image-of-mount-pinatubo-volcano-philippines/"
  },
  {
    year: 2, group: "Places and Landscape in a Changing World", title: "Ifugao terraces as a living cultural landscape",
    notes: [
      "At the inscribed Ifugao terrace clusters, farmers shaped slopes into pond fields. Irrigation channels connect the fields to water captured in the forested uplands.",
      "The terraces depend on continued work. Clearing waterways, maintaining terrace walls and sharing knowledge link visible structures to everyday decisions.",
      "To study the landscape, follow water from the watershed through the channels to the fields. Then ask farmers how repair work and water allocation are organized."
    ],
    question: "Which plan best investigates how a terrace landscape keeps functioning?",
    choices: ["Measure the tallest terrace wall only", "Rank terrace clusters by the number of visitors", "Map water routes and interview the people who maintain them"],
    answer: 2, why: "The water routes explain physical connections. Interviews can reveal the practices that keep those connections working.",
    source: "UNESCO World Heritage Centre · Rice Terraces of the Philippine Cordilleras", url: "https://whc.unesco.org/en/list/722"
  },
  {
    year: 2, group: "World History 2", title: "Industrialization in Meiji Japan",
    notes: [
      "The Meiji government made industrial development a priority. State investment and the adoption of foreign techniques helped establish production in new industries.",
      "Industrialization changes the organization of work as well as the tools people use. Investigate who controls investment, where workers gather, who sets working hours and which markets purchase the goods.",
      "Compare cases using the same question. To evaluate the state's role in Japan and another economy, examine who financed factories, supplied infrastructure and trained workers in each."
    ],
    question: "Which evidence best tests a claim that the Meiji state financed industrial development?",
    choices: ["Government budgets linked to factory construction and equipment purchases", "A later painting of a busy street", "The country's total population in a single year"],
    answer: 0, why: "Budget and construction records connect public expenditure to the industrial projects the claim describes.",
    source: "OpenStax · The Second Industrial Revolution", url: "https://openstax.org/books/world-history-volume-2/pages/9-1-the-second-industrial-revolution"
  },
  {
    year: 2, group: "World History 2", title: "Bandung and postcolonial diplomacy",
    notes: [
      "Representatives of 29 Asian and African governments met in Bandung, Indonesia, in 1955. Decolonization, development and peace brought them together during the Cold War.",
      "For recently independent states, sovereignty had practical implications. Opposition to outside interference and support for self-determination expressed concerns about who could decide a country's future.",
      "Read the conference communiqué as a shared statement of principles. To determine how a particular government acted afterward, compare its later treaties, votes or diplomatic statements."
    ],
    question: "Which claim can a historian support most directly from the Bandung communiqué?",
    choices: ["Every participant later pursued identical alliances", "All anti-colonial movements won independence in 1955", "The participants publicly affirmed principles including self-determination"],
    answer: 2, why: "A jointly issued text documents commitments expressed at the meeting. Later policy and outcomes require evidence from subsequent events.",
    source: "Office of the Historian · Bandung Conference, 1955", url: "https://history.state.gov/milestones/1953-1960/bandung-conf"
  },
  {
    year: 3, group: "Technology for Teaching and Learning 2", title: "Teaching spatial inquiry with digital map layers",
    notes: [
      "A geographic information system connects features with locations and descriptive attributes. A school point might carry its name and enrollment while a road line might carry its surface type.",
      "For a classroom question about access to schools, overlay settlements, schools and roads. Inspect the date and accuracy of each layer. Proximity on the screen alone does not establish a usable route.",
      "Ask learners to identify a settlement close to a school in a straight line and trace a plausible road route. Their explanation of the difference supplies evidence of geographic reasoning."
    ],
    question: "Learners claim a school across a river is easy to reach because its map marker is close. Which layer would most help them evaluate that claim?",
    choices: ["Annual regional population totals", "Roads and usable river crossings", "Province names in a larger font"],
    answer: 1, why: "Roads and crossings let learners compare the route available on the ground with the straight-line distance.",
    source: "USGS · The National Map and geographic information layers", url: "https://pubs.usgs.gov/fs/2011/3078/pdf/fs2011-3078.pdf"
  },
  {
    year: 3, group: "Technology for Teaching and Learning 2", title: "Designing equivalent ways to show historical reasoning",
    notes: [
      "Define the learning goal before choosing a platform. If learners must defend a historical claim using two documents, the assessment should capture their interpretation and use of evidence.",
      "Provide the documents in accessible forms such as readable text and an audio recording. Offer response options that allow the same reasoning to be assessed, such as a written explanation or a recorded oral argument.",
      "Use common criteria across formats. Check whether each learner states a claim, accurately interprets both sources and explains how the evidence supports the conclusion."
    ],
    question: "Which alternative best preserves the goal of an online historical argument for a learner who needs an oral response option?",
    choices: ["An audio argument judged by the same evidence criteria", "A recording of both documents read aloud with no interpretation", "A shorter quiz asking only for dates"],
    answer: 0, why: "The oral argument changes the mode of expression while still making the learner's claim, evidence and reasoning available for assessment.",
    source: "CAST · Universal Design for Learning guidelines", url: "https://udlguidelines.cast.org/static/udlg2.2-text-a11y.pdf#page=18"
  }
];
