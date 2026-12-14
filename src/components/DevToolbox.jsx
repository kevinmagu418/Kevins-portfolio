'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon } from '@iconify/react';
import SectionHeading from './SectionHeading';
import BuildIcon from '@mui/icons-material/Build'; // or Construction, Terminal, etc.
const toolbox = {
  Languages: [
    { name: 'JavaScript', icon: 'logos:javascript' },
    { name: 'TypeScript', icon: 'logos:typescript-icon' },
    { name: 'Python', icon: 'logos:python' },
    { name: 'SQL', icon: 'vscode-icons:file-type-sql' },
  ],
  Frontend: [
    { name: 'React', icon: 'logos:react' },
    { name: 'Next.js', icon: 'logos:nextjs-icon' },
    { name: 'React Native', icon: 'tabler:brand-react-native' },
    { name: 'Expo', icon: 'simple-icons:expo' },
    { name: 'Tailwind CSS', icon: 'logos:tailwindcss-icon' },
    { name: 'Material UI', icon: 'logos:material-ui' },
    { name: 'shadcn/ui', icon: 'simple-icons:shadcnui' },
    { name: 'Framer Motion', icon: 'logos:framer' },
    { name: 'GSAP', icon: 'logos:greensock-icon' },
  ],
  Backend: [
    { name: 'Node.js', icon: 'logos:nodejs-icon' },
    { name: 'Express.js', icon: 'simple-icons:express' },
    { name: 'FastAPI', icon: 'logos:fastapi-icon' },
    { name: 'PostgreSQL', icon: 'logos:postgresql' },
    { name: 'MongoDB', icon: 'logos:mongodb-icon' },
    { name: 'Supabase', icon: 'logos:supabase-icon' },
    { name: 'Redis', icon: 'logos:redis' },
    { name: 'BullMQ', icon: 'carbon:queued' },
    { name: 'Prisma', icon: 'logos:prisma' },
    { name: 'JWT', icon: 'simple-icons:jsonwebtokens' },
  ],
  AI_ML: [
    { name: 'LangChain', icon: 'simple-icons:langchain' },
    { name: 'Llama 3 (Groq)', icon: 'logos:meta-icon' },
    { name: 'RAG Pipelines', icon: 'carbon:flow' },
    { name: 'TensorFlow', icon: 'logos:tensorflow' },
    { name: 'Scikit-learn', icon: 'simple-icons:scikitlearn' },
    { name: 'Pandas', icon: 'simple-icons:pandas' },
    { name: 'OpenCV', icon: 'logos:opencv' },
  ],
  Tools: [
    { name: 'Git', icon: 'logos:git-icon' },
    { name: 'GitHub', icon: 'simple-icons:github' },
    { name: 'Playwright', icon: 'logos:playwright' },
    { name: 'Docker', icon: 'logos:docker-icon' },
    { name: 'Vercel', icon: 'simple-icons:vercel' },
    { name: 'Render', icon: 'simple-icons:render' },
    { name: 'Postman', icon: 'logos:postman-icon' },
  ],
  Softwares: [
    { name: 'VSCode', icon: 'logos:visual-studio-code' },
    { name: 'Figma', icon: 'logos:figma' },
    { name: 'WebStorm', icon: 'logos:webstorm' }

  ],
};

export default function DevToolbox() {
  const [activeTab, setActiveTab] = useState('Languages');
  const items = toolbox[activeTab];

  return (
    <section id="devtoolbox" className="px-6 py-20 max-w-6xl mx-auto">
      <SectionHeading icon={BuildIcon} title="DevToolbox" />
      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {Object.keys(toolbox).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${
              activeTab === tab
                ? 'bg-[var(--button)] text-white border-[var(--button)]'
                : 'text-[var(--foreground)] border-[var(--border)] hover:bg-[var(--button)]/10'
            }`}
          >
            {tab.replace('_', ' & ')}
          </button>
        ))}
      </div>

      {/* Tools */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 justify-items-center"
        >
          {items.map((tool) => (
            <motion.div
              key={tool.name}
              whileHover={{ scale: 1.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="text-4xl">
                <Icon icon={tool.icon} width={42} height={42} />
              </div>
              <span className="mt-2 text-sm text-[var(--foreground)]">{tool.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
