import './Skills.css';

const Skills = () => {
    const aiSkills = [
        { name: 'Python', level: 95 },
        { name: 'Machine Learning', level: 80 },
        { name: 'Artificial Intelligence', level: 75 },
        { name: 'Problem Solving', level: 85 },
    ];

    const techSkills = [
        { name: 'SQL', level: 80 },
        { name: 'Visualization Tools', level: 75 },
        { name: 'C Language', level: 85 },
        { name: 'Full Stack Basics', level: 70 },
    ];

    return (
        <section id="skills" className="skills-section">
            <div className="container">
                <h2 className="section-title">
                    My <span className="text-gradient">Skills</span>
                </h2>

                <div className="skills-container">
                    <div className="skills-card glass-panel animate-fade-in stagger-1">
                        <h3 className="skills-heading">AI & Machine Learning</h3>
                        <div className="skills-list">
                            {aiSkills.map((skill, index) => (
                                <div key={index} className="skill-item">
                                    <div className="skill-info">
                                        <span>{skill.name}</span>
                                        <span>{skill.level}%</span>
                                    </div>
                                    <div className="skill-bar-bg">
                                        <div
                                            className="skill-bar-fill"
                                            style={{ width: `${skill.level}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="skills-card glass-panel animate-fade-in stagger-2">
                        <h3 className="skills-heading">Programming & Tools</h3>
                        <div className="skills-list">
                            {techSkills.map((skill, index) => (
                                <div key={index} className="skill-item">
                                    <div className="skill-info">
                                        <span>{skill.name}</span>
                                        <span>{skill.level}%</span>
                                    </div>
                                    <div className="skill-bar-bg">
                                        <div
                                            className="skill-bar-fill"
                                            style={{ width: `${skill.level}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="tech-stack">
                    <h3>Certifications & Soft Skills</h3>
                    <div className="tags glass-panel">
                        <span className="tag">Problem Solving</span>
                        <span className="tag">Communication Skills</span>
                        <span className="tag">Joy of Computing in Python (NPTEL)</span>
                        <span className="tag">CVPR - L&T LearnKonnect</span>
                        <span className="tag">Prompt Engineering (Coursera)</span>
                        <span className="tag">Introduction to Generative AI (Coursera)</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
