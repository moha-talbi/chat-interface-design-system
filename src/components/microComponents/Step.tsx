interface StepProps {
  number: string;
  text: string;
}

export default function Step({ number, text }: StepProps) {
  return (
    <div className="glass-card p-8 text-center relative">

      <span className="
        absolute -top-6 left-1/2 -translate-x-1/2
        w-12 h-12 rounded-full
        bg-emerald-500/20
        border border-emerald-400/40
        flex items-center justify-center
        font-[Orbitron]
        text-emerald-300
      ">
        {number}
      </span>

      <p className="mt-8 text-white/60">
        {text}
      </p>

    </div>
  );
}
