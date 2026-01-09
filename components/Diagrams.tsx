
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Database, Search, MessageSquare, FileCode, Check, BarChart2, ArrowRight } from 'lucide-react';

// --- PIPELINE DIAGRAM ---
export const PipelineDiagram: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
        setActiveStep(s => (s + 1) % 4); // 0, 1, 2, 3 (3 is pause)
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center p-8 bg-stone-800/50 rounded-xl border border-stone-700/50 my-8 backdrop-blur-sm">
      <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-4xl gap-4">
        
        {/* Step 1: Retrieve */}
        <motion.div 
            className={`flex-1 flex flex-col items-center p-6 rounded-lg border transition-all duration-500 ${activeStep === 0 ? 'bg-stone-700 border-nobel-gold shadow-[0_0_15px_rgba(197,160,89,0.2)]' : 'bg-stone-900/50 border-stone-700 opacity-60'}`}
        >
            <div className="w-12 h-12 bg-blue-900/30 rounded-full flex items-center justify-center mb-4 text-blue-400 border border-blue-500/30">
                <Search size={20} />
            </div>
            <h4 className="text-white font-serif text-lg mb-2">1. Retrieve</h4>
            <div className="text-xs text-stone-400 text-center font-mono bg-stone-900 p-2 rounded w-full">
                CodeBERT Bi-Encoder<br/>
                <span className="text-stone-500">Query: Diff</span><br/>
                <span className="text-green-500/80">Output: Top-k Chunks</span>
            </div>
        </motion.div>

        <ArrowRight className={`hidden md:block text-stone-500 transition-opacity ${activeStep >= 1 ? 'opacity-100 text-nobel-gold' : 'opacity-30'}`} />

        {/* Step 2: Review */}
        <motion.div 
            className={`flex-1 flex flex-col items-center p-6 rounded-lg border transition-all duration-500 ${activeStep === 1 ? 'bg-stone-700 border-nobel-gold shadow-[0_0_15px_rgba(197,160,89,0.2)]' : 'bg-stone-900/50 border-stone-700 opacity-60'}`}
        >
            <div className="w-12 h-12 bg-purple-900/30 rounded-full flex items-center justify-center mb-4 text-purple-400 border border-purple-500/30">
                <MessageSquare size={20} />
            </div>
            <h4 className="text-white font-serif text-lg mb-2">2. Review</h4>
            <div className="text-xs text-stone-400 text-center font-mono bg-stone-900 p-2 rounded w-full">
                Qwen2.5-Coder 0.5B<br/>
                <span className="text-stone-500">Input: Diff + Context</span><br/>
                <span className="text-green-500/80">Output: Comment + Evidence</span>
            </div>
        </motion.div>

         <ArrowRight className={`hidden md:block text-stone-500 transition-opacity ${activeStep >= 2 ? 'opacity-100 text-nobel-gold' : 'opacity-30'}`} />

        {/* Step 3: Patch */}
        <motion.div 
            className={`flex-1 flex flex-col items-center p-6 rounded-lg border transition-all duration-500 ${activeStep === 2 ? 'bg-stone-700 border-nobel-gold shadow-[0_0_15px_rgba(197,160,89,0.2)]' : 'bg-stone-900/50 border-stone-700 opacity-60'}`}
        >
            <div className="w-12 h-12 bg-amber-900/30 rounded-full flex items-center justify-center mb-4 text-amber-400 border border-amber-500/30">
                <FileCode size={20} />
            </div>
            <h4 className="text-white font-serif text-lg mb-2">3. Patch</h4>
            <div className="text-xs text-stone-400 text-center font-mono bg-stone-900 p-2 rounded w-full">
                LLM Edit Planner<br/>
                <span className="text-stone-500">Structured Edit Ops</span><br/>
                <span className="text-green-500/80">Output: Unified Diff</span>
            </div>
        </motion.div>

      </div>
      
      <div className="mt-8 flex gap-2">
          {[0, 1, 2].map(s => (
              <div key={s} className={`h-1 rounded-full transition-all duration-300 ${activeStep === s ? 'w-12 bg-nobel-gold' : 'w-2 bg-stone-600'}`}></div>
          ))}
      </div>
    </div>
  );
};

