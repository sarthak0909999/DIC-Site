/* language: JavaScript, file: js/content.js, target: browser
 * Single source of truth for every editable string, link and image slot.
 * Content supplied by Delhi Institute of Chemistry. Remaining bracketed tokens are
 * genuine gaps (faculty/facility imagery, social links, optional caption details) awaiting client assets.
 */
window.SITE_CONTENT = {
  meta: {
    title: "Delhi Institute of Chemistry — JEE & NEET, Classes 9–12, Gurugram",
    description:
      "Concept-focused coaching in Chemistry, Physics, Mathematics and Biology for Classes 9–12, JEE and NEET. Centres in Sector 56 and Sector 14, Gurugram. Admissions open throughout the year.",
  },

  brand: {
    name: "Delhi Institute of Chemistry",
    descriptor: "Building Concepts. Removing Fear. Creating Achievers.",
  },

  nav: [
    { label: "Home", href: "index.html" },
    { label: "About", href: "about.html" },
    { label: "Courses", href: "index.html#courses" },
    { label: "Publications", href: "publications.html" },
    { label: "Contact", href: "contact.html" },
  ],
  admissionButton: { label: "Admission Enquiry", href: "contact.html#enquiry" },

  home: {
    hero: {
      eyebrow: "Delhi Institute of Chemistry · Gurugram",
      title: "Syllabus done in 3–4 months. Confidence for life.",
      description:
        "Focused coaching in Chemistry, Physics, Mathematics and Biology for Classes 9–12, JEE and NEET. Conceptual clarity, unlimited doubt support and regular tests — without the fear.",
      primary: { label: "Explore Courses", href: "#courses" },
      secondary: { label: "Contact Us", href: "contact.html" },
      image: { label: "[INSTITUTE IMAGE]", alt: "Students and faculty at Delhi Institute of Chemistry", src: "assets/home-hero-team.jpg" },
    },

    quickEnquiry: {
      label: "Admissions open throughout the year",
      selectLabel: "Course of interest",
      placeholder: "Choose a programme",
      button: "Enquire Now",
      note: "Batches begin in March, June, September and December, subject to availability.",
    },

    intro: {
      eyebrow: "01 / About us",
      title: "We remove the fear from learning.",
      body:
        "At Delhi Institute of Chemistry, our mission is to make learning meaningful, engaging and result-oriented. We believe every student has the potential to excel when guided by experienced teachers and given the right learning environment.",
      points: [
        "Concepts over memorisation",
        "Questions welcome, never hesitated",
        "Confidence to solve problems independently",
      ],
      cta: { label: "Read More", href: "about.html" },
      image: { label: "[INSTITUTE IMAGE]", alt: "Institute team members with awards", src: "assets/home-intro-team.jpg" },
    },

    courses: {
      eyebrow: "02 / Programmes",
      title: "Academic programmes",
      description:
        "Specialised coaching for Classes 9 to 12 across major boards, plus focused JEE and NEET preparation.",
      items: [
        {
          icon: "[ICON]",
          iconSrc: "assets/course-school.jpg",
          title: "School Education · Classes 9th to 12th",
          meta: "CBSE · ICSE · ISC · IB · Other recognised boards",
          description:
            "Comprehensive academic coaching that strengthens fundamentals, improves conceptual understanding and prepares students for strong board performance.",
          detail:
            "Available for Classes 9, 10, 11 and 12 across CBSE, ICSE, ISC, IB and other recognised boards. Regular weekday and weekend batches, with flexible schedules and individual academic guidance.",
        },
        {
          icon: "[ICON]",
          iconSrc: "assets/course-jee-neet.png",
          title: "JEE & NEET · Target 1",
          meta: "Competitive examination preparation",
          description:
            "Dedicated preparation for students aiming at premier engineering and medical institutions, built on conceptual mastery and problem-solving practice.",
          detail:
            "The programme covers concept clarity, extensive problem-solving, practice tests and previous years' questions, followed by a dedicated revision and assessment phase.",
        },
        {
          icon: "[ICON]",
          iconSrc: "assets/course-classes-11-12.jpg",
          title: "Classes 11th & 12th · Target 2",
          meta: "School excellence + competitive foundation",
          description:
            "A structured programme for students who want to excel in school examinations while building a strong base in Physics, Chemistry, Mathematics and Biology.",
          detail:
            "Balances board-level rigor with early competitive exposure across all four subjects, with regular testing, revision support and individual guidance.",
        },
        {
          icon: "[ICON]",
          iconSrc: "assets/course-intensive.webp",
          title: "Intensive 3-Month Syllabus Programme",
          meta: "Approx. 3 months · regular intensive batches",
          description:
            "A focused teaching approach designed to complete the prescribed syllabus in approximately three months, depending on course and academic level.",
          detail:
            "Includes comprehensive syllabus coverage, unlimited classes and doubt-clearing support, experienced faculty guidance, dedicated revision sessions, regular test series, previous year questions, and institute-provided books and study materials.",
        },
      ],
    },

    why: {
      eyebrow: "03 / Why choose us",
      title: "How we teach",
      items: [
        { title: "Concept-First Teaching", body: "We build understanding before speed, so students can apply concepts instead of memorising them." },
        { title: "Unlimited Doubt Clearing", body: "Unlimited classes and doubt-clearing support keep questions moving and confusion short-lived." },
        { title: "Tests & PYQs", body: "Regular test series and previous years' questions track progress and sharpen exam temperament." },
        { title: "Individual Guidance", body: "Subject-specialist faculty and flexible batches make guidance personal to each student's schedule." },
      ],
    },

    stats: {
      eyebrow: "04 / By the numbers",
      title: "The institute at a glance",
      note: "Faculty strength, centres and programme duration are institute-supplied figures. Add results only with client approval.",
      items: [
        { value: "19", label: "Subject-specialist faculty" },
        { value: "4", label: "Subjects taught" },
        { value: "2", label: "Gurugram centres" },
        { value: "3–4 months", label: "Syllabus completion" },
      ],
    },

    reviews: {
      eyebrow: "06 / Student testimonials",
      title: "In their words",
      description: "Genuine reviews from the verified Google Maps listing for Chemistry institute of Delhi. Ratings and dates are shown as displayed on Google.",
      googleReviewsUrl: "https://www.google.com/maps/place/Chemistry+institute+of+Delhi/@28.4260099,77.0935535,962m/data=!3m1!1e3!4m6!3m5!1s0x390d23960de0f087:0xbf8cb38c113c48a3!8m2!3d28.4260099!4d77.0935535!16s%2Fg%2F11_0kxvmvj?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D",
      button: { label: "Read All Google Reviews" },
      writeReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJh_DgDZYjDTkRo0g8EYyzjL8",
      writeReviewButton: { label: "Write a Review" },
      note: "Reviews copied from the verified Google Maps listing. Google shows relative dates; these are snapshots, not a live feed.",
      items: [
        {
          name: "Isagiyoichi No11",
          source: "Google review",
          date: "5 days ago",
          rating: 5,
          quote: "A knowledgeable and dedicated teacher who explains every concept with clarity. His approach to problem-solving is excellent, and his friendly nature makes learning chemistry both engaging and enjoyable.",
        },
        {
          name: "Dhriti",
          source: "Google review",
          date: "4 days ago",
          rating: 5,
          quote: "Really good teacher!! Sir made sure all my concepts were clear , before moving forward.",
        },
        {
          name: "Kush Ginde",
          source: "Google review",
          date: "5 days ago",
          rating: 5,
          quote: "Sharma sir is a great teacher. Genuinely helped me with my chemistry and made me fall in love with the subject. topped my class because of his help",
        },
      ],
    },

    achievements: {
      eyebrow: "05 / Student achievements",
      title: "Where our students go next",
      description: "Selections and recognition earned by our students. Captions stay factual and can be expanded with client-approved details.",
      items: [
        {
          title: "BITS Selected Students",
          caption: "Students selected to BITS.",
          image: { label: "[ACHIEVEMENT IMAGE]", alt: "Students selected to BITS with faculty members", src: "assets/achievement-bits.jpg" },
        },
        {
          title: "NEET Selected Students",
          caption: "Students selected through NEET.",
          image: { label: "[ACHIEVEMENT IMAGE]", alt: "NEET-selected students with faculty members", src: "assets/achievement-neet.jpg" },
        },
      ],
    },

    cta: {
      eyebrow: "Admissions",
      title: "Admissions open throughout the year.",
      body: "Major batch commencement months: March, June, September and December. Enquire to confirm current availability.",
      button: { label: "Contact Us", href: "contact.html#enquiry" },
    },
  },

  about: {
    hero: {
      eyebrow: "About the institute",
      title: "Delhi Institute of Chemistry",
      lead: "Building Concepts. Removing Fear. Creating Achievers. Specialised coaching in Chemistry, Physics, Mathematics and Biology for Classes 9 to 12, JEE and NEET.",
      image: { label: "[INSTITUTE IMAGE]", alt: "Portrait supplied by the institute", src: "assets/about-portrait.jpg" },
    },
    introduction: {
      eyebrow: "01 / Introduction",
      title: "Meaningful, engaging, result-oriented",
      body:
        "Our mission is to make learning meaningful, engaging and result-oriented. We believe every student has the potential to excel when guided by experienced teachers and provided with the right learning environment.",
      bodySecondary:
        "We offer specialised coaching in Chemistry, Physics, Mathematics and Biology for students from Classes 9 to 12, along with focused preparation for JEE and NEET. School programmes cover CBSE, ICSE, ISC, IB and other recognised boards.",
      image: { label: "[INSTITUTE IMAGE]", alt: "Students attending a classroom session", src: "assets/about-classroom.jpg" },
    },
    visionMission: {
      eyebrow: "02 / Vision & mission",
      vision: {
        title: "Our vision",
        body: "A learning environment where students understand concepts, ask questions freely and develop the confidence to solve problems independently.",
      },
      mission: {
        title: "Our mission",
        body: "To make learning meaningful, engaging and result-oriented — guiding every student with experienced teachers, the right learning environment and personal academic attention.",
      },
    },
    philosophy: {
      eyebrow: "03 / Teaching philosophy",
      title: "Removing the fear of learning. Creating an interest in subjects.",
      body:
        "Education goes beyond completing textbooks and preparing for examinations. Our primary motive is to remove the fear students often associate with challenging subjects and transform that fear into curiosity, confidence and genuine interest. We don't just teach subjects — we build confidence, curiosity and a foundation for lifelong learning.",
      points: [
        "Understand concepts, don't memorise them",
        "Ask questions without hesitation",
        "Solve problems independently with confidence",
      ],
    },
    achievements: {
      eyebrow: "04 / Achievements",
      title: "Academic achievements",
      body: "We believe in building a strong academic foundation that translates into measurable results. Our focus remains on consistent improvement, subject mastery and helping every student reach their full potential.",
      highlight: "90% – 98%",
      label: "Top board examination scores generally range between 90% and 98%.",
      note: "Range supplied by the institute. Results vary by student and are not guaranteed.",
    },
    programsAdmissions: {
      eyebrow: "05 / Programmes & admissions",
      title: "Programmes & admissions",
      description: "Two ways into the institute — school-year coaching and the intensive competitive-exam track. Both begin with a conversation about the right batch.",
      items: [
        {
          title: "Admissions Open · Classes 9th to 12th",
          caption: "Year-round admissions for school students across CBSE, ICSE, IB and other recognised boards. Weekly tests, doubt sessions and board preparation are built into every programme. Enquire to confirm the next available batch.",
          image: { label: "[ADMISSION IMAGE]", alt: "Admission announcement for Classes 9 to 12", src: "assets/program-admissions.jpg" },
        },
        {
          title: "Three-Month Syllabus Programme",
          caption: "An intensive track for JEE and NEET aspirants: complete syllabus coverage, daily practice and doubt solving, followed by regular mock tests and revision. Personalised mentorship and test analysis support every stage.",
          image: { label: "[PROGRAMME IMAGE]", alt: "Three-month syllabus and test-series programme poster", src: "assets/program-three-month.jpg" },
        },
      ],
    },
    infrastructure: {
      eyebrow: "06 / Programme support",
      title: "What every programme includes",
      note: "Programme images are client-supplied. Captions describe the support each stage provides.",
      items: [
        { title: "Comprehensive Syllabus Coverage", body: "The prescribed syllabus is completed in approximately three months for regular intensive batches, depending on course and level.", image: { label: "[FACILITY IMAGE]", alt: "Syllabus illustration", src: "assets/support-syllabus.webp" } },
        { title: "Unlimited Classes & Doubt Support", body: "Students can attend unlimited classes and clear doubts without a cap, with guidance from experienced faculty.", image: { label: "[FACILITY IMAGE]", alt: "Teacher clearing a student's doubt", src: "assets/support-doubt.jpg" } },
        { title: "Revision & Test Series", body: "Dedicated revision sessions, regular test series and previous year questions follow syllabus completion.", image: { label: "[FACILITY IMAGE]", alt: "Student revising with highlighted notes", src: "assets/support-revision.jpg" } },
        { title: "Books & Study Material", body: "Institute-provided books and study materials support every stage of preparation.", image: { label: "[FACILITY IMAGE]", alt: "Delhi Institute of Chemistry study material", src: "assets/support-books.jpg" } },
      ],
    },
    cta: {
      title: "Take the first step towards academic excellence.",
      body: "For admissions, enquiries and academic counselling, connect with us today.",
      button: { label: "Contact Us", href: "contact.html#enquiry" },
    },
  },

  contact: {
    hero: {
      eyebrow: "Contact & admissions",
      title: "Let's start the conversation.",
      lead: "For admissions, enquiries and academic counselling. Admissions are open throughout the year, subject to batch availability.",
    },
    details: {
      eyebrow: "01 / Reach us",
      title: "Contact details",
      items: [
        { label: "Centres", value: "Sector 56, Gurugram · Sector 14, Gurugram" },
        { label: "Primary contact", value: "8178724251" },
        { label: "Enquiry", value: "9643725674" },
        { label: "Email", value: "classeschemistry57@gmail.com", href: "mailto:classeschemistry57@gmail.com" },
        { label: "Admissions", value: "Open throughout the year · March, June, September, December" },
        { label: "Directions", value: "Open in Google Maps", href: "https://maps.app.goo.gl/9HA5YzBd9STWEvPd9" },
      ],
    },
    map: {
      eyebrow: "02 / Find us",
      title: "Our centres in Gurugram",
      label: "Open in Google Maps",
      href: "https://maps.app.goo.gl/9HA5YzBd9STWEvPd9",
      embedSrc: "https://www.google.com/maps/embed?pb=!1m5!1m4!1i14!2i23401!3i13683!4i128!2m2!1e1!3i1017!3m9!2sen!3sin!5e1105!12m1!1e4!12m1!1e47!12m1!1e3!4e0!5m1!1e0!23i1368782!23i1368785!23i4861626!23i10211310!23i1381938!23i47054629!23i47029525!23i72272233!23i72272234!23i72272236!23i94255677!23i72860224!23i100760045!23i100799651!23i72549439!23i100760094",
      imageSrc: "assets/contact-map-satellite.jpg",
      note: "Satellite map view. Click anywhere on the map to open the location in Google Maps.",
    },
    form: {
      eyebrow: "03 / Admission enquiry",
      title: "Admission enquiry form",
      note: "Enquiries are delivered to classeschemistry57@gmail.com. All fields are required.",
      recipient: "classeschemistry57@gmail.com",
      // FormSubmit's AJAX route returns JSON. The bare /<token> path is an activation
      // link, not a form endpoint — posting to it serves the homepage and fakes success.
      endpoint: "https://formsubmit.co/ajax/classeschemistry57@gmail.com",
      // Native POST target for the no-JS path; the browser fetch uses `endpoint` above.
      htmlEndpoint: "https://formsubmit.co/classeschemistry57@gmail.com",
      subject: "Admission enquiry — Delhi Institute of Chemistry",
      messages: {
        sending: "Sending your enquiry…",
        sendingSlow: "Still sending — FormSubmit can take a minute. Please wait…",
        success: "Enquiry sent. We'll get back to you shortly.",
        failure: "Automatic delivery failed. Use the prefilled email link below so your enquiry still reaches us.",
        emailLink: "Open email app",
      },
      fields: [
        { name: "studentName", label: "Student name", type: "text", autocomplete: "name", placeholder: "Student's full name", required: true },
        { name: "phone", label: "Phone number", type: "tel", autocomplete: "tel", placeholder: "10-digit mobile number", required: true, pattern: "^[0-9+\\s-]{7,15}$", patternMessage: "Enter a valid phone number (7–15 digits, spaces, + or -)." },
        { name: "email", label: "Email", type: "email", autocomplete: "email", placeholder: "you@example.com", required: true },
        {
          name: "course",
          label: "Course interested in",
          type: "select",
          options: [
            "School Education · Classes 9th to 12th",
            "JEE & NEET · Target 1",
            "Classes 11th & 12th · Target 2",
            "Intensive 3-Month Syllabus Programme",
          ],
          required: true,
        },
        { name: "message", label: "Message", type: "textarea", placeholder: "Tell us about the class, board and batch you are looking for", required: true },
      ],
      submit: "Preview Enquiry",
    },
  },

  publications: {
    hero: {
      eyebrow: "Faculty publications",
      title: "Books that build the foundation.",
      lead: "A selection of books authored by V. K. Sharma and published under the Delhi Institute of Chemistry name. Book data is held in this config file — add a new entry to publish another title.",
    },
    featuredId: "ncert-tract",
    featuredLabel: "Featured publication",
    collectionEyebrow: "01 / The collection",
    collectionTitle: "Published work",
    collectionNote: "Publisher, purchase links and longer descriptions are pending client approval. Empty fields render as clearly marked placeholders.",
    author: {
      eyebrow: "02 / About the author",
      name: "V. K. Sharma",
      role: "Chemistry Educator | Author | Legal Professional",
      bio: [
        "Mr. V. K. Sharma is an experienced Chemistry educator with an academic background in Industrial Chemistry and professional experience across the pharmaceutical and chemical industries.",
        "After beginning his career in 1990, he eventually discovered his true passion in teaching. Over the years, he has guided thousands of students towards successful careers in medicine, engineering and other professional fields.",
        "As of 2026, more than 4,000 students have benefited from his guidance, with many becoming doctors, engineers and IIT graduates.",
        "Encouraged by Mr. Lakhmir Singh and Mrs. Manjeet Kaur, he authored Chemistry books for Classes 9, 10, 11 and 12, including NEET entrance examination preparation.",
        "He also completed his legal education in 2003 and enrolled with the Bar Council of Delhi, specialising in Forensic Science.",
        "Despite his diverse professional experience, teaching remains his greatest passion.",
      ],
      image: { label: "[AUTHOR IMAGE]", alt: "Portrait of V. K. Sharma", src: "assets/about-portrait.jpg" },
    },
    cta: {
      title: "Want to know more about our books?",
      body: "For availability and academic guidance, contact the institute directly.",
      button: { label: "Contact Us", href: "contact.html#enquiry" },
    },
    books: [
      {
        id: "ncert-tract",
        title: "NCERT Tract — NEET Chemistry",
        author: "V. K. Sharma",
        publisher: "[PUBLISHER]",
        subject: "Chemistry · NEET",
        description: "A NEET-focused Chemistry title based on the NCERT tract, listed with the author's portrait on the supplied cover.",
        image: { label: "[BOOK COVER]", alt: "NCERT Tract NEET Chemistry book cover", src: "assets/book-ncert-tract.jpg" },
        purchaseUrl: "",
      },
      {
        id: "37-years",
        title: "37 Years NTA NEET UG — Chemistry",
        author: "V. K. Sharma",
        publisher: "[PUBLISHER]",
        subject: "Chemistry · NEET UG",
        description: "Chapter-wise and topic-wise NEET UG Chemistry practice drawn from 37 years of question papers, as stated on the supplied cover.",
        image: { label: "[BOOK COVER]", alt: "37 Years NTA NEET UG Chemistry book cover", src: "assets/book-37-years.jpg" },
        purchaseUrl: "",
      },
      {
        id: "9th-foundation",
        title: "9th Foundation — Chemistry",
        author: "V. K. Sharma",
        publisher: "[PUBLISHER]",
        subject: "Chemistry · Class 9",
        description: "Foundation-level Chemistry book for Class 9, from the Delhi Institute of Chemistry series shown on the supplied cover.",
        image: { label: "[BOOK COVER]", alt: "9th Foundation Chemistry book cover", src: "assets/book-9th-foundation.jpg" },
        purchaseUrl: "",
      },
      {
        id: "10th-foundation",
        title: "10th Foundation — Chemistry",
        author: "V. K. Sharma",
        publisher: "[PUBLISHER]",
        subject: "Chemistry · Class 10",
        description: "Foundation-level Chemistry book for Class 10, from the Delhi Institute of Chemistry series shown on the supplied cover.",
        image: { label: "[BOOK COVER]", alt: "10th Foundation Chemistry book cover", src: "assets/book-10th-foundation.jpg" },
        purchaseUrl: "",
      },
    ],
  },

  footer: {
    name: "Delhi Institute of Chemistry",
    intro: "Building Concepts. Removing Fear. Creating Achievers. Coaching in Chemistry, Physics, Mathematics and Biology for Classes 9–12, JEE and NEET.",
    groups: [
      {
        title: "Quick links",
        links: [
          { label: "Home", href: "index.html" },
          { label: "About", href: "about.html" },
          { label: "Courses", href: "index.html#courses" },
          { label: "Publications", href: "publications.html" },
          { label: "Contact", href: "contact.html" },
          { label: "Directions", href: "https://maps.app.goo.gl/9HA5YzBd9STWEvPd9" },
        ],
      },
      {
        title: "Programmes",
        links: [
          { label: "School Education", href: "index.html#courses" },
          { label: "JEE & NEET", href: "index.html#courses" },
          { label: "Classes 11th & 12th", href: "index.html#courses" },
          { label: "Intensive Syllabus Programme", href: "index.html#courses" },
        ],
      },
    ],
    contact: {
      title: "Contact",
      items: [
        { label: "Centres", value: "Sector 56 & Sector 14, Gurugram" },
        { label: "Phone", value: "8178724251 / 9643725674" },
        { label: "Email", value: "classeschemistry57@gmail.com", href: "mailto:classeschemistry57@gmail.com" },
        { label: "Directions", value: "Open in Google Maps", href: "https://maps.app.goo.gl/9HA5YzBd9STWEvPd9" },
      ],
    },
    social: [],
    copyright: "© [YEAR] Delhi Institute of Chemistry. All rights reserved.",
  },
};
