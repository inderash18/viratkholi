import './Stats.css';
import vkImg2 from './assets/2.webp';

function Stats() {
    return (
        <section id="stats" className="gp-stats">
            <div className="gp-glow-background">18</div>

            <div className="gp-stats-overlay">
                <div className="gp-left-meta animate-up">
                    <div className="meta-tag">TECHNICAL SPECS</div>
                    <p>Aggression. Endurance. The sheer willpower to chase down the impossible. Virat Kohli remains the ultimate benchmark in modern sport.</p>
                </div>

                <div className="gp-main-visual animate-up">
                    <div className="visual-container">
                        <img src={vkImg2} alt="Virat Kohli Stats" className="stats-main-img" />
                        <div className="scanning-line"></div>
                        <div className="corner corners-tl"></div>
                        <div className="corner corners-br"></div>
                    </div>
                </div>

                <div className="gp-right-meta animate-up">
                    <div className="meta-tag">KEY RECORDS</div>
                    <h2>80+ INTL. <span>CENTURIES</span></h2>
                    <p>Redefining consistency across all formats with a hunger that never fades.</p>
                </div>
            </div>

            <div className="gp-stats-footer container">
                <div className="footer-stat-item">
                    <span className="stat-icon">📊</span>
                    <div className="stat-info">
                        <h3>58.6</h3>
                        <p>ODI AVERAGE</p>
                    </div>
                </div>
                <div className="footer-stat-item">
                    <span className="stat-icon">📈</span>
                    <div className="stat-info">
                        <h3>26,000+</h3>
                        <p>INTL RUNS</p>
                    </div>
                </div>
                <div className="footer-stat-item">
                    <span className="stat-icon">⭐</span>
                    <div className="stat-info">
                        <h3>7</h3>
                        <p>TEST DOUBLE TONS</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Stats;
