import './Course.css';

function Course() {
    return (
        <section className="hero">
            <div className="hero-content">
                <h2 className="hero-subtitle">Adventure & Adrenaline</h2>
                <h1 className="hero-title">Extreme Sports <br /> <span>Photography</span></h1>
                <p className="hero-description">
                    Capturing the heart-pounding moments of raw energy and wild nature.
                    From the highest peaks to the deepest oceans.
                </p>
                <div className="hero-btns">
                    <button className="btn-primary">View Portfolio</button>
                    <button className="btn-secondary">Contact Me</button>
                </div>
            </div>
            <div className="image-placeholder">
                {/* User will provide the image here */}
                <span>[ YOUR HERO IMAGE HERE ]</span>
            </div>
        </section>
    );
}

export default Course;
