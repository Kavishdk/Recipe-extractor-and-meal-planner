import { useState } from 'react';
import { extractRecipe } from '../api';
import { Recipe } from '../types';
import RecipeDisplay from './RecipeDisplay';
import { Loader2, AlertCircle } from 'lucide-react';

export default function ExtractPage() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recipe, setRecipe] = useState<Recipe | null>(null);

  const handleExtract = async () => {
    if (!url.trim()) return;
    
    setLoading(true);
    setError(null);
    setRecipe(null);
    
    try {
      const data = await extractRecipe(url);
      setRecipe(data);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="bg-white p-4 rounded-xl border border-slate-200 flex gap-3 shadow-sm shrink-0">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste recipe blog URL here..."
          className="flex-grow px-4 py-3 border border-slate-200 rounded-md text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors"
          onKeyDown={(e) => e.key === 'Enter' && handleExtract()}
        />
        <button
          onClick={handleExtract}
          disabled={loading || !url.trim()}
          className="bg-blue-500 text-white px-6 rounded-md font-semibold hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Extracting...
            </>
          ) : (
            'Extract & Analyze'
          )}
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-start gap-3 shrink-0">
          <AlertCircle size={20} className="shrink-0 mt-0.5" />
          <div className="text-sm font-medium leading-relaxed">
            {error}
            <div className="mt-2 text-xs opacity-80">
              Note: The FastAPI backend must be running locally on port 8000 for extraction to work.
            </div>
          </div>
        </div>
      )}

      {recipe && (
        <div className="flex-grow overflow-y-auto pb-6">
          <RecipeDisplay recipe={recipe} />
        </div>
      )}

      {!recipe && !loading && !error && (
        <div className="flex-grow flex items-center justify-center border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 bg-blue-100 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">Ready to Extract</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Paste a URL from any recipe blog. Our LLM will bypass the life stories and ads, extracting exactly what you need to cook.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
