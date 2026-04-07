import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: 'Python Full Stack Intern',
            desc: 'Completed an internship at Data Valley Pvt. Ltd. Focused on Python Full Stack Development, building dynamic web applications. Gained exposure to frontend and backend technologies, databases, and API integration within real-world workflows.',
            tech: ['Python', 'Full Stack', 'Databases', 'API Integration'],
            date: 'June 2025',
            type: 'Internship'
        },
        {
            title: 'Personal Portfolio Website',
            desc: 'Developed a sleek, modern portfolio defining responsive details. Showcases technical skills, AI internships, and projects using advanced design elements, glassmorphism, and interactive animations.',
            tech: ['React', 'CSS3', 'Framer Motion', 'Modern UI'],
            date: '2025',
            type: 'Web Project'
        }
    ];

    return (
        <section id="projects" className="projects-section">
            <div className="container">
                <h2 className="section-title">
                    Experience & <span className="text-gradient">Projects</span>
                </h2>

                <div className="projects-grid">
                    {projects.map((item, i) => (
                        <div key={i} className={`project-card glass-panel animate-fade-in stagger-${(i % 4) + 1}`}>
                            <div className="project-header">
                                <span className="project-type">{item.type}</span>
                                <span className="project-date">{item.date}</span>
                            </div>
                            <h3 className="project-title">{item.title}</h3>
                            <p className="project-desc">{item.desc}</p>

                            <div className="project-tech">
                                {item.tech.map((t, idx) => (
                                    <span key={idx} className="tech-badge">{t}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
