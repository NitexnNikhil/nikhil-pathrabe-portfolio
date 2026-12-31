import React, { useState } from 'react';
import { ArrowUpRight, Download, MapPin, Radio, BrainCircuit, Database, Terminal } from 'lucide-react';

const github = 'https://github.com/NitexnNikhil';
const resume = '/assets/Nikhil-Pathrabe-Resume.pdf';
const email = 'pathrabenikhil23@gmail.com';

const work = [
  {
    title: 'AI interview agent',
    summary: 'I built a voice agent that asks interview questions, listens to spoken answers and generates follow-ups. I worked on turn detection so a pause in an answer doesn’t automatically trigger the next question.',
    stack: ['Python', 'LiveKit', 'Deepgram', 'Azure OpenAI', 'Google Cloud'],
  },
  {
    title: 'Document retrieval for AI assistants',
    summary: 'I split documents into searchable passages and combined keyword and semantic search. This lets the assistant find exact terms as well as questions phrased differently from the source text.',
    stack: ['Python', 'RAG', 'Embeddings', 'Hybrid search'],
  },
  {
    title: 'Job listing crawler',
    summary: 'I built a pipeline to collect new roles from company job boards, filter them by role and export the results as CSV. I used Redis to track listings between runs.',
    stack: ['Python', 'Firecrawl', 'PostgreSQL', 'Upstash Redis'],
  },
];

const projects = [
  {
    title: 'Streaming voice assistant', repo: 'ollama-phanon-pocs', category: 'Voice AI',
    summary: 'Starts speaking before Gemini finishes its reply. The app batches incoming text, synthesizes speech with Phonon and streams audio to the browser over a WebSocket.',
    stack: ['Python', 'Gemini', 'Ollama', 'Streamlit'],
  },
  {
    title: 'Readiness report API', repo: 'readiness-api', category: 'Backend & data',
    summary: 'Turns assessment JSON into HTML and PDF reports. If browser-based PDF generation is unavailable, the API switches to a local renderer.',
    stack: ['FastAPI', 'Python', 'HTML', 'PDF'],
  },
  {
    title: 'Speech-to-text service', repo: 'stt_service', category: 'Voice AI',
    summary: 'Sends an audio file to Deepgram, extracts the transcript from its JSON response and saves the text for later processing.',
    stack: ['Go', 'Deepgram', 'JSON'],
  },
  {
    title: 'Redis export utility', repo: 'migration', category: 'Backend & data',
    summary: 'Exports Upstash data in parallel batches. Choose fast multi-key reads for string values or a full backup that captures key types and expiry times.',
    stack: ['Python', 'Redis', 'Multithreading'],
  },
  {
    title: 'Multilingual tour guide', repo: 'Tour-Guide-Agent', category: 'Voice AI',
    summary: 'Records a spoken question, selects a response language and reads the answer aloud. Conversation history gives the guide context for follow-up questions.',
    stack: ['Python', 'Speech recognition', 'TTS'],
  },
  {
    title: 'City tour optimizer', repo: 'Travelling-Salesman-City-Tour-Optimizer', category: 'Applications',
    summary: 'Reads stops from a CSV, computes distances with the Haversine formula and uses a greedy heuristic to plan a tour. The route exports as GeoJSON for mapping.',
    stack: ['Python', 'Algorithms', 'GeoJSON'],
  },
  {
    title: 'LiveKit RPC demo', repo: 'RPC-Calling', category: 'Voice AI',
    summary: 'Demonstrates how a participant can call a function on a LiveKit agent and receive a personalized greeting based on their room identity.',
    stack: ['Python', 'LiveKit', 'RPC'],
  },
  {
    title: 'Interview question extractor', repo: 'MAANG-Question-Extractor', category: 'Backend & data',
    summary: 'Filters a JSON question bank by company, writes the selected interview questions to a separate file and uploads the result to Upstash.',
    stack: ['Python', 'JSON', 'Redis'],
  },
  {
    title: 'TrueFit health app', repo: 'Truefit-Health-Application', category: 'Applications',
    summary: 'An Android project for finding doctors, browsing medicines and booking lab tests. The repository includes the application package and a walkthrough.',
    stack: ['Java', 'Android', 'SQLite'],
  },
  {
    title: 'Camera motion detection', repo: 'Python-Face-Detection-System', category: 'Applications',
    summary: 'Compares successive video frames to identify regions where movement occurs and trigger an alert.',
    stack: ['Python', 'OpenCV'],
  },
  {
    title: 'Gemini chat', repo: 'streamlit', category: 'Applications',
    summary: 'A text chat interface that keeps the current conversation in Streamlit session state across page reruns.',
    stack: ['Python', 'Gemini', 'Streamlit'],
  },
  {
    title: 'Project scaffolding tool', repo: 'project-creation', category: 'Backend & data',
    summary: 'Converts a text directory tree into folders and files on disk, handling tree symbols, comments and quoted paths across operating systems.',
    stack: ['Python', 'CLI', 'File systems'],
  },
];

