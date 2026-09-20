const { useState, useEffect, useRef } = React;

const API_BASE_URL = "http://127.0.0.1:8000";

const PRESETS = [
  {
    title: "Paris Romantic Getaway 🗼",
    origin: "New York (JFK)",
    destination: "Paris (CDG)",
    start_date: "2026-09-10",
    end_date: "2026-09-15",
    budget: "$3,000",
    travelers: 2,
    query: "Plan a romantic 5-day trip to Paris with museum tours, fine dining, and Eiffel Tower dinner."
  },
  {
    title: "Tokyo Tech & Food ⛩️",
    origin: "San Francisco (SFO)",
    destination: "Tokyo (NRT)",
    start_date: "2026-10-01",
    end_date: "2026-10-08",
    budget: "$3,500",
    travelers: 1,
    query: "Solo 7-day tour in Tokyo exploring Akihabara tech stores, Shibuya food crawl, and Kyoto day trip."
  },
  {
    title: "Bali Beach & Culture 🌴",
    origin: "London (LHR)",
    destination: "Bali (DPS)",
    start_date: "2026-09-20",
    end_date: "2026-09-27",
    budget: "$1,800",
    travelers: 2,
    query: "6-day relaxing vacation in Bali featuring beach clubs, Ubud monkey forest, and yoga retreats."
  },
  {
    title: "New York Express 🗽",
    origin: "Chicago (ORD)",
    destination: "New York (JFK)",
    start_date: "2026-09-05",
    end_date: "2026-09-08",
    budget: "$1,500",
    travelers: 3,
    query: "Action-packed 3-day NYC family trip with Broadway show, Central Park, and Statue of Liberty."
  }
];

const AGENT_STEPS = [
  { id: 1, name: "Router & PostgreSQL Memory", icon: "brain", desc: "Checking stored memory and intent" },
  { id: 2, name: "Flight Agent", icon: "plane", desc: "Searching optimal routes & aviation data" },
  { id: 3, name: "Hotel Agent", icon: "building", desc: "Finding top accommodation deals" },
  { id: 4, name: "Itinerary Agent", icon: "map-pin", desc: "Drafting daily activities & highlights" },
  { id: 5, name: "Final Response Agent", icon: "sparkles", desc: "Synthesizing comprehensive travel guide" }
];

