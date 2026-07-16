// App.js
import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Home, Cpu, RefreshCw, X, Calendar, AlertCircle, Award, Send, Plus, Search, Bot, Zap, Flame, Sparkles, Menu } from 'lucide-react';
import './App.css'; 

// --- UTILS ---
const getCountryCode = (teamName) => {
  if (!teamName || teamName === 'TBD') return 'un';
  const codes = {
    'Argentina': 'ar', 'France': 'fr', 'Brazil': 'br', 'England': 'gb-eng',
    'Croatia': 'hr', 'Netherlands': 'nl', 'USA': 'us', 'Mexico': 'mx',
    'Canada': 'ca', 'Germany': 'de', 'Spain': 'es', 'Portugal': 'pt',
    'Japan': 'jp', 'South Korea': 'kr', 'Morocco': 'ma', 'Senegal': 'sn',
    'Australia': 'au', 'Switzerland': 'ch', 'Poland': 'pl', 'Uruguay': 'uy',
    'Belgium': 'be', 'Denmark': 'dk', 'Serbia': 'rs', 'Wales': 'gb-wls',
    'Norway': 'no', 'Italy': 'it'
  };
  return codes[teamName] || 'un'; 
};

const formatToIST = (utcString) => {
  if (!utcString) return 'TBA';
  const date = new Date(utcString);
  return date.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true
  });
};

