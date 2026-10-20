import { cn } from "@/lib/utils";

type CardProps = {
  className?: string;
  /** Hover'da hafif yükselme efekti */
  interactive?: boolean;
  /** Zemin varyantı: açık kart ya da koyu vurgu kartı */
  tone?: "white" | "accent";
  children: React.ReactNode;
};

const toneClass = {
  white: "border-sage-200/80 bg-white",
  // Koyu vurgu kartı: üzerindeki beyaz ve sage-100 metinler AA eşiğini geçsin
  // diye 600 yerine 700 kullanılır (beyaz/700 = 6.19, sage-100/700 = 5.64).
  accent: "border-sage-800 bg-sage-700 text-white",
} as const;

export function Card({ className, interactive = false, tone = "white", children }: CardProps) {
  return (
    <div
      className={cn(
        "relative rounded-3xl border p-7 shadow-soft",
        toneClass[tone],
        interactive &&
          "transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-sage-300 hover:shadow-lift",
        className
      )}
    >
      {children}
    </div>
  );
}
