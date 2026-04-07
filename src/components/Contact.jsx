import { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Dummy submit act
        alert(`Thanks for your message, ${formData.name}!`);
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <section id="contact" className="contact-section">
            <div className="container">
                <h2 className="section-title">
                    Get In <span className="text-gradient">Touch</span>
                </h2>

                <div className="contact-container">
                    <div className="contact-info glass-panel animate-fade-in" style={{ animationDelay: '0.1s' }}>
                        <h3>Let's talk about everything!</h3>
                        <p>
                            Feel free to get in touch with me. I am always open to discussing new projects, creative ideas or opportunities to be part of your visions.
                        </p>

                        <div className="info-items">
                            <div className="info-item">
                                <span className="info-icon">📧</span>
                                <div>
                                    <h4>Mail Me</h4>
                                    <p>manigammohan2006@gmail.com</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <span className="info-icon">📞</span>
                                <div>
                                    <h4>Call Me</h4>
                                    <p>+91-9014259560</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <span className="info-icon">📍</span>
                                <div>
                                    <h4>Location</h4>
                                    <p>Vallabha Rayapadu</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="contact-form glass-panel animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        <div className="form-group">
                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <input
                                type="email"
                                name="email"
                                placeholder="Your Email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <textarea
                                name="message"
                                placeholder="Message"
                                rows="6"
                                value={formData.message}
                                onChange={handleChange}
                                required
                            ></textarea>
                        </div>
                        <button type="submit" className="btn-primary submit-btn">
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