function App() {
  const [formData, setFormData] = useState({
    user_query: "",
    origin: "",
    destination: "",
    start_date: "",
    end_date: "",
    budget: "$2,000",
    travelers: 1
  });

  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [activeTab, setActiveTab] = useState("markdown");
  const [copied, setCopied] = useState(false);

  // Initialize history & lucide icons
  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem("tripmate_history");
      if (savedHistory) setHistory(JSON.parse(savedHistory));
    } catch (e) {}
  }, []);

  useEffect(() => {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  });

  // Handle Preset click
  const applyPreset = (preset) => {
    setFormData({
      user_query: preset.query,
      origin: preset.origin,
      destination: preset.destination,
      start_date: preset.start_date,
      end_date: preset.end_date,
      budget: preset.budget,
      travelers: preset.travelers
    });
  };

  // Form input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.user_query.trim()) {
      setError("Please describe your trip request.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);
    setCurrentStep(0);

    // Simulate Agent Step Progression
    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < AGENT_STEPS.length - 1) return prev + 1;
        return prev;
      });
    }, 1800);

    try {
      const response = await fetch(`${API_BASE_URL}/trip`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          user_query: formData.user_query,
          origin: formData.origin,
          destination: formData.destination,
          start_date: formData.start_date,
          end_date: formData.end_date,
          budget: formData.budget,
          travelers: parseInt(formData.travelers, 10) || 1
        })
      });

      clearInterval(stepInterval);
      const data = await response.json();

      if (response.ok && data.success) {
        setResult(data.response);
        setCurrentStep(AGENT_STEPS.length - 1);
        
        // Confetti celebration!
        if (window.confetti) {
          window.confetti({
            particleCount: 80,
            spread: 60,
            origin: { y: 0.6 }
          });
        }

        // Save to History
        const newHistoryItem = {
          id: Date.now(),
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          destination: formData.destination || "Custom Trip",
          query: formData.user_query,
          response: data.response
        };
        const updatedHistory = [newHistoryItem, ...history.slice(0, 9)];
        setHistory(updatedHistory);
        localStorage.setItem("tripmate_history", JSON.stringify(updatedHistory));
      } else {
        setError(data.detail || data.message || "Failed to generate travel plan. Please check server connection.");
      }
    } catch (err) {
      clearInterval(stepInterval);
      setError("Network error: Could not reach FastAPI server at /trip");
    } finally {
      setLoading(false);
    }
  };

  // Copy Result
  const copyToClipboard = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Render Markdown safely
  const renderMarkdown = (content) => {
    if (!content) return { __html: "" };
    const html = window.marked ? window.marked.parse(content) : content;
    return { __html: html };
  };

  return (
    <div className="min-h-screen flex flex-col justify-between">
      {/* HEADER / NAVIGATION */}
      <header className="no-print border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between py-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-sky-500 to-emerald-400 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <i data-lucide="compass" className="w-6 h-6 text-white"></i>
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight gradient-text">TripMate AI</span>
              <span className="ml-2 text-xs font-semibold px-2 py-0.5 rounded-full gradient-badge text-indigo-300">
                Hackathon Edition
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2 text-xs text-slate-400 bg-slate-900/80 px-3 py-1.5 rounded-full border border-slate-800">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>FastAPI Connected</span>
            </div>

            <button
              onClick={() => setShowHistory(!showHistory)}
              className="flex items-center space-x-2 text-sm font-medium px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:border-slate-700 transition"
            >
              <i data-lucide="history" className="w-4 h-4 text-indigo-400"></i>
              <span className="hidden sm:inline">History ({history.length})</span>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow w-full">
        {/* HERO BANNER */}
        <div className="no-print text-center mb-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium mb-4">
            <i data-lucide="sparkles" className="w-3.5 h-3.5"></i>
            <span>Powered by LangGraph & Multi-Agent AI</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-3">
            Plan Your Dream Journey in Seconds
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-base sm:text-lg">
            Instant AI itinerary generation with real-time flight routes, hotel curation, and budget optimization.
          </p>
        </div>

        {/* PRESET CHIPS */}
        <div className="no-print mb-8">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 text-center sm:text-left">
            ⚡ Quick Hackathon Presets
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {PRESETS.map((preset, index) => (
              <button
                key={index}
                onClick={() => applyPreset(preset)}
                className="glass-panel glass-panel-hover p-4 text-left group flex flex-col justify-between"
              >
                <div>
                  <div className="font-semibold text-slate-200 group-hover:text-indigo-300 transition mb-1">
                    {preset.title}
                  </div>
                  <div className="text-xs text-slate-400 flex items-center space-x-2">
                    <span>{preset.origin}</span>
                    <i data-lucide="arrow-right" className="w-3 h-3 text-slate-500"></i>
                    <span>{preset.destination}</span>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-indigo-400 font-medium">
                  <span>{preset.budget}</span>
                  <span className="text-slate-500">{preset.travelers} traveler(s)</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* SEARCH & INPUT PANEL */}
        <div className="no-print glass-panel p-6 sm:p-8 mb-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* User Prompt Text Area */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                What kind of trip are you looking for? <span className="text-indigo-400">*</span>
              </label>
              <div className="relative">
                <textarea
                  name="user_query"
                  rows="3"
                  value={formData.user_query}
                  onChange={handleChange}
                  placeholder="e.g. 5 days trip to Paris for 2 people with a budget of $3000..."
                  className="w-full glass-input p-4 text-sm sm:text-base placeholder-slate-500 resize-none"
                  required
                ></textarea>
                <div className="absolute right-3 bottom-3 text-xs text-slate-500">
                  AI Multi-Agent Ready
                </div>
              </div>
            </div>

            {/* Structured Trip Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Origin */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                  Origin City / Airport
                </label>
                <div className="relative">
                  <i data-lucide="plane-takeoff" className="w-4 h-4 text-slate-400 absolute left-3 top-3"></i>
                  <input
                    type="text"
                    name="origin"
                    value={formData.origin}
                    onChange={handleChange}
                    placeholder="e.g. New York (JFK)"
                    className="w-full glass-input pl-10 pr-3 py-2.5 text-sm"
                  />
                </div>
              </div>

              {/* Destination */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                  Destination
                </label>
                <div className="relative">
                  <i data-lucide="plane-landing" className="w-4 h-4 text-slate-400 absolute left-3 top-3"></i>
                  <input
                    type="text"
                    name="destination"
                    value={formData.destination}
                    onChange={handleChange}
                    placeholder="e.g. Paris (CDG)"
                    className="w-full glass-input pl-10 pr-3 py-2.5 text-sm"
                  />
                </div>
              </div>

              {/* Budget */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                  Estimated Budget
                </label>
                <div className="relative">
                  <i data-lucide="dollar-sign" className="w-4 h-4 text-slate-400 absolute left-3 top-3"></i>
                  <input
                    type="text"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    placeholder="e.g. $2500"
                    className="w-full glass-input pl-10 pr-3 py-2.5 text-sm"
                  />
                </div>
              </div>

              {/* Start Date */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                  Start Date
                </label>
                <div className="relative">
                  <i data-lucide="calendar" className="w-4 h-4 text-slate-400 absolute left-3 top-3"></i>
                  <input
                    type="date"
                    name="start_date"
                    value={formData.start_date}
                    onChange={handleChange}
                    className="w-full glass-input pl-10 pr-3 py-2.5 text-sm"
                  />
                </div>
              </div>

              {/* End Date */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                  End Date
                </label>
                <div className="relative">
                  <i data-lucide="calendar" className="w-4 h-4 text-slate-400 absolute left-3 top-3"></i>
                  <input
                    type="date"
                    name="end_date"
                    value={formData.end_date}
                    onChange={handleChange}
                    className="w-full glass-input pl-10 pr-3 py-2.5 text-sm"
                  />
                </div>
              </div>

              {/* Travelers */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                  Travelers
                </label>
                <div className="relative">
                  <i data-lucide="users" className="w-4 h-4 text-slate-400 absolute left-3 top-3"></i>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    name="travelers"
                    value={formData.travelers}
                    onChange={handleChange}
                    className="w-full glass-input pl-10 pr-3 py-2.5 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-sky-500 hover:from-indigo-600 hover:to-sky-600 shadow-lg shadow-indigo-500/25 transition flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
              >
                {loading ? (
                  <>
                    <i data-lucide="loader-2" className="w-5 h-5 animate-spin"></i>
                    <span>Orchestrating AI Agents...</span>
                  </>
                ) : (
                  <>
                    <i data-lucide="sparkles" className="w-5 h-5"></i>
                    <span>Generate AI Travel Plan</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="mb-8 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 flex items-start space-x-3">
            <i data-lucide="alert-triangle" className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5"></i>
            <div>
              <div className="font-semibold">Execution Error</div>
              <div className="text-sm text-red-200/80">{error}</div>
            </div>
          </div>
        )}

        {/* AGENT EXECUTION STEPPER (LOADING STATE) */}
        {loading && (
          <div className="glass-panel p-6 sm:p-8 mb-10 text-center">
            <h3 className="text-lg font-bold text-slate-200 mb-6 flex items-center justify-center space-x-2">
              <i data-lucide="cpu" className="w-5 h-5 text-indigo-400 animate-pulse"></i>
              <span>Multi-Agent LangGraph Workflow Active</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 max-w-4xl mx-auto mb-8">
              {AGENT_STEPS.map((step, index) => {
                const isActive = index === currentStep;
                const isCompleted = index < currentStep;

                return (
                  <div
                    key={step.id}
                    className={`p-4 rounded-xl border transition text-left flex flex-col justify-between ${
                      isActive
                        ? "bg-indigo-950/60 border-indigo-500 step-active"
                        : isCompleted
                        ? "bg-emerald-950/30 border-emerald-500/40 text-emerald-300"
                        : "bg-slate-900/40 border-slate-800 text-slate-500"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                        Step 0{step.id}
                      </span>
                      {isCompleted ? (
                        <i data-lucide="check-circle-2" className="w-4 h-4 text-emerald-400"></i>
                      ) : isActive ? (
                        <i data-lucide="loader-2" className="w-4 h-4 text-indigo-400 animate-spin"></i>
                      ) : (
                        <i data-lucide="circle" className="w-4 h-4 text-slate-600"></i>
                      )}
                    </div>
                    <div className="font-semibold text-sm text-slate-200 mb-1">{step.name}</div>
                    <div className="text-xs text-slate-400">{step.desc}</div>
                  </div>
                );
              })}
            </div>

            {/* Skeleton Card Preview */}
            <div className="space-y-3 max-w-3xl mx-auto opacity-40">
              <div className="h-6 bg-slate-800 rounded shimmer w-3/4 mx-auto"></div>
              <div className="h-4 bg-slate-800 rounded shimmer w-1/2 mx-auto"></div>
              <div className="h-24 bg-slate-800/60 rounded-xl shimmer w-full"></div>
            </div>
          </div>
        )}

        {/* RESULTS DISPLAY */}
        {result && (
          <div className="glass-panel p-6 sm:p-8 mb-10">
            {/* Header & Quick Action Buttons */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 mb-6 border-b border-slate-800 gap-4">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Plan Ready ✨
                  </span>
                  <span className="text-xs text-slate-400">
                    Generated by TripMate AI
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-white">
                  Your Custom Trip Itinerary
                </h2>
              </div>

              <div className="no-print flex items-center space-x-3 w-full sm:w-auto">
                <button
                  onClick={copyToClipboard}
                  className="flex-1 sm:flex-none flex items-center justify-center space-x-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm font-medium border border-slate-700 transition"
                >
                  <i data-lucide={copied ? "check" : "copy"} className="w-4 h-4 text-indigo-400"></i>
                  <span>{copied ? "Copied!" : "Copy Plan"}</span>
                </button>

                <button
                  onClick={() => window.print()}
                  className="flex-1 sm:flex-none flex items-center justify-center space-x-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-sm font-medium text-white transition shadow-lg shadow-indigo-500/20"
                >
                  <i data-lucide="printer" className="w-4 h-4"></i>
                  <span>Print / Save PDF</span>
                </button>
              </div>
            </div>

            {/* Markdown Render Body */}
            <div
              className="markdown-body p-4 sm:p-6 bg-slate-900/60 rounded-xl border border-slate-800"
              dangerouslySetInnerHTML={renderMarkdown(result)}
            ></div>
          </div>
        )}

        {/* HISTORY DRAWER OVERLAY */}
        {showHistory && (
          <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
            <div className="w-full max-w-md bg-slate-900 border-l border-slate-800 p-6 flex flex-col justify-between overflow-y-auto">
              <div>
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                  <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                    <i data-lucide="history" className="w-5 h-5 text-indigo-400"></i>
                    <span>Previous Searches</span>
                  </h3>
                  <button
                    onClick={() => setShowHistory(false)}
                    className="p-1 rounded-lg hover:bg-slate-800 text-slate-400"
                  >
                    <i data-lucide="x" className="w-5 h-5"></i>
                  </button>
                </div>

                {history.length === 0 ? (
                  <div className="text-center py-10 text-slate-500 text-sm">
                    No search history stored yet.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {history.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => {
                          setResult(item.response);
                          setShowHistory(false);
                        }}
                        className="p-3.5 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-indigo-500/50 transition cursor-pointer"
                      >
                        <div className="flex items-center justify-between text-xs text-indigo-400 font-semibold mb-1">
                          <span>{item.destination}</span>
                          <span className="text-slate-500">{item.timestamp}</span>
                        </div>
                        <div className="text-sm text-slate-300 line-clamp-2">{item.query}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {history.length > 0 && (
                <button
                  onClick={() => {
                    setHistory([]);
                    localStorage.removeItem("tripmate_history");
                  }}
                  className="mt-6 w-full py-2.5 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10 text-xs font-semibold transition"
                >
                  Clear History
                </button>
              )}
            </div>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="no-print border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            Built for Hackathon • <span className="text-slate-400">TripMate AI Agent</span>
          </div>
          <div>
            Powered by LangGraph, Mistral AI & FastAPI
          </div>
        </div>
      </footer>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
