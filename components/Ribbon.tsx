import { skills } from "@/lib/data";

/** Skills ribbon between hero and services. Pure CSS motion; pauses on hover. */
export default function Ribbon() {
  const set = (hidden: boolean) => (
    <ul className="ribbon-set" aria-hidden={hidden || undefined}>
      {skills.map(({ name, icon: Icon }) => (
        <li
          key={name}
          className="flex items-center gap-2.5 rounded-full border border-line bg-panel/80 px-5 py-2.5 text-fog"
        >
          <Icon className="text-xl text-lens" aria-hidden="true" />
          <span className="whitespace-nowrap font-medium">{name}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="Technologies I work with" className="ribbon overflow-hidden py-6">
      <div className="ribbon-track">
        {set(false)}
        {set(true)}
      </div>
    </section>
  );
}
