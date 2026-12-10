'use client';

export default function HeroCards({
  theme,
  compact = false,
}: {
  theme: string;
  compact?: boolean;
}) {
  const cardClass = compact
    ? `p-2 rounded-lg border backdrop-blur-sm ${
        theme === 'dark'
          ? 'bg-gray-800/50 border-gray-700/50'
          : 'bg-white/50 border-gray-200/50'
      }`
    : `p-6 rounded-2xl border backdrop-blur-sm ${
        theme === 'dark'
          ? 'bg-gray-800/50 border-gray-700/50'
          : 'bg-white/50 border-gray-200/50'
      }`;

  const titleClass = compact
    ? `text-xs font-semibold mb-1 uppercase tracking-wider ${
        theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
      }`
    : `text-sm font-semibold mb-3 uppercase tracking-wider ${
        theme === 'dark' ? 'text-gray-400' : 'text-gray-700'
      }`;

  const bodyClass = compact
    ? `text-xs leading-tight ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`
    : `text-lg leading-relaxed ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`;

  const pair = (from: string, to: string) =>
    `font-bold bg-gradient-to-r ${from} ${to} bg-clip-text text-transparent`;

  const darkCompact = compact && theme === 'dark';

  return (
    <div className={compact ? 'space-y-3 mb-3' : 'mt-8 space-y-4'}>
      <div className={cardClass}>
        <h3 className={titleClass}>Ethos</h3>
        <p className={bodyClass}>
          <span className={pair(
            darkCompact ? 'from-blue-400' : 'from-blue-600',
            darkCompact ? 'to-purple-400' : 'to-purple-600'
          )}>Data</span> (analysis) • <span className={pair(
            darkCompact ? 'from-purple-400' : 'from-purple-600',
            darkCompact ? 'to-pink-400' : 'to-pink-600'
          )}>Decision</span> (strategy) • <span className={pair(
            darkCompact ? 'from-pink-400' : 'from-pink-600',
            darkCompact ? 'to-cyan-400' : 'to-cyan-600'
          )}>Design</span> (service)
        </p>
      </div>

      <div className={cardClass}>
        <h3 className={titleClass}>Focus</h3>
        <p className={bodyClass}>
          <span className={pair(
            darkCompact ? 'from-blue-400' : 'from-blue-600',
            darkCompact ? 'to-purple-400' : 'to-purple-600'
          )}>Edtech</span> • <span className={pair(
            darkCompact ? 'from-purple-400' : 'from-purple-600',
            darkCompact ? 'to-pink-400' : 'to-pink-600'
          )}>Market intelligence</span> • <span className={pair(
            darkCompact ? 'from-pink-400' : 'from-pink-600',
            darkCompact ? 'to-cyan-400' : 'to-cyan-600'
          )}>Agentic AI</span> • <span className={pair(
            darkCompact ? 'from-cyan-400' : 'from-cyan-600',
            darkCompact ? 'to-blue-400' : 'to-blue-600'
          )}>Data Analysis</span>
        </p>
      </div>
    </div>
  );
}
