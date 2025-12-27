// Quiz data extracted from QuizApp25.docx
export interface Question {
  id: number;
  question: string;
  options: {
    a: string;
    b: string;
    c: string;
    d: string;
  };
  correctAnswer: 'a' | 'b' | 'c' | 'd';
}

export const questions: Question[] = [
  {
    id: 3,
    question: "Foot patrol is the original method of patrol and in some instances the best method. The advantage(s) of foot patrol are:",
    options: {
      a: "Inspire more public confidence",
      b: "Familiarity with conditions and activities in his post",
      c: "Closer inspection in a limited area",
      d: "All of the above"
    },
    correctAnswer: 'd'
  },
  {
    id: 4,
    question: "A conversation between police officer and anyone other than a suspect who may provide information on a case under investigation:",
    options: {
      a: "Interrogation",
      b: "Interview",
      c: "Statement",
      d: "Background investigation"
    },
    correctAnswer: 'b'
  },
  {
    id: 5,
    question: "Is a legal term used to indicate that a criminal has been caught in the act of committing a crime.",
    options: {
      a: "Probable cause",
      b: "Proof beyond reasonable doubt",
      c: "In flagrante delicto",
      d: "Direct evidence"
    },
    correctAnswer: 'c'
  },
  {
    id: 6,
    question: "A wrongdoer who does an act which he ought not to do is guilty of crime of:",
    options: {
      a: "omission",
      b: "commission",
      c: "voluntary commission",
      d: "light felony"
    },
    correctAnswer: 'b'
  },
  {
    id: 7,
    question: "An advancement from one position to another with the corresponding increase in duties and responsibilities as authorized by law and usually with a corresponding increase in salary:",
    options: {
      a: "advertising",
      b: "recruitment",
      c: "promotion",
      d: "none of the above"
    },
    correctAnswer: 'c'
  },
  {
    id: 8,
    question: '"In another place, elsewhere", a defense in criminal procedure by which the accused endeavors to prove that when the alleged crime was committed he was present in a different place:',
    options: {
      a: "valid",
      b: "immunity",
      c: "alibi",
      d: "defense"
    },
    correctAnswer: 'c'
  },
  {
    id: 9,
    question: "When the offender has performed all the acts of execution and the felony is actually accomplished, the crime is:",
    options: {
      a: "consummated",
      b: "completed",
      c: "justified",
      d: "aggravated"
    },
    correctAnswer: 'a'
  },
  {
    id: 10,
    question: "An accusation in writing charging a person with a crime subscribed with the prosecutor (fiscal) and filed with the court is:",
    options: {
      a: "complaint",
      b: "subpoena",
      c: "information",
      d: "declaration"
    },
    correctAnswer: 'c'
  },
  {
    id: 11,
    question: "The omission or refusal without valid reason to perform an act or duty, which is the officer's legal duty or obligation to perform is:",
    options: {
      a: "misconduct",
      b: "disloyalty",
      c: "moonlighting",
      d: "neglect of duty"
    },
    correctAnswer: 'd'
  },
  {
    id: 12,
    question: "The concealment or distortion of truth in a matter of fact relevant to one's office or connected with the performance of his duties is:",
    options: {
      a: "disloyalty",
      b: "abuse of confidence",
      c: "backsliding",
      d: "dishonesty"
    },
    correctAnswer: 'd'
  },
  {
    id: 13,
    question: "A movement from one position to another of equal rank, level, or salary without break in the service:",
    options: {
      a: "promotion",
      b: "demotion",
      c: "transfer",
      d: "detail"
    },
    correctAnswer: 'c'
  },
  {
    id: 14,
    question: "A person having supervisory responsibilities, either temporarily or permanently, over officers of lower ranks:",
    options: {
      a: "ranking officer",
      b: "commanding officer",
      c: "superior officer",
      d: "station commander"
    },
    correctAnswer: 'c'
  },
  {
    id: 15,
    question: "Members of police force engaged in other unauthorized activities or profession like being security guard, bouncer, confidential agent and other occupations of similar nature are examples of:",
    options: {
      a: "sidelines",
      b: "secondary occupations",
      c: "moonlighting",
      d: "malingering"
    },
    correctAnswer: 'c'
  },
  {
    id: 16,
    question: "A member of police force who uses his position directly or indirectly for his personal benefits or gain shall be held answerable for:",
    options: {
      a: "corrupt practices",
      b: "untruthfulness",
      c: "partisan business activity",
      d: "none of the above"
    },
    correctAnswer: 'a'
  },
  {
    id: 17,
    question: "Crime prevention is the responsibility of:",
    options: {
      a: "the entire police organization",
      b: "criminal courts and corrections",
      c: "every segment of the populace",
      d: "none of the above"
    },
    correctAnswer: 'c'
  },
  {
    id: 18,
    question: "The characteristic conforms to the cardinal virtues in the service, coupled with dedication and perseverance:",
    options: {
      a: "confidence",
      b: "sensitivity",
      c: "discipline",
      d: "none of the above"
    },
    correctAnswer: 'c'
  },
  {
    id: 19,
    question: "A police officer must arrive at the scene of the crime as quickly as possible because:",
    options: {
      a: "it is the source of the most productive evidence",
      b: "the suspects may still be present area",
      c: "some evidence may deteriorate or may be tampered with",
      d: "all of the above"
    },
    correctAnswer: 'd'
  },
  {
    id: 20,
    question: "As a rule, in case of doubt, the salute will be:",
    options: {
      a: "rendered",
      b: "not to be rendered",
      c: "forego the salute until proper identification is made",
      d: "none of the above"
    },
    correctAnswer: 'a'
  },
  {
    id: 21,
    question: "A search warrant is an order of the court to seize/search:",
    options: {
      a: "any personal property",
      b: "any chattel or thing",
      c: "any personal property which is subject matter of the crime",
      d: "all of the above"
    },
    correctAnswer: 'c'
  },
  {
    id: 22,
    question: "The right of the accused to speedy trial is a:",
    options: {
      a: "statutory right",
      b: "constitutional right",
      c: "both statutory and constitutional right",
      d: "none of the above"
    },
    correctAnswer: 'c'
  },
  {
    id: 23,
    question: "Proof beyond reasonable doubt means:",
    options: {
      a: "that degree of proof in criminal cases which will exclude all doubts that the accused is guilty",
      b: "preponderance of evidence",
      c: "that degree of proof which produces conviction in an unprejudiced mind",
      d: "all of the above"
    },
    correctAnswer: 'c'
  },
  {
    id: 24,
    question: "A surveillance when it is covert operation can be adopted for:",
    options: {
      a: "criminal investigation",
      b: "intelligence operation",
      c: "public information",
      d: "detective operation"
    },
    correctAnswer: 'b'
  },
  {
    id: 25,
    question: "In criminal investigation, the subject of interrogation is usually:",
    options: {
      a: "civilian",
      b: "witness",
      c: "accused",
      d: "criminal"
    },
    correctAnswer: 'c'
  },
  {
    id: 26,
    question: "In the custodial investigation, the investigator informs the suspect of his:",
    options: {
      a: "violation",
      b: "complaint",
      c: "offense",
      d: "constitutional rights"
    },
    correctAnswer: 'd'
  },
  {
    id: 27,
    question: "Which of the following is not one of the factors controlling the handling of physical evidence:",
    options: {
      a: "protection",
      b: "collection",
      c: "mutilation",
      d: "preservation"
    },
    correctAnswer: 'c'
  },
  {
    id: 28,
    question: "One of the following is not a step or stage in the intelligence cycle:",
    options: {
      a: "planning",
      b: "collection",
      c: "processing",
      d: "analysis"
    },
    correctAnswer: 'd'
  },
  {
    id: 29,
    question: "During custodial investigation, the suspect has the right:",
    options: {
      a: "to remain silent",
      b: "not to give answer which may incriminate the subject",
      c: "to be provided with counsel of his own choice",
      d: "all of the above"
    },
    correctAnswer: 'd'
  },
  {
    id: 30,
    question: "Elements of robbery which differentiates it from theft is/are:",
    options: {
      a: "There must be property which belongs to another",
      b: "The property is taken with the use of force or intimidation",
      c: "with intent to gain",
      d: "all of the above"
    },
    correctAnswer: 'b'
  },
  {
    id: 31,
    question: "Knowledge which the investigator gather from other persons is known as:",
    options: {
      a: "hearsay",
      b: "information",
      c: "instrumentation",
      d: "interview"
    },
    correctAnswer: 'a'
  },
  {
    id: 32,
    question: "Which of the following is not principals of the crime:",
    options: {
      a: "principal by participation",
      b: "principal by imagination",
      c: "principal by inducement",
      d: "none of the above"
    },
    correctAnswer: 'b'
  },
  {
    id: 33,
    question: "Crimes where all the elements necessary for its execution and accomplishment may be considered/classified as:",
    options: {
      a: "consummated",
      b: "frustrated",
      c: "attempted",
      d: "acquitted"
    },
    correctAnswer: 'a'
  },
  {
    id: 34,
    question: "Evidence based on actual and personal knowledge is:",
    options: {
      a: "circumstantial evidence",
      b: "prima facie evidence",
      c: "secondary evidence",
      d: "direct evidence"
    },
    correctAnswer: 'd'
  },
  {
    id: 35,
    question: "A judgment or opinion formed without due examination of the facts, or derived from a preconceived opinion:",
    options: {
      a: "challenge",
      b: "prejudice",
      c: "objection",
      d: "none of the above"
    },
    correctAnswer: 'b'
  },
  {
    id: 36,
    question: "Under the Bill of Rights, any person under investigation for the commission of an offense shall have the right to remain silent:",
    options: {
      a: "the statement is correct",
      b: "the statement is not correct",
      c: "the statement is incomplete",
      d: "none of the above"
    },
    correctAnswer: 'a'
  },
  {
    id: 37,
    question: "A body of civil officers, organized pursuant to Executive Order 513, to maintain peace and order, enforce port rules regulations and protect life and property in the ports:",
    options: {
      a: "PCG",
      b: "PNP-Maritime Police",
      c: "PPA Port police",
      d: "Customs police"
    },
    correctAnswer: 'c'
  },
  {
    id: 38,
    question: "The officer or person who conducts the preliminary investigation to determine the existence of a probable cause and who files the information in court:",
    options: {
      a: "Investigator",
      b: "Apprehending officer",
      c: "Prosecutor",
      d: "Station Commander"
    },
    correctAnswer: 'c'
  },
  {
    id: 39,
    question: "A basic social institution that our State should strengthen according to the Constitution under the Declaration of Principles:",
    options: {
      a: "Barangay",
      b: "Purok",
      c: "Family",
      d: "None of the above"
    },
    correctAnswer: 'c'
  },
  {
    id: 40,
    question: "What is the form of our government:",
    options: {
      a: "presidential",
      b: "confederate",
      c: "socialistic",
      d: "none of the above"
    },
    correctAnswer: 'a'
  },
  {
    id: 41,
    question: "The right to bail is enjoyed:",
    options: {
      a: "before conviction",
      b: "after conviction",
      c: "during imprisonment",
      d: "none of the above"
    },
    correctAnswer: 'a'
  },
  {
    id: 42,
    question: "The most important police functions is:",
    options: {
      a: "investigation",
      b: "patrol",
      c: "training",
      d: "intelligence"
    },
    correctAnswer: 'b'
  },
  {
    id: 43,
    question: "It refers simply to the number of subordinates, regardless of rank, who directly report to one person:",
    options: {
      a: "unity of command",
      b: "chain of command",
      c: "span of control",
      d: "none of the above"
    },
    correctAnswer: 'c'
  },
  {
    id: 44,
    question: "Only one person should be in charge of any particular situation or activity and no person should report to more than one person:",
    options: {
      a: "unity of command",
      b: "span of control",
      c: "supervisor de facto",
      d: "none of the above"
    },
    correctAnswer: 'a'
  },
  {
    id: 45,
    question: "The management function of encouraging people to work to their capabilities towards a predetermined goal is:",
    options: {
      a: "self-fulfillment",
      b: "motivation",
      c: "strong hand",
      d: "paternalism"
    },
    correctAnswer: 'b'
  },
  {
    id: 46,
    question: "The fundamental law of our land, the Republic of the Philippines, is:",
    options: {
      a: "The Revised Penal Code",
      b: "The Bill of Rights",
      c: "The Philippine Constitution",
      d: "None of the above"
    },
    correctAnswer: 'c'
  },
  {
    id: 47,
    question: "A police organization in democratic society is efficient only when it has the goodwill and support of the:",
    options: {
      a: "government",
      b: "United Nations",
      c: "people",
      d: "Civic leaders"
    },
    correctAnswer: 'c'
  },
  {
    id: 48,
    question: "Regardless of the gravity of the crime which the defendant is alleged to have committed, he is entitled to some rights. One of these rights is:",
    options: {
      a: "to be presumed innocent until the contrary is proven",
      b: "to inform the prosecutor of the nature or cause of the accusation",
      c: "to be allowed to testify against himself",
      d: "all of the above"
    },
    correctAnswer: 'a'
  },
  {
    id: 49,
    question: "One of the following is not a capital offense under our present law:",
    options: {
      a: "robbery",
      b: "rape with homicide",
      c: "murder",
      d: "rebellion with homicide and kidnapping"
    },
    correctAnswer: 'a'
  },
  {
    id: 50,
    question: "Evidence is positive when the witness affirms:",
    options: {
      a: "a fact did not always occur",
      b: "a fact did then and there occur",
      c: "a fact did or did not occur",
      d: "a fact does always occur"
    },
    correctAnswer: 'b'
  },
  {
    id: 51,
    question: "The primary reason for conducting search in the crime scene area is to:",
    options: {
      a: "determine the criminal's method of operations",
      b: "uncover hidden fingerprints",
      c: "ascertain the reason for the crime",
      d: "obtain physical evidence"
    },
    correctAnswer: 'd'
  },
  {
    id: 52,
    question: "The main objective of an investigator is:",
    options: {
      a: "to see that the suspect is convicted",
      b: "to guarantee that the alleged victim is vindicated",
      c: "to see that the suspect get the full weight of the law",
      d: "to know the fact of a given case"
    },
    correctAnswer: 'd'
  }
];
