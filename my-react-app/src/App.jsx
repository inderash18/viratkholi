import Navbar from './navbar'
import Hero from './Hero'
import Stats from './Stats'
import './App.css'
import vkImg1 from './assets/1.jpg'
import vkImg2 from './assets/2.webp'

function App() {
  return (
    <div className="huk-app">
      <Navbar />

      <main>
        <Hero />
        <Stats />

        <section id="biography" className="modern-about container">
          <div className="about-grid">
            <div className="about-image-side">
              <div className="image-stack">
                <div className="img-box secondary">
                  <img src={vkImg2} alt="VK Secondary" className="stack-img" />
                </div>
                <div className="img-box primary">
                  <img src={vkImg1} alt="VK Primary" className="stack-img" />
                  <div className="img-overlay">THE MINDSET</div>
                </div>
              </div>
            </div>
            <div className="about-text-side">
              <span className="tag">Biography of 18</span>
              <h2>Beyond The <br /><span>Boundary</span></h2>
              <div className="para-group">
                <p>Virat Kohli is not just a cricketer; he is a force of nature. His journey represents the transition of Indian cricket from a sport to a religion controlled by fitness and data-driven aggression.</p>
                <p>With 80+ International centuries, he stands alone as the modern heir to the greatest records in the game, driven by a pursuit of perfection that few can match.</p>
              </div>
              <div className="milestone-grid">
                <div className="milestone">
                  <span>2008</span>
                  <p>U-19 WC Captain</p>
                </div>
                <div className="milestone">
                  <span>2011</span>
                  <p>World Cup Winner</p>
                </div>
                <div className="milestone">
                  <span>2023</span>
                  <p>ODI WC Player of Tourn</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="huk-footer">
        <div className="container footer-inner">
          <div className="f-logo">VK.18</div>
          <div className="f-nav-links">
            <a href="#home">HOME</a>
            <a href="#about">BIOGRAPHY</a>
            <a href="#stats">STATISTICS</a>
          </div>
          <div className="socials">
            <a href="#">TWITTER</a>
            <a href="#">INSTAGRAM</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 VK TRIBUTE. DEVELOPED FOR THE GREATEST.</p>
        </div>
      </footer>
    </div>
  );
}

export default App
