import './About.css';

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="container">
                <h2 className="section-title">
                    About <span className="text-gradient">Me</span>
                </h2>

                <div className="about-grid">
                    <div className="glass-panel about-card animate-fade-in stagger-1">
                        <div className="icon">🎓</div>
                        <h3>B-Tech AI & ML</h3>
                        <p>2023 – 2027</p>
                        <span>GMR Institute of Technology</span>
                    </div>

                    <div className="glass-panel about-card animate-fade-in stagger-2">
                        <div className="icon">🏛️</div>
                        <h3>Intermediate (MPC)</h3>
                        <p>2021 – 2023</p>
                        <span>Sri Chaitanya Junior College</span>
                    </div>

                    <div className="glass-panel about-card animate-fade-in stagger-3">
                        <div className="icon">🏫</div>
                        <h3>SSC (10th)</h3>
                        <p>Completed 2021</p>
                        <span>Bhashyam High School</span>
                    </div>
                </div>

                <div className="about-text glass-panel animate-fade-in stagger-4">
                    <p>
                        I am <strong>M. Chandra Mohan</strong>, a pre-final year B-Tech student specializing in Artificial Intelligence and Machine Learning at GMR Institute of Technology. I am deeply passionate about turning raw data into actionable insights utilizing tools like Python and SQL.
                    </p>
                    <p>
                        My experience spans full-stack Python development and AI modeling. Recently, I interned at <strong>Data Valley Pvt. Ltd.</strong>, where I worked on building dynamic web applications. I am actively seeking a Data Science or Analytics internship to continue applying my skills to real-world problems and creating impactful, data-driven solutions.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default About;
