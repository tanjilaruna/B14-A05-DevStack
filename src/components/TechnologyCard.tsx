import type { TCard } from "../Card";

type TTechnologyCardProps = {
  card: TCard;
  handleAddToStack: (card: TCard) => void;
  isAdded: boolean;
};
const badgeStyles: Record<string, string> = {
  Popular: "bg-sky-50 text-sky-500",
  "Full-Stack": "bg-slate-100 text-slate-700",
  Standard: "bg-emerald-50 text-emerald-600",
  Minimal: "bg-gray-100 text-gray-600",
  NoSQL: "bg-green-50 text-green-600",
  Reliable: "bg-blue-50 text-blue-600",
  Ubiquitous: "bg-amber-50 text-amber-600",
  Essential: "bg-sky-50 text-sky-600",
  Containers: "bg-sky-50 text-sky-600",
  Modern: "bg-cyan-50 text-cyan-600",
  "Must-Have": "bg-orange-50 text-orange-500",
  Design: "bg-purple-50 text-purple-600",
};




const TechnologyCard = ({ card, handleAddToStack,isAdded }: TTechnologyCardProps) => {
  return (
    <div
  className={`w-full min-w-0 rounded-2xl border-2 bg-white p-5 shadow-sm transition ${
    isAdded ? "border-pink-500" : "border-gray-200"
  }`}
>
      {/* Icon + Badge */}
      <div className="flex items-start justify-between">
        <img src={card.icon} alt={card.name} className="h-8 w-8 object-contain" />
        {card.badge && (
          <span
  className={`rounded-full px-3 py-1 text-xs font-medium ${
    badgeStyles[card.badge] ?? "bg-gray-100 text-slate-600"
  }`}
>
  {card.badge}
</span>
        )}
      </div>

      <h2 className="mt-4 text-xl font-bold text-slate-900">{card.name}</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">{card.description}</p>

      {/* Meta row */}
      <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 text-xs">
        <span className="rounded bg-gray-100 px-2 py-1 font-medium text-slate-600">
          {card.category}
        </span>
        <span className="text-slate-500">{card.difficulty}</span>
        <span className="flex items-center gap-1 font-semibold text-slate-700">
          <span className="text-amber-400">★</span>
          {card.rating}
        </span>
      </div>


      {/* Button */}
      {isAdded ? (
        <p className="mt-3 w-full py-2.5 text-center text-sm font-semibold text-pink-600">
          ✓ Added to Stack
        </p>
      ) : (
        <button
          onClick={() => handleAddToStack(card)}
          className="mt-3 w-full rounded-lg bg-slate-950 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
        >
          Add to Stack
        </button>
      )}
    </div>
  );
};

export default TechnologyCard;