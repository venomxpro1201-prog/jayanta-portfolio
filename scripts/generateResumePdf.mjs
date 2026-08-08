import { jsPDF } from 'jspdf';
import fs from 'fs';
import path from 'path';

// Ensure public folder exists
const publicDir = path.join(process.cwd(), 'public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

const doc = new jsPDF({
  orientation: 'portrait',
  unit: 'pt',
  format: 'a4' // 595.28 x 841.89 pt
});

const pageWidth = doc.internal.pageSize.getWidth();
const margin = 40;
const contentWidth = pageWidth - margin * 2;
let y = 45;

// Helper styling functions
function drawHeader() {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(20, 20, 28);
  doc.text('JAYANTA MAHATO', pageWidth / 2, y, { align: 'center' });
  
  y += 18;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(80, 80, 95);
  const contacts = 'jayantomahato.16@gmail.com  |  +91 9234326520  |  jayantamahato.vercel.app';
  doc.text(contacts, pageWidth / 2, y, { align: 'center' });
  
  y += 14;
  const links = 'linkedin.com/in/jayantamahato1201  |  github.com/jayantamahato1201';
  doc.text(links, pageWidth / 2, y, { align: 'center' });
  
  y += 18;
  doc.setDrawColor(200, 200, 210);
  doc.setLineWidth(1);
  doc.line(margin, y, pageWidth - margin, y);
  y += 16;
}

function drawSectionHeader(title) {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(30, 27, 75); // Dark indigo
  doc.text(title, margin, y);
  
  y += 5;
  doc.setDrawColor(99, 102, 241); // Indigo accent line
  doc.setLineWidth(1.2);
  doc.line(margin, y, pageWidth - margin, y);
  y += 14;
}

function drawBullet(text, boldPrefix = '') {
  doc.setFontSize(9);
  doc.setTextColor(40, 40, 50);
  const bulletX = margin + 10;
  const textX = margin + 20;
  
  doc.setFont('helvetica', 'bold');
  doc.text('•', bulletX, y);
  
  let fullText = text;
  const lines = doc.splitTextToSize(fullText, contentWidth - 20);
  
  for (let i = 0; i < lines.length; i++) {
    doc.setFont('helvetica', 'normal');
    doc.text(lines[i], textX, y);
    y += 12;
  }
}

// 1. Header
drawHeader();

// 2. Summary
drawSectionHeader('PROFESSIONAL SUMMARY');
doc.setFont('helvetica', 'normal');
doc.setFontSize(9);
doc.setTextColor(50, 50, 60);
const summary = "Motivated Full-Stack Web Developer with hands-on internship experience building responsive web applications. Proficient in JavaScript, React.js, Next.js, and Node.js, with a strong foundation in Data Structures and Algorithms. Proven ability to optimize application performance, integrate RESTful APIs, and collaborate effectively in Agile environments to deliver scalable user interfaces.";
const summaryLines = doc.splitTextToSize(summary, contentWidth);
doc.text(summaryLines, margin, y);
y += summaryLines.length * 12 + 10;

// 3. Education
drawSectionHeader('EDUCATION');
doc.setFont('helvetica', 'bold');
doc.setFontSize(10);
doc.setTextColor(20, 20, 30);
doc.text('Roorkee Institute Of Technology', margin, y);
doc.setFont('helvetica', 'normal');
doc.text('Roorkee, Uttarakhand', pageWidth - margin, y, { align: 'right' });

y += 14;
doc.setFont('helvetica', 'italic');
doc.setFontSize(9);
doc.text('Bachelor of Technology in Computer Science and Engineering', margin, y);
doc.text('Aug 2022 – Aug 2026', pageWidth - margin, y, { align: 'right' });

y += 14;
doc.setFont('helvetica', 'bold');
doc.text('Relevant Coursework: ', margin, y);
const courseworkX = margin + doc.getTextWidth('Relevant Coursework: ');
doc.setFont('helvetica', 'normal');
doc.text('Data Structures and Algorithms (C++), Object-Oriented Programming (OOPs), Database Management Systems (SQL), Java, Python', courseworkX, y, { maxWidth: contentWidth - (courseworkX - margin) });
y += 22;

// 4. Technical Skills
drawSectionHeader('TECHNICAL SKILLS');
const skillCategories = [
  { label: 'Languages: ', val: 'JavaScript, C, Python, SQL, HTML5, CSS3' },
  { label: 'Frameworks & Libraries: ', val: 'React.js, Next.js, Node.js, Express.js, WordPress' },
  { label: 'Tools & Databases: ', val: 'Firebase, MongoDB, MySQL, Android Studio, GCP, VS Code, Cursor AI' },
  { label: 'Version Control & Methodologies: ', val: 'Git, GitHub, Agile Development' }
];

skillCategories.forEach(cat => {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(30, 30, 40);
  doc.text(cat.label, margin, y);
  const lblWidth = doc.getTextWidth(cat.label);
  doc.setFont('helvetica', 'normal');
  doc.text(cat.val, margin + lblWidth, y);
  y += 13;
});
y += 10;

// 5. Experience
drawSectionHeader('EXPERIENCE');

// Job 1
doc.setFont('helvetica', 'bold');
doc.setFontSize(10);
doc.setTextColor(20, 20, 30);
doc.text('Bluestock Fintech Pvt. Ltd.', margin, y);
doc.setFont('helvetica', 'normal');
doc.text('Remote', pageWidth - margin, y, { align: 'right' });

y += 14;
doc.setFont('helvetica', 'italic');
doc.setFontSize(9);
doc.text('SDE Intern', margin, y);
doc.text('Jun 2025 – Jul 2025', pageWidth - margin, y, { align: 'right' });
y += 12;

drawBullet('Engineered reusable React.js components and integrated secure RESTful APIs to streamline data delivery.');
drawBullet('Optimized frontend rendering and reduced API response latencies by 25% through efficient state management.');
drawBullet('Collaborated closely with cross-functional engineering teams utilizing Git and Agile sprint methodologies.');
y += 6;

// Job 2
doc.setFont('helvetica', 'bold');
doc.setFontSize(10);
doc.setTextColor(20, 20, 30);
doc.text('TATA MOTORS', margin, y);
doc.setFont('helvetica', 'normal');
doc.text('Jamshedpur, India', pageWidth - margin, y, { align: 'right' });

y += 14;
doc.setFont('helvetica', 'italic');
doc.setFontSize(9);
doc.text('Web Designer Intern', margin, y);
doc.text('Jun 2024 – Jul 2024', pageWidth - margin, y, { align: 'right' });
y += 12;

drawBullet('Developed and modularized highly responsive UI components for the internal corporate web application "RAINBOW".');
drawBullet('Designed high-conversion landing pages and structured frontend application logic integrated with relational databases.');
y += 10;

// 6. Projects
drawSectionHeader('PROJECTS');

const projects = [
  {
    title: 'EasyGo Trip – Tour & Travel Web Application',
    tech: 'React.js, Next.js, Firebase, Tailwind CSS',
    bullets: [
      'Engineered a full-featured, responsive travel website featuring secure user authentication, booking modules, and automated cost estimation.',
      'Implemented advanced client-side search indexing, dynamic query routing, and a state-persisted light/dark mode theme engine.'
    ]
  },
  {
    title: 'ProDesign – Advanced Vector Graphics Editor',
    tech: 'React.js, TypeScript, HTML5 Canvas, Tailwind CSS, Vite',
    bullets: [
      'Built a professional browser-based vector graphics editor enabling users to create, edit, and manipulate vector shapes with interactive drawing, layer management, undo/redo, and SVG/PNG export.'
    ]
  },
  {
    title: 'E-Commerce Web Application',
    tech: 'MERN Stack (MongoDB, Express.js, React.js, Node.js)',
    bullets: [
      'Built an end-to-end e-commerce platform incorporating secure user authentication sessions, shopping cart state persistence, and a multi-step checkout workflow.'
    ]
  },
  {
    title: 'Job Portal Website',
    tech: 'PHP, MySQL, Bootstrap',
    bullets: [
      'Architected a dynamic platform managing centralized job vacancy postings, dynamic resume uploads, and distinct dashboard structures for recruiters and candidates.'
    ]
  }
];

projects.forEach(p => {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(20, 20, 30);
  doc.text(p.title, margin, y);
  
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.5);
  doc.setTextColor(80, 80, 100);
  doc.text(p.tech, pageWidth - margin, y, { align: 'right' });
  y += 12;

  p.bullets.forEach(b => drawBullet(b));
  y += 4;
});
y += 6;

// 7. Certifications & Activities
drawSectionHeader('CERTIFICATIONS & ACTIVITIES');

drawBullet('Certifications: AI/ML with Cloud Computing (RIT ROORKEE) · Full-Stack MERN Development · GenAI Powered Data Analytics (Job Simulation) · IIT Bombay C Programming Certification');
drawBullet('Hackathons: Active participant in competitive 24-hour campus hackathons, building functional MVPs under strict timelines.');
drawBullet('Leadership: Appointed Coordinator for the College Sports Event; managed inter-college logistics and coordinated team schedules.');

// Save PDF
const pdfPath = path.join(publicDir, 'Jayanta_Mahato_Resume.pdf');
const pdfBuffer = Buffer.from(doc.output('arraybuffer'));
fs.writeFileSync(pdfPath, pdfBuffer);
console.log('Successfully generated resume PDF at:', pdfPath);
