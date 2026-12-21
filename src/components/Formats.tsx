import { FORMATS } from "../site";

export default function Formats() {
  return (
    <dl className="formats">
      {FORMATS.map((f) => (
        <div key={f.label}>
          <dt>{f.label}</dt>
          <dd>{f.body}</dd>
        </div>
      ))}
    </dl>
  );
}
