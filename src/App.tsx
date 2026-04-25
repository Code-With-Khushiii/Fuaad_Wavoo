import { useState, useEffect } from 'react';
import { ChevronDown, Target, TrendingUp, Mail, Phone, Menu, Linkedin, Users, Lightbulb, Rocket, ExternalLink, X } from 'lucide-react';

const summary = "Semiconductor Process Engineer with hands-on cleanroom experience in CMOS/PMOS fabrication across 5+ process stages, specializing in lithography, RIE etch, and thin film deposition including LPCVD, PECVD, and PVD. Applied DOE and SPC to reduce process variation and improve critical dimension uniformity by 10%+, strengthening process stability and yield performance. Utilized SEM, surface profile measurement, and film thickness measurement to analyze defects and optimize process parameters, improving pattern fidelity in wafer-level manufacturing.";

const experience = [
  {
    company: "Meridian Technology Solutions",
    role: "Junior Data Analyst (Process & Analytics Focus)",
    location: "New York, NY (Remote)",
    dates: "Feb 2026 - Present",
    highlights: [
      "Identified process anomalies, performance drift, and system-level variation using statistical analysis on structured and semi-structured datasets, improving early detection of deviations across key workflows.",
      "Performed root cause analysis on recurring deviations and inconsistencies, isolating failure points and improving process reliability across process workflows.",
      "Monitored 10+ key performance indicators to track process stability, detect variation trends, and drive continuous process improvement initiatives across key workflows.",
      "Translated analytical findings into process-focused recommendations and presented actionable insights to cross-functional stakeholders, improving consistency and reducing inefficiencies across process-driven workflows."
    ]
  }
];

const projects = [
  {
    title: "PMOS & CMOS Transistor Fabrication",
    subtitle: "Cleanroom fabrication across oxidation, lithography, etch, thin films, and metal deposition",
    category: "Process Integration",
    introduction: "Led end-to-end PMOS and CMOS fabrication in a cleanroom environment across 5+ process steps, including oxidation, lithography, etching, thin film deposition, and metal deposition, building hands-on experience in wafer-level process integration.",
    problem: "Integrated transistor fabrication requires tight control across sequential process stages to maintain film quality, pattern fidelity, and device-level consistency.",
    objective: "Execute wafer-level PMOS and CMOS fabrication while identifying process variation sources and strengthening process stability across key manufacturing steps.",
    methodology: [
      "Executed oxidation, lithography, etching, thin film deposition, and metal deposition process steps.",
      "Applied SPC and DOE to identify process variation sources across fabrication stages.",
      "Used SEM, film thickness measurement, and surface profile measurement to evaluate film quality and pattern fidelity.",
      "Assessed process stability and wafer-level integration quality through measurement-backed analysis."
    ],
    results: [
      "Built hands-on experience across 5+ semiconductor process stages.",
      "Strengthened process control understanding across lithography, etch, and thin film workflows.",
      "Improved wafer-level process assessment using metrology and characterization data."
    ],
    conclusion: "Demonstrated end-to-end cleanroom process integration capability across PMOS and CMOS transistor fabrication."
  },
  {
    title: "Lithography Process Engineering",
    subtitle: "ASML i-line stepper focus-exposure matrix studies and process window optimization",
    category: "Lithography",
    introduction: "Performed focus-exposure matrix studies using ASML i-line stepper-based lithography to define process window and optimize exposure conditions, improving dimensional uniformity by approximately 10%.",
    problem: "Lithography process drift can reduce critical dimension uniformity, degrade resist profiles, and create downstream etch fidelity issues.",
    objective: "Optimize exposure conditions and improve dimensional uniformity while strengthening patterning accuracy across lithography runs.",
    methodology: [
      "Performed focus-exposure matrix studies using ASML i-line stepper-based lithography.",
      "Defined process window and optimized exposure conditions.",
      "Collaborated with team members to control process variation and evaluate resist profiles.",
      "Validated patterning accuracy to support downstream etch fidelity."
    ],
    results: [
      "Improved dimensional uniformity by approximately 10%.",
      "Strengthened patterning accuracy through controlled exposure optimization.",
      "Improved process-window understanding for lithography runs."
    ],
    conclusion: "Demonstrated lithography process engineering capability through FEM-based process-window definition and exposure optimization."
  },
  {
    title: "Dry Etch Process Optimization",
    subtitle: "DOE-driven RIE optimization for etch selectivity and profile control",
    category: "Etch Engineering",
    introduction: "Led DOE-driven RIE process optimization across key parameters, including pressure, RF power, and gas chemistry, improving etch selectivity and profile control in plasma etch processes.",
    problem: "Dry etch processes require careful balancing of selectivity, uniformity, defect performance, and profile control to ensure consistent pattern transfer.",
    objective: "Optimize RIE process parameters and characterize etch performance to improve pattern transfer consistency.",
    methodology: [
      "Designed DOE studies across pressure, RF power, and gas chemistry.",
      "Characterized etch defects, uniformity, and profile performance.",
      "Used SEM and surface profile measurement to evaluate process results.",
      "Applied targeted process adjustments based on characterization data."
    ],
    results: [
      "Improved etch selectivity and profile control in plasma etch processes.",
      "Enabled targeted process tuning through SEM and profilometry insights.",
      "Improved pattern transfer consistency across etch runs."
    ],
    conclusion: "Demonstrated dry etch process optimization using DOE, RIE parameter tuning, and metrology-driven feedback."
  }
];

