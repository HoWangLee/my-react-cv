import React, { useState, useRef, useEffect } from 'react';

const cvData = {
  name: 'Howard Lee',
  contact: {
    phone: '+852 6081 2687',
    email: 'howard.l@outlook.com',
  },
  summary: `I am a highly organized and customer-focused professional with a strong background in project coordination and client relationship management. My experience includes providing operational support to key accounts within the Sun Hung Kai Properties ecosystem, such as Lik On Security, in a complex sales environment. I am seeking to leverage my experience in client relations and operational support to contribute to seamless leasing operations and exceptional tenant and guest satisfaction.`,
  experience: [
    {
      title: 'Customer Service Officer',
      company: '1823, Hong Kong SAR Government',
      duration: 'Nov 2023 – Nov 2024',
      responsibilities: [
        'Managed and responded to a high volume of public inquiries, ensuring timely and accurate information delivery.',
        'Coordinated with various government departments to resolve complex issues, demonstrating strong problem-solving and inter-departmental communication skills.',
        'Maintained comprehensive and accurate documentation of all customer interactions, ensuring compliance and data integrity.'
      ],
    },
    {
      title: 'Key Account Manager',
      company: 'Axis Communications Limited, Hong Kong',
      duration: 'Oct 2022 – Mar 2023',
      responsibilities: [
        'Managed the key account for Lik On Security, a subsidiary of Sun Hung Kai Properties, assisting them in meeting customer expectations for end-users, including former employer NTT Corporation, amidst a global semiconductor shortage.',
        'Collaborated with channel partners and clients to define requirements and timelines, a skill directly transferable to managing lease agreements and tenant needs.',
        'Proactively managed project risks and changes, ensuring client needs were met and contractual obligations were upheld.',
        '**Achievement:** Successfully closed two key transformation deals through channel partners.'
      ],
    },
    {
      title: 'Client Manager (Public Sector, Utilities and Transportation)',
      company: 'NTT Corporation, Hong Kong',
      duration: 'Mar 2021 – Feb 2022',
      responsibilities: [
        'Planned, monitored, and managed multiple client projects simultaneously, ensuring all project milestones and contractual obligations were met.',
        'Secured and managed technical resources and budgets to deliver systems integration and maintenance services.',
        'Utilized formal processes and tools to track project progress, manage risks, and ensure high levels of client satisfaction.',
        '**Achievement:** Successfully delivered a large-scale managed service contract, demonstrating effective project execution and client delivery.'
      ],
    },
    {
      title: 'Associate Client Manager (Commercial and Telco)',
      company: 'Dimension Data, NTT Group, Hong Kong',
      duration: 'Apr 2019 – Mar 2021',
      responsibilities: [
        'Managed the implementation and maintenance of projects, coordinating with technical teams and clients to ensure timely and effective project delivery.',
        'Secured and managed resources to ensure project timelines and client requirements were consistently met.',
        'Demonstrated strong problem-solving and communication skills in managing client relationships and project deliverables.'
      ],
    },
    {
      title: 'Business Development Specialist (Full-time Intern)',
      company: 'Alibaba Entrepreneurs Fund, Alibaba Group',
      duration: 'Jun 2017 – Jan 2018',
      responsibilities: [
        'Coordinated with partners and sponsors for a major start-up pitching event, managing event logistics, timelines, and documentation.',
        'Recommended and implemented improved project management practices, enhancing organizational efficiency.'
      ],
    },
  ],
  education: [
    {
      institution: 'Hong Kong University of Science and Technology',
      details: 'Bachelor of Business Administration in Global Business, and in Information Systems (Second Class Honors, Division I)',
      duration: 'Sep 2014 – Jun 2019',
    },
    {
      institution: 'University of Amsterdam',
      details: 'BSc in Economics and Business, Exchange Student',
      duration: 'Feb 2017 – Jun 2017',
    },
  ],
  skills: [
    { category: 'Administrative & Organizational Skills', items: ['Planning', 'Monitoring', 'Multiple tasks management', 'Accurate records', 'Documentation', 'Budget management'] },
    { category: 'Communication & Collaboration', items: ['Communication', 'Interpersonal skills', 'Collaboration with diverse teams', 'Client-facing roles'] },
    { category: 'Languages', items: ['English', 'Cantonese', 'Mandarin'] },
    { category: 'Software Skills', items: ['Microsoft Office', 'Siebel', 'Salesforce'] },
    { category: 'Relevant Certifications', items: ['Google Data Analytics Professional Certificate'] },
  ],
};

const Header = () => (
  <div className="text-center md:text-left">
  <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 leading-tight tracking-tight">
  {cvData.name}
  </h1>
  <div className="mt-2 text-md text-gray-600">
  <span className="mr-4">{cvData.contact.phone}</span>
  <span>{cvData.contact.email}</span>
  </div>
  <div className="mt-6 p-4 bg-slate-200 rounded-lg shadow-inner">
  <p className="text-sm italic text-gray-700">{cvData.summary}</p>
  </div>
  </div>
);

