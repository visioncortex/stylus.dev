import { WHY } from "../site";
import SectionHead from "./SectionHead";

export default function Why() {
  return (
    <section className="section" id="why">
      <div className="shell">
        <SectionHead title={WHY.title} note={WHY.note} />
        <ul className="cards cards-4">
          {WHY.cards.map((c, i) => (
            <li className="card" key={c.title}>
              <span className="card-num">{String(i + 1).padStart(2, "0")}</span>
              <p>
                <strong>{c.title}</strong> {c.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
