// Original practice lessons. Years are suggested study groupings.
const core = (() => {
  const sources = {
    development: ['OpenStax · Stages of Development', 'https://openstax.org/books/psychology/pages/9-3-stages-of-development'],
    trade: ['World Bank · World Development Report 2020', 'https://www.worldbank.org/en/publication/wdr2020'],
    statistics: ['OpenStax · Measures of the Center of the Data', 'https://openstax.org/books/statistics/pages/2-5-measures-of-the-center-of-the-data'],
    language: ['Digital.gov · Principles of plain language', 'https://digital.gov/guides/plain-language/principles/overview'],
    art: ['Smarthistory · How to do visual analysis', 'https://smarthistory.org/visual-analysis/'],
    technology: ['UNESCO · Global Education Monitoring Report on technology', 'https://gem-report-2023.unesco.org/technology-in-education/'],
    ethics: ['OpenStax · Requirements of a Normative Moral Theory', 'https://openstax.org/books/introduction-philosophy/pages/9-1-requirements-of-a-normative-moral-theory'],
    standards: ['DepEd · Philippine Professional Standards for Teachers', 'https://tec.deped.gov.ph/wp-content/uploads/2020/09/Philippine-Professional-Standards-for-Teachers.pdf'],
    inclusive: ['CAST · Universal Design for Learning Guidelines', 'https://udlguidelines.cast.org/static/udlg2.2-text-a11y.pdf'],
    alignment: ['Carnegie Mellon University · Aligning objectives, assessment and instruction', 'https://www.cmu.edu/teaching/assessment/basics/alignment.html'],
    assessment: ['DepEd · Policy Guidelines on Classroom Assessment', 'https://www.deped.gov.ph/wp-content/uploads/2015/04/DO_s2015_08.pdf'],
    media: ['Digital Inquiry Group · Article Evaluation', 'https://cor.inquirygroup.org/curriculum/assessments/article-evaluation/']
  };
  const general = 'General education';
  const professional = 'Professional education';
  const topics = [
    {
      year: 1, group: general, title: 'Understanding the Self', ref: 'development',
      notes: [
        'Self-concept is the picture a person holds of who they are. A learner may describe being both a careful researcher and an anxious speaker. These statements refer to different aspects of the same self.',
        'Erikson used identity exploration to describe a developmental task of adolescence. A student who tries teaching, community organizing and journalism may be testing which values and roles fit.',
        'A reflective journal can distinguish a role assigned by others from one the learner chooses and can explain. Treat a single entry as evidence from one moment in that process.'
      ],
      question: 'Which observation best illustrates identity exploration?',
      choices: ['A student memorizes the roles of local officials', 'A volunteer compares several community roles and explains which best matches her values', 'A student gets taller over a school year'],
      answer: 1, why: 'Trying possible roles and weighing personal commitments shows exploration of identity.'
    },
    {
      year: 1, group: general, title: 'The Contemporary World', ref: 'trade',
      notes: [
        'A global value chain divides the stages of producing a good across countries. Design, components, assembly and sales can take place in different locations.',
        'Trace one product through those stages. The location listed on its final package can reveal where it was assembled while leaving many earlier inputs invisible.',
        'A component shortage in one country can interrupt assembly in another. To explain the link, identify the missing input, the affected producer and whether a substitute is available.'
      ],
      question: 'A Pampanga factory assembles electronics but stops when imported chips arrive late. Which concept best explains this disruption?',
      choices: ['An entirely domestic supply chain', 'The elimination of transport costs', 'Interdependence within a global value chain'],
      answer: 2, why: 'Production depends on an earlier stage performed elsewhere. A delay travels through that link.'
    },
    {
      year: 1, group: general, title: 'Mathematics in the Modern World', ref: 'statistics',
      notes: [
        'Compute the mean by adding the observations and dividing by their count. To find the median, order the observations and locate the middle.',
        'Five hypothetical commute times are 10, 12, 13, 15 and 50 minutes. Their sum is 100, so the mean is 20 minutes. The median is 13 minutes.',
        'A very long trip pulls up the mean because its full duration enters the sum. The median identifies the middle commuter. Choose the measure that answers the question being asked.'
      ],
      question: 'Suppose the 50-minute journey rises to 90 minutes. Which result follows?',
      choices: ['The mean rises to 28 and the median stays at 13', 'Both measures rise by 40', 'The median rises to 28 and the mean stays at 20'],
      answer: 0, why: 'The new sum is 140. Dividing by five gives 28, while the third observation remains 13.'
    },
    {
      year: 1, group: general, title: 'Purposive Communication', ref: 'language',
      notes: [
        'Define the audience and the action before choosing a format. Families planning a meeting need a clear place, time and purpose. A research panel may also need evidence and methods.',
        'Place the action readers must take where they can find it. Use familiar terms and explain an abbreviation the first time it appears.',
        'Test a draft by asking a reader what they would do next. If the reader cannot identify the action, revise its wording or placement.'
      ],
      question: 'A class needs families to select an interview time. Which opening best serves that purpose?',
      choices: ['The committee has completed its preparatory deliberations.', 'Please choose a 15-minute interview slot by Friday using the form below.', 'Stakeholders are hereby enjoined to provide coordination.'],
      answer: 1, why: 'The sentence identifies the action, its deadline and the way to complete it.'
    },
    {
      year: 1, group: general, title: 'Art Appreciation', ref: 'art',
      notes: [
        'Formal analysis starts with features you can point to in the artwork, such as color, scale, composition, texture and light.',
        'In a hypothetical mural of a market, a large central vendor in bright clothing may draw attention first. Explain how size, placement and contrast guide the eye.',
        'An interpretation needs evidence. A claim about the artist’s political intention would also need historical context, such as a commission brief or an interview.'
      ],
      question: 'Which statement gives formal evidence for a reading of a market mural?',
      choices: ['Everyone agrees this is the best mural.', 'The artist must have disliked traders.', 'The brightest figure occupies the center, directing attention to the vendor.'],
      answer: 2, why: 'The claim identifies visible features and explains their effect on the viewer.'
    },
    {
      year: 2, group: general, title: 'Science, Technology and Society', ref: 'technology',
      notes: [
        'Technology choices distribute benefits and burdens. A school considering online-only notices should examine who can receive them, in which language and at what cost.',
        'Count both access and outcomes. The number of accounts created tells you less about communication than whether families received and understood a notice in time.',
        'Compare available options against the same goal. Printed notices or text messages may reach families whose phones cannot reliably open large files.'
      ],
      question: 'Which evidence would best reveal an access gap after introducing an online school noticeboard?',
      choices: ['Rates of receiving notices in time, compared across households with different connectivity', 'The total number of icons on the site', 'The launch date of the software'],
      answer: 0, why: 'Disaggregating receipt by connectivity directly examines who the new system reaches.'
    },
    {
      year: 1, group: general, title: 'Ethics', ref: 'ethics',
      notes: [
        'Consequentialist reasoning evaluates what an action is expected to bring about. An argument for fee waivers might emphasize the number of learners who would gain access.',
        'Duty-based reasoning asks which obligations apply. A teacher who keeps a promise because promises bind the person who makes them appeals to a duty.',
        'Virtue ethics asks what qualities a person cultivates through their choices. Two people can favor the same decision while giving different kinds of reasons.'
      ],
      question: 'A class officer says, “I promised to report every expense, so I must record this one too.” What is the stated basis?',
      choices: ['Maximizing total enjoyment', 'Fulfilling an obligation', 'Predicting future donations'],
      answer: 1, why: 'The officer justifies the action by the obligation created by a promise.'
    },
    {
      year: 1, group: professional, title: 'Child and Adolescent Learners and Learning Principles', ref: 'development',
      notes: [
        'Cognitive development changes how learners can reason. A concrete example can support a learner who finds it difficult to reason about an unfamiliar abstraction.',
        'Before asking a class to define a counterfactual, compare two familiar routes and ask what might happen if one bridge closed. Move from the example to the general idea.',
        'Learners of the same age can respond differently. Use several examples and short explanations to find the support an individual learner needs.'
      ],
      question: 'A student struggles with hypothetical reasoning. Which response provides useful evidence about their understanding?',
      choices: ['Assume the student cannot learn the concept this year', 'Ask the student to repeat the definition three times', 'Use a familiar scenario and ask the student to explain the effect of changing one condition'],
      answer: 2, why: 'The explanation reveals how the student reasons when the abstract task has a concrete starting point.'
    },
    {
      year: 1, group: professional, title: 'The Teaching Profession', ref: 'standards',
      notes: [
        'Professional growth begins with a precise question about practice. A teacher might ask whether their discussion prompts give more learners an opportunity to use evidence.',
        'Collect evidence connected to that question, such as an anonymous tally of who contributed and examples of the reasoning students used.',
        'Ask a colleague for specific feedback, change one aspect of the lesson and compare the next set of observations. Record what the change appears to accomplish.'
      ],
      question: 'Which entry best documents professional learning after a teaching observation?',
      choices: ['A description of one change, the learner evidence behind it and what happened next', 'A list of days the teacher attended school', 'A statement that the lesson felt successful'],
      answer: 0, why: 'The entry links reflection to a change in practice and evidence of its effect.'
    },
    {
      year: 2, group: professional, title: 'The Teacher and the Community, School Culture and Organizational Leadership', ref: 'standards',
      notes: [
        'Community partnerships connect classroom questions with local knowledge. Before an oral-history activity, ask participants what they want learners to understand and how they would like their contribution used.',
        'School culture includes expectations that shape whose voices are heard. Rotating facilitation and offering more than one way to contribute can broaden participation.',
        'Make responsibilities clear. Agree who arranges interviews, checks the account for accuracy and returns a copy to the people who contributed.'
      ],
      question: 'Which plan makes community members partners in a local-history lesson?',
      choices: ['Send invitations after all questions and uses are fixed', 'Agree on questions, roles and how accounts will be shared with contributors', 'Count the number of posters displayed'],
      answer: 1, why: 'Joint decisions give contributors a substantive role in shaping and reviewing the activity.'
    },
    {
      year: 2, group: professional, title: 'Foundation of Special and Inclusive Education', ref: 'inclusive',
      notes: [
        'Start with the learning goal and identify barriers in the task. A map printed in faint colors may block access even when a learner understands spatial relationships.',
        'Offer information in more than one usable form. A high-contrast map with patterns and a text description lets learners access the same geographic relationships.',
        'If the goal is to justify a location choice, learners might record an oral answer or submit a written one. Use common criteria for the geographic reasoning.'
      ],
      question: 'Which change preserves the aim of comparing travel routes while addressing a visual barrier?',
      choices: ['Replace the task with copying the lesson title', 'Award full credit for attendance', 'Supply the same route data in an accessible table and assess the comparison'],
      answer: 2, why: 'An accessible representation changes how the learner obtains the evidence while preserving the reasoning goal.'
    },
    {
      year: 2, group: professional, title: 'Facilitating Learner-Centered Teaching', ref: 'alignment',
      notes: [
        'Begin with a task that reveals existing ideas. Ask each learner which of two accounts they trust and have them explain the clues they used.',
        'Design practice around the reasoning learners need. Let pairs inspect authorship, date and purpose, then revise their first judgment.',
        'Give feedback on how learners reached their conclusion. A final independent comparison shows whether they can apply the reasoning to another source.'
      ],
      question: 'Which activity best prepares learners to justify the credibility of a source?',
      choices: ['Evaluate a new account and defend a judgment using its provenance', 'Copy a list of historical dates', 'Watch an unrelated film without a task'],
      answer: 0, why: 'The activity rehearses the evidence-based judgment the learner must later demonstrate.'
    },
    {
      year: 2, group: professional, title: 'Assessment in Learning 1', ref: 'assessment',
      notes: [
        'Formative assessment supplies evidence for the next instructional decision. An exit response can reveal whether learners confuse a source’s date with its subject.',
        'Summative assessment summarizes achievement after a period of learning. A final comparison of two historical sources can provide evidence of performance at the end of a unit.',
        'Consider how the evidence will be used. Even a short quiz can guide reteaching if the teacher identifies the misconception and adjusts the next activity.'
      ],
      question: 'Which use of a map quiz is formative?',
      choices: ['File the final unit grade and close the course', 'Use errors about scale to plan a worked example for the next lesson', 'Publish the class ranking without follow-up'],
      answer: 1, why: 'The teacher uses the results to change instruction while learners can still improve.'
    },
    {
      year: 3, group: professional, title: 'Assessment in Learning 2', ref: 'assessment',
      notes: [
        'A performance task asks learners to apply knowledge through a product or action. For example, a brief can recommend a site for a public market using population and transport evidence.',
        'Identify qualities that count as success before scoring. An analytic rubric can give separate judgments for evidence selection, interpretation and justification.',
        'To make scoring more consistent, teachers can apply the same criteria to a sample brief, discuss differences and clarify unclear descriptors.'
      ],
      question: 'A brief cites three accurate figures but draws a conclusion those figures do not support. Which rubric design best captures this?',
      choices: ['One score for the length of the brief', 'An automatic pass for including three figures', 'Separate scores for evidence accuracy and the reasoning connecting evidence to the claim'],
      answer: 2, why: 'Separate criteria distinguish an accurate source from a justified inference.'
    },
    {
      year: 2, group: professional, title: 'Technology for Teaching and Learning 1', ref: 'technology',
      notes: [
        'Choose a tool after defining what learners need to do. If the goal is comparing changes in land use, learners need access to comparable maps and a way to explain differences.',
        'Plan for classroom conditions. A downloadable image pair or a printed overlay can support the same analysis where an interactive map loads slowly.',
        'Evaluate the tool using learner work. Ask whether learners identified change and backed their interpretation with evidence, then review the effort required to access the task.'
      ],
      question: 'What would best test whether a digital map improved learning?',
      choices: ['Compare the quality of learners’ map-based explanations against the same criteria', 'Count time spent installing the application', 'Count the available animation effects'],
      answer: 0, why: 'An explanation scored against the learning goal provides evidence of learning from the tool.'
    },
    {
      year: 3, group: professional, title: 'The Teacher and the School Curriculum', ref: 'alignment',
      notes: [
        'Translate a curriculum outcome into an observable performance. If learners must evaluate accounts, they should make and justify a judgment about evidence.',
        'Align classroom activities and assessment with that performance. Students can practice comparing two conflicting accounts before independently evaluating a third.',
        'Review the assessment when results seem puzzling. A test made up entirely of name recall provides little evidence about how well students can evaluate an account.'
      ],
      question: 'A lesson outcome asks students to evaluate sources. Which assessment is aligned?',
      choices: ['List four titles in order', 'Compare two narrators and justify which claim has stronger support', 'Count paragraphs in an account'],
      answer: 1, why: 'The learner must evaluate evidence and defend the judgment described by the outcome.'
    },
    {
      year: 3, group: professional, title: 'Building and Enhancing New Literacies Across the Curriculum', ref: 'media',
      notes: [
        'When a site makes a public claim, investigate who published it. Look beyond the site’s own description for independent information about the organization.',
        'Trace a striking statistic to its original dataset or report. Check the population, period and unit before using it to make a classroom argument.',
        'When several posts repeat the same claim, trace their sources. Several copies of one unsupported post still leave the original claim unverified.'
      ],
      question: 'A polished site makes a surprising historical claim. Which first step uses lateral reading?',
      choices: ['Judge its accuracy by the colors and logo', 'Read only its own biography page', 'Leave the site to investigate the publisher through independent sources'],
      answer: 2, why: 'Lateral reading uses sources outside the page to evaluate who is behind it and what evidence supports it.'
    }
  ];
  return topics.map(({ref, ...lesson}) => {
    const [source, url] = sources[ref];
    return {...lesson, source, url};
  });
})();