// --- COMPONENTS ---
const Navbar = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/scores', label: 'AI Arena' },
    { path: '/groq-coach', label: 'Groq AI' },
    { path: '/my-xi', label: 'My XI' },
  ];

  return (
    <nav className="bg-[#F4F4F0] text-[#111] py-4 md:py-6 px-4 md:px-8 sticky top-0 z-50 flex items-center justify-between relative border-b md:border-none border-zinc-200">
      <div className="text-2xl md:text-3xl font-black tracking-tighter flex items-center gap-2">
        <div className="w-5 h-5 md:w-6 md:h-6 bg-[#111] transform rotate-45 rounded-sm"></div>
        WC26
      </div>
      
      {/* Desktop Menu */}
      <div className="hidden md:flex space-x-8">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link key={item.path} to={item.path} className={`text-sm font-semibold transition-all ${isActive ? 'text-[#111] border-b-2 border-[#111] pb-1' : 'text-zinc-500 hover:text-[#111]'}`}>
              {item.label}
            </Link>
          );
        })}
      </div>
      
      <div className="hidden md:block">
        <button className="bg-[#D4F870] text-[#111] px-6 py-2.5 rounded-full font-bold text-sm hover:bg-[#bce055] transition-colors shadow-sm">
          Sign In
        </button>
      </div>

      {/* Mobile Hamburger Icon */}
      <button 
        className="md:hidden text-[#111] p-2"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#F4F4F0] border-b border-zinc-200 shadow-xl py-4 px-6 flex flex-col space-y-4 md:hidden z-50">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.path} 
                to={item.path} 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-lg font-bold transition-all ${isActive ? 'text-[#111]' : 'text-zinc-500'}`}
              >
                {item.label}
              </Link>
            );
          })}
          <button className="bg-[#D4F870] text-[#111] px-6 py-3 mt-4 rounded-xl font-bold text-base hover:bg-[#bce055] transition-colors shadow-sm w-full">
            Sign In
          </button>
        </div>
      )}
    </nav>
  );
};

const TournamentBracket = ({ matches }) => {
  const qfMatches = matches.filter(m => m.stage === 'QUARTER_FINALS');
  const sfMatches = matches.filter(m => m.stage === 'SEMI_FINALS');
  const finalMatch = matches.find(m => m.stage === 'FINAL');

  const BracketMatch = ({ match }) => {
    if (!match) return (
       <div className="flex flex-col bg-white border border-zinc-200 text-sm w-48 md:w-56 mb-4 p-3 md:p-4 text-center text-zinc-400 rounded-2xl">TBD vs TBD</div>
    );
    const isWinner1 = match.score1 > match.score2;
    const isWinner2 = match.score2 > match.score1;
    
    return (
      <div className="flex flex-col bg-[#1A1A1A] text-white text-xs md:text-sm w-48 md:w-56 mb-4 flex-shrink-0 shadow-lg rounded-2xl group hover:-translate-y-1 transition-transform">
        <div className={`flex items-center justify-between p-3 md:p-4 border-b border-zinc-800 rounded-t-2xl transition-colors ${isWinner1 ? 'font-bold' : 'text-zinc-500'}`}>
          <div className="flex items-center space-x-2 md:space-x-3 truncate pr-2">
            <img src={`https://flagcdn.com/w40/${getCountryCode(match.team1)}.png`} alt={match.team1} className="w-5 h-3 md:w-6 md:h-4 rounded-sm object-cover opacity-90" />
            <span className="truncate">{match.team1}</span>
          </div>
          <span className={isWinner1 ? 'text-[#D4F870]' : ''}>{match.status === 'FINISHED' ? match.score1 : '-'}</span>
        </div>
        <div className={`flex items-center justify-between p-3 md:p-4 rounded-b-2xl transition-colors ${isWinner2 ? 'font-bold' : 'text-zinc-500'}`}>
          <div className="flex items-center space-x-2 md:space-x-3 truncate pr-2">
            <img src={`https://flagcdn.com/w40/${getCountryCode(match.team2)}.png`} alt={match.team2} className="w-5 h-3 md:w-6 md:h-4 rounded-sm object-cover opacity-90" />
            <span className="truncate">{match.team2}</span>
          </div>
          <span className={isWinner2 ? 'text-[#D4F870]' : ''}>{match.status === 'FINISHED' ? match.score2 : '-'}</span>
        </div>
      </div>
    );
  };

  return (
    <section className="mt-12 md:mt-16 w-full animate-slide-up delay-200">
      <div className="flex items-center justify-between mb-6 md:mb-8">
        <h2 className="text-2xl md:text-3xl font-black tracking-tight text-[#111]">THE KNOCKOUTS</h2>
      </div>
      <div className="overflow-x-auto pb-8 custom-scrollbar">
        <div className="flex space-x-8 md:space-x-12 min-w-max items-stretch justify-start pl-2">
          <div className="flex flex-col justify-between space-y-4 md:space-y-6">
            <span className="text-zinc-400 text-[10px] md:text-xs uppercase font-bold mb-2 tracking-widest">Quarter Finals</span>
            {qfMatches.length > 0 ? qfMatches.map(m => <BracketMatch key={m.id} match={m} />) : <BracketMatch />}
          </div>
          <div className="flex flex-col justify-around space-y-4 md:space-y-6 relative py-4 md:py-8">
            <span className="text-zinc-400 text-[10px] md:text-xs uppercase font-bold mb-2 tracking-widest absolute top-0">Semi Finals</span>
            {sfMatches.length > 0 ? sfMatches.map(m => <BracketMatch key={m.id} match={m} />) : <BracketMatch />}
          </div>
          <div className="flex flex-col justify-center space-y-4 md:space-y-6 relative">
            <span className="text-zinc-400 text-[10px] md:text-xs uppercase font-bold mb-2 tracking-widest absolute top-1/2 -mt-16 md:-mt-16">Final</span>
            <div className="ring-4 ring-[#D4F870]/30 rounded-2xl shadow-xl transform scale-105 transition-all hover:scale-110">
              <BracketMatch match={finalMatch} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- PAGES ---
const HomePage = () => {
  const [matches, setMatches] = useState([]);
  const [syncing, setSyncing] = useState(false);
  const [activeTab, setActiveTab] = useState('ongoing');

  const fetchMatches = () => {
    fetch('https://wc26-backend-1.onrender.com/api/matches')
      .then(res => res.json())
      .then(data => setMatches(data))
      .catch(err => console.error("Error fetching matches:", err));
  };

  useEffect(() => { fetchMatches(); }, []);

  const handleSync = () => {
    setSyncing(true);
    fetch('https://wc26-backend-1.onrender.com/api/sync', { method: 'POST' })
      .then(res => res.json())
      .then(data => { console.log(data.message); fetchMatches(); })
      .catch(err => console.error("Error syncing:", err))
      .finally(() => setSyncing(false));
  };

  const sortedMatches = [...matches].sort((a, b) => new Date(b.utc_date) - new Date(a.utc_date));
  const filteredMatches = sortedMatches.filter(match => {
    if (activeTab === 'finished') return match.status === 'FINISHED' || match.status === 'AWARDED';
    if (activeTab === 'ongoing') return match.status === 'IN_PLAY' || match.status === 'PAUSED' || match.status === 'LIVE';
    if (activeTab === 'upcoming') return match.status === 'SCHEDULED' || match.status === 'TIMED';
    return true;
  });

  return (
    <div className="flex flex-col gap-12 w-full max-w-6xl mx-auto pt-6 md:pt-10 px-4 md:px-8">
      <section className="relative w-full flex flex-col md:flex-row justify-between items-start md:items-center gap-8 md:gap-12 animate-slide-up py-6 md:py-10">
        <div className="w-full md:w-1/3 flex flex-col gap-8 md:gap-24 items-start">
          <div className="text-3xl md:text-5xl font-black tracking-tighter flex items-center gap-3">
            <div className="w-6 h-6 md:w-8 md:h-8 bg-[#111] transform rotate-45 rounded-sm shrink-0"></div>
            WC26
          </div>
          <div className="flex flex-col gap-4 md:gap-6 text-sm md:text-base font-medium text-zinc-600 border-l-2 border-[#111] pl-4 md:pl-6">
            <p>Trust the data or trust your gut - the pitch is yours.</p>
            <p>Take the first step towards football mastery.</p>
          </div>
        </div>
        <div className="w-full md:w-2/3 text-left md:text-right flex justify-start md:justify-end">
          <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl leading-[0.85] font-black uppercase tracking-tighter text-[#111]">
            TRACK <br /> INTO THE <br /> FUTURE
          </h1>
        </div>
      </section>

      {/* Match Center */}
      <section className="w-full animate-slide-up delay-100 mt-4 md:mt-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 md:mb-8 gap-4 border-b-2 border-zinc-200 pb-4">
          <div className="flex space-x-4 md:space-x-6 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 custom-scrollbar">
            {['finished', 'ongoing', 'upcoming'].map(tab => (
              <button 
                key={tab} 
                onClick={() => setActiveTab(tab)} 
                className={`text-base md:text-lg font-bold capitalize transition-all duration-300 whitespace-nowrap ${activeTab === tab ? 'text-[#111]' : 'text-zinc-400 hover:text-zinc-600'}`}
              >
                {tab}
              </button>
            ))}
          </div>
          <button onClick={handleSync} disabled={syncing} className="flex items-center justify-center w-full sm:w-auto space-x-2 text-sm bg-white border-2 border-[#111] text-[#111] px-5 py-2.5 rounded-full font-bold transition-all hover:bg-[#111] hover:text-white disabled:opacity-50">
            <RefreshCw size={16} className={syncing ? 'animate-spin' : ''} />
            <span>{syncing ? 'Syncing...' : 'Sync Live Data'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {filteredMatches.length === 0 ? (
            <div className="col-span-full text-center py-12 md:py-16 text-zinc-500 font-medium bg-white rounded-3xl border border-zinc-200 shadow-sm">
              <p>No {activeTab} matches currently in database.</p>
            </div>
          ) : (
            filteredMatches.map((match, index) => (
              <div key={match.id} className="bg-[#1A1A1A] text-white p-5 md:p-6 rounded-3xl relative overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group animate-pop-in shadow-xl" style={{animationDelay: `${100 + (index * 50)}ms`}}>
                <div className="flex justify-between items-center mb-5 md:mb-6 pb-4 border-b border-zinc-800">
                  <span className={`text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest ${match.status === 'FINISHED' ? 'bg-zinc-800 text-zinc-300' : match.status === 'IN_PLAY' || match.status === 'LIVE' ? 'bg-[#D4F870]/20 text-[#D4F870] animate-pulse' : 'bg-white text-black'}`}>
                    {match.status.replace('_', ' ')}
                  </span>
                  <span className="text-[10px] md:text-xs text-zinc-400 font-medium">{formatToIST(match.utc_date)}</span>
                </div>
                <div className="space-y-4 md:space-y-5">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-3 md:space-x-4">
                      <img src={`https://flagcdn.com/w40/${getCountryCode(match.team1)}.png`} alt={match.team1} className="w-6 h-4 md:w-8 md:h-5 rounded-sm object-cover opacity-90" />
                      <span className="font-bold text-lg md:text-xl tracking-tight">{match.team1}</span>
                    </div>
                    <span className={`font-black text-xl md:text-2xl ${match.score1 > match.score2 ? 'text-[#D4F870]' : 'text-white'}`}>{match.score1}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-3 md:space-x-4">
                      <img src={`https://flagcdn.com/w40/${getCountryCode(match.team2)}.png`} alt={match.team2} className="w-6 h-4 md:w-8 md:h-5 rounded-sm object-cover opacity-90" />
                      <span className="font-bold text-lg md:text-xl tracking-tight">{match.team2}</span>
                    </div>
                    <span className={`font-black text-xl md:text-2xl ${match.score2 > match.score1 ? 'text-[#D4F870]' : 'text-white'}`}>{match.score2}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
      
      <TournamentBracket matches={matches} />
    </div>
  );
};

// --- ARENA DEBATE PAGE ---
const ScoresPage = () => {
  const [mode, setMode] = useState("teams");
  const [item1, setItem1] = useState("");
  const [item2, setItem2] = useState("");
  const [arenaResult, setArenaResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const triggerSimulation = async (sideA, sideB, customMode = mode) => {
    if (!sideA.trim() || !sideB.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("https://wc26-backend-1.onrender.com/api/ai-compare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ item1: sideA, item2: sideB, mode: customMode })
      });
      const data = await response.json();
      if (data.error) {
        setError(data.message);
        setArenaResult(null);
      } else {
        setArenaResult(data.arena);
      }
    } catch (err) {
      setError("AI Simulation hub failed to respond.");
    } finally {
      setLoading(false);
    }
  };

  const StatBar = ({ label, home, away }) => {
    const homeNum = parseFloat(home) || 0;
    const awayNum = parseFloat(away) || 0;
    const total = homeNum + awayNum;
    const homeWidth = total === 0 ? 50 : (homeNum / total) * 100;
    const awayWidth = total === 0 ? 50 : (awayNum / total) * 100;
    
    return (
      <div className="mb-4 md:mb-5">
        <div className="flex justify-between text-xs md:text-sm font-bold mb-1 md:mb-2">
          <span className={homeNum > awayNum ? "text-[#111]" : "text-zinc-400"}>{home}%</span>
          <span className="text-zinc-500 uppercase text-[8px] md:text-[10px] tracking-widest">{label}</span>
          <span className={awayNum > homeNum ? "text-[#111]" : "text-zinc-400"}>{away}%</span>
        </div>
        <div className="flex h-2.5 md:h-3 w-full rounded-full overflow-hidden bg-zinc-200">
          <div style={{ width: `${homeWidth}%` }} className="bg-[#111] transition-all duration-1000" />
          <div style={{ width: `${awayWidth}%` }} className="bg-[#D4F870] transition-all duration-1000" />
        </div>
      </div>
    );
  };

  const templates = {
    teams: [
      { a: "Barcelona 2012", b: "Germany 2014" },
      { a: "Real Madrid 2017", b: "Man City 2023" },
      { a: "Arsenal 2004", b: "AC Milan 1990" } 
    ],
    players: [
      { a: "Thierry Henry", b: "Z. Ibrahimovic" },
      { a: "Ronaldinho", b: "Neymar Jr" },
      { a: "Zinedine Zidane", b: "Andres Iniesta" }
    ]
  };

  return (
    <div className="text-[#111] min-h-[75vh] flex flex-col lg:flex-row gap-6 md:gap-8 relative max-w-6xl mx-auto pt-6 md:pt-8 px-4 md:px-8 animate-slide-up">
      
      {/* Simulation Controller Panel */}
      <div className="w-full lg:w-1/3 space-y-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-black tracking-tighter uppercase mb-2">AI Arena</h1>
          <p className="text-zinc-500 text-xs md:text-sm font-medium">Clash timeless teams and player legacies through machine intelligence.</p>
        </div>

        {/* Mode Selector */}
        <div className="flex bg-zinc-200/60 p-1.5 rounded-2xl border border-zinc-300">
          <button 
            onClick={() => { setMode("teams"); setArenaResult(null); setItem1(""); setItem2(""); }}
            className={`flex-1 py-2.5 md:py-3 text-center font-bold text-[10px] md:text-xs uppercase tracking-wider rounded-xl transition-all ${mode === "teams" ? "bg-[#111] text-white shadow-md" : "text-zinc-500 hover:text-black"}`}
          >
            Team Showdown
          </button>
          <button 
            onClick={() => { setMode("players"); setArenaResult(null); setItem1(""); setItem2(""); }}
            className={`flex-1 py-2.5 md:py-3 text-center font-bold text-[10px] md:text-xs uppercase tracking-wider rounded-xl transition-all ${mode === "players" ? "bg-[#111] text-white shadow-md" : "text-zinc-500 hover:text-black"}`}
          >
            Player Duel
          </button>
        </div>

        {/* Input Blocks */}
        <div className="bg-white border border-zinc-200 p-5 md:p-6 rounded-[1.5rem] md:rounded-[2rem] shadow-sm space-y-4">
          <div>
            <label className="text-[10px] uppercase tracking-widest font-black text-zinc-400 block mb-2">Contender Alpha</label>
            <input 
              type="text" 
              placeholder={mode === "teams" ? "e.g., Barcelona 2012" : "e.g., Thierry Henry"}
              value={item1}
              onChange={(e) => setItem1(e.target.value)}
              className="w-full bg-zinc-100 border border-transparent rounded-xl px-4 py-3 md:py-3.5 text-xs md:text-sm font-bold focus:outline-none focus:border-black placeholder-zinc-400 transition-all"
            />
          </div>
          
          <div className="flex justify-center my-1">
            <div className="bg-[#D4F870] text-[#111] font-black text-[10px] md:text-xs px-3 py-1 rounded-full shadow-sm tracking-widest">VS</div>
          </div>

          <div>
            <label className="text-[10px] uppercase tracking-widest font-black text-zinc-400 block mb-2">Contender Beta</label>
            <input 
              type="text" 
              placeholder={mode === "teams" ? "e.g., Germany 2014" : "e.g., Zlatan"}
              value={item2}
              onChange={(e) => setItem2(e.target.value)}
              className="w-full bg-zinc-100 border border-transparent rounded-xl px-4 py-3 md:py-3.5 text-xs md:text-sm font-bold focus:outline-none focus:border-black placeholder-zinc-400 transition-all"
            />
          </div>

          <button 
            onClick={() => triggerSimulation(item1, item2)}
            disabled={loading || !item1.trim() || !item2.trim()}
            className="w-full bg-[#111] text-[#D4F870] hover:bg-zinc-800 transition-colors font-black text-xs md:text-sm py-3.5 md:py-4 rounded-xl tracking-wider shadow-lg disabled:opacity-40 flex items-center justify-center gap-2"
          >
            <Zap size={16} />
            SIMULATE CLASH
          </button>
        </div>

        {/* Classic Presets */}
        <div className="space-y-2 md:space-y-3 pb-6 md:pb-0">
          <div className="text-[10px] uppercase tracking-widest font-black text-zinc-400 px-1">Epic Ideas Table</div>
          {templates[mode].map((t, idx) => (
            <button 
              key={idx} 
              onClick={() => { setItem1(t.a); setItem2(t.b); triggerSimulation(t.a, t.b); }}
              className="w-full bg-white border border-zinc-200 text-left p-3 md:p-4 rounded-xl md:rounded-2xl hover:border-zinc-400 transition-all text-[10px] md:text-xs font-bold text-zinc-700 flex justify-between items-center group shadow-sm"
            >
              <span>{t.a} <span className="text-[#D4F870] mx-1 bg-black px-1.5 py-0.5 rounded-md">vs</span> {t.b}</span>
              <Bot size={14} className="text-zinc-400 group-hover:text-black transition-colors" />
            </button>
          ))}
        </div>
      </div>

      {/* Dynamic Results Display Board */}
      <div className="w-full lg:w-2/3 bg-white border border-zinc-200 rounded-[1.5rem] md:rounded-[2rem] overflow-hidden flex flex-col shadow-2xl h-fit">
        
        {/* Dynamic Matrix Header Block */}
        <div className="bg-[#1A1A1A] p-5 md:p-8 text-white relative">
          <div className="text-center text-[10px] md:text-xs text-[#D4F870] font-black uppercase tracking-widest mb-4 md:mb-6 flex justify-center items-center gap-1">
            <Sparkles size={14} /> Matrix Computation Arena
          </div>
          
          <div className="flex justify-between md:justify-around items-center gap-2 md:gap-4">
            <div className="flex flex-col items-center w-[30%] md:w-1/3 text-center">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-zinc-800 rounded-xl md:rounded-2xl mb-2 md:mb-3 flex items-center justify-center font-black text-lg md:text-xl border border-zinc-700">A</div>
              <span className="font-black text-sm md:text-xl tracking-tight line-clamp-2">{arenaResult ? arenaResult.title1 : item1 || "Alpha"}</span>
            </div>

            <div className="text-3xl sm:text-4xl md:text-6xl font-black flex space-x-2 md:space-x-4 shrink-0 bg-black/40 px-3 py-2 md:px-6 md:py-4 rounded-xl md:rounded-3xl border border-zinc-800/80">
              <span>{arenaResult ? arenaResult.score1 : "-"}</span>
              <span className="text-zinc-600">:</span>
              <span>{arenaResult ? arenaResult.score2 : "-"}</span>
            </div>

            <div className="flex flex-col items-center w-[30%] md:w-1/3 text-center">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-zinc-800 rounded-xl md:rounded-2xl mb-2 md:mb-3 flex items-center justify-center font-black text-lg md:text-xl border border-zinc-700">B</div>
              <span className="font-black text-sm md:text-xl tracking-tight line-clamp-2">{arenaResult ? arenaResult.title2 : item2 || "Beta"}</span>
            </div>
          </div>
        </div>

        {/* Computational Breakdown Area */}
        <div className="p-5 md:p-12">
          {loading ? (
            <div className="flex flex-col justify-center items-center py-12 md:py-20 text-[#111]">
              <RefreshCw className="animate-spin text-[#D4F870] mb-4 w-[36px] h-[36px] md:w-[44px] md:h-[44px]" />
              <p className="font-black uppercase tracking-widest text-xs md:text-sm text-zinc-400">Processing Variables...</p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center py-8 md:py-12 text-zinc-500 bg-zinc-50 rounded-2xl border border-zinc-200">
              <AlertCircle className="text-red-500 mb-4 w-[32px] h-[32px] md:w-[40px] md:h-[40px]" />
              <p className="text-base md:text-lg font-bold text-[#111] px-4 text-center">{error}</p>
            </div>
          ) : arenaResult ? (
            <div className="space-y-6 md:space-y-10 animate-pop-in">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                
                {/* Winner Spotlight Card */}
                <div className="bg-[#111] text-white rounded-2xl md:rounded-3xl p-5 md:p-6 flex flex-col justify-center shadow-lg relative overflow-hidden group">
                  <div className="absolute right-[-10px] bottom-[-10px] text-zinc-800 opacity-20 pointer-events-none transition-transform group-hover:scale-110">
                    <Flame size={100} className="md:w-[120px] md:h-[120px]" />
                  </div>
                  <div className="flex items-center space-x-2 md:space-x-3 mb-3 md:mb-4">
                    <div className="bg-[#D4F870] p-2 md:p-2.5 rounded-lg md:rounded-xl text-[#111]"><Award size={18} /></div>
                    <div className="text-[10px] md:text-xs text-[#D4F870] font-black uppercase tracking-widest">Showdown Apex</div>
                  </div>
                  <div className="font-black text-xl md:text-2xl relative z-10">{arenaResult.potm}</div>
                </div>

                {/* Tactical Verdict Description Text Card */}
                <div className="bg-zinc-50 border border-zinc-200 rounded-2xl md:rounded-3xl p-5 md:p-6 shadow-sm">
                  <div className="text-[10px] md:text-xs text-zinc-400 font-black uppercase tracking-widest mb-2 md:mb-3">Tactical Verdict</div>
                  <p className="text-xs md:text-sm font-semibold text-zinc-600 leading-relaxed">{arenaResult.verdict}</p>
                </div>
              </div>

              {/* Dynamic Stats Bars */}
              <div className="pt-4 border-t border-zinc-100">
                <h4 className="text-[10px] font-black tracking-widest uppercase text-zinc-400 mb-4 md:mb-6">Calculated Performance Matrices</h4>
                {arenaResult.stats && arenaResult.stats.map((st, i) => {
                  
                  // Define our mode-specific labels
                  const playerLabels = ["Pace", "Shooting", "Passing", "Dribbling", "Defence", "Physical"];
                  const teamLabels = ["Tactical Ability", "Firepower", "Defensive Solidity", "Midfield Control", "Team Chemistry", "Squad Depth"];
                  
                  // Apply the correct label based on the current mode
                  const displayLabel = mode === "players" 
                    ? (playerLabels[i] || st.label) 
                    : (teamLabels[i] || st.label);

                  return (
                    <StatBar key={i} label={displayLabel} home={st.home} away={st.away} />
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 md:py-20 text-zinc-400 text-center px-4">
              <Bot className="mb-3 md:mb-4 opacity-40 text-black w-[40px] h-[40px] md:w-[48px] md:h-[48px]" />
              <p className="font-bold text-base md:text-lg text-zinc-700">Arena Awaiting Matrix Initiation</p>
              <p className="text-[10px] md:text-xs max-w-xs mt-2 font-medium">Type in your parameters or pick one of the historical presets to generate high-fidelity AI metrics.</p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};

const AiChatPage = () => {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'SYSTEM ONLINE. I am GROQ-Tactical. Ask me for predictions, setups, or data analysis.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('https://wc26-backend-1.onrender.com/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input })
      });
      const data = await response.json();
      
      setMessages(prev => [...prev, { 
        sender: 'bot', 
        text: data.error ? `ERROR: ${data.reply}` : data.reply 
      }]);
    } catch (err) {
      setMessages(prev => [...prev, { sender: 'bot', text: 'SYSTEM FAILURE: Cannot connect to AI core network.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto pt-6 md:pt-12 pb-16 px-4 md:px-8 animate-slide-up">
      {/* MacBook Screen Bezel */}
      <div className="relative bg-zinc-900 p-1.5 md:p-3 rounded-[1.5rem] md:rounded-[2rem] shadow-[0_20px_40px_rgba(0,0,0,0.3)] md:shadow-[0_30px_60px_rgba(0,0,0,0.4)] border-[3px] md:border-[6px] border-zinc-800 z-20">
        
        {/* Camera Notch */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 md:w-32 h-3 md:h-5 bg-zinc-900 rounded-b-lg md:rounded-b-xl z-30 flex justify-center items-center">
           <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-black border border-zinc-700 shadow-inner"></div>
        </div>

        {/* Screen Content */}
        <div className="relative bg-zinc-50 rounded-lg md:rounded-xl overflow-hidden flex flex-col h-[75vh] md:h-[70vh] shadow-inner border border-zinc-950">
          
          {/* Header */}
          <div className="bg-[#1A1A1A] p-4 md:p-6 flex items-center justify-between border-b border-zinc-800">
            <div className="flex items-center space-x-3 md:space-x-4">
              <div className="bg-[#D4F870] p-2 md:p-2.5 rounded-xl text-[#111] shadow-lg">
                <Cpu size={20} className="md:w-6 md:h-6" />
              </div>
              <div>
                <h1 className="text-lg md:text-2xl font-black text-white tracking-tighter uppercase">
                  GROQ-TACTICAL
                </h1>
                <p className="text-[8px] md:text-xs font-bold text-[#D4F870] tracking-widest uppercase mt-0.5 md:mt-1">Prediction Engine Active</p>
              </div>
            </div>
          </div>

          {/* Chat Area */}
          <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-4 md:space-y-6 custom-scrollbar bg-zinc-50">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-pop-in`}>
                <div className={`max-w-[90%] md:max-w-[85%] flex items-end space-x-2 md:space-x-3 ${msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : 'flex-row'}`}>
                  <div className={`w-6 h-6 md:w-10 md:h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm ${msg.sender === 'user' ? 'bg-[#111] text-white' : 'bg-white border-2 border-[#111] text-[#111]'}`}>
                    {msg.sender === 'user' ? <span className="text-[10px] md:text-sm font-bold">U</span> : <Cpu size={14} className="md:w-[18px] md:h-[18px]" />}
                  </div>
                  <div className={`p-3 md:p-5 rounded-2xl md:rounded-3xl whitespace-pre-wrap text-xs md:text-sm leading-relaxed shadow-sm font-medium ${msg.sender === 'user' ? 'bg-[#D4F870] text-[#111] rounded-br-none' : 'bg-white text-[#111] border border-zinc-200 rounded-bl-none'}`}>
                    {msg.text}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-center space-x-2 text-zinc-400 font-bold text-sm animate-pulse ml-8 md:ml-14">
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-[#111] rounded-full"></div>
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-[#111] rounded-full delay-100"></div>
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-[#111] rounded-full delay-200"></div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="bg-white p-3 md:p-5 border-t border-zinc-200">
            <div className="flex items-center space-x-2 md:space-x-4">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask for tactical analysis..."
                disabled={isLoading}
                className="flex-1 bg-zinc-100 border-none text-[#111] rounded-full px-4 py-3 md:px-6 md:py-4 text-xs md:text-base focus:outline-none focus:ring-2 focus:ring-[#111] font-medium placeholder-zinc-400 transition-all shadow-inner"
              />
              <button onClick={handleSend} disabled={isLoading || !input.trim()} className="bg-[#111] hover:bg-[#222] text-[#D4F870] p-3 md:p-4 rounded-full transition-all disabled:opacity-50 shadow-lg transform hover:scale-105">
                <Send size={18} className="md:w-6 md:h-6 ml-0.5 md:ml-1" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MacBook Base Lip (Hidden on small screens to prevent overflow) */}
      <div className="hidden md:flex relative w-[110%] left-1/2 transform -translate-x-1/2 h-5 bg-gradient-to-b from-zinc-300 to-zinc-400 rounded-b-[2rem] rounded-t-sm shadow-[0_20px_40px_rgba(0,0,0,0.2)] justify-center border-b-[3px] border-zinc-400 z-10 -mt-1">
        <div className="w-32 h-2 bg-zinc-400/80 rounded-b-md shadow-inner"></div>
      </div>
    </div>
  );
};

const WC_PLAYERS = [
  { id: 1, name: "Kylian Mbappé", pos: "FW", country: "France" },
  { id: 2, name: "Vinícius Jr.", pos: "FW", country: "Brazil" },
  { id: 3, name: "Jude Bellingham", pos: "MF", country: "England" },
  { id: 4, name: "Lamine Yamal", pos: "FW", country: "Spain" },
  { id: 5, name: "Jamal Musiala", pos: "MF", country: "Germany" },
  { id: 6, name: "Phil Foden", pos: "MF", country: "England" },
  { id: 7, name: "Erling Haaland", pos: "FW", country: "Norway" },
  { id: 8, name: "Pedri", pos: "MF", country: "Spain" },
  { id: 9, name: "Rodri", pos: "MF", country: "Spain" },
  { id: 10, name: "Kevin De Bruyne", pos: "MF", country: "Belgium" },
  { id: 11, name: "William Saliba", pos: "DF", country: "France" },
  { id: 12, name: "Antonio Rüdiger", pos: "DF", country: "Germany" },
  { id: 13, name: "Virgil van Dijk", pos: "DF", country: "Netherlands" },
  { id: 14, name: "Trent Alexander-Arnold", pos: "DF", country: "England" },
  { id: 15, name: "Alphonso Davies", pos: "DF", country: "Canada" },
  { id: 16, name: "Emiliano Martínez", pos: "GK", country: "Argentina" },
  { id: 17, name: "Gianluigi Donnarumma", pos: "GK", country: "Italy" },
  { id: 18, name: "Alisson", pos: "GK", country: "Brazil" },
  { id: 19, name: "Lionel Messi", pos: "FW", country: "Argentina" },
  { id: 20, name: "Harry Kane", pos: "FW", country: "England" },
  { id: 21, name: "Bukayo Saka", pos: "FW", country: "England" },
  { id: 22, name: "Florian Wirtz", pos: "MF", country: "Germany" },
  { id: 23, name: "Federico Valverde", pos: "MF", country: "Uruguay" },
  { id: 24, name: "Aurélien Tchouaméni", pos: "MF", country: "France" },
  { id: 25, name: "Ruben Dias", pos: "DF", country: "Portugal" },
  { id: 26, name: "Achraf Hakimi", pos: "DF", country: "Morocco" },
  { id: 27, name: "Thibaut Courtois", pos: "GK", country: "Belgium" },
  { id: 28, name: "Rafael Leão", pos: "FW", country: "Portugal" },
  { id: 29, name: "Declan Rice", pos: "MF", country: "England" },
  { id: 30, name: "Ronald Araujo", pos: "DF", country: "Uruguay" },
  { id: 31, name: "Christian Pulisic", pos: "FW", country: "USA" }
];

const FORMATIONS = {
  "4-3-3": [
    { id: 0, role: 'GK', top: '88%', left: '50%' },
    { id: 1, role: 'LB', top: '65%', left: '15%' },
    { id: 2, role: 'CB', top: '72%', left: '35%' },
    { id: 3, role: 'CB', top: '72%', left: '65%' },
    { id: 4, role: 'RB', top: '65%', left: '85%' },
    { id: 5, role: 'CM', top: '45%', left: '25%' },
    { id: 6, role: 'CDM', top: '52%', left: '50%' },
    { id: 7, role: 'CM', top: '45%', left: '75%' },
    { id: 8, role: 'LW', top: '22%', left: '20%' },
    { id: 9, role: 'ST', top: '15%', left: '50%' },
    { id: 10, role: 'RW', top: '22%', left: '80%' }
  ],
  "4-4-2": [
    { id: 0, role: 'GK', top: '88%', left: '50%' },
    { id: 1, role: 'LB', top: '68%', left: '15%' },
    { id: 2, role: 'CB', top: '75%', left: '35%' },
    { id: 3, role: 'CB', top: '75%', left: '65%' },
    { id: 4, role: 'RB', top: '68%', left: '85%' },
    { id: 5, role: 'LM', top: '45%', left: '15%' },
    { id: 6, role: 'CM', top: '45%', left: '35%' },
    { id: 7, role: 'CM', top: '45%', left: '65%' },
    { id: 8, role: 'RM', top: '45%', left: '85%' },
    { id: 9, role: 'ST', top: '18%', left: '35%' },
    { id: 10, role: 'ST', top: '18%', left: '65%' }
  ]
};

const MyXIPage = () => {
  const [formation, setFormation] = useState("4-3-3");
  const [squad, setSquad] = useState({});
  const [activeSlot, setActiveSlot] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);

  const handleSelectPlayer = (player) => {
    setSquad(prev => ({ ...prev, [activeSlot]: player }));
    setActiveSlot(null);
    setSearchTerm("");
  };

  const isSquadComplete = Object.keys(squad).length === 11;

  const handleAnalyzeTeam = async () => {
    setIsAnalyzing(true);
    setShowAiModal(true);
    
    const teamString = Object.values(squad).map(p => p.name).join(", ");
    const prompt = `I have built this Dream XI football team playing in a ${formation} formation: ${teamString}. You are an elite robotic football analyst. Rate this team out of 10. Give me a brief tactical breakdown. List 2 Pros and 2 Cons of this lineup. Format it cleanly without any intro fluff.`;

    try {
      const response = await fetch("https://wc26-backend-1.onrender.com/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: prompt })
      });
      const data = await response.json();
      if (!data.error) {
        setAiAnalysis(data.reply);
      } else {
        setAiAnalysis("SYSTEM FAILURE: Unable to process team analysis.");
      }
    } catch (err) {
      setAiAnalysis("NETWORK FAILURE: AI connection lost.");
    }
    setIsAnalyzing(false);
  };

  return (
    <div className="flex flex-col items-center max-w-5xl mx-auto pb-16 w-full pt-6 md:pt-10 px-4 md:px-8 animate-slide-up">
      <div className="w-full bg-white border border-zinc-200 p-5 md:p-8 rounded-[1.5rem] md:rounded-[2rem] flex flex-col md:flex-row justify-between items-center mb-6 md:mb-10 shadow-lg gap-4 md:gap-6">
        <div className="text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-black text-[#111] mb-1 md:mb-2 tracking-tight uppercase">Draft Your XI</h1>
          <p className="text-zinc-500 font-medium text-[10px] md:text-sm">Select formation & tap slots to build your ultimate squad.</p>
        </div>
        <select 
          value={formation}
          onChange={(e) => { setFormation(e.target.value); setSquad({}); }}
          className="bg-[#1A1A1A] text-white font-bold text-lg md:text-xl px-6 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl focus:outline-none cursor-pointer shadow-xl hover:scale-105 transition-transform appearance-none text-center w-full md:w-auto"
        >
          {Object.keys(FORMATIONS).map(f => (
            <option key={f} value={f}>{f}</option>
          ))}
        </select>
      </div>

      {/* Tactical Pitch */}
      <div className="relative w-full max-w-[550px] aspect-[2/3] bg-[#2E7D32] border-[4px] md:border-[6px] border-white rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden">
        <div className="absolute top-1/2 left-0 w-full h-1 bg-white/50 -translate-y-1/2"></div>
        <div className="absolute top-1/2 left-1/2 w-20 h-20 md:w-28 md:h-28 border-[3px] md:border-[4px] border-white/50 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute top-1/2 left-1/2 w-2 h-2 md:w-3 md:h-3 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 shadow-sm"></div>
        <div className="absolute top-0 left-1/2 w-40 md:w-56 h-24 md:h-36 border-[3px] md:border-[4px] border-white/50 -translate-x-1/2 border-t-0"></div>
        <div className="absolute bottom-0 left-1/2 w-40 md:w-56 h-24 md:h-36 border-[3px] md:border-[4px] border-white/50 -translate-x-1/2 border-b-0"></div>
        
        {FORMATIONS[formation].map((pos) => {
          const player = squad[pos.id];
          return (
            <div 
              key={pos.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer group"
              style={{ top: pos.top, left: pos.left }}
              onClick={() => setActiveSlot(pos.id)}
            >
              {player ? (
                <>
                  <div className="w-10 h-10 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center border-[3px] md:border-4 border-[#111] shadow-2xl z-10 transition-transform group-hover:scale-110">
                    <img src={`https://flagcdn.com/w40/${getCountryCode(player.country)}.png`} alt="flag" className="w-5 md:w-8 opacity-100 rounded-sm" />
                  </div>
                  <span className="mt-1 md:mt-2 bg-white px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[8px] md:text-[10px] font-black text-[#111] uppercase tracking-wider whitespace-nowrap z-20 shadow-md border border-zinc-200">
                    {player.name.split(" ").pop()}
                  </span>
                </>
              ) : (
                <>
                  <div className="w-8 h-8 md:w-14 md:h-14 bg-black/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/60 border-dashed group-hover:border-white group-hover:bg-white/30 transition-all z-10 shadow-lg">
                    <Plus size={16} className="text-white opacity-80 group-hover:opacity-100 md:w-6 md:h-6" />
                  </div>
                  <span className="mt-1 md:mt-2 bg-[#111] px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[8px] md:text-[10px] font-bold text-white z-20 shadow-sm uppercase tracking-widest">
                    {pos.role}
                  </span>
                </>
              )}
            </div>
          );
        })}
      </div>

      {isSquadComplete && (
        <button 
          onClick={handleAnalyzeTeam}
          className="mt-8 md:mt-12 bg-[#1A1A1A] hover:bg-[#111] text-[#D4F870] font-black text-sm md:text-xl py-4 md:py-5 px-8 md:px-12 rounded-full transition-all shadow-2xl flex items-center gap-2 md:gap-3 animate-pop-in hover:scale-105"
        >
          <Bot size={24} className="md:w-7 md:h-7" />
          INITIATE AI ANALYSIS
        </button>
      )}

      {/* Player Search Modal */}
      {activeSlot !== null && (
        <div className="fixed inset-0 bg-[#F4F4F0]/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-zinc-200 w-full max-w-md rounded-[1.5rem] md:rounded-[2rem] overflow-hidden shadow-2xl flex flex-col max-h-[85vh] animate-pop-in">
            <div className="p-4 md:p-6 border-b border-zinc-100 flex justify-between items-center bg-white">
              <h3 className="text-[#111] font-black text-lg md:text-xl uppercase tracking-tight">Select {FORMATIONS[formation].find(p => p.id === activeSlot)?.role}</h3>
              <button onClick={() => setActiveSlot(null)} className="text-zinc-400 hover:text-[#111] transition-colors"><X size={24} /></button>
            </div>
            <div className="p-4 md:p-6 bg-zinc-50 border-b border-zinc-200">
              <div className="relative">
                <Search size={18} className="absolute left-4 top-3.5 text-zinc-400 md:top-4 md:w-5 md:h-5" />
                <input 
                  type="text" 
                  placeholder="Search players..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-white border border-zinc-300 text-[#111] rounded-xl md:rounded-2xl pl-10 md:pl-12 pr-4 py-3 md:py-4 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-[#111] font-medium placeholder-zinc-400 transition-all shadow-sm"
                  autoFocus
                />
              </div>
            </div>
            <div className="overflow-y-auto flex-1 p-3 md:p-4 bg-white custom-scrollbar">
              {WC_PLAYERS.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase())).map(player => (
                <button 
                  key={player.id}
                  onClick={() => handleSelectPlayer(player)}
                  className="w-full flex items-center justify-between p-3 md:p-4 hover:bg-zinc-50 rounded-xl md:rounded-2xl transition-colors group mb-2 border border-transparent hover:border-zinc-200"
                >
                  <div className="flex items-center gap-3 md:gap-4">
                    <img src={`https://flagcdn.com/w40/${getCountryCode(player.country)}.png`} alt={player.country} className="w-6 md:w-8 rounded-sm shadow-sm" />
                    <span className="text-[#111] font-bold text-sm md:text-lg">{player.name}</span>
                  </div>
                  <span className="text-[10px] md:text-xs font-black text-[#111] bg-[#D4F870] px-2.5 md:px-3 py-1 md:py-1.5 rounded-full tracking-widest">{player.pos}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* AI Analysis Modal */}
      {showAiModal && (
        <div className="fixed inset-0 bg-[#F4F4F0]/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-zinc-200 w-full max-w-2xl rounded-[1.5rem] md:rounded-[2rem] overflow-hidden shadow-2xl flex flex-col max-h-[90vh] animate-pop-in">
            <div className="p-5 md:p-8 border-b border-zinc-100 flex justify-between items-center bg-[#1A1A1A]">
              <div className="flex items-center gap-2 md:gap-3 text-white font-black text-lg md:text-xl uppercase tracking-tight">
                <Bot size={24} className="text-[#D4F870] md:w-7 md:h-7" />
                <span>Squad Assessment</span>
              </div>
              <button onClick={() => setShowAiModal(false)} className="text-zinc-500 hover:text-white transition-colors"><X size={28} /></button>
            </div>
            <div className="p-6 md:p-10 overflow-y-auto text-[#111] text-sm md:text-lg font-medium leading-relaxed whitespace-pre-wrap bg-white custom-scrollbar">
              {isAnalyzing ? (
                <div className="flex flex-col items-center justify-center py-16 md:py-20 text-[#111]">
                  <RefreshCw className="animate-spin mb-4 md:mb-6 text-[#D4F870] w-[40px] h-[40px] md:w-[56px] md:h-[56px]" />
                  <p className="font-bold tracking-widest uppercase text-[10px] md:text-xs text-zinc-400">Processing Tactical Parameters...</p>
                </div>
              ) : (
                <div className="animate-slide-up">
                  {aiAnalysis}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navbar />
        <main className="w-full">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/scores" element={<ScoresPage />} />
            <Route path="/groq-coach" element={<AiChatPage />} />
            <Route path="/my-xi" element={<MyXIPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}