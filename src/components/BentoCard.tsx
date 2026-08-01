import React from 'react';
import * as LucideIcons from 'lucide-react';

interface BentoCardProps {
  label: string;
  url: string;
  icon: string;
  color: string;
}

export const BentoCard: React.FC<BentoCardProps> = ({ label, url, icon, color }) => {
  const IconComponent = (LucideIcons as Record<string, React.ComponentType<any>>)[icon];
  const FallbackIcon = (LucideIcons as Record<string, React.ComponentType<any>>)['Link'];

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative flex items-center justify-center rounded-2xl bg-gradient-to-br ${color} p-8 transition-all duration-300 ease-out hover:shadow-2xl hover:-translate-y-1 active:scale-95`}
    >
      <div className="absolute inset-0 rounded-2xl bg-black/10 opacity-0 transition-opacity duration-300 group-hover:opacity-20" />

      <div className="relative flex flex-col items-center gap-3 text-white">
        {IconComponent ? (
          <IconComponent size={32} strokeWidth={1.5} />
        ) : (
          <FallbackIcon size={32} strokeWidth={1.5} />
        )}
        <span className="text-center text-lg font-semibold">{label}</span>
      </div>
    </a>
  );
};
