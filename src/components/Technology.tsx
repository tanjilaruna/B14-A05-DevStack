import { useState, useEffect } from "react";
import type { TCard } from "../Card";
import TechnologyCard from "./TechnologyCard";
import { toast } from "react-toastify";

type TTechnologyProps = {
  technologyData: TCard[];
  myStack: TCard[];
  setMyStack: React.Dispatch<React.SetStateAction<TCard[]>>;
};

const Technology = ({ technologyData, myStack, setMyStack }: TTechnologyProps) => {
  const [loading, setLoading] = useState(true);

 useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);
  
  const handleAddToStack = (card: TCard) => {
  const filtered = myStack.filter((el) => el.id !== card.id);
  setMyStack([...filtered, card]);
  toast.success(`${card.name} added to stack`);
};

const handleRemove = (id: TCard["id"]) => {
  const removed = myStack.find((el) => el.id === id);
  setMyStack(myStack.filter((el) => el.id !== id));
  if (removed) toast.info(`${removed.name} removed from stack`);
};

 
  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">
          Explore the{" "}
          <span className="bg-gradient-to-r from-fuchsia-600 to-pink-500 bg-clip-text text-transparent">
            Technologies
          </span>
        </h1>
        <p className="mt-2 text-slate-500">
          Pick one technology per category to build your ideal stack.
        </p>
      </div>

      {/* Main Layout */}
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
        {/* Left Side */}
        
<div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">

  {/* ⭐ Loading চললে এটি দেখাবে */}
  
{loading ? (
  <div className="col-span-full flex justify-center items-center h-64">
    <h2 className="text-xl font-semibold text-black">
      Loading...
    </h2>
  </div>
) : (

    /* ⭐ Loading শেষ হলে Technology Cards দেখাবে */
    technologyData.map((item) => (
      <TechnologyCard
        key={item.id}
        card={item}
        handleAddToStack={handleAddToStack}
        isAdded={myStack.some((el) => el.id === item.id)}
      />
    ))

  )}

</div>


        {/* Right Side */}
        <aside className="sticky top-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">Your Stack</h2>
          <p className="mt-1 text-sm text-slate-400">
            {myStack.length} Technology Selected
          </p>

          <div className="mt-4 space-y-2">
            {myStack.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-lg border border-gray-200 px-3 py-2"
              >
                <div className="flex items-center gap-3">
                  <img src={item.icon} alt={item.name} className="h-7 w-7 object-contain" />
                  <div className="leading-tight">
                    <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                    <p className="text-[10px] text-slate-400">{item.category}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleRemove(item.id)}
                  className="text-lg text-slate-400 hover:text-slate-600"
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          {myStack.length > 0 && (
            <button
  onClick={() => {
    setMyStack([]);
    toast.info("Stack cleared");
  }}
  className="mt-8 w-full rounded-lg border border-red-300 bg-white py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
>
  Remove All
</button>
          )}
        </aside>
      </div>
    </section>
  );
};

export default Technology;