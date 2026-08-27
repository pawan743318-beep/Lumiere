import { ArrowRight, Clock3, Heart, MapPin } from "lucide-react";
import { experiences } from "../data/rooms";
import Layout from "../components/Layout";
export default function Experience() {
  return (
    <Layout>
      <main className="page experience-page">
        <section className="experience-hero">
          <div className="container">
            <span className="eyebrow light">THE LUMIÈRE EXPERIENCE</span>
            <h1>
              Stay for the room.
              <br />
              <em>Return for the feeling.</em>
            </h1>
            <p>
              Every part of Lumière is designed to make your time here feel
              unhurried, personal and beautifully simple.
            </p>
          </div>
        </section>
        <section className="experience-intro container section">
          <span className="section-num">01 — YOUR DAY, YOUR WAY</span>
          <h2>
            Small rituals.
            <br />
            <em>Beautifully done.</em>
          </h2>
          <p>
            Wake slowly. Swim before breakfast. Discover a new corner of
            Kolkata. Come home to a dinner already waiting. Our experiences are
            less about ticking things off and more about how you feel while
            you're here.
          </p>
        </section>
        <section className="experience-list">
          {experiences.map((x, i) => (
            <article className="experience-row" key={x.title}>
              <div className="experience-row-img">
                <img src={x.image} alt={x.title} />
              </div>
              <div className="experience-row-copy">
                <span className="eyebrow">
                  0{i + 2} — {x.tag}
                </span>
                <h2>{x.title}</h2>
                <p>{x.text}</p>
                <ul>
                  {x.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <a className="text-arrow" href="#contact">
                  Arrange this <ArrowRight />
                </a>
              </div>
            </article>
          ))}
        </section>
        <section className="experience-service container">
          <div>
            <Heart />
            <span className="eyebrow">MADE PERSONAL</span>
            <h2>
              Tell us what
              <br />
              <em>you need.</em>
            </h2>
          </div>
          <div>
            <p>
              Celebrating something? Travelling with children? Want a private
              dinner or a quiet corner to work? Tell our team before arrival and
              we'll take care of the details.
            </p>
            <div className="service-meta">
              <span>
                <Clock3 />
                24h concierge
              </span>
              <span>
                <MapPin />
                Kolkata city guidance
              </span>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
