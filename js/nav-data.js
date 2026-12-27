// GIET University — Shared Header & Navigation Data
// Used on both index.html and btech-cse.html, rendered by js/nav.js.
// All placeholder "#" URLs are marked [VERIFY] for replacement with final routes.

window.GIET_NAV_DATA = {
  brand: {
    label: "GIET University",
    href: "index.html",
  },
  quickMenus: [
    {
      id: "programmes",
      label: "Programmes",
      imageLabel: "[Placeholder Image: GIET Programmes]",
      ctaLabel: "View all schools",
      ctaHref: "#programmes", //  opens Programme Finder
      finderLevel: "undergraduate",
      links: [
        {
          title: "Schools at GIET",
          desc: "Our 8 schools and colleges",
          href: "schools.html",
        },
        {
          title: "Undergraduate (UG)",
          desc: "B.Tech, BBA, BCA, B.Pharm, B.Sc.",
          href: "#programmes",
          finderLevel: "undergraduate",
        },
        {
          title: "Postgraduate (PG)",
          desc: "M.Tech, MBA and more",
          href: "#programmes",
          finderLevel: "postgraduate",
        },
        {
          title: "Doctoral (Ph.D.)",
          desc: "Research across 17 disciplines",
          href: "#programmes",
          finderLevel: "phd",
        },
        {
          title: "Diploma",
          desc: "Civil, Mechanical, Electrical and CSE",
          href: "#programmes",
          finderLevel: "diploma",
        },
      ],
    },
    {
      id: "admissions",
      label: "Admissions",
      imageLabel: "[Placeholder Image: GIET Admissions]",
      ctaLabel: "Apply for 2027",
      ctaHref: "#",
      links: [
        {
          title: "Apply 2027",
          desc: "Start your online application",
          href: "#",
        },
        {
          title: "GIETEE 2027",
          desc: "University entrance exam details",
          href: "#",
        },
        {
          title: "Programmes and Fees",
          desc: "Course options and fee details",
          href: "#",
        },
        {
          title: "Scholarships",
          desc: "Merit and financial aid options",
          href: "#",
        },
        {
          title: "International Admissions",
          desc: "Guidance for international applicants",
          href: "#",
        },
        {
          title: "Admission Help and FAQs",
          desc: "Answers for students and parents",
          href: "#",
        },
      ],
    },
    {
      id: "placements",
      label: "Placements",
      imageLabel: "[Placeholder Image: GIET Placements]",
      ctaLabel: "Explore placements",
      ctaHref: "#",
      links: [
        {
          title: "Placements Overview",
          desc: "Career preparation and campus drives",
          href: "#",
        },
        {
          title: "Training and Placement Cell",
          desc: "Dedicated skill and career support",
          href: "#",
        },
        {
          title: "Placement Records",
          desc: "Official recruitment records",
          href: "#",
        },
        {
          title: "Testimonials",
          desc: "Stories from GIET graduates",
          href: "#",
        },
        {
          title: "Placement News",
          desc: "Recent campus drive updates",
          href: "#",
        },
      ],
    },
  ],
  menuGroups: [
    {
      id: "about",
      heading: "About",
      links: [
        { label: "Overview", href: "#" },
        { label: "Why GIETU", href: "#" },
        { label: "Accreditations", href: "#" },
        { label: "Awards and Rankings", href: "#" },
        { label: "Leadership", href: "#" },
        { label: "Our Alumni", href: "#" },
      ],
    },
    {
      id: "academics",
      heading: "Academics",
      links: [
        { label: "Learning and Pedagogy", href: "#" },
        { label: "Academic Calendar", href: "#" },
        { label: "Examinations", href: "#" },
        { label: "Central Library", href: "#" },
        { label: "Research and Innovation", href: "#" },
        { label: "Mandatory Disclosures", href: "#" },
      ],
    },
    {
      id: "campus-life",
      heading: "Campus Life",
      links: [
        { label: "Hostels and Accommodation", href: "#" },
        { label: "Sports and Athletics", href: "#" },
        { label: "Clubs and Societies", href: "#" },
        { label: "Dining and Food Courts", href: "#" },
        { label: "Health and Wellness", href: "#" },
        { label: "Student Support and Proctor", href: "#" },
      ],
    },
    {
      id: "news-events",
      heading: "News and Events",
      links: [
        { label: "Events", href: "#" },
        { label: "Campus News", href: "#" },
        { label: "Gallery", href: "#" },
        { label: "Convocation", href: "#" },
        { label: "Campus Flash", href: "#" },
      ],
    },
    {
      id: "help-safety",
      heading: "Help and Safety",
      links: [
        { label: "Admissions Helplines", href: "#" },
        { label: "Women Helpline", href: "#" },
        { label: "Emergency Contacts", href: "#" },
        { label: "Anti-Ragging", href: "#" },
        { label: "Grievance Redressal", href: "#" },
        { label: "Internal Complaints Committee", href: "#" },
      ],
    },
    {
      id: "quick-links",
      heading: "Quick links",
      links: [
        { label: "Careers", href: "#" },
        { label: "Downloads", href: "#" },
        { label: "Privacy Policy", href: "#" },
        { label: "Terms and Conditions", href: "#" },
        { label: "Contact Us", href: "#" },
      ],
    },
  ],
  overlayBottom: {
    links: [
      { label: "Apply Online", href: "#" },
      { label: "Download Prospectus", href: "#" },
      { label: "Request a Call", href: "#" },
      { label: "Contact", href: "#" },
    ],
    helplineLabel: "Helpline",
    helplineDisplay: "+91 811 800 9999",
    helplineHref: "tel:+918118009999",
  },
};
