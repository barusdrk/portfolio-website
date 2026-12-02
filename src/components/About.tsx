import SectionTitle from "./SectionTitle";

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="ABOUT ME"
          title="A full-stack developer who builds practical software."
          description="I enjoy taking an idea from requirements through implementation, testing, and deployment."
        />

        <div className="about-grid">
          <div>
            <p>
              I am a junior full-stack developer based in Italy, focused
              on building modern web applications with React,
              TypeScript, Node.js, Express, and MongoDB. My work includes
              frontend interfaces, REST APIs, authentication, database
              design, and integrations with external services.
            </p>

            <p>
              I also build AI-enabled applications, including customer
              support automation and document-processing tools. I am
              interested in software engineering roles where I can
              contribute across the stack, learn from experienced
              developers, and deliver reliable features.
            </p>

            <p>
              My background includes a Cloud Developer programme at ITS
              Academy Lazio Digital and an IT Consultant internship at
              ALTEN Italia, where I gained exposure to web development,
              Java, Spring Boot, and AI application technologies.
            </p>
          </div>

          <div className="about-highlight">
            <span>What I bring</span>
            <strong>
              Frontend, backend, database, and AI integration skills.
            </strong>
            <p>
              React + TypeScript for user interfaces. Node.js + Express
              and Java + Spring Boot for backend development. MongoDB
              and SQL for data. Testing, Git, and cloud deployment for
              delivery.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
