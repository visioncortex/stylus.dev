import { GETTING_STARTED, STEPS } from "../site";
import SectionHead from "./SectionHead";

export default function GetStarted() {
  return (
    <section className="section" id="get-started">
      <div className="shell">
        <SectionHead title="Get started" note="From download to your first project in a few minutes." />
        <ol className="cards cards-3">
          {STEPS.map((s, i) => (
            <li className="card step" key={s.title}>
              <span className="card-num">{i + 1}</span>
              <p>
                <strong>{s.title}.</strong> {s.body}
              </p>
            </li>
          ))}
        </ol>
        <p className="steps-more">
          <a className="btn btn-ghost" href={GETTING_STARTED}>
            Read the getting started guide
          </a>
        </p>
      </div>
    </section>
  );
}
