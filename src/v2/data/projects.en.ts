import type { PageData } from './types';
import es from './projects.es';

// Mismos enlaces y stack que es; solo cambian los textos.
const lines = [
  'Helps investigate AWS incidents in natural language, querying CloudWatch and the web.',
  'Translates spoken content into sign language for a leading media company in Chile.',
  'Recognizes which project comes up in a conversation and shows it to the sales engineer.',
  'In development: suggests replies during meetings in another language.',
  'In development: extracts chords, key, tempo and harmonic structure from audio.',
  "Patricio Fuentes' experimental cuecas on piano, with a contemporary approach.",
];

const data: PageData = {
  ...es,
  lang: 'en',
  home: '/en/v2',
  projectsHref: '/en/v2/projects',
  ui: {
    exit: 'Go straight to projects →',
    projectsTitle: 'Projects',
    projectsBack: '← Back to the room',
    contact: 'Contact',
    langLabel: 'ES',
  },
  projects: es.projects.map((p, i) => {
    const name = [
      'Incident Multiagent',
      'AI Sign Language Translator',
      'Real-time Sales Assistant',
      'SpeakFlow',
      'Music Under the Hood',
      'Cueca Interpretations',
    ][i];
    return { ...p, name, line: lines[i] };
  }),
};

export default data;
