import { useState, useEffect } from 'react';
import { getRecipes } from '../api';
import { Recipe } from '../types';
import { Loader2, AlertCircle, CheckSquare, Square, ShoppingBag } from 'lucide-react';

export default function MealPlanner() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchRecipes();
  }, []);

  const fetchRecipes = async () => {
    try {
      setLoading(true);
      const data = await getRecipes();
      setRecipes(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load recipes for planning.');
    } finally {
      setLoading(false);
    }
  };

  const toggleSelection = (id: number) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      if (newSet.size >= 5) {
        alert('You can select up to 5 recipes for a meal plan.');
        return;
      }
      newSet.add(id);
    }
    setSelectedIds(newSet);
  };

  // Merge shopping lists logic
  const generateMergedList = () => {
    const merged: Record<string, string[]> = {};
    
    selectedIds.forEach(id => {
      const recipe = recipes.find(r => r.id === id);
      if (!recipe || !recipe.recipe_data.shopping_list) return;
      
      Object.entries(recipe.recipe_data.shopping_list).forEach(([category, items]) => {
        const itemList = items as string[];
        if (!merged[category]) merged[category] = [];
        merged[category] = [...merged[category], ...itemList];
      });
    });

    // Deduplicate items within categories (basic string match)
    Object.keys(merged).forEach(category => {
      merged[category] = Array.from(new Set(merged[category].map(i => i.toLowerCase()))).map(
        i => i.charAt(0).toUpperCase() + i.slice(1)
      );
    });

    return merged;
  };

  const mergedList = generateMergedList();
  const hasItems = Object.keys(mergedList).length > 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
      {/* Selection Panel */}
      <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
        <div className="p-6 border-b border-slate-200 bg-slate-50 shrink-0">
          <h2 className="text-lg font-bold text-slate-800">Select Recipes (3-5)</h2>
          <p className="text-sm text-slate-500 mt-1">Choose recipes to combine into a single shopping list.</p>
        </div>
        
        <div className="flex-grow overflow-y-auto p-4">
          {loading ? (
            <div className="flex items-center justify-center h-full text-slate-500 gap-3">
              <Loader2 className="animate-spin" size={20} />
              <span className="text-sm font-medium">Loading recipes...</span>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-3 text-center">
              <AlertCircle size={32} className="text-red-400" />
              <span className="text-sm font-medium text-slate-700">{error}</span>
            </div>
          ) : recipes.length === 0 ? (
            <div className="flex items-center justify-center h-full text-slate-500 text-sm font-medium">
              No recipes available. Extract some first!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recipes.map(recipe => {
                const isSelected = selectedIds.has(recipe.id);
                return (
                  <div 
                    key={recipe.id}
                    onClick={() => toggleSelection(recipe.id)}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      isSelected 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-slate-800 text-sm mb-1 line-clamp-2">
                          {recipe.title || recipe.recipe_data.title}
                        </h3>
                        <div className="text-xs text-slate-500">
                          {recipe.recipe_data.servings ? `${recipe.recipe_data.servings} servings` : 'Servings unknown'}
                        </div>
                      </div>
                      <div className={`shrink-0 ${isSelected ? 'text-blue-500' : 'text-slate-300'}`}>
                        {isSelected ? <CheckSquare size={20} /> : <Square size={20} />}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Shopping List Panel */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
        <div className="p-6 border-b border-slate-200 bg-slate-50 shrink-0 flex items-center gap-3">
          <div className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center">
            <ShoppingBag size={18} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Shopping List</h2>
            <p className="text-xs text-slate-500 font-medium">{selectedIds.size} recipes selected</p>
          </div>
        </div>

        <div className="flex-grow overflow-y-auto p-6 bg-white">
          {!hasItems ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 gap-3">
              <ShoppingBag size={32} className="opacity-50" />
              <p className="text-sm font-medium">Select recipes to generate your combined shopping list.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {Object.entries(mergedList).map(([category, items]) => (
                <div key={category}>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 border-b border-slate-100 pb-2">
                    {category}
                  </h3>
                  <ul className="flex flex-col gap-2">
                    {items.map((item, idx) => (
                      <li key={idx} className="text-sm text-slate-700 flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-1.5 shrink-0"></div>
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
