// ALL THE WORDS ON THE WEBSITE AND THE RESUME LIVE HERE.
// Change the text between the "quote marks", save, then refresh the page.
// Keep the commas and brackets where they are.

const CONTENT = {
  name: "Asees Kaur",
  degree: "Actuarial Studies and Commerce, UNSW Sydney",
  lookingFor: "Finishing at UNSW Sydney in 2029, and looking for internships in data analytics.",
  website: "https://kaurasees.github.io/",
  linkedin: "https://www.linkedin.com/in/asees-kaur-899bab37b/",

  about: {
    greeting: "Hi, I’m",
    paragraphs: [
      "I’m an overly cautious person. I like to know the odds before I do anything, so it’s convenient that there’s a whole degree for that.",
      "I study Actuarial Studies and Commerce at UNSW, and I tutor English and maths on the side. Tutoring has taught me that being right isn’t much use if nobody understands you. I want to bring that to data: work out what the numbers are saying, then explain it in plain words."
    ],
    movies: {
      label: "Get to know me",
      heading: "My top 4 favourite movies",
      text: "I love movies, and I’m always up for a recommendation.",
      credit: "Film images belong to their respective studios."
    },
    // Each film's picture goes in images/films/ under the name in "picture", for example knives-out.jpg
    films: [
      { title: "Knives Out", picture: "knives-out" },
      { title: "Little Women", picture: "little-women" },
      { title: "Superman", picture: "superman" },
      { title: "The Great Gatsby", picture: "the-great-gatsby" }
    ]
  },

  // PROJECTS
  // While this list is empty, the page says "Under construction".
  // To add your first project, copy the example between the brackets,
  // remove the // at the start of each line, and change the words.
  // Separate two projects with a comma.
  projects: [
    // {
    //   when: "2027",
    //   title: "Project name",
    //   place: "Made with R and SQL",
    //   points: ["What question it answers", "What you found"],
    //   link: "https://github.com/your-name/your-project"
    // }
  ],

  education: [
    {
      when: "2026 to 2029",
      title: "Actuarial Studies and Commerce",
      place: "University of New South Wales",
      where: "Sydney NSW",
      points: [
        "Double degree, going into second year in 2027"
      ]
    },
    {
      when: "2025",
      title: "Higher School Certificate",
      place: "Sydney NSW",
      points: [
        "Dux of Year 12",
        "HSC Distinguished Achiever",
        "ATAR 96.45"
      ]
    }
  ],

  // Each role: dates, role, organisation, location, then 2 to 4 points
  experience: [
    {
      when: "2026 to now",
      title: "Academic tutor and mentor",
      place: "Art of Smart",
      where: "Sydney NSW",
      points: [
        "Tailor lesson plans to the specific needs of each student",
        "Keep in regular contact with students and adapt my teaching to how each one learns",
        "Build strong relationships so students feel supported throughout their schooling"
      ]
    },
    {
      when: "2024 to now",
      title: "Private tutor",
      place: "Self-employed",
      where: "Sydney NSW",
      points: [
        "Tutor and mentor high school students in English and mathematics",
        "Design targeted lessons that strengthen subject knowledge, exam technique and academic performance",
        "Explain complex concepts simply and clearly, building students’ confidence and motivation"
      ]
    },
    {
      when: "2026 to now",
      title: "Administrative assistant",
      place: "RAV Constructions Pty Ltd",
      where: "Sydney NSW",
      points: [
        "Support day-to-day administration by organising documents, filing and managing records",
        "Respond to client enquiries and direct customers to the right services and staff",
        "Help with data entry and administrative reporting, keeping information accurate"
      ]
    },
    {
      when: "2023",
      title: "Pharmacy retail assistant",
      place: "TerryWhite Chemmart",
      where: "Stanhope Gardens, Sydney NSW",
      points: [
        "Built strong customer service and interpersonal skills by serving customers regularly",
        "Worked with pharmacy staff to keep the store efficient and welcoming",
        "Restocked and organised products and kept shelves clean and well presented",
        "Helped pharmacists and staff with daily retail operations, appointments and general admin"
      ]
    }
  ],

  volunteering: [
    {
      when: "November 2026 to now",
      title: "Events Director",
      place: "No-code Society",
      where: "UNSW, Sydney NSW",
      points: [
        "Lead and support the events subcommittee alongside a co-director",
        "Plan and run workshops, industry sessions and networking events with speakers and sponsors",
        "Represented the society at its AI Engineer Sydney booth, meeting engineers and teams who build AI tools"
      ]
    },
    {
      when: "October 2024",
      title: "Overseas student volunteer",
      place: "Volunteer trip",
      where: "Solomon Islands",
      points: [
        "Joined an 11-day mission trip, contributing to community development and educational projects",
        "Supported students through teaching, sports and engagement activities",
        "Installed flyscreens in dormitories, helped with classroom construction, and painted and gardened",
        "Built strong cross-cultural connections with students, staff and the community"
      ]
    },
    {
      when: "August 2024",
      title: "Youth representative at Parliament House",
      place: "Together for Humanity",
      where: "Canberra ACT",
      points: [
        "Shared youth perspectives with the Governor-General and Education Ministers, with the aim of “growing belonging in a disconnected world”",
        "Presented on the impact of toxic masculinity and media-driven gender stereotypes within schools",
        "Worked with peers from across Australia to promote inclusion and cultural understanding"
      ]
    }
  ],

  skills: {
    technical: ["R", "Excel", "LaTeX", "Word", "PowerPoint", "Canva"],
    people: ["Customer service", "Interpersonal skills", "Teamwork and leadership", "Organisation and time management", "Report writing", "Presentations"],
    languages: ["English", "Punjabi"],
    // Add more like this: ["Working with Children Check", "Name of certificate, 2027"]
    certifications: ["Working with Children Check"]
  },

  // The skills list on the resume. If you add a skill above, add it here too
  resumeSkills: [
    "Fluent English and Punjabi",
    "Customer service and interpersonal skills",
    "Organisation and time management skills",
    "Teamwork and leadership skills",
    "Technical skills: Excel, Word, PowerPoint, Canva, video editing",
    "Analytical skills: report writing, presentations",
    "Programming skills: R, LaTeX",
    "Certification: Working with Children Check"
  ]
};