const WorkExperience = () => {
  const [openItems, setOpenItems] = useState({});

  const toggleItem = (index) => {
    setOpenItems(prev => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <div className="mt-8">
    <h2 className="text-2xl font-bold text-blue-900 border-b-2 border-slate-300 pb-2 mb-4">Work Experience</h2>
    <div className="space-y-6">
    {cvData.experience.map((job, index) => (
      <div key={index} className="p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
      <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleItem(index)}>
      <div>
      <h3 className="text-lg font-semibold text-blue-700">{job.title}</h3>
      <p className="text-sm text-gray-500">{job.company} | {job.duration}</p>
      </div>
      <svg className={`w-5 h-5 text-gray-400 transform transition-transform duration-300 ${openItems[index] ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
      </svg>
      </div>
      {openItems[index] && (
        <ul className="mt-4 text-sm text-gray-700 list-disc list-inside">
        {job.responsibilities.map((responsibility, respIndex) => (
          <li key={respIndex} className="mb-1" dangerouslySetInnerHTML={{ __html: responsibility.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
        ))}
        </ul>
      )}
      </div>
    ))}
    </div>
    </div>
  );
};

const Education = () => (
  <div className="mt-8">
  <h2 className="text-2xl font-bold text-blue-900 border-b-2 border-slate-300 pb-2 mb-4">Education</h2>
  <div className="space-y-4">
  {cvData.education.map((edu, index) => (
    <div key={index} className="p-4 bg-white rounded-lg shadow-md">
    <h3 className="text-lg font-semibold text-blue-700">{edu.institution}</h3>
    <p className="text-sm text-gray-600">{edu.details}</p>
    <p className="text-xs text-gray-500 mt-1">{edu.duration}</p>
    </div>
  ))}
  </div>
  </div>
);

const Skills = () => (
  <div className="mt-8">
  <h2 className="text-2xl font-bold text-blue-900 border-b-2 border-slate-300 pb-2 mb-4">Skills & Certifications</h2>
  <div className="space-y-4">
  {cvData.skills.map((skill, index) => (
    <div key={index}>
    <h3 className="text-lg font-semibold text-blue-700">{skill.category}</h3>
    <div className="flex flex-wrap gap-2 mt-2">
    {skill.items.map((item, itemIndex) => (
      <span key={itemIndex} className="px-3 py-1 text-sm bg-blue-100 text-blue-800 rounded-full font-medium">
      {item}
      </span>
    ))}
    </div>
    </div>
  ))}
  </div>
  </div>
);

const DownloadButton = ({ onDownload, isLoading, isLibsLoaded, showFloating }) => (
  <>
  {/* Full-width button for top of page */}
  <button
  onClick={onDownload}
  disabled={isLoading || !isLibsLoaded}
  className={`absolute top-10 right-10 md:static mt-4 md:mt-0 px-6 py-2 md:block bg-blue-600 text-white font-semibold rounded-full shadow-lg hover:bg-blue-700 transition duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed
    ${showFloating ? 'hidden' : 'block'}`}
    >
    {isLoading ? 'Generating PDF...' : 'Download as PDF'}
    </button>

    {/* Floating circular button for scrolling and mobile */}
    <button
    onClick={onDownload}
    disabled={isLoading || !isLibsLoaded}
    className={`fixed bottom-4 right-4 z-50 w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300
      ${showFloating ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}
      >
      {isLoading ? (
        <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      ) : (
        <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
        <path d="M14 2v6h6"></path>
        <path d="M12 17v-6"></path>
        <path d="M9.5 14.5l2.5 2.5 2.5-2.5"></path>
        </svg>
      )}
      </button>
      </>
);

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [isLibsLoaded, setIsLibsLoaded] = useState(false);
  const [showFloatingButton, setShowFloatingButton] = useState(false);
  const cvRef = useRef();

  useEffect(() => {
    const loadScript = (url, callback) => {
      const script = document.createElement('script');
      script.src = url;
      script.onload = callback;
      script.onerror = () => console.error(`Failed to load script: ${url}`);
      document.head.appendChild(script);
    };

    loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js', () => {
      setIsLibsLoaded(true);
    });

    const handleScroll = () => {
      if (window.scrollY > 150) {
        setShowFloatingButton(true);
      } else {
        setShowFloatingButton(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDownloadPdf = async () => {
    if (!isLibsLoaded) {
      console.log('Libraries not yet loaded. Please wait...');
      return;
    }

    setIsLoading(true);

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    let y = 20;
    const margin = 20;
    const pageWidth = doc.internal.pageSize.getWidth();

    const addText = (text, size, style = 'normal', color = '#000000', x = margin) => {
      doc.setFont('Helvetica', style);
      doc.setFontSize(size);
      doc.setTextColor(color);
      const splitText = doc.splitTextToSize(text, pageWidth - margin * 2);
      doc.text(splitText, x, y);
      y += splitText.length * (size * 0.4);
    };

    const addSectionHeader = (text) => {
      if (y > doc.internal.pageSize.getHeight() - 40) {
        doc.addPage();
        y = margin;
      }
      addText(text, 18, 'bold');
      doc.setDrawColor('#000000');
      doc.line(margin, y - 2, pageWidth - margin, y - 2);
      y += 8;
    };

    const checkPageBreak = (spaceNeeded) => {
      if (y + spaceNeeded > doc.internal.pageSize.getHeight() - margin) {
        doc.addPage();
        y = margin;
      }
    };

    // --- Generate CV Header ---
    doc.setFontSize(24);
    doc.setFont('Helvetica', 'bold');
    doc.setTextColor('#1f2937'); // Dark Gray for title
    doc.text(cvData.name, margin, y);
    y += 10;

    doc.setFontSize(12);
    doc.setFont('Helvetica', 'normal');
    doc.setTextColor('#4b5563'); // Medium Gray for contact info
    doc.text(`${cvData.contact.phone} | ${cvData.contact.email}`, margin, y);
    y += 10;

    checkPageBreak(30);
    doc.setFontSize(10);
    doc.setFont('Helvetica', 'italic');
    doc.setTextColor('#374151'); // Dark Gray for summary
    doc.text(doc.splitTextToSize(cvData.summary, pageWidth - margin * 2), margin, y);
    y += doc.splitTextToSize(cvData.summary, pageWidth - margin * 2).length * 5;
    y += 5;

    // --- Generate Work Experience Section ---
    addSectionHeader('Work Experience');
    cvData.experience.forEach(job => {
      const lineHeight = 5;
      const estimatedResponsibilitiesHeight = job.responsibilities.length * lineHeight * 4;
      checkPageBreak(25 + estimatedResponsibilitiesHeight);

      addText(job.title, 14, 'bold', '#1d4ed8'); // Blue for job titles
      addText(`${job.company} | ${job.duration}`, 12, 'normal', '#4b5563');
      y += 2;

      const bulletIndent = margin + 5;
      const textIndent = bulletIndent + 5;

      job.responsibilities.forEach(resp => {
        const parts = resp.split('**');
        let currentLineY = y;
        let currentLineX = textIndent;

        // Add bullet point
        doc.setFont('Helvetica', 'normal');
        doc.setFontSize(11);
        doc.setTextColor('#374151'); // Dark Gray for responsibility text
        doc.text('•', bulletIndent, currentLineY);

        parts.forEach((part, i) => {
          const style = i % 2 === 1 ? 'bold' : 'normal';
          doc.setFont('Helvetica', style);

          const words = part.split(' ');
          words.forEach(word => {
            if (currentLineX + doc.getTextWidth(word + ' ') > pageWidth - margin) {
              currentLineX = textIndent;
              currentLineY += 4;
              checkPageBreak(4);
            }
            doc.text(word + ' ', currentLineX, currentLineY);
            currentLineX += doc.getTextWidth(word + ' ');
          });
        });
        y = currentLineY + 6;
      });
      y += 5;
    });

    // --- Generate Education Section ---
    addSectionHeader('Education');
    cvData.education.forEach(edu => {
      checkPageBreak(30);
      addText(edu.institution, 14, 'bold', '#1d4ed8'); // Blue for institution names
      addText(edu.details, 12, 'normal', '#4b5563');
      addText(edu.duration, 11, 'normal', '#9ca3af');
      y += 10;
    });

    // --- Generate Skills Section ---
    addSectionHeader('Skills & Certifications');
    cvData.skills.forEach(skill => {
      checkPageBreak(20);
      addText(skill.category, 14, 'bold', '#1d4ed8'); // Blue for skill categories
      addText(skill.items.join(', '), 12, 'normal', '#4b5563');
      y += 10;
    });

    doc.save('Howard_Lee_CV.pdf');
    setIsLoading(false);
  };

  return (
    <>
    <style>
    @import url('https://fonts.googleapis.com/css2?family=Lato:wght@400;700;900&display=swap');
    </style>
    <div className="font-['Lato'] antialiased bg-slate-50 text-gray-800 min-h-screen p-4 sm:p-8 pb-32">
    <div ref={cvRef} className="max-w-4xl mx-auto bg-slate-100 rounded-2xl shadow-xl p-6 sm:p-10">
    <div className="flex flex-col md:flex-row items-center justify-between md:gap-12">
    <Header />
    <DownloadButton
    onDownload={handleDownloadPdf}
    isLoading={isLoading}
    isLibsLoaded={isLibsLoaded}
    showFloating={showFloatingButton}
    />
    </div>
    <WorkExperience />
    <Education />
    <Skills />
    </div>
    </div>
    </>
  );
}
