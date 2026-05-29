import { Question } from "../types";

export const quizQuestions: Question[] = [
  // --- SECTION 1: IHSAN STORY (1-5) ---
  {
    id: 1,
    textContext: "My name is Ihsan. My school is near my house. I ride a bike to my school. My school has thirty rooms. My favorite room is computer’s room. I often go there during computer lessons.",
    question: "What is the writer’s name?",
    options: ["Ikhsan", "Ihsan", "Ishan", "Ihsnan"],
    answer: "Ihsan",
    isMultipleChoice: false
  },
  {
    id: 2,
    textContext: "My name is Ihsan. My school is near my house. I ride a bike to my school. My school has thirty rooms. My favorite room is computer’s room. I often go there during computer lessons.",
    question: "Where is Ihsan’s school located?",
    options: ["Far from his house", "Beside the market", "Near his house", "Behind his house"],
    answer: "Near his house",
    isMultipleChoice: false
  },
  {
    id: 3,
    textContext: "My name is Ihsan. My school is near my house. I ride a bike to my school. My school has thirty rooms. My favorite room is computer’s room. I often go there during computer lessons.",
    question: "How does Ihsan get to school?",
    options: ["By motorcycle", "By car", "By walking", "By bike"],
    answer: "By bike",
    isMultipleChoice: false
  },
  {
    id: 4,
    textContext: "My name is Ihsan. My school is near my house. I ride a bike to my school. My school has thirty rooms. My favorite room is computer’s room. I often go there during computer lessons.",
    question: "How many rooms does Ihsan’s school have?",
    options: ["Thirteen rooms", "Thirty rooms", "Three rooms", "Thirty-three rooms"],
    answer: "Thirty rooms",
    isMultipleChoice: false
  },
  {
    id: 5,
    textContext: "My name is Ihsan. My school is near my house. I ride a bike to my school. My school has thirty rooms. My favorite room is computer’s room. I often go there during computer lessons.",
    question: "What is Ihsan’s favorite room?",
    options: ["Library", "Teacher's office", "Computer’s room", "Classroom"],
    answer: "Computer’s room",
    isMultipleChoice: false
  },

  // --- SECTION 2: DANIEL STORY (6-8) ---
  {
    id: 6,
    textContext: "My name is Daniel. I am a third grade student. This is my school. My school is far from my house. I go to school by bike. There are many rooms in my school. My favorite room is the classroom.",
    question: "What grade is Daniel in?",
    options: ["First grade", "Second grade", "Third grade", "Fourth grade"],
    answer: "Third grade",
    isMultipleChoice: false
  },
  {
    id: 7,
    textContext: "My name is Daniel. I am a third grade student. This is my school. My school is far from my house. I go to school by bike. There are many rooms in my school. My favorite room is the classroom.",
    question: "How does Daniel go to school?",
    options: ["By bus", "By car", "By bike", "On foot"],
    answer: "By bike",
    isMultipleChoice: false
  },
  {
    id: 8,
    textContext: "My name is Daniel. I am a third grade student. This is my school. My school is far from my house. I go to school by bike. There are many rooms in my school. My favorite room is the classroom.",
    question: "What is Daniel’s favorite room in the school?",
    options: ["Library", "Playground", "Classroom", "Gym"],
    answer: "Classroom",
    isMultipleChoice: false
  },

  // --- SECTION 3: CANTEEN AND LAB MULTIPLE ANSWER (9-10) ---
  {
    id: 9,
    question: "Here are things in the canteen …. (choose more than one correct answer)",
    options: ["stall", "table", "toilet", "mirror"],
    answer: ["stall", "table"],
    isMultipleChoice: true
  },
  {
    id: 10,
    question: "Here are things in the laboratory …. (choose more than one correct answer)",
    options: ["flask", "microscope", "bed", "guitar"],
    answer: ["flask", "microscope"],
    isMultipleChoice: true
  },

  // --- SECTION 4: GENERAL ROOMS & PURPOSES VOCAB (11-20) ---
  {
    id: 11,
    question: "Where do we read and borrow books in the school?",
    options: ["Canteen", "Toilet", "Library", "Principal's Office"],
    answer: "Library",
    isMultipleChoice: false
  },
  {
    id: 12,
    question: "Siswa-siswa membeli makanan dan minuman di saat istirahat di...",
    options: ["Computer room", "Canteen", "Principal's Office", "Laboratory"],
    answer: "Canteen",
    isMultipleChoice: false
  },
  {
    id: 13,
    question: "Teacher teaches students in the...",
    options: ["Classroom", "Toilet", "Library", "Laboratory"],
    answer: "Classroom",
    isMultipleChoice: false
  },
  {
    id: 14,
    question: "Where do we have computer lessons using computers?",
    options: ["Library", "Canteen", "Computer Room", "Toilet"],
    answer: "Computer Room",
    isMultipleChoice: false
  },
  {
    id: 15,
    question: "Where does the Principal (Kepala Sekolah) usually work?",
    options: ["Classroom", "Principal's Office", "Canteen", "Library"],
    answer: "Principal's Office",
    isMultipleChoice: false
  },
  {
    id: 16,
    question: "Where can we do science experiments using a microscope or flask?",
    options: ["Toilet", "Canteen", "Laboratory", "Library"],
    answer: "Laboratory",
    isMultipleChoice: false
  },
  {
    id: 17,
    question: "We can wash our hands or do our business in the...",
    options: ["Canteen", "Toilet", "Library", "Classroom"],
    answer: "Toilet",
    isMultipleChoice: false
  },
  {
    id: 18,
    question: "Who leads the school and works in the Principal's Office?",
    options: ["Librarian", "Principal", "Teacher", "Seller"],
    answer: "Principal",
    isMultipleChoice: false
  },
  {
    id: 19,
    question: "The person who helps you find books in the library is a...",
    options: ["Teacher", "Seller", "Student", "Librarian"],
    answer: "Librarian",
    isMultipleChoice: false
  },
  {
    id: 20,
    question: "People who sell foods and drinks in the school canteen are...",
    options: ["Canteen Staff / Seller", "Teachers", "Librarians", "Students"],
    answer: "Canteen Staff / Seller",
    isMultipleChoice: false
  },

  // --- SECTION 5: SCHOOL ACTIVITIES & RELATION (21-30) ---
  {
    id: 21,
    question: "Where do you buy noodles during break time?",
    options: ["In the database", "In the library", "In the canteen", "In the toilet"],
    answer: "In the canteen",
    isMultipleChoice: false
  },
  {
    id: 22,
    question: "Where do you read story books or study quietly?",
    options: ["In the canteen", "In the library", "In the laboratory", "In the toilet"],
    answer: "In the library",
    isMultipleChoice: false
  },
  {
    id: 23,
    question: "Where do you use a microscope for science class?",
    options: ["In the laboratory", "In the classroom", "In the computer room", "In the canteen"],
    answer: "In the laboratory",
    isMultipleChoice: false
  },
  {
    id: 24,
    question: "Where do you have computer lessons with computer screens?",
    options: ["In the computer room", "In the Principal's office", "In the library", "In the classroom"],
    answer: "In the computer room",
    isMultipleChoice: false
  },
  {
    id: 25,
    question: "Translate this sentence: 'The library is next to the classroom.'",
    options: [
      "Perpustakaan ada di depan kelas.",
      "Perpustakaan ada di sebelah kelas.",
      "Perpustakaan ada di antara kelas.",
      "Perpustakaan ada di belakang kelas."
    ],
    answer: "Perpustakaan ada di sebelah kelas.",
    isMultipleChoice: false
  },
  {
    id: 26,
    question: "Translate this sentence: 'The canteen is behind the laboratory.'",
    options: [
      "Kantin ada di sebelah laboratorium.",
      "Kantin ada di depan laboratorium.",
      "Kantin ada di belakang laboratorium.",
      "Kantin ada di antara laboratorium."
    ],
    answer: "Kantin ada di belakang laboratorium.",
    isMultipleChoice: false
  },
  {
    id: 27,
    question: "If a room is 'next to' another room, what does it mean?",
    options: ["Di belakang", "Di depan", "Di sebelah", "Di antara"],
    answer: "Di sebelah",
    isMultipleChoice: false
  },
  {
    id: 28,
    question: "If the computer room is 'between' the library and the classroom, what does 'between' mean?",
    options: ["Di antara", "Di sebelah", "Di depan", "Di belakang"],
    answer: "Di antara",
    isMultipleChoice: false
  },
  {
    id: 29,
    question: "If a student stands 'in front of' the blackboard, what is 'in front of'?",
    options: ["Di sebelah", "Di depan", "Di belakang", "Di antara"],
    answer: "Di depan",
    isMultipleChoice: false
  },
  {
    id: 30,
    question: "If the parking lot is 'behind' the school gate, what does 'behind' mean?",
    options: ["Di depan", "Di antara", "Di sebelah", "Di belakang"],
    answer: "Di belakang",
    isMultipleChoice: false
  },

  // --- SECTION 6: KNOWLEDGE RE-INFORCEMENT (31-45) ---
  {
    id: 31,
    question: "Which of the following people studies at school?",
    options: ["Student", "Seller", "Librarian", "Principal"],
    answer: "Student",
    isMultipleChoice: false
  },
  {
    id: 32,
    question: "Who is in charge of teaching in the class?",
    options: ["Student", "Seller", "Teacher", "Principal"],
    answer: "Teacher",
    isMultipleChoice: false
  },
  {
    id: 33,
    question: "What things do you find inside a classroom regularly?",
    options: ["Chakras and flags", "Microscopes and test tubes", "Whiteboard, desks, and chairs", "Ovens and refrigerators"],
    answer: "Whiteboard, desks, and chairs",
    isMultipleChoice: false
  },
  {
    id: 34,
    question: "Complete the sentence: 'We wash our hands in the...'",
    options: ["Canteen", "Library", "Toilet", "Computer room"],
    answer: "Toilet",
    isMultipleChoice: false
  },
  {
    id: 35,
    question: "In the context of the school, 'Principal' means...",
    options: ["Guru", "Kepala Sekolah", "Pustakawan", "Penjual Kantin"],
    answer: "Kepala Sekolah",
    isMultipleChoice: false
  },
  {
    id: 36,
    question: "Which word means 'pustakawan' in English?",
    options: ["Teacher", "Student", "Librarian", "Principal"],
    answer: "Librarian",
    isMultipleChoice: false
  },
  {
    id: 37,
    question: "When we want to search for English story books, we should go to the...",
    options: ["Toilet", "Library", "Computer Room", "Principal's Office"],
    answer: "Library",
    isMultipleChoice: false
  },
  {
    id: 38,
    question: "Complete the preposition: 'The student sits _______ the desk.' (di belakang meja)",
    options: ["behind", "between", "next to", "in front of"],
    answer: "behind",
    isMultipleChoice: false
  },
  {
    id: 39,
    question: "Complete the preposition: 'The blackboard is _______ the class.' (di depan kelas)",
    options: ["between", "in front of", "next to", "behind"],
    answer: "in front of",
    isMultipleChoice: false
  },
  {
    id: 40,
    question: "If room A is to the left of room B, we say room A is _____ room B.",
    options: ["between", "behind", "next to", "in front of"],
    answer: "next to",
    isMultipleChoice: false
  },
  {
    id: 41,
    question: "Where do students buy snacks or get fresh juice?",
    options: ["Toilet", "Canteen", "Principal's office", "Computer room"],
    answer: "Canteen",
    isMultipleChoice: false
  },
  {
    id: 42,
    question: "The teacher operates a computer in the computer room. Computer room means...",
    options: ["Ruang Guru", "Ruang Komputer", "Laboratorium", "Perpustakaan"],
    answer: "Ruang Komputer",
    isMultipleChoice: false
  },
  {
    id: 43,
    question: "Who is 'Daniel' based on Daniel's story?",
    options: ["A teacher", "A librarian", "A third grade student", "A canteen staff"],
    answer: "A third grade student",
    isMultipleChoice: false
  },
  {
    id: 44,
    question: "How does Daniel get to school?",
    options: ["He rides a motorcycle", "He walks", "He rides a bike", "He takes a school bus"],
    answer: "He rides a bike",
    isMultipleChoice: false
  },
  {
    id: 45,
    question: "What is Daniel's favorite room in his school?",
    options: ["The classroom", "The laboratory", "The toilet", "The canteen"],
    answer: "The classroom",
    isMultipleChoice: false
  }
];
