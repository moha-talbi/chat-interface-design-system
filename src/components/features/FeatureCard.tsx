import React from 'react'

interface FeatureCardProps
{
    title: string;
    desc?: React.ReactNode;
}

function FeatureCard({ title, desc } : FeatureCardProps) {
  return (
    <div className="glass-card p-8 text-center">
      <h3 className="text-emerald-300 font-[Orbitron] mb-4">
        {title}
      </h3>
      <p className="text-white/40">{desc}</p>
    </div>
  );
}

export default FeatureCard;
