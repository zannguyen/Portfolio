import "./App.css";

// ==========================================
// PORTFOLIO - CẤU TRÚC MỚI
// ==========================================
// Chúng ta sẽ xây dựng từng phần theo các bước:
//   Bước 2: Navigation / Header
//   Bước 3: Hero Section
//   Bước 4: About Section
//   Bước 5: Skills Section
//   Bước 6: Projects Section
//   Bước 7: Contact Section + Footer

function App() {
  return (
    <>
      <nav>
        <a href="#" className="nav-logo">
          NVN.dev
        </a>
        <ul className="nav-links">
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#experience">Experience</a>
          </li>
          <li>
            <a href="#skills">Skills</a>
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href="#Contact">Contact</a>
          </li>
        </ul>
      </nav>

      <section id="hero">
        <div className="hero-bg-text">DEV</div>
        <div className="hero-tag">Full-Stack Developer</div>
        <h1 className="hero-name">
          <span>NGUYEN</span> VAN <em>NGUYEN</em>
        </h1>
        <p className="hero-role">
          Xây dựng những trải nghiệm kỹ thuật số đẹp và hiệu quả. Đam mê với
          clean code, tư duy sáng tạo, và những sản phẩm có tác động thực sự.
        </p>
        <div className="hero-cta">
          <a href="#projects" className="btn-primary">
            <span>Xem dự án</span>
            <span>→</span>
          </a>
          <a href="#contact" className="btn-secondary">
            Liên hệ ngay
          </a>
        </div>
        <div className="hero-scroll">
          <div className="scroll-line"></div>
          Scroll to explore
        </div>
        <div className="hero-stats">
          {/* Năm kinh nghiệm */}
          <div className="stat-item">
            <div className="stat-num">
              3<sup>+</sup>
            </div>
            <div className="stat-label">Năm kinh nghiệm</div>
          </div>
          {/* Dự án hoàn thành */}
          <div className="stat-item">
            <div className="stat-num">
              20<sup>+</sup>
            </div>
            <div className="stat-label">Dự án hoàn thành</div>
          </div>
          {/* Khách hàng */}
          <div className="stat-item">
            <div className="stat-num">
              10<sup>+</sup>
            </div>
            <div className="stat-label">Khách hàng</div>
          </div>
        </div>
      </section>

      {/* Bước 4: About Section */}
      <section id="about"></section>

      {/* Bước 5: Skills Section */}
      <section id="skills"></section>

      {/* Bước 6: Projects Section */}
      <section id="projects"></section>

      {/* Bước 7: Contact Section */}
      <section id="contact"></section>

      {/* Footer */}
      <footer></footer>
    </>
  );
}

export default App;
