import Image from "next/image";

// Define the shape of our Food data
interface FoodItem {
  _id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  ingredients?: string[];
}

async function getMenu(): Promise<FoodItem[]> {
  // We call the internal API. 
  // Note: In production, use an absolute URL or fetch directly from the DB logic.
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/food`, {
    cache: 'no-store', // Ensures we get fresh data on every visit
  });

  if (!res.ok) {
    return [];
  }

  return res.json();
}

export default async function Home() {
  const menu = await getMenu();

  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black text-black dark:text-white">
      <main className="max-w-5xl mx-auto py-16 px-8">
        {/* Header section */}
        <header className="flex flex-col items-center mb-16 sm:items-start">
          <Image
            className="dark:invert mb-8"
            src="/next.svg"
            alt="Next.js logo"
            width={100}
            height={20}
            priority
          />
          <h1 className="text-4xl font-bold tracking-tight">Restaurant Menu</h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            View our current selection of fresh dishes.
          </p>
        </header>

        {/* Menu Grid */}
        {menu.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-3xl">
            <p className="text-zinc-500">No food items found. Add some via the API!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menu.map((item) => (
              <div 
                key={item._id}
                className="group flex flex-col p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm transition-all hover:shadow-md"
              >
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-semibold group-hover:text-blue-500 transition-colors">
                    {item.name}
                  </h2>
                  <span className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-full text-sm font-bold">
                    ${item.price}
                  </span>
                </div>

                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-4 flex-grow">
                  {item.description}
                </p>

                {item.ingredients && item.ingredients.length > 0 && (
                  <div className="mb-4">
                    <p className="text-[10px] uppercase tracking-widest text-zinc-400 mb-2 font-bold">Ingredients</p>
                    <div className="flex flex-wrap gap-1">
                      {item.ingredients.map((ing, i) => (
                        <span key={i} className="text-xs bg-zinc-50 dark:bg-zinc-800 px-2 py-0.5 rounded border border-zinc-100 dark:border-zinc-700">
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex justify-between items-center text-xs">
                  <span className={item.quantity > 0 ? "text-green-600" : "text-red-500 font-bold"}>
                    {item.quantity > 0 ? `In Stock: ${item.quantity}` : "Out of Stock"}
                  </span>
                  <span className="text-zinc-400">ID: {item._id.slice(-6)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}