// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import reduxLogo from './assets/tech_logo/redux.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import netlifyLogo from './assets/tech_logo/netlify.png';

// // Experience Section Logo's
// import webverseLogo from './assets/company_logo/webverse_logo.png';
// import agcLogo from './assets/company_logo/agc_logo.png';
// import newtonschoolLogo from './assets/company_logo/newtonschool_logo.png';

// Education Section Logo's
// import glaLogo from './assets/education_logo/gla_logo.png';
// import bsaLogo from './assets/education_logo/bsa_logo.png';
// import vpsLogo from './assets/education_logo/vps_logo.png';

// Project Section Logo's
import githubdetLogo from './assets/work_logo/github_det.png';
import csprepLogo from './assets/work_logo/cs_prep.png';
import movierecLogo from './assets/work_logo/movie_rec.png';
import blank from './assets/work_logo/R.jpg'


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Netlify', logo: netlifyLogo },
    ],
  },
];

 
  
  // export const education = [
  //   {
  //     id: 0,
  //     img: glaLogo,
  //     school: "GLA University, Mathura",
  //     date: "Sept 2022 - July 2024",
  //     grade: "7.81 CGPA",
  //     desc: "I have completed my Master's degree (MCA) in Computer Applications from GLA University, Mathura. During my time at GLA, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which enhanced my skills and knowledge. My experience at GLA University has been instrumental in shaping my technical abilities and professional growth.",
  //     degree: "Master of Computer Applications - MCA",
  //   },
  //   {
  //     id: 1,
  //     img: bsaLogo,
  //     school: "BSA College, Mathura",
  //     date: "Sept 2018 - Aug 2021",
  //     grade: "73.2%",
  //     desc: "I completed my Bachelor's degree in Computer Science (B.Sc.) from BSA College, Mathura. Throughout my studies, I was immersed in a variety of subjects that deepened my understanding of computing and technology. From exploring Data Structures and Algorithms to diving into Web Development and Database Management Systems, I gained practical insights into the world of software development. My time at BSA College allowed me to work on projects that applied theoretical concepts to real-world problems.",
  //     degree: "Bachelor of Science - BSC (Computer Science)",
  //   },
  //   {
  //     id: 2,
  //     img: vpsLogo,
  //     school: "Vatsalya Public School Govardhan, Mathura",
  //     date: "Apr 2017 - March 2018",
  //     grade: "78%",
  //     desc: "I completed my class 12 education from Vatsalya Public School, Govardhan, under the CBSE board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
  //     degree: "CBSE(XII) - PCM with Computer Science",
  //   },
  //   {
  //     id: 3,
  //     img: vpsLogo,
  //     school: "Vatsalya Public School Govardhan, Mathura",
  //     date: "Apr 2015 - March 2016",
  //     grade: "87.5%",
  //     desc: "I completed my class 10 education from Vatsalya Public School, Govardhan, under the CBSE board, where I studied Science with Computer.",
  //     degree: "CBSE(X), Science with Computer Application",
  //   },
  // ];
  
  export const projects = [
    {
      id: 0,
      title: "Investment Portfolio Tracker",
      description:
        "A full-stack MERN Investment Portfolio Tracker offering real-time insights, role-based access, and secure, interactive user experiences with modern features and responsive design.",
      image: blank,
      tags: [
        "React,",
        "Redux,",
        "Tailwind CSS,",
        "Node.js,",
        "Express.js",
        "MongoDB",
        "JWT",
        "Bcrypt",
        "REST API",
      ],
      github: "https://github.com/ranjeety880/Investment-Portfolio-Tracker",
      webapp: "***",
    },
    {
      id: 1,
      title: "Home Improvement Tracker",
      description:
        "A Firebase-powered Home Improvement Tracker enabling secure, real-time task management with role-based access, responsive UI, and seamless data synchronization.",
      image: blank,
      tags: ["React JS", "React Router,", "Tailwind CSS", "Firebase"],
      github: "https://github.com/ranjeety8840/home-improvement-tracker",
      webapp: "https://homeimprovementtracker.netlify.app",
    },
    {
      id: 2,
      title: "Lets Chat – MERN Realtime Chat Platform",
      description:
        "A MERN-based real-time chat platform featuring secure messaging, video calling, and advanced moderation tools with a modern, responsive user experience.",
      image: blank,
      tags: [
        "React JS",
        "MongoDB Atlas",
        "Node.js",
        "Tailwind CSS",
        "Express.js",
        "JWT",
        "Bcrypt",
        "Socket.io",
        "WebRTC",

      ],
      github: "https://github.com/ranjeety8840/Lets_chat",
      webapp: "https://letschat16.netlify.app",
    },
  ];  