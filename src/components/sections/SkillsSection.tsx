import { motion } from 'framer-motion';
import { useLanguage } from '@/i18n/LanguageContext';
import Section from './Section';

// Grouped, written-out skills (ATS-friendly). The hero keeps the icon-only stack.
const SkillsSection = () => {
  const { t } = useLanguage();

  return (
    <Section id="competencias" title={t.skills.title} subtitle={t.skills.subtitle}>
      <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {t.skills.groups.map((group, i) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.05 * i, ease: [0.22, 1, 0.36, 1] }}
            className="border-l border-gold/50 pl-6"
          >
            <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-gold-light">{group.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border/60 px-3 py-1 text-[13px] leading-snug text-foreground-muted transition-colors duration-300 hover:border-gold/60 hover:text-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default SkillsSection;
