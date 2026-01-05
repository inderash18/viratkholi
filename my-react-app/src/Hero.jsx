import './Hero.css';
import vkVideo from './assets/23b8c60c12a1f0b27000fb66fa8a4206_720w.mp4';
import vkImg1 from './assets/1.jpg';

function Hero() {
    return (
        <section className="huk-hero">
            <video autoPlay loop muted className="hero-video">
                <source src={vkVideo} type="video/mp4" />
            </video>
            <div className="video-overlay"></div>

            <div className="huk-glow-circle"></div>

            <div className="hero-content-wrap">
                <div className="hero-left-col animate-up">
                    <span className="vision-tag">THE LEGACY OF 18</span>
                    <h1 className="main-word">CHASE</h1>
                    <p className="sub-description">
                        Excellence is not a skill, it is an attitude. Capturing the raw intensity of the modern master.
                    </p>

                    <div className="swipe-indicator">
                        <div className="arrow-circle">
                            <span className="arrow">→</span>
                        </div>
                        <span className="swipe-text">Scroll Down</span>
                    </div>
                </div>

                <div className="hero-visual-side">
                    <div className="portrait-container">
                        <div className="portrait-frame">
                            <img src={vkImg1} alt="Virat Kohli" className="vk-portrait-img" />
                            <div className="frame-border"></div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="hero-bottom-bar">
                <div className="progress-indicator">
                    <span className="num">02</span>
                    <div className="steps">
                        <div className="step active"></div>
                        <div className="step"></div>
                        <div className="step"></div>
                        <div className="step"></div>
                    </div>
                    <span className="num">18</span>
                </div>
            </div>
        </section>
    );
}

export default Hero;
