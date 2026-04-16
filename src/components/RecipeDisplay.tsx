import { Recipe } from '../types';

interface RecipeDisplayProps {
  recipe: Recipe;
}

export default function RecipeDisplay({ recipe }: RecipeDisplayProps) {
  const { recipe_data: data } = recipe;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full min-h-[520px]">
      {/* Main Recipe Card */}
      <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 flex flex-col overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-200 flex justify-between items-start bg-white">
          <div>
            <h2 className="text-2xl font-bold mb-2 text-slate-800">{data.title || recipe.title}</h2>
            <div className="flex flex-wrap gap-4 text-[13px] text-slate-500 font-medium">
              {data.cuisine && <span>{data.cuisine}</span>}
              {data.cuisine && <span>&bull;</span>}
              {data.prep_time && <span>Prep: {data.prep_time}</span>}
              {data.prep_time && <span>&bull;</span>}
              {data.cook_time && <span>Cook: {data.cook_time}</span>}
              {data.cook_time && <span>&bull;</span>}
              {data.servings && <span>{data.servings} Servings</span>}
            </div>
          </div>
          {data.difficulty && (
            <span className="px-2.5 py-1 rounded text-xs font-semibold bg-sky-100 text-sky-700 whitespace-nowrap">
              {data.difficulty} Difficulty
            </span>
          )}
        </div>
        
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8 overflow-y-auto bg-white">
          {/* Ingredients */}
          <div>
            <h3 className="text-sm uppercase tracking-wider text-slate-500 mb-4 font-bold">Ingredients</h3>
            <div className="flex flex-col">
              {data.ingredients?.map((ing, idx) => (
                <div key={idx} className="py-2.5 border-b border-slate-100 text-sm flex justify-between items-center">
                  <span className="text-slate-700 font-medium capitalize">{ing.item}</span>
                  <span className="text-slate-500">{ing.quantity} {ing.unit}</span>
                </div>
              ))}
              {(!data.ingredients || data.ingredients.length === 0) && (
                <div className="text-sm text-slate-400 italic">No ingredients extracted.</div>
              )}
            </div>
          </div>
          
          {/* Instructions */}
          <div>
            <h3 className="text-sm uppercase tracking-wider text-slate-500 mb-4 font-bold">Instructions</h3>
            <div className="flex flex-col gap-4">
              {data.instructions?.map((step, idx) => (
                <div key={idx} className="text-sm leading-relaxed flex gap-3">
                  <span className="text-blue-500 font-bold shrink-0">
                    {(idx + 1).toString().padStart(2, '0')}
                  </span>
                  <span className="text-slate-700">{step}</span>
                </div>
              ))}
              {(!data.instructions || data.instructions.length === 0) && (
                <div className="text-sm text-slate-400 italic">No instructions extracted.</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Side Panel */}
      <div className="flex flex-col gap-6">
        {/* Nutrition */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-sm uppercase tracking-wider text-slate-500 mb-4 font-bold">Nutrition Estimate</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-50 p-3 rounded-lg text-center border border-slate-100">
              <span className="block font-bold text-base text-slate-800">{data.nutrition_estimate?.calories || '-'}</span>
              <span className="text-[11px] text-slate-500 uppercase font-semibold tracking-wide">Calories</span>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg text-center border border-slate-100">
              <span className="block font-bold text-base text-slate-800">{data.nutrition_estimate?.protein || '-'}</span>
              <span className="text-[11px] text-slate-500 uppercase font-semibold tracking-wide">Protein</span>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg text-center border border-slate-100">
              <span className="block font-bold text-base text-slate-800">{data.nutrition_estimate?.carbs || '-'}</span>
              <span className="text-[11px] text-slate-500 uppercase font-semibold tracking-wide">Carbs</span>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg text-center border border-slate-100">
              <span className="block font-bold text-base text-slate-800">{data.nutrition_estimate?.fat || '-'}</span>
              <span className="text-[11px] text-slate-500 uppercase font-semibold tracking-wide">Fat</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-sm uppercase tracking-wider text-slate-500 mb-4 font-bold">Actions</h3>
          <button className="w-full p-3 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg font-semibold cursor-pointer text-sm transition-colors hover:bg-emerald-100">
            + Add to Shopping List
          </button>
          <button className="w-full mt-2 p-3 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg font-semibold cursor-pointer text-sm transition-colors hover:bg-blue-100">
            Save to Favorites
          </button>
        </div>

        {/* Substitutions */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex-grow">
          <h3 className="text-sm uppercase tracking-wider text-slate-500 mb-4 font-bold">Recommended Subs</h3>
          <div className="text-[13px] text-slate-600 line-height-[1.5] flex flex-col gap-2">
            {data.substitutions?.map((sub, idx) => (
              <div key={idx} className="pb-2 border-b border-slate-50 last:border-0">
                {sub}
              </div>
            ))}
            {(!data.substitutions || data.substitutions.length === 0) && (
              <div className="italic text-slate-400">No substitutions provided.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
