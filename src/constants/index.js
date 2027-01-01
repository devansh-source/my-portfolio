
import {
  logo,
  backend,
  creator,
  mobile,
  web,
  github,
  menu,
  close,
  css,
  gearXpert,
  project3,
  movie_project,
  car_rental,
  bakery,
  mysql,
  express,
  aws,
  mui,

  gsap,
  framer,
  figma,
  git,
  html,
  javascript,
  mongodb,
  nodejs,
  reactjs,
  redux,
  tailwind,
  threejs,
  python,
  java,
} from '../assets'
import { SiWordpress, SiPhp } from "react-icons/si";


// Company icons
import ddu from "../assets/company/ddu.png";
import creative_werk from "../assets/company/creative_werk.png";


export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "certificates",
    title: "Certificates",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Database Management",
    icon: mobile,
  },
  {
    title: "Problem Solver",
    icon: creator,
  },
];

const technologies = [
  { name: "WordPress", icon: SiWordpress },
  { name: "PHP", icon: SiPhp },
  { name: "MySQL", icon: mysql },
  { name: "JavaScript", icon: javascript },
  { name: "HTML5", icon: html },
  { name: "CSS3", icon: css },
  { name: "React.js", icon: reactjs },
  { name: "Node.js", icon: nodejs },
  { name: "Express.js", icon: express },
  { name: "MongoDB", icon: mongodb },
  { name: "Python", icon: python },
  { name: "Java", icon: java },
  { name: "Git", icon: git },
];

const experiences = [
  {
    title: "Web Developer",
    company_name: "Creative Werk Designs",
    icon: creative_werk,
    iconBg: "#ffffff",
    date: "July 2026 – Present",
    points: [
      "Develop and maintain websites using WordPress, PHP, HTML, CSS and JavaScript.",
      "Customize WordPress websites and roll out feature updates.",
      "Build responsive layouts and improve user interfaces on existing websites.",
      "Troubleshoot and fix technical issues as part of ongoing website maintenance.",
    ],
  },
  {
    title: "Web Development Intern",
    company_name: "Creative Werk Designs",
    icon: creative_werk,
    iconBg: "#ffffff",
    date: "December 2025 – March 2026",
    points: [
      "Assisted in building and maintaining responsive web applications.",
      "Worked with PHP, MySQL, HTML, CSS and JavaScript to add and improve website functionality.",
      "Took part in testing, debugging and optimizing web applications.",
    ],
  },
];

const education = [
  {
    title: "Master of Computer Applications (MCA)",
    school: "CHARUSAT",
    date: "Currently pursuing",
  },
  {
    title: "Bachelor of Computer Applications (BCA)",
    school: "Dharmsinh Desai University (DDU)",
    icon: ddu,
    date: "July 2023 – May 2026",
    description:
      "Focused on software development and database management, with projects including car rental, bakery management, movie booking and inventory management systems.",
  },
];

const projects = [
  {
    name: "Car Rental System",
    description:
      "A college project: a web-based application designed to manage car rentals and tour bookings efficiently. It allows users to browse available vehicles, check details, and make bookings easily. The system also provides an admin dashboard to manage vehicle availability, customer data, bookings, drivers, and payment records, ensuring smooth and organized operations.",
    tags: [
      {
        name: "PHP",
        color: "blue-text-gradient",
      },
      {
        name: "MySQL",
        color: "green-text-gradient",
      },
      {
        name: "CodeIgniter",
        color: "pink-text-gradient",
      },
      {
        name: "HTML",
        color: "orange-text-gradient",
      },
      {
        name: "CSS",
        color: "white-text-gradient",
      },
      {
        name: "JavaScript",
        color: "blue-text-gradient",
      },
    ],
    image: car_rental,
    source_code_link: "https://github.com/devansh-source/car_rental_system",
    features: [
      "Interactive vehicle catalog with filtering and details view",
      "Robust Admin Panel to manage vehicles, drivers, customer records, and bills",
      "Secure tour package booking system with auto-generated pricing logs",
      "Responsive user interface for fluid booking experience on mobile devices",
    ],
    live_link: "",
  },
  {
    name: "Bakery Management System",
    description:
      "A web-based application developed for managing online bakery orders and operations. It enables users to explore products, add items to the cart, and place orders seamlessly. The system includes features for managing products, inventory, orders, and delivery processes, along with order tracking to enhance the overall user experience.",
    tags: [
      {
        name: "PHP",
        color: "blue-text-gradient",
      },
      {
        name: "MySQL",
        color: "green-text-gradient",
      },
      {
        name: "HTML",
        color: "pink-text-gradient",
      },
      {
        name: "CSS",
        color: "white-text-gradient",
      },
      {
        name: "JavaScript",
        color: "orange-text-gradient",
      },
    ],
    image: bakery,
    source_code_link: "https://github.com/devansh-source/bakery-management-system",
    role: "Backend & Database Developer",
    features: [
      "Product discovery with intuitive add-to-cart functionality",
      "Dynamic inventory management with automated stock deduction upon order completion",
      "Interactive order status tracker for end-users",
      "Structured administrative interface for menu editing, dispatch details, and sales analytics",
    ],
    live_link: "",
  },
  {
    name: "Movie Booking System",
    description:
      "A full-stack web application built using the MERN stack that allows users to browse movies, view show timings, and book tickets efficiently. It includes features such as real-time seat selection, booking management, and a responsive user interface, ensuring a smooth and user-friendly experience.",
    tags: [
      {
        name: "MongoDB",
        color: "green-text-gradient",
      },
      {
        name: "Express.js",
        color: "white-text-gradient",
      },
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "Node.js",
        color: "green-text-gradient",
      },
    ],
    image: movie_project,
    source_code_link: "https://github.com/devansh-source/Online-Movie-Ticket-Booking",
    role: "Full-Stack MERN Developer",
    features: [
      "Real-time visual seat booking grid and reservation management",
      "Movie search and filtering by timing, genres, and release schedules",
      "Customer dashboard for browsing previous tickets and managing cancellations",
      "Secure REST APIs with JWT authentication and custom middleware handlers",
    ],
    live_link: "",
  },
];

const certifications = [
  {
    name: "Python for Data Science, AI & Development",
    issuer: "IBM",
    date: "June 2026",
    icon: python,
    pdf_link: "./certificates/python_data_science.pdf",
    skills: ["Python", "Data Science", "AI & Development", "Data Structures"],
  },
  {
    name: "Oracle Java Foundations",
    issuer: "Oracle",
    date: "August 2025",
    icon: java,
    pdf_link: "./certificates/oracle_java.pdf",
    skills: ["Java SE", "Object-Oriented Programming", "Software Foundations"],
  },
  {
    name: "Apply API Testing Fundamentals Using Postman",
    issuer: "EDUCBA",
    date: "April 2026",
    icon: "postman",
    pdf_link: "./certificates/postman_api_testing.pdf",
    skills: ["API Testing", "Postman", "REST APIs", "API Automation"],
  },
];

export { services, technologies, experiences, education, projects, certifications };
