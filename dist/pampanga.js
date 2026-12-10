const pampanga = (() => {
  const geography = {
    year: 2,
    group: 'Geography · SSE 313C',
    source: 'PSU · SSE 313C Urban Geography, Lesson 1, p. 1',
    url: 'https://ap.wps.com/cms/docs/d/cbRaqnAtTkdM5JN5?sa=S3&st=0'
  };
  return [
    {
      year: 1,
      group: 'World History 1',
      title: 'Reading the Indo-European language table',
      source: 'PSU · World History 1, Lesson 3, Part C, p. 1',
      url: 'https://ap.wps.com/cms/docs/d/cbRaqtcpEJvF4qKo?sa=S3&st=0',
      notes: [
        'Read the table at two levels. Indo-European is the larger family. Its branches include Hellenic, Italic and Indo-Iranian, each with its own historical development.',
        'Latin belongs to the Italic branch. Spanish and French descend from Latin. Greek belongs to the Hellenic branch, while Sanskrit and Persian belong to different groups within Indo-Iranian.',
        'Shared vocabulary can result from borrowing as well as inheritance. Historical linguists examine systematic relationships across many words and grammatical forms when they investigate common ancestry.'
      ],
      question: 'A learner groups Latin, Spanish and Greek together because all three are Indo-European. What refinement does the handout’s table support?',
      choices: ['Place Greek and Spanish under Hellenic', 'Place all three under Indo-Iranian', 'Group Latin and Spanish under Italic and Greek under Hellenic'],
      answer: 2,
      why: 'The family includes all three. At the branch level, Spanish descends from Latin, while Greek belongs to Hellenic.'
    },
    {
      ...geography, title: 'Housing geography · Tenure and availability',
      notes: [
        'A housing survey can record tenure, physical condition and availability separately. Tenure describes the arrangement under which residents occupy their home, such as renting or ownership.',
        'Suppose a barangay has ten vacant rental units. That count says little about which households can occupy them until you examine rent, unit size and the households seeking a home.',
        'Compare equivalent measures across places. A count of renters in a large barangay may be higher even when a smaller share of its households rent.'
      ],
      question: 'Barangay A has 120 renting households out of 300. Barangay B has 180 out of 600. Where is renting more common as a share of households?',
      choices: ['Barangay A', 'Barangay B', 'The shares are equal'],
      answer: 0,
      why: 'The renting shares are 40% in A and 30% in B. Dividing by all households in each barangay makes a comparison possible.'
    },
    {
      ...geography, title: 'Welfare geography · Mapping access to services',
      notes: [
        'Welfare geography asks where public services are available and how access varies across residents. Two barangays can each have a clinic and offer different levels of service.',
        'Look at clinic hours, travel time and the number of residents served. A nearby clinic open only during working hours can be difficult for some residents to use.',
        'A citywide average can conceal gaps. Compare neighborhoods and identify the people who experience unusually long trips or limited service hours.'
      ],
      question: 'A city wants to extend clinic hours where access is poorest for shift workers. Which evidence best identifies the priority area?',
      choices: ['The number of streets in each barangay', 'Clinic hours and travel times matched to residents’ work schedules', 'The total number of city hospitals built since 1980'],
      answer: 1,
      why: 'The matched data show which residents can realistically reach an open clinic outside their working hours.'
    },
    {
      ...geography, title: 'Transport geography · Mobility and accessibility',
      notes: [
        'Mobility concerns movement, such as the number, length or speed of trips. Accessibility concerns the opportunities a person can reach within a given time or budget.',
        'Moving a market closer to a settlement could shorten trips while improving access. Faster travel on a distant road may have little effect on residents who cannot reach that road.',
        'For a classroom comparison, set the same travel-time budget for each starting point and count the schools, jobs or markets that can be reached using the available transport.'
      ],
      question: 'Which indicator best measures access to secondary schools from a neighborhood?',
      choices: ['Total kilometers traveled by all buses', 'Maximum speed recorded on a highway', 'Number of schools reachable in 30 minutes by available routes'],
      answer: 2,
      why: 'This measure connects a starting point, a time budget, a transport network and the destinations residents need.'
    },
    {
      ...geography, title: 'Social geography · Tracking neighborhood change',
      notes: [
        'Social geographers study how different groups share urban space. Residential segregation describes spatial separation between groups, while gentrification involves neighborhood reinvestment accompanied by changes in the social or economic makeup of an area.',
        'A renovated street is one observation. To examine gentrification, compare rents, household incomes, business turnover and residents’ accounts over time.',
        'A resident who moves may give several reasons. Interviews can clarify whether rising costs contributed, while repeated housing surveys show how widespread the pattern is.'
      ],
      question: 'A student sees new cafés and claims that rising rents displaced long-term residents. What would strengthen the claim?',
      choices: ['Rent histories together with accounts from households that moved', 'A photograph of one café on opening day', 'A map of the city boundary alone'],
      answer: 0,
      why: 'The rent records establish the cost trend. Former residents’ accounts help test whether that trend influenced their decision to leave.'
    },
    {
      ...geography, title: 'Quantitative geography · Testing a service model',
      notes: [
        'A geographic model simplifies a place so a researcher can investigate a question. A school-access model might estimate journey times from neighborhood centers to a campus.',
        'Its conclusions depend on choices about routes, vehicle speeds and waiting times. A straight-line estimate can miss the time required to reach a bridge or transfer between routes.',
        'Check a model against observations outside the data used to build it. Compare predicted and measured journeys, then investigate where errors cluster.'
      ],
      question: 'A model predicts ten-minute school trips but field observations show longer journeys in riverfront barangays. Which revision most directly tests a geographic explanation?',
      choices: ['Increase every predicted trip by the same amount immediately', 'Include actual crossings and walking routes, then compare with newly observed trips', 'Exclude riverfront barangays from future maps'],
      answer: 1,
      why: 'Adding the crossing network tests a specific spatial explanation. Fresh observations show whether the revised model better represents travel.'
    }
  ];
})();
