'use client';

import React, { useState } from 'react';
import { Sparkles, Rocket, TrendingUp, DollarSign, Calendar, Zap, Download, Loader2, Lock } from 'lucide-react';

export default function BusinessBlueprintMaker() {
  const [idea, setIdea] = useState('');
  const [blueprint, setBlueprint] = useState('');
  const [loading, setLoading] = useState(false);
  const [isPremium, setIsPremium] = useState(false);

  const generateSpecificSection = async (sectionType) => {
    if (!idea.trim()) {
      alert('Please enter your startup idea first!');
      return;
    }

    if (sectionType === 'mvp' && !isPremium) {
      alert('🔒 MVP Blueprint is a Premium Feature!');
      return;
    }

    setLoading(true);
    setBlueprint('');

    let prompt = '';
    
    switch(sectionType) {
      case 'market':
        prompt = `Generate a comprehensive MARKET ANALYSIS for: "${idea}"\n\nInclude target audience, market size, competitors, and opportunities.`;
        break;
      case 'mvp':
        prompt = `Generate a detailed MVP BLUEPRINT for: "${idea}"\n\nInclude features, tech stack, and timeline.`;
        break;
      case 'revenue':
        prompt = `Generate MONETIZATION STRATEGY for: "${idea}"\n\nInclude pricing, revenue models, and projections.`;
        break;
      case 'roadmap':
        prompt = `Generate 3-MONTH LAUNCH ROADMAP for: "${idea}"\n\nInclude week-by-week plan and milestones.`;
        break;
    }

    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.NEXT_PUBLIC_GROQ_API_KEY}`
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            {
              role: 'system',
              content: 'You are a world-class startup consultant generating professional business blueprints.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.7,
          max_tokens: 4000
        })
      });

      const data = await response.json();
      setBlueprint(data.choices[0].message.content);
    } catch (error) {
      setBlueprint('⚠️ Error: ' + error.message);
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateBlueprint = async () => {
    if (!idea.trim()) return;
    
    setLoading(true);
    setBlueprint('');

    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.NEXT_PUBLIC_GROQ_API_KEY}`
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            {
              role: 'system',
              content: 'You are a world-class startup consultant. Generate complete business blueprints with market analysis, MVP features, monetization, and roadmaps.'
            },
            {
              role: 'user',
              content: `Generate a complete business blueprint for: "${idea}"`
            }
          ],
          temperature: 0.7,
          max_tokens: 4000
        })
      });

      const data = await response.json();
      setBlueprint(data.choices[0].message.content);
    } catch (error) {
      setBlueprint('⚠️ Error: ' + error.message);
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const downloadBlueprint = () => {
    const blob = new Blob([blueprint], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `blueprint-${idea.slice(0, 30).replace(/\s+/g, '-')}.md`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      <div className="border-b border-slate-700/50 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Business Blueprint Maker Plus
              </h1>
              <p className="text-xs text-slate-400">Powered by Groq</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {!isPremium && (
              <button
                onClick={() => setIsPremium(true)}
                className="px-4 py-2 bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-500 hover:to-orange-500 rounded-lg text-sm font-semibold transition-all"
              >
                ⭐ Premium
              </button>
            )}
            {blueprint && (
              <button
                onClick={downloadBlueprint}
                className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors border border-slate-600"
              >
                <Download className="w-4 h-4" />
                Export
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {!blueprint && (
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Transform Ideas into Investor-Ready Blueprints
              </h2>
              <p className="text-xl text-slate-400">World-class strategy, delivered in seconds</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              {[
                { icon: TrendingUp, label: 'Market Analysis', action: () => generateSpecificSection('market'), premium: false },
                { icon: Rocket, label: 'MVP Blueprint', action: () => generateSpecificSection('mvp'), premium: true },
                { icon: DollarSign, label: 'Revenue Models', action: () => generateSpecificSection('revenue'), premium: false },
                { icon: Calendar, label: 'Launch Roadmap', action: () => generateSpecificSection('roadmap'), premium: false }
              ].map((feature, idx) => (
                <button
                  key={idx}
                  onClick={feature.action}
                  className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 text-center hover:border-blue-500/50 transition-all hover:scale-105 transform relative"
                >
                  {feature.premium && !isPremium && (
                    <div className="absolute top-2 right-2">
                      <Lock className="w-4 h-4 text-yellow-500" />
                    </div>
                  )}
                  <feature.icon className="w-8 h-8 mx-auto mb-2 text-blue-400" />
                  <p className="text-sm text-slate-300">{feature.label}</p>
                </button>
              ))}
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8">
              <label className="block text-sm font-semibold text-blue-300 mb-3">Enter Your Startup Idea</label>
              <textarea
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                placeholder="e.g., AI-powered virtual fitness coach for busy professionals"
                className="w-full h-32 px-4 py-3 bg-slate-900 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 resize-none"
              />
              <button
                onClick={generateBlueprint}
                disabled={loading || !idea.trim()}
                className="w-full mt-6 px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:from-slate-700 disabled:to-slate-700 rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-3"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5" />
                    Generate Blueprint
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {blueprint && (
          <div>
            <button
              onClick={() => { setBlueprint(''); setIdea(''); }}
              className="mb-6 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-600"
            >
              ← New Blueprint
            </button>
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-8">
              <pre className="whitespace-pre-wrap text-slate-300 leading-relaxed">{blueprint}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
