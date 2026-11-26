import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const articles = [
  { category: "PRODUCT", title: "A clearer product page starts with one customer question", read: "5 min read" },
  { category: "GROWTH", title: "What to include in a first SaaS pricing page", read: "4 min read" },
  { category: "LAUNCH", title: "A practical checklist for your next product launch", read: "6 min read" },
];

const plans = [
  { name: "Starter", price: "₹0", detail: "For exploring the workflow", items: ["One workspace", "Core checklist", "Community support"] },
  { name: "Growth", price: "₹999", detail: "For small teams building momentum", items: ["Unlimited projects", "Shared launch plans", "Weekly progress review"], featured: true },
  { name: "Scale", price: "Let’s talk", detail: "For growing product teams", items: ["Team onboarding", "Custom workflows", "Priority guidance"] },
];

function App() {
  const [notice, setNotice] = useState(false);
  const email = "kaven5712@gmail.com";
  const mailto = `mailto:${email}?subject=${encodeURIComponent("Launchpad checklist request")}`;

  return <>
    <header className="topbar">
      <a className="brand" href="#top"><span className="brand-icon">L</span> launchpad<span className="brand-dot">.</span></a>
      <nav aria-label="Main navigation"><a href="#features">Product</a><a href="#pricing">Pricing</a><a href="#journal">Journal</a></nav>
      <a className="top-cta" href="#lead">Get the checklist <span>↗</span></a>
    </header>
    <main id="top">
      <section className="hero">
        <div className="hero-copy">
          <p className="badge"><span /> CONCEPT DEMO · BY KAVEN WEB STUDIO</p>
          <h1>Make your next launch feel <em>clear.</em></h1>
          <p className="intro">A calmer way to plan the work behind your next product release. Bring the message, milestones and team into one simple view.</p>
          <div className="hero-actions"><a className="button button-dark" href="#lead">Get the launch checklist <span>↓</span></a><a className="secondary-link" href="#features">Explore the workspace <span>→</span></a></div>
          <div className="trust"><span>✳</span> A sample product page built to show the flow</div>
        </div>
        <div className="product-window" aria-label="Preview of the Launchpad workspace">
          <div className="window-top"><div className="window-dots"><i /><i /><i /></div><span>launchpad.app / workspace</span><span className="window-avatar">N</span></div>
          <div className="board">
            <aside className="board-nav"><span className="tiny-brand">L</span><span>⌂</span><span>▦</span><span>◷</span><span>⚙</span></aside>
            <div className="board-main">
              <div className="board-header"><div><small>MONDAY, MAY 12</small><h2>Good morning, team ✨</h2><p>Here’s where your launch is moving this week.</p></div><button>＋ New task</button></div>
              <div className="stat-row"><div><small>LAUNCH READINESS</small><strong>72%</strong><span className="progress"><i /></span></div><div><small>OPEN TASKS</small><strong>08</strong><span className="stat-note">↓ 2 from last week</span></div><div><small>NEXT MILESTONE</small><strong>May 21</strong><span className="stat-note">Beta review</span></div></div>
              <div className="board-columns"><div className="board-column"><div className="column-title"><span>IN PROGRESS</span><b>3</b></div><article><i className="task-dot teal" /><strong>Polish onboarding flow</strong><small>Product · Today</small><span className="task-foot">MK <em>2 comments</em></span></article><article><i className="task-dot amber" /><strong>Write launch email</strong><small>Marketing · Tomorrow</small><span className="task-foot">AL <em>Draft ready</em></span></article></div><div className="board-column"><div className="column-title"><span>UP NEXT</span><b>2</b></div><article><i className="task-dot blue" /><strong>Review pricing page</strong><small>Growth · May 16</small><span className="task-foot">JS <em>1 comment</em></span></article><article><i className="task-dot pink" /><strong>Invite beta testers</strong><small>Launch · May 18</small><span className="task-foot">NK <em>12 people</em></span></article></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="logo-strip"><span>MADE FOR SMALL TEAMS BUILDING THEIR NEXT BIG THING</span><div><b>northstar</b><b>morrow</b><b>form & field</b><b>brightworks</b></div></section>

      <section className="feature-section" id="features">
        <div className="section-heading"><p className="eyebrow">ONE CALM WORKSPACE</p><h2>Less scattered.<br /><em>More in motion.</em></h2><p>Give your team a shared view of what is decided, what is moving and what needs attention next.</p></div>
        <div className="feature-grid"><article><span className="feature-icon amber-icon">✳</span><h3>Keep the plan visible</h3><p>Bring key milestones and next steps into one simple launch timeline.</p></article><article><span className="feature-icon teal-icon">↗</span><h3>Turn ideas into tasks</h3><p>Make ownership clear so good ideas keep moving after the meeting.</p></article><article><span className="feature-icon blue-icon">◎</span><h3>Share progress simply</h3><p>Give collaborators a clear place to check what is happening and when.</p></article></div>
      </section>

      <section className="lead-section" id="lead"><div className="lead-card"><div><p className="eyebrow">A LITTLE HEAD START</p><h2>Plan your next launch<br />with a <em>clearer first step.</em></h2><p className="lead-description">Get the sample 7-step launch checklist. This concept form opens an email draft; it is not connected to Tally or Google Sheets.</p></div><div className="lead-form"><span className="file-icon">↧</span><strong>7 steps to a clearer launch</strong><small>A short checklist for early-stage teams</small><a className="button button-dark" href={mailto}>Request the checklist <span>↗</span></a><small className="privacy">No mailing list is connected in this concept demo.</small></div></div></section>

      <section className="pricing-section" id="pricing"><div className="section-heading centered"><p className="eyebrow">SAMPLE PLANS · CONCEPT ONLY</p><h2>Room to grow at<br /><em>your own pace.</em></h2><p>Example pricing layout for a fictional SaaS product.</p></div><div className="pricing-grid">{plans.map((plan) => <article className={`plan ${plan.featured ? "plan-featured" : ""}`} key={plan.name}>{plan.featured && <span className="popular">POPULAR</span>}<h3>{plan.name}</h3><p>{plan.detail}</p><strong>{plan.price}<small>{plan.price.startsWith("₹") ? "/ month" : ""}</small></strong><a className={`button ${plan.featured ? "button-dark" : "button-light"}`} href="#lead">Explore plan <span>→</span></a><ul>{plan.items.map((item) => <li key={item}><span>✓</span>{item}</li>)}</ul></article>)}</div></section>

      <section className="faq-section"><div><p className="eyebrow">GOOD QUESTIONS</p><h2>Quick answers<br /><em>before you begin.</em></h2></div><div className="faq-list">{[["Is Launchpad a live product?", "No. It is a concept demo created to show one way a startup landing page could present a product."], ["Does the checklist form save my email?", "No. The button opens an email draft addressed to Kaven Web Studio. There is no Tally or Google Sheets integration in this demo."], ["Are these prices real?", "No. The plans and prices are sample content for the design concept."], ["Can my own startup site use this layout?", "Yes. The page structure can be adapted to a real product, pricing model and lead-capture setup."]].map(([q,a]) => <details key={q}><summary>{q}<span>＋</span></summary><p>{a}</p></details>)}</div></section>

      <section className="journal-section" id="journal"><div className="section-heading"><div><p className="eyebrow">FROM THE JOURNAL · SAMPLE POSTS</p><h2>Ideas for the<br /><em>next chapter.</em></h2></div><p>Sample article cards to show how a startup can keep its product thinking in one place.</p></div><div className="article-grid">{articles.map((article,index)=><article key={article.title}><div className={`article-art art-${index+1}`}><span>{index === 0 ? "01" : index === 1 ? "02" : "03"}</span></div><p>{article.category} <span>·</span> {article.read}</p><h3>{article.title}</h3><a href="#journal">Read sample <span>→</span></a></article>)}</div></section>
    </main>
    <footer><a className="brand" href="#top"><span className="brand-icon">L</span> launchpad<span className="brand-dot">.</span></a><span>Concept demo by Kaven Web Studio · Built for illustration</span><a href="https://kaven-web-studio.vercel.app/">Want a site like this? <b>See Kaven ↗</b></a></footer>
    {notice && <div className="toast" role="status">Email draft ready — your email app will open.</div>}
  </>;
}

createRoot(document.getElementById("root")).render(<App />);
