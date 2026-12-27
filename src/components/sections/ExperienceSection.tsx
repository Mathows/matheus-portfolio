import { useLanguage } from '@/i18n/LanguageContext';
import Section from './Section';

// Day-to-day stack on the job (the broader personal stack lives in the hero)
const stack = [
  'C#',
  '.NET Framework 4.8',
  '.NET Web API',
  'ASP.NET Web Forms',
  'SQL Server',
  'NHibernate',
  'EF Core',
  'DevExpress',
  'Git',
];

const ExperienceSection = () => {
  const { t } = useLanguage();
  const exp = t.experience;

  const subheadingClass = 'font-mono text-xs uppercase tracking-[0.25em] text-foreground-muted';
  // Same pill style as the Skills section
  const chipClass =
    'rounded-full border border-border/60 px-3 py-1 text-[13px] leading-snug text-foreground-muted transition-colors duration-300 hover:border-gold/60 hover:text-foreground';

  return (
    <Section id="experiencia" title={exp.title}>
      <div className="border-l border-gold/50 pl-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-2xl font-light text-foreground">{exp.company}</h3>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-gold-light">
            {exp.period}
          </span>
        </div>
        <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-foreground-muted">
          {exp.role} · {exp.location}
        </p>

        <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-foreground-muted">
          {exp.summary}
        </p>

        {exp.blocks.map((block) => (
          <div key={block.title}>
            <h4 className={`mt-12 ${subheadingClass}`}>{block.title}</h4>
            <div className="mt-5 grid grid-cols-1 gap-x-10 gap-y-7 md:grid-cols-2">
              {block.areas.map((area) => (
                <div key={area.title}>
                  <p className="text-[15px] text-foreground">{area.title}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {area.items.map((item) => (
                      <li key={item} className={chipClass}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}

        <h4 className={`mt-12 ${subheadingClass}`}>{exp.stackTitle}</h4>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
          {stack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-[11px] uppercase tracking-wider text-foreground-muted/70"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-14 border-l border-gold/50 pl-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-2xl font-light text-foreground">{exp.company}</h3>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-gold-light">
            {exp.previous.period}
          </span>
        </div>
        <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-foreground-muted">
          {exp.previous.role} · {exp.location}
        </p>
        <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-foreground-muted">
          {exp.previous.summary}
        </p>
      </div>
    </Section>
  );
};

export default ExperienceSection;
