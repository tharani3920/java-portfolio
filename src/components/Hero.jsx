import { profile } from '../data'
export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__hello">Hello, I’m</p>
          <h1>{profile.name}</h1>
          <p className="hero__title">{profile.title}</p>
          <p className="hero__tagline">{profile.tagline}</p>
          <div className="hero__cta">
            <a className="btn" href="#projects">View my projects</a>
            <a className="btn btn--ghost" href="#contact">Contact me</a>
          </div>
        </div>
        <figure className="codecard" aria-label="Profile card">
          <div className="codecard__bar"><i /><i /><i /><span>Developer.java</span></div>
          <div className="codecard__photo" role="img" aria-label="Profile photo placeholder">Photo</div>
          <pre><code>{`public class Developer {
  String name = "[Your Name]";
  int years = ${profile.years};
  String[] stack = {
    "Java", "Spring Boot",
    "Hibernate", "React"
  };
  boolean openToWork = true;
}`}</code></pre>
        </figure>
      </div>
    </section>
  )
}