// --- RETRIEVAL METRICS DIAGRAM ---
export const RetrievalMetricsDiagram: React.FC = () => {
    // Data from Slide 14
    // Base: Recall@1=0.157, Recall@5=0.437, MRR=0.342
    // Fine-tuned: Recall@1=0.551, Recall@5=0.826, MRR=0.688
    
    const [view, setView] = useState<'chart' | 'table'>('chart');

    const metrics = [
        { label: 'Recall@1', base: 0.157, ft: 0.551, delta: '+184%' },
        { label: 'Recall@5', base: 0.437, ft: 0.826, delta: '+88%' },
        { label: 'MRR', base: 0.342, ft: 0.688, delta: '+101%' },
    ];

    return (
        <div className="flex flex-col gap-8 p-8 bg-white rounded-xl my-8 border border-stone-200 shadow-sm">
            <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl text-stone-900">Performance Evaluation</h3>
                <div className="flex bg-stone-100 rounded-lg p-1">
                    <button 
                        onClick={() => setView('chart')}
                        className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${view === 'chart' ? 'bg-white shadow-sm text-stone-900' : 'text-stone-500'}`}
                    >
                        Chart
                    </button>
                    <button 
                        onClick={() => setView('table')}
                        className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${view === 'table' ? 'bg-white shadow-sm text-stone-900' : 'text-stone-500'}`}
                    >
                        Data
                    </button>
                </div>
            </div>

            {view === 'chart' ? (
                <div className="h-64 flex items-end justify-around gap-4 px-4 pb-4 border-b border-stone-100">
                    {metrics.map((m) => (
                        <div key={m.label} className="flex-1 flex flex-col justify-end items-center gap-2 h-full group">
                            <div className="w-full flex items-end justify-center gap-1 h-full relative">
                                {/* Base Bar */}
                                <div 
                                    className="w-full max-w-[40px] bg-stone-300 rounded-t-sm transition-all duration-500 group-hover:bg-stone-400 relative"
                                    style={{ height: `${m.base * 100}%` }}
                                >
                                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-stone-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                        {m.base.toFixed(3)}
                                    </span>
                                </div>
                                {/* Fine-tuned Bar */}
                                <div 
                                    className="w-full max-w-[40px] bg-nobel-gold rounded-t-sm transition-all duration-500 relative"
                                    style={{ height: `${m.ft * 100}%` }}
                                >
                                     <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-nobel-gold">
                                        {m.ft.toFixed(3)}
                                    </span>
                                </div>
                            </div>
                            <span className="text-xs font-bold text-stone-500 uppercase tracking-wide mt-2">{m.label}</span>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="overflow-hidden rounded-lg border border-stone-200">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-stone-50 text-stone-500 font-medium uppercase text-xs">
                            <tr>
                                <th className="px-4 py-3">Metric</th>
                                <th className="px-4 py-3">Base</th>
                                <th className="px-4 py-3">Fine-tuned</th>
                                <th className="px-4 py-3 text-green-600">Improvement</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-100">
                            {metrics.map(m => (
                                <tr key={m.label}>
                                    <td className="px-4 py-3 font-medium text-stone-900">{m.label}</td>
                                    <td className="px-4 py-3 text-stone-500">{m.base}</td>
                                    <td className="px-4 py-3 text-stone-900 font-bold">{m.ft}</td>
                                    <td className="px-4 py-3 text-green-600 font-mono text-xs">{m.delta}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            
            <div className="flex items-center gap-4 text-xs text-stone-500 justify-center">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-stone-300 rounded-sm"></div> Base Model
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-nobel-gold rounded-sm"></div> Fine-tuned (Our Method)
                </div>
            </div>
        </div>
    );
}
