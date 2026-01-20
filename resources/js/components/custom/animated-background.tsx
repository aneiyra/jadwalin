type AnimatedBackgroundProps = {
  className?: string;
};

export default function AnimatedBackground({ className = "" }: AnimatedBackgroundProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden z-0 ${className}`}>
      {Array.from({ length: 20 }).map((_, i) => (
        <span
          key={i}
          className="absolute bottom-[-40px] w-20 h-20 bg-stone-100 opacity-20 animate-float-square"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${5 + Math.random() * 10}s`,
            transform: `translateY(${Math.random() * 100}vh)`,
          }}
        />
      ))}
    </div>
  );
}
