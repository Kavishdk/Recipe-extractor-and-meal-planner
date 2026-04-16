import { useState, useEffect } from 'react';
import { getRecipes } from '../api';
import { Recipe } from '../types';
import { Loader2, AlertCircle, Eye } from 'lucide-react';
import RecipeDisplay from './RecipeDisplay';

export default function HistoryPage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  useEffect(() => {
    fetchRecipes();
  }, []);

  const fetchRecipes = async () => {
    try {
      setLoading(true);
      const data = await getRecipes();
      setRecipes(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load history.');
    } finally {
      setLoading(false);
    }
  };

  if (selectedRecipe) {
    return (
      <div className="flex flex-col gap-6 h-full">
        <div className="shrink-0">
          <button 
            onClick={() => setSelectedRecipe(null)}
            className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-2"
          >
            &larr; Back to History
          </button>
        </div>
        <div className="flex-grow overflow-y-auto pb-6">
          <RecipeDisplay recipe={selectedRecipe} />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50 shrink-0">
        <h2 className="text-lg font-bold text-slate-800">Extracted Recipes</h2>
        <span className="text-sm font-medium text-slate-500">{recipes.length} total</span>
      </div>

      <div className="flex-grow overflow-auto">
        {loading ? (
          <div className="flex items-center justify-center h-full text-slate-500 gap-3">
            <Loader2 className="animate-spin" size={20} />
            <span className="text-sm font-medium">Loading history...</span>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-3 p-8 text-center">
            <AlertCircle size={32} className="text-red-400" />
            <span className="text-sm font-medium text-slate-700">{error}</span>
            <button onClick={fetchRecipes} className="mt-2 text-sm text-blue-600 font-semibold hover:underline">Try Again</button>
          </div>
        ) : recipes.length === 0 ? (
          <div className="flex items-center justify-center h-full text-slate-500 text-sm font-medium">
            No recipes extracted yet.
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 sticky top-0 border-b border-slate-200">
              <tr>
                <th className="py-3 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Title</th>
                <th className="py-3 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Cuisine</th>
                <th className="py-3 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Difficulty</th>
                <th className="py-3 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Date Added</th>
                <th className="py-3 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recipes.map((recipe) => (
                <tr key={recipe.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-4 px-6 text-sm font-semibold text-slate-800">
                    {recipe.title || recipe.recipe_data.title}
                  </td>
                  <td className="py-4 px-6 text-sm text-slate-600">
                    {recipe.cuisine || '-'}
                  </td>
                  <td className="py-4 px-6 text-sm">
                    {recipe.difficulty ? (
                       <span className="px-2.5 py-1 rounded text-xs font-semibold bg-slate-100 text-slate-700">
                         {recipe.difficulty}
                       </span>
                    ) : '-'}
                  </td>
                  <td className="py-4 px-6 text-sm text-slate-500">
                    {new Date(recipe.created_at).toLocaleDateString()}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button 
                      onClick={() => setSelectedRecipe(recipe)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      <Eye size={16} />
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