const skillCategories = [
  {
    icon: Target,
    title: 'Lithography & Patterning',
    skills: ['ASML i-line Stepper', 'GCA Stepper', 'Contact Aligner', 'Photolithography', 'Photoresist Processing', 'BARC', 'Exposure Optimization', 'SVG Track (Coat/Develop)']
  },
  {
    icon: TrendingUp,
    title: 'Etch & Thin Films',
    skills: ['RIE', 'CF4', 'C2F6', 'CHF3', 'Wet Etch', 'RCA Clean', 'LPCVD', 'PECVD', 'PVD', 'Sputtering', 'Evaporation']
  },
  {
    icon: Users,
    title: 'Process Engineering',
    skills: ['Yield Analysis', 'Failure Analysis', 'Root Cause Analysis', 'Design of Experiments (DOE)', 'Statistical Process Control (SPC)']
  },
  {
    icon: Lightbulb,
    title: 'Characterization & Software',
    skills: ['SEM', 'Nanometric Spectrometer', 'Tencor P-2 Profilometer', 'Resistivity Mapping', 'Optical Film Characterization', 'JMP', 'MATLAB', 'Python', 'Silvaco Athena', 'Silvaco Atlas', 'PROLITH', 'Microsoft Office']
  }
];

const education = [
  {
    school: "Rochester Institute of Technology, Kate Gleason College of Engineering",
    degree: "Master of Science, Microelectronics Engineering",
    location: "Rochester, NY",
    dates: "Aug 2022 - Dec 2024",
    details: "Graduate training focused on microelectronics engineering, semiconductor processing, and cleanroom fabrication."
  },
  {
    school: "Visvesvaraya Technological University, New Horizon College of Engineering",
    degree: "Bachelor of Engineering, Electronics and Communication Engineering",
    location: "Bangalore, India",
    dates: "Aug 2016 - Aug 2020",
    details: "Undergraduate engineering foundation in electronics and communication engineering."
  }
];

