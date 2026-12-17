import Image from "next/image";

const basePath = process.env.GITHUB_ACTIONS ? "/My-Portfolio" : "";

export default function Home() {
  return (
    <main>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Aaditya Singh, home">
          AS<span>.</span>
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Work</a>
          <a href="#skills">Skills</a>
          <a className="nav-resume" href={`${basePath}/Resume.pdf`} target="_blank" rel="noreferrer">Resume ↗</a>
          <a className="nav-contact" href="#contact">Let&apos;s talk</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Available for opportunities</p>
          <h1>
            Hi, I&apos;m <strong>Aaditya.</strong>
            <br />
            I turn data into <em>insights.</em>
          </h1>
          <p className="hero-description">
            A final-year Computer Science &amp; Engineering student exploring
            data analytics, Python, and practical software projects.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              View my work <span aria-hidden="true">↘</span>
            </a>
            <a className="text-link" href="#contact">Get in touch <span aria-hidden="true">→</span></a>
          </div>
        </div>

        <div className="hero-art" aria-label="Decorative code card">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="code-card">
            <div className="code-head">
              <div className="window-dots"><i /><i /><i /></div>
              <span>profile.py</span>
            </div>
            <pre><code><span className="code-purple">class</span> <span className="code-green">Aaditya</span>:{`\n`}
{"  "}role = <span className="code-green">&quot;CSE Student&quot;</span>{`\n`}
{"  "}tools = [<span className="code-green">&quot;Python&quot;</span>,{`\n`}
{"           "}<span className="code-green">&quot;Power BI&quot;</span>]{`\n`}
{"  "}always_learning = <span className="code-purple">True</span>
            </code></pre>
          </div>
          <div className="floating-tag tag-one">&lt;/&gt;</div>
          <div className="floating-tag tag-two">CSE</div>
        </div>
      </section>

      <section className="marquee" aria-label="Areas of interest">
        <div>Web Development</div><span>✦</span>
        <div>Problem Solving</div><span>✦</span>
        <div>Clean UI</div><span>✦</span>
        <div>Learning</div>
      </section>

      <section className="section" id="about">
        <div className="section-label"><span>01</span> About</div>
        <div className="about-grid">
          <h2>Turning raw data into insights that <em>make sense.</em></h2>
          <div className="about-copy">
            <p>
              I&apos;m a final-year Computer Science &amp; Engineering student
              interested in data analytics and building practical projects.
            </p>
            <p>
              I work with Python, Java, C, Power BI, and Excel to explore data,
              create useful dashboards, and solve problems.
            </p>
            <a className="text-link" href="#contact">More about me <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <section className="section" id="projects">
        <div className="section-heading">
          <div className="section-label"><span>02</span> Selected work</div>
          <h2>Projects</h2>
        </div>
        <div className="project-grid">
          <article className="project-card project-featured">
            <div className="project-preview dashboard-preview">
              <Image
                className="dashboard-image"
                src={`${basePath}/projects/customer-dashboard.jpg`}
                alt="Power BI customer intelligence dashboard with revenue and customer segmentation charts"
                fill
                sizes="(max-width: 900px) 100vw, 60vw"
              />
              <span className="image-chip">POWER BI · CUSTOMER INSIGHTS</span>
            </div>
            <div className="project-info">
              <p>Featured project · Data analytics</p>
              <h3>Customer Behaviour Analysis</h3>
              <span>Turned 8,420 transactions into customer segments and business insights with an interactive dashboard.</span>
              <div className="project-metrics">
                <div><strong>₹18.6M</strong><small>revenue</small></div>
                <div><strong>2,500</strong><small>customers</small></div>
                <div><strong>41.8%</strong><small>repeat rate</small></div>
              </div>
              <div className="tags"><b>Python</b><b>SQL</b><b>Power BI</b></div>
              <a className="project-link" href="https://github.com/aaditya-singh1/Customer-Behaviour-Analysis" target="_blank" rel="noreferrer">
                View repository <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
          <article className="project-card">
            <div className="project-preview study-preview">
              <div className="study-window">
                <div className="study-toolbar"><span>✦</span><strong>StudyMate</strong><i>PDF assistant</i></div>
                <div className="study-question">How does retrieval-augmented generation work?</div>
                <div className="study-answer">
                  <span>STUDY NOTES · ANSWER</span>
                  <div />
                  <div />
                  <div className="study-citation">↗ Lecture notes · page 12</div>
                </div>
                <div className="study-input">Ask your lecture notes anything <b>↑</b></div>
              </div>
            </div>
            <div className="project-info">
              <p>AI · Study tools</p>
              <h3>StudyMate — AI Study Assistant</h3>
              <span>Ask questions about lecture PDFs and get grounded answers with page citations, summaries, and retrieval evaluation.</span>
              <div className="tags"><b>Python</b><b>RAG</b><b>Streamlit</b></div>
              <a className="project-link" href="https://github.com/aaditya-singh1/ai-study-assistant" target="_blank" rel="noreferrer">
                View repository <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
          <article className="project-card">
            <div className="project-preview preview-three">
              <div className="chart-card">
                <div className="chart-heading"><div><strong>Online retail</strong><span>Exploratory analysis</span></div><b>INSIGHTS</b></div>
                <div className="chart-title"><i /><i /><i /></div>
                <div className="chart-bars"><i /><i /><i /><i /><i /><i /></div>
                <div className="chart-months"><span>JAN</span><span>MAR</span><span>MAY</span><span>JUL</span><span>SEP</span><span>NOV</span></div>
              </div>
            </div>
            <div className="project-info">
              <p>Data analytics · Business insights</p>
              <h3>Data Storytelling &amp; Statistical Validation</h3>
              <span>Analyzed online retail data with Python and SQL, then validated findings and presented insights in Power BI.</span>
              <div className="tags"><b>Python</b><b>SQL</b><b>Power BI</b></div>
              <a className="project-link" href="https://github.com/aaditya-singh1/Data-Storytelling-and-Statistical-Validation" target="_blank" rel="noreferrer">
                View repository <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="section-label"><span>03</span> Toolkit</div>
        <div className="skills-grid">
          <h2>What I work with.</h2>
          <div className="skill-list">
            <div><span>01</span><h3>Programming</h3><p>Python, Java, C</p></div>
            <div><span>02</span><h3>Analytics</h3><p>Power BI, Excel</p></div>
            <div><span>03</span><h3>Also used</h3><p>SQL, Git, GitHub</p></div>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <p>Have an idea or opportunity?</p>
        <h2>Let&apos;s make something<br /><em>worth building.</em></h2>
        <div className="contact-links">
          <a className="button button-light" href="mailto:aadityasinghcse2027@gmail.com">
            Email me <span aria-hidden="true">↗</span>
          </a>
          <a href="tel:+918824646199">+91 8824646199</a>
          <a href="https://www.linkedin.com/in/aaditya-singh-06b805290" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href="https://github.com/aaditya-singh1" target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
      </section>

      <footer>
        <a className="brand" href="#top">AS<span>.</span></a>
        <p>© 2026 Aaditya Singh</p>
        <div>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
