import { useState, useEffect } from 'react';
import './Hero.css';
import profileImg from '../assets/profile.png';

const Hero = () => {
    const roles = ["AI & ML Student", "Python Developer", "Data Science Enthusiast", "Problem Solver"];
    const [roleIndex, setRoleIndex] = useState(0);
    const [displayText, setDisplayText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [typingSpeed, setTypingSpeed] = useState(150);

    useEffect(() => {
        const handleTyping = () => {
            const currentRole = roles[roleIndex];
            if (isDeleting) {
                setDisplayText(currentRole.substring(0, displayText.length - 1));
                setTypingSpeed(100);
            } else {
                setDisplayText(currentRole.substring(0, displayText.length + 1));
                setTypingSpeed(150);
            }

            if (!isDeleting && displayText === currentRole) {
                setTimeout(() => setIsDeleting(true), 1500);
            } else if (isDeleting && displayText === '') {
                setIsDeleting(false);
                setRoleIndex((prev) => (prev + 1) % roles.length);
            }
        };

        const timer = setTimeout(handleTyping, typingSpeed);
        return () => clearTimeout(timer);
    }, [displayText, isDeleting, roleIndex, roles, typingSpeed]);

    return (
        <section id="home" className="hero-section">
            <div className="container hero-container">
                <div className="hero-content animate-fade-in">
                    <p className="hero-greeting">Hello, I'm</p>
                    <h1 className="hero-title">
                        <span className="text-gradient">M. Chandra</span> Mohan
                    </h1>
                    <h2 className="hero-role">
                        I'm a <span className="typed-text">{displayText}</span>
                        <span className="cursor">|</span>
                    </h2>
                    <p className="hero-description">
                        Pre-final year B-Tech (AI & ML) student passionate about turning data into actionable insights using Python, SQL, and visualization tools. Seeking a Data Science/Analytics Internship to apply skills in analysis, predictive modeling, and interactive dashboards.
                    </p>
                    <div className="hero-cta">
                        <a href="#projects" className="btn-primary">View My Work</a>
                        <a href="#contact" className="btn-outline">Contact Me</a>
                    </div>
                </div>

                <div className="hero-image-wrapper animate-fade-in stagger-2">
                    <div className="glass-panel profile-glass">
                        <img src={profileImg} alt="M. Chandra Mohan - AI/ML Student" className="profile-img" />
                    </div>
                    <div className="floating-bubble bubble-1"></div>
                    <div className="floating-bubble bubble-2"></div>
                    <div className="floating-bubble bubble-3"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