const papers: { title: string; publication: string; year: string; link: string }[] = [];
const certifications: { title: string; platform: string; description: string; link?: string }[] = [];

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      const sections = ['hero', 'summary', 'experience', 'projects', 'skills', 'education', ...(papers.length > 0 ? ['papers'] : []), ...(certifications.length > 0 ? ['certifications'] : []), 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'summary', label: 'Summary' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'Education' },
    ...(papers.length > 0 ? [{ id: 'papers', label: 'Papers' }] : []),
    ...(certifications.length > 0 ? [{ id: 'certifications', label: 'Certificate' }] : []),
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <div className="min-h-screen bg-cream overflow-x-auto">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-md border-b border-brown/20">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-xl md:text-2xl font-display text-black tracking-wide">
              FUAAD WAVOO
            </div>

            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-light tracking-wide transition-colors duration-300 ${activeSection === item.id
                    ? "text-black font-medium"
                    : "text-brown hover:text-black"
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              className="md:hidden text-black"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden mt-4 flex flex-col space-y-4 border-t border-brown/20 pt-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className="text-left text-brown hover:text-black transition"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      <section id="hero" className="pt-32 pb-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="mb-12">
              <img
                src="images/image.png"
                alt="Fuaad Wavoo"
                className="w-36 h-36 rounded-full mx-auto mb-6 object-cover border-4 border-brown/30 shadow-lg"
              />
            </div>
            <h1 className="text-5xl md:text-6xl font-display text-black mb-6 tracking-wide">
              FUAAD WAVOO
            </h1>
            <div className="text-lg text-brown mb-2 font-light tracking-widest">
              Semiconductor Process Engineer | Lithography, Etch & Thin Films | Cleanroom
            </div>
            <div className="text-sm uppercase tracking-[0.3em] text-brown/80 mb-1">
              ROCHESTER, NY, USA
            </div>
            <div className="w-24 h-0.5 bg-brown mx-auto mb-10"></div>
            <p className="text-lg text-brown mb-10 max-w-4xl mx-auto leading-relaxed font-light">
              {summary}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button
                onClick={() => scrollToSection('experience')}
                className="bg-black text-white px-10 py-4 font-light tracking-wide hover:bg-brown transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                VIEW EXPERIENCE
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="border border-black text-black px-10 py-4 font-light tracking-wide hover:bg-black hover:text-white transition-all duration-300"
              >
                CONTACT
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16 text-center">
            {[
              { label: 'PROCESS STAGES', value: '5+', detail: 'CMOS/PMOS Fabrication' },
              { label: 'CD UNIFORMITY', value: '10%+', detail: 'Improvement Through DOE/SPC' },
              { label: 'KEY INDICATORS', value: '10+', detail: 'Process Stability Tracking' }
            ].map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-sm shadow-sm border border-brown/10">
                <div className="text-xs tracking-widest text-brown/70 mb-2">{stat.label}</div>
                <div className="text-3xl font-display text-black mb-1">{stat.value}</div>
                <div className="text-sm text-brown font-light">{stat.detail}</div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <ChevronDown
              className="w-6 h-6 text-brown/60 mx-auto animate-bounce cursor-pointer hover:text-black transition-colors"
              onClick={() => scrollToSection('summary')}
            />
          </div>
        </div>
      </section>

      <section id="summary" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">SUMMARY</h2>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              Semiconductor process engineering experience across lithography, dry etch, thin film deposition, metrology, and process analytics.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: Target,
                title: 'Lithography & Patterning',
                detail: 'Hands-on experience with ASML i-line stepper lithography, focus-exposure matrix studies, photoresist processing, BARC, and exposure optimization to improve dimensional uniformity.'
              },
              {
                icon: Rocket,
                title: 'Etch & Thin Films',
                detail: 'Process experience across RIE, wet etch, RCA clean, LPCVD, PECVD, PVD, sputtering, and evaporation with focus on selectivity, profile control, and film quality.'
              },
              {
                icon: Lightbulb,
                title: 'Process Control',
                detail: 'Applied DOE, SPC, root cause analysis, SEM, profilometry, film thickness measurement, and KPI tracking to reduce variation and strengthen process stability.'
              }
            ].map((card, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10 text-center">
                <div className="w-14 h-14 bg-black mx-auto mb-6 flex items-center justify-center">
                  <card.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-display text-black mb-4 tracking-wide">{card.title.toUpperCase()}</h3>
                <p className="text-brown leading-relaxed font-light">{card.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">WORK EXPERIENCE</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              Process-focused analytics experience supporting anomaly detection, root cause analysis, KPI monitoring, and continuous improvement.
            </p>
          </div>
          <div className="space-y-10">
            {experience.map((role, index) => (
              <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{role.role}</h3>
                    <p className="text-brown font-medium">{role.company}</p>
                  </div>
                  <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                    {role.location} | {role.dates}
                  </div>
                </div>
                <ul className="space-y-3">
                  {role.highlights.map((highlight, i) => (
                    <li key={i} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">-</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">PROJECTS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Cleanroom process integration, lithography engineering, and dry etch optimization projects.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-cream p-6 rounded-sm hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                onClick={() => setSelectedProject(index)}
              >
                <div className="mb-3">
                  <span className="text-xs font-medium text-brown bg-white px-3 py-1 tracking-wide">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-display text-black mb-3 tracking-wide leading-tight">
                  {project.title}
                </h3>
                <p className="text-sm text-brown mb-4 font-light">
                  {project.subtitle}
                </p>
                <p className="text-brown leading-relaxed font-light text-sm line-clamp-3">
                  {project.introduction}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-brown font-light">
              Interested in process methodology or project details?
              <button
                onClick={() => scrollToSection('contact')}
                className="text-black ml-1 font-regular italic"
              >
                Reach out for more information.
              </button>
            </p>
          </div>
        </div>
      </section>

      {selectedProject !== null && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-4xl max-h-[90vh] overflow-y-auto rounded-sm">
            <div className="sticky top-0 bg-white border-b border-brown/20 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-display text-black tracking-wide">
                {projects[selectedProject].title}
              </h2>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-brown hover:text-black transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-8">
              <div>
                <span className="text-sm font-medium text-brown bg-cream px-3 py-1 tracking-wide">
                  {projects[selectedProject].category}
                </span>
                <p className="text-brown font-light mt-2">
                  {projects[selectedProject].subtitle}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">INTRODUCTION</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].introduction}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">PROBLEM STATEMENT</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].problem}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">OBJECTIVE</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].objective}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">METHODOLOGY</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].methodology.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">-</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">RESULTS</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].results.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">-</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">CONCLUSION</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].conclusion}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <section id="skills" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">SKILLS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Semiconductor process, characterization, and analytical toolset
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {skillCategories.map((category, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-black mx-auto mb-8 flex items-center justify-center">
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-display text-black mb-6 tracking-wide">{category.title.toUpperCase()}</h3>
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-sm text-brown font-light">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display text-black mb-6 tracking-wide">EDUCATION</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{edu.school}</h3>
                    <p className="text-brown font-medium">{edu.degree}</p>
                  </div>
                  <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                    {edu.location} | {edu.dates}
                  </div>
                </div>
                <p className="text-brown leading-relaxed font-light">
                  {edu.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {papers.length > 0 && (
        <section id="papers" className="py-24 bg-cream">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-display text-black mb-6 tracking-wide">PAPERS PUBLISHED</h2>
              <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
              <p className="text-lg text-brown max-w-2xl mx-auto font-light">
                Research and publications in semiconductor processing and microelectronics.
              </p>
            </div>
            <div className="space-y-8">
              {papers.map((paper, index) => (
                <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                  <h3 className="text-xl font-display text-black tracking-wide mb-2">{paper.title}</h3>
                  <p className="text-brown font-medium mb-2">{paper.publication} | {paper.year}</p>
                  <a
                    href={paper.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brown font-light hover:text-black transition-colors hover:underline inline-flex items-center"
                  >
                    View Paper <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {certifications.length > 0 && (
        <section id="certifications" className="py-24 bg-white">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-display text-black mb-6 tracking-wide">CERTIFICATIONS</h2>
              <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
            </div>
            <div className="space-y-8">
              {certifications.map((cert, index) => (
                <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
                  <h3 className="text-2xl font-display text-black tracking-wide">{cert.title}</h3>
                  <p className="text-brown font-medium">{cert.platform}</p>
                  <p className="text-brown leading-relaxed font-light">{cert.description}</p>
                  {cert.link && (
                    <a href={cert.link} target="_blank" rel="noopener noreferrer" className="text-brown leading-relaxed font-light hover:text-black transition-colors hover:underline">
                      View Certificate <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="contact" className="py-24 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display mb-8 tracking-wide">CONTACT</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-xl text-white/80 max-w-3xl mx-auto font-light">
              Let's discuss semiconductor process engineering, lithography, etch, thin films, or cleanroom manufacturing opportunities.
            </p>
          </div>

          <div className="flex flex-col items-center space-y-8 max-w-md mx-auto">
            <div className="flex items-center">
              <Phone className="w-6 h-6 text-brown mr-6" />
              <a
                href="tel:+15852902773"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                +1 (585) 290-2773
              </a>
            </div>
            <div className="flex items-center">
              <Linkedin className="w-6 h-6 text-brown mr-6" />
              <a
                href="https://www.linkedin.com/in/fuaadwavoo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </div>
            <div className="flex items-center">
              <Mail className="w-6 h-6 text-brown mr-6" />
              <a
                href="mailto:fuaadwav@gmail.com"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                fuaadwav@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-brown text-white/80 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="font-light tracking-wide">
            (c) 2026 Fuaad Wavoo | Semiconductor Process Engineering.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

