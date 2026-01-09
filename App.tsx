
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { HeroScene, CodeServerScene } from './components/QuantumScene';
import { PipelineDiagram, RetrievalMetricsDiagram } from './components/Diagrams';
import { ArrowDown, Menu, X, BookOpen, GitPullRequest, GitCommit, CheckCircle, Database, Layers, FileCode, AlertTriangle, Target } from 'lucide-react';

const AuthorCard = ({ name, id }: { name: string, id: string }) => {
  return (
    <div className="flex flex-col group animate-fade-in-up items-center p-8 bg-white rounded-xl border border-stone-200 shadow-sm hover:shadow-md transition-all duration-300 w-full max-w-xs hover:border-nobel-gold/50">
      <h3 className="font-serif text-xl text-stone-900 text-center mb-3">{name}</h3>
      <div className="w-12 h-0.5 bg-nobel-gold mb-4 opacity-60"></div>
      <p className="text-xs text-stone-500 font-bold uppercase tracking-widest text-center leading-relaxed">ID: {id}</p>
    </div>
  );
};

const SectionHeading = ({ subtitle, title }: { subtitle: string, title: string }) => (
    <div className="mb-12">
        <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-500 uppercase">{subtitle}</div>
        <h2 className="font-serif text-3xl md:text-4xl text-stone-900">{title}</h2>
        <div className="w-16 h-1 bg-nobel-gold mt-6"></div>
    </div>
);

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F8F4] text-stone-800 selection:bg-nobel-gold selection:text-white">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#F9F8F4]/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 bg-nobel-gold rounded-full flex items-center justify-center text-white font-serif font-bold text-xl shadow-sm pb-1">C</div>
            <span className={`font-serif font-bold text-lg tracking-wide transition-opacity ${scrolled ? 'opacity-100' : 'opacity-0 md:opacity-100'}`}>
              CODEINSIGHT AI <span className="font-normal text-stone-500">2026</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-stone-600">
            <a href="#introduction" onClick={scrollToSection('introduction')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Intro</a>
            <a href="#dataset" onClick={scrollToSection('dataset')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Data</a>
            <a href="#pipeline" onClick={scrollToSection('pipeline')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Pipeline</a>
            <a href="#results" onClick={scrollToSection('results')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Results</a>
            <a href="#roadmap" onClick={scrollToSection('roadmap')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Roadmap</a>
          </div>

          <button className="md:hidden text-stone-900 p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#F9F8F4] flex flex-col items-center justify-center gap-8 text-xl font-serif animate-fade-in">
            <a href="#introduction" onClick={scrollToSection('introduction')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Introduction</a>
            <a href="#dataset" onClick={scrollToSection('dataset')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Dataset</a>
            <a href="#pipeline" onClick={scrollToSection('pipeline')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Pipeline</a>
            <a href="#results" onClick={scrollToSection('results')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Results</a>
            <a href="#roadmap" onClick={scrollToSection('roadmap')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Roadmap</a>
            <a href="#authors" onClick={scrollToSection('authors')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Team</a>
        </div>
      )}

      {/* Hero Section (Slide 1) */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <HeroScene />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(249,248,244,0.92)_0%,rgba(249,248,244,0.7)_50%,rgba(249,248,244,0.4)_100%)]" />

        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="inline-block mb-4 px-3 py-1 border border-nobel-gold text-nobel-gold text-xs tracking-[0.2em] uppercase font-bold rounded-full backdrop-blur-sm bg-white/30">
            Project Presentation • Jan 9, 2026
          </div>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium leading-tight md:leading-[1.1] mb-8 text-stone-900 drop-shadow-sm">
            CodeInsight AI
          </h1>
          <p className="max-w-3xl mx-auto text-lg md:text-2xl text-stone-600 font-light leading-relaxed mb-4 italic">
            A Multi-Stage, Evidence-Grounded Code Review Assistant
          </p>
          <p className="max-w-2xl mx-auto text-sm md:text-base text-stone-500 font-medium tracking-wide uppercase mb-12">
            Retrieval + Structured Generation + Local Edit
          </p>
          
          <div className="flex justify-center">
             <a href="#introduction" onClick={scrollToSection('introduction')} className="group flex flex-col items-center gap-2 text-sm font-medium text-stone-500 hover:text-stone-900 transition-colors cursor-pointer">
                <span>EXPLORE</span>
                <span className="p-2 border border-stone-300 rounded-full group-hover:border-stone-900 transition-colors bg-white/50">
                    <ArrowDown size={16} />
                </span>
             </a>
          </div>
        </div>
      </header>

      <main>
        {/* Introduction (Slide 3) */}
        <section id="introduction" className="py-24 bg-white">
          <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-4">
              <SectionHeading subtitle="Introduction" title="The Goal" />
              <p className="text-stone-600 mb-4 font-serif italic text-lg">
                Treat code review like retrieval + structured generation + local edit.
              </p>
            </div>
            <div className="md:col-span-8 text-lg text-stone-600 leading-relaxed space-y-6">
              <p>
                We aim to build a code review assistant that <strong>retrieves the right context</strong>, writes <strong>grounded review comments</strong>, and produces <strong>actionable patches</strong>.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div className="bg-stone-50 p-6 rounded-lg border border-stone-200">
                      <h4 className="font-bold text-stone-900 uppercase tracking-wide text-sm mb-2">Target Input</h4>
                      <p className="text-stone-600 text-sm">old_code_diff + old_file (pre-change state).</p>
                  </div>
                  <div className="bg-stone-50 p-6 rounded-lg border border-stone-200">
                      <h4 className="font-bold text-stone-900 uppercase tracking-wide text-sm mb-2">Target Outputs</h4>
                      <ul className="text-stone-600 text-sm space-y-2">
                          <li>(Step 2) Review comment + quoted evidence, grounded in retrieved context.</li>
                          <li>(Step 3) A valid, applicable diff that implements the suggested change.</li>
                      </ul>
                  </div>
              </div>
            </div>
          </div>
        </section>

        {/* Motivation (Slide 4) */}
        <section className="py-24 bg-[#F5F4F0] border-t border-stone-200">
             <div className="container mx-auto px-6">
                <SectionHeading subtitle="Motivation / Inspiration" title="Why CodeInsight AI?" />
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-stone-200">
                        <GitPullRequest className="w-8 h-8 text-nobel-gold mb-4" />
                        <h3 className="font-serif text-xl mb-3">Context Matters</h3>
                        <p className="text-stone-600 text-sm leading-relaxed">
                            Real PRs are rarely self-contained: reviewers constantly jump between files, symbols, and call-sites.
                        </p>
                    </div>
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-stone-200">
                        <CheckCircle className="w-8 h-8 text-nobel-gold mb-4" />
                        <h3 className="font-serif text-xl mb-3">Credibility</h3>
                        <p className="text-stone-600 text-sm leading-relaxed">
                            Review comments must be <strong>credible</strong>: best comments quote the exact line(s) and explain the risk/benefit.
                        </p>
                    </div>
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-stone-200">
                        <GitCommit className="w-8 h-8 text-nobel-gold mb-4" />
                        <h3 className="font-serif text-xl mb-3">Ship a Patch</h3>
                        <p className="text-stone-600 text-sm leading-relaxed">
                            A helpful assistant should not just talk, it should <strong>ship a patch</strong> (or at least a clean diff).
                        </p>
                    </div>
                </div>
                
                <div className="mt-8 text-center text-stone-500 text-sm italic">
                    Inspiration: modern industry tools are moving toward context-aware, automated review flows (e.g., AI code reviewers in PR tooling).
                </div>
             </div>
        </section>

        {/* Existing Works (Slide 5) */}
        <section className="py-24 bg-white border-t border-stone-200">
             <div className="container mx-auto px-6">
                <SectionHeading subtitle="Literature" title="Existing Works" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                     <div className="border-l-2 border-nobel-gold pl-6">
                         <h4 className="font-bold text-stone-900 text-lg mb-2">CodeReviewer (FSE)</h4>
                         <p className="text-stone-600">Large-scale pretraining for multiple code review activities (e.g., generating review comments).</p>
                     </div>
                     <div className="border-l-2 border-nobel-gold pl-6">
                         <h4 className="font-bold text-stone-900 text-lg mb-2">Patch set generation</h4>
                         <p className="text-stone-600">Generating patches directly from natural-language review feedback.</p>
                     </div>
                     <div className="border-l-2 border-nobel-gold pl-6">
                         <h4 className="font-bold text-stone-900 text-lg mb-2">Production tools</h4>
                         <p className="text-stone-600">PR assistants that perform automated reviews inside developer workflows (signals feasibility + UX patterns).</p>
                     </div>
                </div>
                <div className="mt-12 bg-stone-900 text-stone-300 p-6 rounded-lg text-center font-serif text-lg">
                    Takeaway: the research trend is moving from "comment-only" toward <strong>comment + evidence + patch</strong>.
                </div>
             </div>
        </section>

        {/* Dataset (Slide 6) */}
        <section id="dataset" className="py-24 bg-[#F5F4F0] border-t border-stone-200">
             <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                     <SectionHeading subtitle="Data" title="Dataset: CuREV" />
                     <p className="text-stone-600 mb-6">
                         We only focus on the python examples, which is about <strong>36,000 examples</strong> from the CuREV (HuggingFace) dataset.
                     </p>
                     <p className="text-stone-600 mb-4">Enables supervised training for:</p>
                     <ul className="space-y-3 mb-6">
                         <li className="flex items-center gap-2 text-stone-700 font-medium">
                            <div className="w-1.5 h-1.5 bg-nobel-gold rounded-full"></div> (Step 2) comment generation given code changes.
                         </li>
                         <li className="flex items-center gap-2 text-stone-700 font-medium">
                            <div className="w-1.5 h-1.5 bg-nobel-gold rounded-full"></div> (Step 3) edit generation given review comment (and optionally code context).
                         </li>
                     </ul>
                </div>
                <div className="bg-white p-8 rounded-xl shadow-lg border border-stone-200 font-mono text-sm text-stone-600">
                    <h4 className="font-sans font-bold text-stone-900 uppercase tracking-widest mb-4 border-b border-stone-100 pb-2">Example Structure</h4>
                    <div className="space-y-4">
                        <div>
                            <span className="text-nobel-gold">old_code_diff:</span> the change under review (unified diff-like text).
                        </div>
                        <div>
                            <span className="text-nobel-gold">old_file:</span> surrounding file context.
                        </div>
                        <div>
                            <span className="text-nobel-gold">comment:</span> review comment (natural language).
                        </div>
                        <div>
                            <span className="text-nobel-gold">code_diff:</span> updated diff after addressing review feedback (target for Step 3).
                        </div>
                    </div>
                </div>
             </div>
        </section>

        {/* Pipeline Overview & Details (Slides 7, 8, 9, 10, 11) */}
        <section id="pipeline" className="py-24 bg-stone-900 text-stone-100 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="w-96 h-96 rounded-full bg-stone-600 blur-[100px] absolute top-[-100px] left-[-100px]"></div>
                <div className="w-96 h-96 rounded-full bg-nobel-gold blur-[100px] absolute bottom-[-100px] right-[-100px]"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-12">
                     <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-800 text-nobel-gold text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-stone-700">
                        Methodology
                    </div>
                    <h2 className="font-serif text-4xl md:text-5xl mb-6 text-white">Our Three Step Pipeline</h2>
                    <p className="text-lg text-stone-400 mb-6 max-w-2xl mx-auto">
                        Evidence spans are bootstrapped with Gemini during preprocessing. A deterministic diff builder ensures a valid patch that applies cleanly.
                    </p>
                </div>

                <PipelineDiagram />

                {/* Step 1 Detail (Slide 9) */}
                <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-stone-800 pt-12">
                     <div>
                        <h3 className="text-2xl font-serif text-white mb-4"><span className="text-nobel-gold">Step 1:</span> Context Extraction</h3>
                        <p className="text-stone-400 mb-4 font-bold">Model: CodeBERT bi-encoder</p>
                        <ul className="space-y-2 text-stone-400 text-sm mb-6">
                            <li>• <strong>Query:</strong> old_code_diff (plus file path and nearby signature).</li>
                            <li>• <strong>Candidates:</strong> chunked old_file (function, method, class, or contiguous blocks).</li>
                            <li>• <strong>Training:</strong> contrastive retrieval with in-batch negatives and optional hard negatives.</li>
                            <li>• <strong>Inference:</strong> encode query once, retrieve top-k chunks via ANN search.</li>
                        </ul>
                     </div>
                     <div className="bg-stone-800/50 p-6 rounded-lg border border-stone-700 flex flex-col justify-center items-center">
                         <div className="font-mono text-center text-sm text-stone-300">
                            <p className="mb-4">Loss Function</p>
                            <div className="bg-black/30 p-4 rounded text-nobel-gold">
                                L = - log ( e^(q·c+) / Σ e^(q·cj) )
                            </div>
                         </div>
                     </div>
                </div>

                {/* Step 2 Detail (Slide 10) */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-stone-800 pt-12">
                     <div className="order-2 md:order-1 bg-stone-800/50 p-6 rounded-lg border border-stone-700 font-mono text-xs text-stone-300">
                        <div className="mb-2 text-stone-500">// Output Schema</div>
                        <pre>{`{
  "evidence_quotes": [
    ...
  ],
  "review_comment": "..."
}`}</pre>
                        <div className="mt-4 text-xs text-nobel-gold">
                            * Grounding: precompute quote spans with Gemini so the model learns to cite specific lines.
                        </div>
                     </div>
                     <div className="order-1 md:order-2">
                        <h3 className="text-2xl font-serif text-white mb-4"><span className="text-nobel-gold">Step 2:</span> Evidence-Grounded Review</h3>
                        <p className="text-stone-400 mb-4 font-bold">Model: Qwen2.5-Coder 0.5B (SFT)</p>
                         <ul className="space-y-2 text-stone-400 text-sm">
                            <li>• <strong>Input:</strong> old_code_diff + retrieved context (top-k chunks).</li>
                            <li>• <strong>Output:</strong> JSON containing evidence_quotes and review_comment.</li>
                            <li>• <strong>Training:</strong> supervised fine-tuning (teacher forcing) on the schema.</li>
                        </ul>
                     </div>
                </div>

                {/* Step 3 Detail (Slide 11) */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-stone-800 pt-12">
                     <div>
                        <h3 className="text-2xl font-serif text-white mb-4"><span className="text-nobel-gold">Step 3:</span> Patch Synthesis</h3>
                        <p className="text-stone-400 mb-4 font-bold">Goal: turn the review into a minimal, applicable patch.</p>
                         <ul className="space-y-2 text-stone-400 text-sm mb-6">
                            <li>• <strong>Training Target:</strong> convert CuREV code_diff into a structured edit plan.</li>
                            <li>• <strong>Edit Plan:</strong> anchors (file, function, nearby lines) + operations (insert, delete, replace).</li>
                            <li>• <strong>Compilation:</strong> Deterministic compiler builds a valid unified diff and checks it applies cleanly.</li>
                        </ul>
                     </div>
                     <div className="bg-stone-800/50 p-6 rounded-lg border border-stone-700 flex flex-col justify-center items-center text-center">
                         <div className="flex items-center gap-2 text-stone-300 font-mono text-sm">
                             <span>Comment + Evidence</span>
                             <span className="text-nobel-gold">→</span>
                             <span>Edit-plan Gen</span>
                             <span className="text-nobel-gold">→</span>
                             <span>Diff Builder</span>
                             <span className="text-nobel-gold">→</span>
                             <span className="border border-green-500/50 text-green-400 px-2 py-1 rounded">Unified Diff</span>
                         </div>
                     </div>
                </div>

            </div>
        </section>

        {/* Contributions (Slide 12) */}
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <SectionHeading subtitle="Goals" title="Our Contribution" />
                <div className="bg-stone-50 p-8 rounded-xl border border-stone-200">
                    <p className="text-xl font-serif text-stone-900 mb-6">
                        Build an end-to-end, modular code review system:
                        <br/>
                        <span className="text-nobel-gold">retriever → grounded reviewer → diff generator.</span>
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h4 className="font-bold text-stone-900 uppercase tracking-wide text-sm mb-3">Improve reliability via:</h4>
                            <ul className="space-y-2 text-stone-600 text-sm">
                                <li className="flex items-start gap-2">• Explicit evidence quoting ("quote-before-claim")</li>
                                <li className="flex items-start gap-2">• Retrieval-based grounding (reduce hallucinated critiques)</li>
                                <li className="flex items-start gap-2">• Structured edit output (enables deterministic diff construction)</li>
                            </ul>
                        </div>
                        <div>
                             <h4 className="font-bold text-stone-900 uppercase tracking-wide text-sm mb-3">Deliverable:</h4>
                             <p className="text-stone-600 text-sm">
                                A prototype that takes a PR diff and produces (1) review + evidence, (2) an auto-fix patch.
                             </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Roadmap (Slide 2 & 13) */}
        <section id="roadmap" className="py-24 bg-[#F9F8F4] border-t border-stone-200">
             <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12">
                <div className="md:col-span-5 relative hidden md:block">
                    <div className="aspect-[4/5] bg-[#EAE8E0] rounded-xl overflow-hidden relative border border-stone-200 shadow-inner sticky top-24">
                        <CodeServerScene />
                        <div className="absolute bottom-4 left-0 right-0 text-center text-xs text-stone-500 font-serif italic">Abstract visualization of code retrieval</div>
                    </div>
                </div>
                <div className="md:col-span-7">
                    <SectionHeading subtitle="Timeline" title="Project Plan & Milestones" />
                    
                    <div className="space-y-12 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-[2px] before:bg-stone-300">
                        
                        <div className="relative pl-12 group">
                            <div className="absolute left-0 top-1 w-10 h-10 bg-stone-900 rounded-full flex items-center justify-center text-white font-bold text-xs border-4 border-[#F9F8F4] z-10 group-hover:bg-nobel-gold transition-colors">25%</div>
                            <h4 className="font-serif text-xl text-stone-900 mb-2">Data Preprocessing & Baseline</h4>
                            <p className="text-stone-600 text-sm">Data chunking + symbol/overlap heuristics. Baseline CodeBERT bi-encoder retrieval + evaluation.</p>
                        </div>

                        <div className="relative pl-12 group">
                            <div className="absolute left-0 top-1 w-10 h-10 bg-stone-900 rounded-full flex items-center justify-center text-white font-bold text-xs border-4 border-[#F9F8F4] z-10 group-hover:bg-nobel-gold transition-colors">50%</div>
                            <h4 className="font-serif text-xl text-stone-900 mb-2">Fine-tuned Retriever</h4>
                            <p className="text-stone-600 text-sm">Fine-tuned retriever (bi-encoder) + hard negatives. Define evidence format (line-span quotes) + auto labeler via Gemini.</p>
                        </div>

                        <div className="relative pl-12 group">
                            <div className="absolute left-0 top-1 w-10 h-10 bg-white border-2 border-stone-400 text-stone-400 rounded-full flex items-center justify-center font-bold text-xs z-10">75%</div>
                            <h4 className="font-serif text-xl text-stone-400 mb-2">Reviewer Fine-Tuning</h4>
                            <p className="text-stone-500 text-sm">Fine-tune Qwen2.5-Coder for evidence-grounded review generation. Automatic metrics: groundedness, coverage, helpfulness proxies.</p>
                        </div>

                        <div className="relative pl-12 group">
                            <div className="absolute left-0 top-1 w-10 h-10 bg-white border-2 border-stone-400 text-stone-400 rounded-full flex items-center justify-center font-bold text-xs z-10">100%</div>
                            <h4 className="font-serif text-xl text-stone-400 mb-2">Diff Generator & End-to-End Demo</h4>
                            <p className="text-stone-500 text-sm">Diff generator: structured edit → unified diff builder. End-to-end demo: PR diff in, patch out; report success rates.</p>
                        </div>

                    </div>
                </div>
             </div>
        </section>

        {/* Initial Progress / Results (Slide 14) */}
        <section id="results" className="py-24 bg-white border-t border-stone-200">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <SectionHeading subtitle="Initial Progress" title="Step 1: Context Retrieval" />
                        <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                           Completed: bi-encoder retrieval pipeline with CodeBERT.
                        </p>
                         <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                           Evaluation (same instances): large gains in Recall@k and MRR after fine-tuning.
                        </p>
                        <div className="p-4 bg-stone-50 border-l-4 border-green-500 text-stone-700 italic">
                            "Step 1 (Context Retrieval) is working."
                        </div>
                    </div>
                    <div>
                        <RetrievalMetricsDiagram />
                    </div>
                </div>
            </div>
        </section>

        {/* Challenges (Slide 15) */}
        <section className="py-24 bg-[#F5F4F0] border-t border-stone-200">
             <div className="container mx-auto px-6">
                <SectionHeading subtitle="Discussion" title="What remains hard" />
                <p className="text-stone-500 mb-8 italic">(and how we handle it)</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white p-8 rounded-xl border border-stone-200 hover:border-red-300 transition-colors group">
                        <Target className="w-8 h-8 text-red-400 mb-4 group-hover:scale-110 transition-transform" />
                        <h3 className="font-serif text-xl mb-3 text-stone-900">Groundedness</h3>
                        <p className="text-sm text-stone-600 mb-4">Comments must cite exact lines from retrieved context.</p>
                        <ul className="text-xs text-stone-500 space-y-2">
                            <li className="flex items-start gap-2">• Enforce structured output: evidence_quotes[]</li>
                            <li className="flex items-start gap-2">• Post-check: reject/regenerate if quotes are not exact substrings</li>
                        </ul>
                    </div>

                    <div className="bg-white p-8 rounded-xl border border-stone-200 hover:border-red-300 transition-colors group">
                        <FileCode className="w-8 h-8 text-red-400 mb-4 group-hover:scale-110 transition-transform" />
                        <h3 className="font-serif text-xl mb-3 text-stone-900">Valid Diff Output</h3>
                        <p className="text-sm text-stone-600 mb-4">Models often emit "diff-like" text that fails to apply.</p>
                        <ul className="text-xs text-stone-500 space-y-2">
                            <li className="flex items-start gap-2">• Generate a structured edit plan (anchors + add/remove blocks)</li>
                            <li className="flex items-start gap-2">• Compile/build the final unified diff deterministically in code</li>
                        </ul>
                    </div>

                    <div className="bg-white p-8 rounded-xl border border-stone-200 hover:border-red-300 transition-colors group">
                        <AlertTriangle className="w-8 h-8 text-red-400 mb-4 group-hover:scale-110 transition-transform" />
                        <h3 className="font-serif text-xl mb-3 text-stone-900">Locality</h3>
                        <p className="text-sm text-stone-600 mb-4">Keep patches minimal and near the referenced lines.</p>
                    </div>
                </div>
             </div>
        </section>

        {/* Closing / Vision (Slide 16) */}
        <section className="py-24 bg-stone-900 text-stone-300">
            <div className="container mx-auto px-6 text-center">
                 <h2 className="font-serif text-3xl md:text-5xl mb-6 text-white">Closing</h2>
                 <p className="max-w-2xl mx-auto text-lg leading-relaxed mb-8">
                    CodeInsight AI aims to make reviews faster and more reliable via evidence-grounded generation.
                 </p>
                 <div className="mb-8 text-stone-400">
                    Current status: <strong>retrieval stage is strong</strong>; next is grounded reviews and patch generation.
                 </div>
                 <div className="inline-block p-8 border border-nobel-gold/30 bg-nobel-gold/10 rounded-xl backdrop-blur-sm">
                    <div className="text-xs font-bold tracking-widest text-nobel-gold uppercase mb-2">Demo Vision</div>
                    <p className="font-serif italic text-2xl text-white">
                        "Paste a PR diff, receive a reviewer-style comment with quotes, and click 'Apply Patch'."
                    </p>
                 </div>
            </div>
        </section>

        {/* Authors (Slide 1) */}
        <section id="authors" className="py-24 bg-[#F5F4F0] border-t border-stone-300">
           <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-500 uppercase">The Team</div>
                    <h2 className="font-serif text-3xl md:text-5xl mb-4 text-stone-900">Project Contributors</h2>
                    <p className="text-stone-500 max-w-2xl mx-auto">January 9, 2026</p>
                </div>
                
                <div className="flex flex-col md:flex-row gap-8 justify-center items-center flex-wrap">
                    <AuthorCard 
                        name="Azmain Apro" 
                        id="2105111"
                    />
                    <AuthorCard 
                        name="Shafiul Tanvir" 
                        id="2105097"
                    />
                    <AuthorCard 
                        name="Jannatul Ferdous Prity" 
                        id="2105113"
                    />
                </div>
           </div>
        </section>

      </main>

      <footer className="bg-stone-900 text-stone-400 py-16 border-t border-stone-800">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
                <div className="text-white font-serif font-bold text-2xl mb-2">CodeInsight AI</div>
                <p className="text-sm">Retrieval • Review • Patch</p>
            </div>
            <div className="text-xs text-stone-600">
               Based on the project presentation for Jan 9, 2026.
            </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
