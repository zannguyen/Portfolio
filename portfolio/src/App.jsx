import "./App.css";
import myPhoto from "./assets/myphoto.jpg";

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

      {/* Thanh chaỵ công nghệ */}
      <div className="marquee-wrap">
        <div className="marquee-track">
          <span className="marquee-item">
            <span className="dot"></span>React.js
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Node.js
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Typescript
          </span>
          <span className="marquee-item">
            <span className="dot"></span>PostgreSQL
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Docker
          </span>
          <span className="marquee-item">
            <span className="dot"></span>AWS
          </span>
          <span className="marquee-item">
            <span className="dot"></span>GraphQL
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Next.js
          </span>
          {/* Lap lai */}
          <span className="marquee-item">
            <span className="dot"></span>React.js
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Node.js
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Typescript
          </span>
          <span className="marquee-item">
            <span className="dot"></span>PostgreSQL
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Docker
          </span>
          <span className="marquee-item">
            <span className="dot"></span>AWS
          </span>
          <span className="marquee-item">
            <span className="dot"></span>GraphQL
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Next.js
          </span>
        </div>
      </div>

      {/* Bước 4: About Section */}
      <section id="about">
        {/* Bên trái: Hình ảnh + decorations */}
        <div className="about-visual">
          <div className="about-img-frame">
            <img src={myPhoto} alt="Nguyen Van Nguyen" className="about-img" />
          </div>
          <div className="about-corner tl"></div>
          <div className="about-corner br"></div>
          <div className="about-badge">Available for work ✦</div>
        </div>

        {/* Bên phải: Nội dung */}
        <div className="about-content">
          <div className="section-tag">About me</div>
          <h2 className="section-title">
            Code.
            <br />
            Create.
            <br />
            <span className="accent-text">Impact.</span>
          </h2>
          <p className="about-text">
            Tôi là một Full-stack Developer với hơn 1 năm kinh nghiệm xây dựng
            các ứng dụng web từ ý tưởng đến production. Tôi tin rằng code tốt
            không chỉ là code chạy được - mà là code có thể maintain, scale, và
            đọc được bởi người khác.
          </p>
          <div className="about-info">
            <div className="info-item">
              <label>Họ tên</label>
              <span>Nguyễn Văn Nguyên</span>
            </div>
            <div className="info-item">
              <label>Địa điểm</label>
              <span>Đà Nẵng, Việt Nam</span>
            </div>
            <div className="info-item">
              <label>Email</label>
              <span>nguyen2406gl@gmail.com</span>
            </div>
            <div className="info-item">
              <label>Trạng thái</label>
              <span className="accent-text">● Open to work</span>
            </div>
            <div className="info-item">
              <label>Học vấn</label>
              <span>Kỹ sư phần mềm - Đại học Duy Tân</span>
            </div>
            <div className="info-item">
              <label>Ngoại ngữ</label>
              <span>6.0 IELTS</span>
            </div>
          </div>
          <a href="#" className="btn-primary">
            <span>Tải CV của tôi</span>
            <span>↓</span>
          </a>
        </div>
      </section>
      <div className="marquee-wrap">
        <div className="marquee-track">
          <span className="marquee-item">
            <span className="dot"></span>React.js
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Node.js
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Typescript
          </span>
          <span className="marquee-item">
            <span className="dot"></span>PostgreSQL
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Docker
          </span>
          <span className="marquee-item">
            <span className="dot"></span>AWS
          </span>
          <span className="marquee-item">
            <span className="dot"></span>GraphQL
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Next.js
          </span>
          {/* Lap lai */}
          <span className="marquee-item">
            <span className="dot"></span>React.js
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Node.js
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Typescript
          </span>
          <span className="marquee-item">
            <span className="dot"></span>PostgreSQL
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Docker
          </span>
          <span className="marquee-item">
            <span className="dot"></span>AWS
          </span>
          <span className="marquee-item">
            <span className="dot"></span>GraphQL
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Next.js
          </span>
        </div>
      </div>

      <section id="goals">
        <div className="goals-inner">
          <div className="goals-quote-wrap">
            <div className="section-tag-1">Mục tiêu</div>
            <div className="goals-quote">
              Trở thành Senior Developer & Xây dựng sản phẩm có tác động thực
              sự.
            </div>
          </div>
          <div className="goals-grid">
            <div className="goal-card">
              <div className="goal-icon">🚀</div>
              <div className="goal-title">Technical Excellence</div>
              <p className="goal-desc">
                Master system design và architecture để xây dựng các hệ thống
                scalable, reliable.
              </p>
            </div>
            <div className="goal-card">
              <div className="goal-icon">🌍</div>
              <div className="goal-title">Global Impact</div>
              <p className="goal-desc">
                Contribute vào các open-source projects và xây dựng sản phẩm có
                người dùng toàn cầu.
              </p>
            </div>
            <div className="goal-card">
              <div className="goal-icon">📚</div>
              <div className="goal-title">Continuous Learning</div>
              <p className="goal-desc">
                Luôn cập nhật công nghệ mới: AI/ML integration, Web3, Edge
                Computing.
              </p>
            </div>
            <div className="goal-card">
              <div className="goal-icon">👥</div>
              <div className="goal-title">Team Leadership</div>
              <p className="goal-desc">
                Phát triển kỹ năng leadership để dẫn dắt team và mentor các
                junior developers.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee-wrap">
        <div className="marquee-track">
          <span className="marquee-item">
            <span className="dot"></span>React.js
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Node.js
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Typescript
          </span>
          <span className="marquee-item">
            <span className="dot"></span>PostgreSQL
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Docker
          </span>
          <span className="marquee-item">
            <span className="dot"></span>AWS
          </span>
          <span className="marquee-item">
            <span className="dot"></span>GraphQL
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Next.js
          </span>
          {/* Lap lai */}
          <span className="marquee-item">
            <span className="dot"></span>React.js
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Node.js
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Typescript
          </span>
          <span className="marquee-item">
            <span className="dot"></span>PostgreSQL
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Docker
          </span>
          <span className="marquee-item">
            <span className="dot"></span>AWS
          </span>
          <span className="marquee-item">
            <span className="dot"></span>GraphQL
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Next.js
          </span>
        </div>
      </div>

      <section id="experience">
        <div className="experience-wrap">
          <div className="section-header">
            <div>
              <div className="section-tag">Experience</div>
              <h2 className="section-title">
                Kinh nghiệm <br />
                làm việc
              </h2>
            </div>
            <div className="section-date">2023-PRESENT</div>
          </div>
          <div className="experience-list">
            <div className="exp-item">
              <div className="exp-meta">
                <div className="exp-period">2023 - Hiện tại</div>
                <div className="exp-company">TechViet Corp</div>
              </div>
              <div className="exp-content">
                <div className="exp-title">Junior Frontend Developer</div>
                <p className="exp-desc">
                  Hoàn thành dự án cùng team frontend gồm 5 người, thiết kế kiến
                  trúc micro-frontend cho hệ thống e-commerce với hơn 500K người
                  dùng hàng tháng.
                </p>
                <div className="exp-tags">
                  <span className="exp-tag">React</span>
                  <span className="exp-tag">TypeScript</span>
                  <span className="exp-tag">Next.js</span>
                  <span className="exp-tag">GraphQL</span>
                </div>
              </div>
            </div>
            <div className="exp-item">
              <div className="exp-meta">
                <div className="exp-period">2022 — 2023</div>
                <div className="exp-company">StartupX Việt Nam</div>
              </div>
              <div className="exp-content">
                <div className="exp-title">Full-Stack Developer</div>
                <p className="exp-desc">
                  Phát triển từ đầu nền tảng SaaS quản lý nhân sự HR, thiết kế
                  REST API và database schema, tích hợp payment gateway.
                </p>
                <div className="exp-tags">
                  <span className="exp-tag">Node.js</span>
                  <span className="exp-tag">PostgreSQL</span>
                  <span className="exp-tag">Docker</span>
                </div>
              </div>
            </div>
            <div className="exp-item">
              <div className="exp-meta">
                <div className="exp-period">2021 — 2022</div>
                <div className="exp-company">Freelance</div>
              </div>
              <div className="exp-content">
                <div className="exp-title">Web Developer</div>
                <p className="exp-desc">
                  Nhận và hoàn thành 15+ dự án freelance cho các khách hàng
                  trong và ngoài nước, xây dựng website và web application.
                </p>
                <div className="exp-tags">
                  <span className="exp-tag">React</span>
                  <span className="exp-tag">Laravel</span>
                  <span className="exp-tag">MySQL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee-wrap">
        <div className="marquee-track">
          <span className="marquee-item">
            <span className="dot"></span>React.js
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Node.js
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Typescript
          </span>
          <span className="marquee-item">
            <span className="dot"></span>PostgreSQL
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Docker
          </span>
          <span className="marquee-item">
            <span className="dot"></span>AWS
          </span>
          <span className="marquee-item">
            <span className="dot"></span>GraphQL
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Next.js
          </span>
          {/* Lap lai */}
          <span className="marquee-item">
            <span className="dot"></span>React.js
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Node.js
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Typescript
          </span>
          <span className="marquee-item">
            <span className="dot"></span>PostgreSQL
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Docker
          </span>
          <span className="marquee-item">
            <span className="dot"></span>AWS
          </span>
          <span className="marquee-item">
            <span className="dot"></span>GraphQL
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Next.js
          </span>
        </div>
      </div>

      {/* Bước 5: Skills Section */}
      <section id="skills">
        <div className="skill-wrap">
          <div className="section-header">
            <div>
              <div className="section-tag">Skills</div>
              <h2 className="section-title">
                Kỹ năng &<br />
                năng lực
              </h2>
            </div>
          </div>
          <div className="skills-grid">
            <div className="skill-category">
              <div className="skill-cat-title">Frontend</div>
              <div className="skill-bars">
                <div className="skill-bar-item">
                  <div className="skill-bar-header">
                    <span>React / Next.js</span>
                    <span className="skill-bar-pct">92%</span>
                  </div>
                  <div className="skill-bar-track">
                    <div
                      className="skill-bar-fill"
                      style={{ width: "92%" }}
                    ></div>
                  </div>
                </div>
                <div className="skill-bar-item">
                  <div className="skill-bar-header">
                    <span>TypeScript</span>
                    <span className="skill-bar-pct">88%</span>
                  </div>
                  <div className="skill-bar-track">
                    <div
                      className="skill-bar-fill"
                      style={{ width: "88%" }}
                    ></div>
                  </div>
                </div>
                <div className="skill-bar-item">
                  <div className="skill-bar-header">
                    <span>CSS / Tailwind</span>
                    <span className="skill-bar-pct">90%</span>
                  </div>
                  <div className="skill-bar-track">
                    <div
                      className="skill-bar-fill"
                      style={{ width: "90%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="skill-category">
              <div className="skill-cat-title">Backend</div>
              <div className="skill-bars">
                <div className="skill-bar-item">
                  <div className="skill-bar-header">
                    <span>Node.js / Express</span>
                    <span className="skill-bar-pct">85%</span>
                  </div>
                  <div className="skill-bar-track">
                    <div
                      className="skill-bar-fill"
                      style={{ width: "85%" }}
                    ></div>
                  </div>
                </div>
                <div className="skill-bar-item">
                  <div className="skill-bar-header">
                    <span>PostgreSQL / MySQL</span>
                    <span className="skill-bar-pct">80%</span>
                  </div>
                  <div className="skill-bar-track">
                    <div
                      className="skill-bar-fill"
                      style={{ width: "80%" }}
                    ></div>
                  </div>
                </div>
                <div className="skill-bar-item">
                  <div className="skill-bar-header">
                    <span>GraphQL</span>
                    <span className="skill-bar-pct">75%</span>
                  </div>
                  <div className="skill-bar-track">
                    <div
                      className="skill-bar-fill"
                      style={{ width: "75%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="skill-category">
              <div className="skill-cat-title">DevOps & Tools</div>
              <div className="skill-bars">
                <div className="skill-bar-item">
                  <div className="skill-bar-header">
                    <span>Docker / Git</span>
                    <span className="skill-bar-pct">90%</span>
                  </div>
                  <div className="skill-bar-track">
                    <div
                      className="skill-bar-fill"
                      style={{ width: "90%" }}
                    ></div>
                  </div>
                </div>
                <div className="skill-bar-item">
                  <div className="skill-bar-header">
                    <span>AWS / GCP</span>
                    <span className="skill-bar-pct">88%</span>
                  </div>
                  <div className="skill-bar-track">
                    <div
                      className="skill-bar-fill"
                      style={{ width: "70%" }}
                    ></div>
                  </div>
                </div>
                <div className="skill-bar-item">
                  <div className="skill-bar-header">
                    <span>CI/CD Pipeline</span>
                    <span className="skill-bar-pct">75%</span>
                  </div>
                  <div className="skill-bar-track">
                    <div
                      className="skill-bar-fill"
                      style={{ width: "75%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="soft-skills">
            <div className="soft-skill-item">
              <span className="soft-skill-icon">🧠</span>
              <div className="soft-skill-name">Problem Solving</div>
            </div>
            <div className="soft-skill-item">
              <span className="soft-skill-icon">💬</span>
              <div className="soft-skill-name">Communication</div>
            </div>
            <div className="soft-skill-item">
              <span className="soft-skill-icon">⚡</span>
              <div className="soft-skill-name">Fast Learner</div>
            </div>
            <div className="soft-skill-item">
              <span className="soft-skill-icon">🤝</span>
              <div className="soft-skill-name">Teamwork</div>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee-wrap">
        <div className="marquee-track">
          <span className="marquee-item">
            <span className="dot"></span>React.js
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Node.js
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Typescript
          </span>
          <span className="marquee-item">
            <span className="dot"></span>PostgreSQL
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Docker
          </span>
          <span className="marquee-item">
            <span className="dot"></span>AWS
          </span>
          <span className="marquee-item">
            <span className="dot"></span>GraphQL
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Next.js
          </span>
          {/* Lap lai */}
          <span className="marquee-item">
            <span className="dot"></span>React.js
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Node.js
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Typescript
          </span>
          <span className="marquee-item">
            <span className="dot"></span>PostgreSQL
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Docker
          </span>
          <span className="marquee-item">
            <span className="dot"></span>AWS
          </span>
          <span className="marquee-item">
            <span className="dot"></span>GraphQL
          </span>
          <span className="marquee-item">
            <span className="dot"></span>Next.js
          </span>
        </div>
      </div>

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