const skills = [
  [Radio, 'Real-time voice', 'LiveKit, Deepgram, speech recognition, speech synthesis, turn detection, WebSockets'],
  [BrainCircuit, 'AI & retrieval', 'Gemini, Azure OpenAI, LangChain, RAG, embeddings, hybrid search'],
  [Terminal, 'Backend development', 'Python, FastAPI, Go, Java, Spring Boot, REST APIs, Pytest'],
  [Database, 'Data & delivery', 'PostgreSQL, Redis, MySQL, Google Cloud Run, AWS, GitHub Actions, CI/CD'],
];

const stages = [
  ['Listen', 'LiveKit carries microphone audio into the session. Speech detection helps distinguish a short pause from the end of an answer.'],
  ['Respond', 'The language model uses the transcript and the interview history to choose a follow-up question.'],
  ['Speak', 'Text-to-speech converts the reply into audio that streams back to the candidate through the room.'],
];

function VoiceFlow() {
  const [stage, setStage] = useState(0);
  return (
    <div className="voice-panel">
      <div className="panel-heading"><Radio size={19} /> Interview agent <span>Voice flow</span></div>
      <svg className="wave" viewBox="0 0 420 140" aria-hidden="true">
        {Array.from({ length: 84 }, (_, i) => {
          const group = Math.floor(i / 28);
          const x = i % 28;
          const envelope = Math.sin(Math.PI * x / 27) ** 2;
          const height = 4 + envelope * (38 + 28 * Math.sin(i * 2.3) + 21 * Math.cos(i * 0.54) + 23);
          return <rect key={i} x={i * 5 + 1} y={(140 - height) / 2} width="3" height={height} rx="1.5"
            fill={group === stage ? 'var(--acid)' : '#65746c'} />;
        })}
      </svg>
      <div className="stage-buttons" role="group" aria-label="Interview agent stages">
        {stages.map(([label], i) => (
          <button type="button" key={label} aria-pressed={i === stage} onClick={() => setStage(i)}>
            <span>0{i + 1}</span> {label}
          </button>
        ))}
      </div>
      <p aria-live="polite">{stages[stage][1]}</p>
    </div>
  );
}

function Tags({ items }) {
  return <div className="tag-row">{items.map(item => <span key={item}>{item}</span>)}</div>;
}

