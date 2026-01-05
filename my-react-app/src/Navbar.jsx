import './navbar.css';

function Navbar() {
    return (
        <nav className="huk-nav">
            <div className="nav-inner">
                <div className="nav-logo">
                    <div className="logo-box">VK</div>
                    <div className="logo-text">KHOLI</div>
                </div>

                <div className="nav-center">
                    <a href="#about">ABOUT</a>
                    <a href="#stats">STATS</a>
                    <a href="#gallery">GALLERY</a>
                </div>

                <div className="nav-right">
                    <div className="hamburger">
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;