function ProjectGallery() {
  const [filter, setFilter] = useState('Featured');
  const categories = ['Featured', ...new Set(projects.map(p => p.category)), 'All'];
  const visible = filter === 'Featured' ? projects.slice(0, 6)
    : projects.filter(item => filter === 'All' || item.category === filter);

  return (
    <section className="gallery section-pad" id="projects" aria-labelledby="projects-title">
      <p className="eyebrow">Public repositories</p>
      <div className="gallery-top">
        <h2 id="projects-title">Selected projects</h2>
        <a className="inline-link" href={github + '?tab=repositories'}>All repositories <ArrowUpRight size={16} /></a>
      </div>
      <div className="filters" role="group" aria-label="Filter projects">
        {categories.map(label => (
          <button type="button" key={label} aria-pressed={label === filter} onClick={() => setFilter(label)}>
            {label}{label === 'All' && ' (' + projects.length + ')'}
          </button>
        ))}
      </div>
      <div className="repo-grid" aria-live="polite">
        {visible.map(({ title, repo, category, summary, stack }) => (
          <a className="repo-card" href={github + '/' + repo} key={repo}>
            <div className="repo-top"><span>{category}</span><ArrowUpRight size={20} /></div>
            <h3>{title}</h3>
            <p>{summary}</p>
            <Tags items={stack} />
            <span className="repo-link">View on GitHub →</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="site-shell portfolio">
      <a className="skip" href="#top">Skip to content</a>
      <header className="nav-wrap">
        <a className="wordmark" href="#top"><span className="wordmark-mark">NP</span> Nikhil Pathrabe</a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#work">Experience</a><a href="#projects">Projects</a>
          <a href="#skills">Skills</a><a href="#contact">Contact</a>
        </nav>
        <a className="nav-cta" href={github}>GitHub <ArrowUpRight size={16} /></a>
      </header>

      <main id="top">
        <section className="hero section-pad" aria-labelledby="intro">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> AI Engineer at Bootcoding</p>
            <h1 id="intro">Nikhil<br /><em>Pathrabe</em></h1>
            <p className="hero-lede">I build real-time voice agents and Python backends. My work spans AI interviews, document retrieval and cloud deployments.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">View projects <ArrowUpRight size={17} /></a>
              <a className="button button-quiet" href={resume} download><Download size={16} /> Download resume</a>
            </div>
          </div>
          <VoiceFlow />
        </section>

        <section className="career section-pad" id="work" aria-labelledby="career-title">
          <div className="career-intro">
            <p className="eyebrow">Professional experience</p>
            <h2 id="career-title">AI Engineer</h2>
            <h3>Bootcoding Pvt. Ltd.</h3>
            <p className="dates">September 2025 — Present</p>
            <p>I helped deploy an AI interview platform serving around 200,000 students. I also built CI/CD workflows for releasing updates to Google Cloud.</p>
          </div>
          <div>{work.map(({ title, summary, stack }, index) => (
            <article className="work-item" key={title}>
              <span className="index">0{index + 1}</span>
              <div><h3>{title}</h3><p>{summary}</p><Tags items={stack} /></div>
            </article>
          ))}</div>
        </section>

        <ProjectGallery />

        <section className="expertise section-pad" id="skills" aria-labelledby="skills-title">
          <div>
            <p className="eyebrow">Technical skills</p>
            <h2 id="skills-title">Tools I use</h2>
            <p>Python is my main language. I use it to connect speech services, build APIs and automate data pipelines. I also work with Go for speech processing and Java for backend and Android projects.</p>
            <div className="location"><MapPin size={16} /> Nagpur, India</div>
          </div>
          <div className="skill-grid">
            {skills.map(([Icon, name, details]) => (
              <div className="skill-item" key={name}>
                <Icon size={20} /><div><strong>{name}</strong><span>{details}</span></div>
              </div>
            ))}
          </div>
        </section>
        <section className="background section-pad" id="education" aria-label="Education and recognition">
          <div>
            <p className="eyebrow">Education</p>
            <h3>Master of Computer Applications (MCA)</h3>
            <p>RTM Nagpur University<br />2022–2024 · CGPA 7.56</p>
          </div>
          <div>
            <p className="eyebrow">Undergraduate degree</p>
            <h3>Bachelor of Computer Applications (BCA)</h3>
            <p>RTM Nagpur University<br />2019–2022 · CGPA 8.25</p>
          </div>
          <div>
            <p className="eyebrow">Minor in Computer Science &amp; Engineering</p>
            <h3>Python &amp; Artificial Intelligence</h3>
            <p>IIT Masai · Online<br />2024–2025 · CGPA 7.8</p>
          </div>
          <div>
            <p className="eyebrow">Recognition</p>
            <h3>Robotics &amp; IoT competition</h3>
            <p>Winner</p>
          </div>
        </section>

        <section className="contact section-pad" id="contact" aria-labelledby="contact-title">
          <div className="contact-inner">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">Get in <em>touch.</em></h2>
            <a className="contact-email" href={'mailto:' + email}>{email} <ArrowUpRight size={21} /></a>
            <div className="contact-footer">
              <a href={github}>GitHub <ArrowUpRight size={16} /></a>
              <a href="https://www.linkedin.com/in/nikhil-pathrabe">LinkedIn <ArrowUpRight size={16} /></a>
              <a href={resume} download>Resume <Download size={16} /></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer"><span>© {new Date().getFullYear()} Nikhil Pathrabe</span><a href="#top">Back to top ↑</a></footer>
    </div>
  );
}
