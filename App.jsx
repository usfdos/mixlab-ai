import React, { useEffect, useMemo, useState } from "react";
import {
  AudioWaveform, Music2, Mic2, Disc3, SlidersHorizontal, Shuffle,
  Sparkles, Heart, Library, History, Settings, ChevronDown, ChevronUp,
  Play, Pause, Plus, X, Check, Headphones, WandSparkles, AlertCircle,
  Clock3, Trash2, Download, Menu
} from "lucide-react";

const GENRES = [
  "Arabic Oriental", "Egyptian Shaabi", "Classical Arabic", "Khaliji",
  "Alternative Rock", "Rock", "Heavy Metal", "Pop", "Jazz", "Blues",
  "Electronic", "EDM", "Orchestral", "Acoustic", "Cinematic", "Flamenco"
];
const ARTISTS = [
  ["None / Skip", "No artist reference"],
  ["Linkin Park", "Alternative rock / powerful dynamics"],
  ["Coldplay", "Atmospheric pop rock"],
  ["Adele", "Emotional soul pop"],
  ["Metallica", "Heavy metal"],
  ["Queen", "Theatrical rock"],
  ["Amr Diab", "Modern Arabic pop"],
  ["Fairuz", "Classic Arabic vocal tradition"]
];
const VOICES = [
  ["Original singer (authorized model)", "Original singer"],
  ["Selected artist (authorized model)", "Selected artist"],
  ["New male AI voice", "Male AI voice"],
  ["New female AI voice", "Female AI voice"],
  ["Custom vocal character", "Custom AI voice"],
  ["Instrumental only", "Instrumental"]
];
const starter = {
  title: "All of Me",
  originalArtist: "John Legend",
  vocal: "Original singer (authorized model)",
  voiceNotes: "",
  arrangement: "Linkin Park",
  genres: ["Arabic Oriental"],
  coverMode: "Faithful cover",
  mood: "Romantic",
  tempo: "Preserve original",
  language: "Original language",
  preserveLyrics: true
};

function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}
function makeId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
}
function App() {
  const [config, setConfig] = useState(() => load("mixlab-config", starter));
  const [tracks, setTracks] = useState(() => load("mixlab-tracks", []));
  const [tab, setTab] = useState("Studio");
  const [advanced, setAdvanced] = useState(false);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => save("mixlab-config", config), [config]);
  useEffect(() => save("mixlab-tracks", tracks), [tracks]);

  const update = (key, value) => setConfig(c => ({ ...c, [key]: value }));
  const toggleGenre = (g) => update("genres",
    config.genres.includes(g) ? config.genres.filter(x => x !== g) : [...config.genres, g]
  );

  const createTrack = async (random = false) => {
    if (!config.title.trim()) {
      setNotice("Add an original song title before creating a mix.");
      return;
    }
    setBusy(true);
    setNotice("");
    // Demo mode is deliberately honest: it records a mix recipe but does not fabricate audio.
    const newTrack = {
      id: makeId(),
      number: tracks.length + 1,
      title: config.title.trim(),
      originalArtist: config.originalArtist.trim() || "Artist not specified",
      vocal: config.vocal,
      arrangement: config.arrangement,
      genres: [...config.genres],
      coverMode: config.coverMode,
      mood: config.mood,
      tempo: config.tempo,
      language: config.language,
      seed: random ? Math.floor(Math.random() * 900000 + 100000) : Math.floor(Math.random() * 900000 + 100000),
      createdAt: new Date().toISOString(),
      status: "recipe",
      label: random ? "Random Mix recipe" : "Mix recipe",
      audioUrl: null,
      favourite: false
    };
    await new Promise(resolve => setTimeout(resolve, 450));
    setTracks(t => [newTrack, ...t]);
    setBusy(false);
    setTab("My Tracks");
    setNotice(random
      ? "A new mix recipe was saved. Real audio generation is not connected yet."
      : "Your mix recipe was saved. Connect a music provider to generate audio.");
  };

  const toggleFavourite = id => setTracks(ts => ts.map(t => t.id === id ? {...t, favourite: !t.favourite} : t));
  const deleteTrack = id => setTracks(ts => ts.filter(t => t.id !== id));
  const favourites = useMemo(() => tracks.filter(t => t.favourite), [tracks]);
  const shownTracks = tab === "Favourites" ? favourites : tracks;

  const nav = [
    ["Studio", AudioWaveform], ["My Tracks", Library],
    ["Favourites", Heart], ["History", History], ["Settings", Settings]
  ];

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><AudioWaveform size={23}/></div>
          <div><strong>MIXLAB <span>AI</span></strong><small>PRIVATE MUSIC STUDIO</small></div>
          <button className="icon-btn close-menu" onClick={() => setMobileMenu(false)}><X/></button>
        </div>
        <div className="side-label">WORKSPACE</div>
        <nav>
          {nav.map(([name, Icon]) => (
            <button key={name} className={`nav-item ${tab === name ? "active" : ""}`}
              onClick={() => {setTab(name); setMobileMenu(false);}}>
              <Icon size={18}/><span>{name}</span>
              {name === "My Tracks" && tracks.length > 0 && <em>{tracks.length}</em>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="private-card">
            <div className="private-icon"><Headphones size={17}/></div>
            <strong>Private by design</strong>
            <p>Your mix recipes stay in this browser on this device.</p>
          </div>
          <div className="version">MIXLAB AI · BUILD 0.1.0</div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="icon-btn menu-btn" onClick={() => setMobileMenu(true)}><Menu/></button>
          <div className="breadcrumb">Workspace <span>/</span> <b>{tab}</b></div>
          <div className="top-right"><span className="mode-dot"/> LOCAL DEMO MODE</div>
        </header>

        {notice && <div className="notice"><AlertCircle size={17}/><span>{notice}</span><button onClick={() => setNotice("")}><X size={15}/></button></div>}

        {tab === "Studio" && (
          <div className="content">
            <section className="hero">
              <div>
                <div className="eyebrow"><Sparkles size={14}/> YOUR PERSONAL AI MUSIC LAB</div>
                <h1>Make a song<br/><span>feel brand new.</span></h1>
                <p>Choose the song, decide who sings it, reshape the sound, and explore a new interpretation.</p>
              </div>
              <div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-disc"><AudioWaveform size={64}/></div><div className="floating-note note-a">♪</div><div className="floating-note note-b">♫</div></div>
            </section>

            <div className="section-heading"><div><span className="step">01</span><h2>Start with a song</h2></div><span className="optional">THE FOUNDATION</span></div>
            <section className="panel song-panel">
              <div className="song-cover"><Disc3 size={38}/><span>ORIGINAL</span></div>
              <div className="song-fields">
                <label>Song title<input value={config.title} onChange={e => update("title", e.target.value)} placeholder="Enter song title"/></label>
                <label>Original artist<input value={config.originalArtist} onChange={e => update("originalArtist", e.target.value)} placeholder="Enter original artist"/></label>
              </div>
            </section>

            <div className="section-heading"><div><span className="step">02</span><h2>Who is singing?</h2></div><span className="optional">VOCAL IDENTITY</span></div>
            <section className="panel">
              <p className="helper">Choose the vocal source independently from the musical arrangement. Real-person voice reproduction requires an authorized voice model.</p>
              <div className="choice-grid voice-grid">
                {VOICES.map(([value, title], i) => (
                  <button key={value} className={`choice ${config.vocal === value ? "selected" : ""}`} onClick={() => update("vocal", value)}>
                    <span className="choice-icon">{i === 5 ? <AudioWaveform/> : <Mic2/>}</span>
                    <span><b>{title}</b><small>{value}</small></span>
                    {config.vocal === value && <Check className="check" size={17}/>}
                  </button>
                ))}
              </div>
              <label className="field-label">Optional vocal direction<input value={config.voiceNotes} onChange={e => update("voiceNotes", e.target.value)} placeholder="e.g. warm, intimate, powerful, breathy…"/></label>
            </section>

            <div className="section-heading"><div><span className="step">03</span><h2>Shape the arrangement</h2></div><span className="optional">ARTIST / BAND REFERENCE</span></div>
            <section className="panel">
              <p className="helper">This influences the arrangement and production characteristics, not automatically the singer.</p>
              <div className="artist-grid">
                {ARTISTS.map(([name, desc]) => (
                  <button key={name} className={`artist-card ${config.arrangement === name ? "selected" : ""}`} onClick={() => update("arrangement", name)}>
                    <span className="artist-symbol">{name === "None / Skip" ? <X/> : <Music2/>}</span>
                    <b>{name}</b><small>{desc}</small>
                    {config.arrangement === name && <Check className="artist-check" size={16}/>}
                  </button>
                ))}
              </div>
            </section>

            <div className="section-heading"><div><span className="step">04</span><h2>Blend your genres</h2></div><span className="optional">SELECT MULTIPLE</span></div>
            <section className="panel">
              <p className="helper">Mix musical cultures and genres. Select as many as you like, or leave everything unselected.</p>
              <div className="genre-list">
                {GENRES.map(g => <button key={g} className={`genre-chip ${config.genres.includes(g) ? "chosen" : ""}`} onClick={() => toggleGenre(g)}>{config.genres.includes(g) && <Check size={13}/>} {g}</button>)}
              </div>
              {config.genres.length > 0 && <div className="selected-line"><span>{config.genres.length} selected</span><button onClick={() => update("genres", [])}>Clear all</button></div>}
            </section>

            <div className="section-heading"><div><span className="step">05</span><h2>How far should we transform it?</h2></div></div>
            <section className="panel">
              <div className="mode-grid">
                {["Faithful cover", "Creative remake", "Let AI decide"].map((m, i) => (
                  <button key={m} className={`mode-card ${config.coverMode === m ? "selected" : ""}`} onClick={() => update("coverMode", m)}>
                    <span>{i === 0 ? "↗" : i === 1 ? "✳" : "✦"}</span><b>{m}</b>
                    <small>{i === 0 ? "Keep the recognizable melody and structure." : i === 1 ? "Allow broader musical reinterpretation." : "Let the generation engine choose."}</small>
                  </button>
                ))}
              </div>
              <button className="advanced-toggle" onClick={() => setAdvanced(!advanced)}>{advanced ? <ChevronUp/> : <ChevronDown/>} Advanced settings</button>
              {advanced && <div className="advanced-grid">
                <label>Mood<select value={config.mood} onChange={e => update("mood", e.target.value)}>{["Romantic","Emotional","Aggressive","Energetic","Dramatic","Melancholic"].map(x => <option>{x}</option>)}</select></label>
                <label>Tempo<select value={config.tempo} onChange={e => update("tempo", e.target.value)}>{["Preserve original","Slow","Medium","Fast"].map(x => <option>{x}</option>)}</select></label>
                <label>Language<select value={config.language} onChange={e => update("language", e.target.value)}>{["Original language","Arabic","English","Instrumental"].map(x => <option>{x}</option>)}</select></label>
                <label className="check-label"><input type="checkbox" checked={config.preserveLyrics} onChange={e => update("preserveLyrics", e.target.checked)}/> Preserve original lyrics where authorized</label>
              </div>}
            </section>

            <section className="generate-panel">
              <div><div className="eyebrow"><WandSparkles size={14}/> READY WHEN YOU ARE</div><h2>Your next version starts here.</h2><p>Selections are independent. Random Mix will keep your chosen ingredients and vary the arrangement recipe.</p></div>
              <div className="generate-actions">
                <button className="primary-btn" disabled={busy} onClick={() => createTrack(false)}><Sparkles size={17}/>{busy ? "Preparing…" : "Create mix recipe"}</button>
                <button className="secondary-btn" disabled={busy} onClick={() => createTrack(true)}><Shuffle size={17}/> Random Mix</button>
              </div>
              <div className="honest-note"><AlertCircle size={15}/> Version 0.1 saves mix recipes only. Real music generation is not connected yet.</div>
            </section>
          </div>
        )}

        {(tab === "My Tracks" || tab === "Favourites" || tab === "History") && (
          <div className="content">
            <div className="page-title"><div className="eyebrow"><Library size={14}/> YOUR LIBRARY</div><h1>{tab === "History" ? "Generation history" : tab}</h1><p>Saved configurations and mix recipes on this device.</p></div>
            {shownTracks.length === 0 ? <div className="empty-state"><div><Music2 size={34}/></div><h2>No mixes yet</h2><p>Your saved mix recipes will appear here after you create one in Studio.</p><button className="primary-btn" onClick={() => setTab("Studio")}>Go to Studio</button></div> :
              <div className="track-list">{shownTracks.map(t => <article className="track-card" key={t.id}>
                <div className="track-art"><AudioWaveform size={27}/></div>
                <div className="track-info"><b>{t.title}</b><span>{t.originalArtist} · Recipe #{t.number}</span><small>{t.arrangement} · {t.genres.join(" + ") || "No genre selected"}</small><em><Clock3 size={12}/> {new Date(t.createdAt).toLocaleString()}</em></div>
                <div className="track-actions"><span className="recipe-tag">RECIPE ONLY</span><button title="Favourite" className={`icon-btn ${t.favourite ? "heart-on" : ""}`} onClick={() => toggleFavourite(t.id)}><Heart size={18} fill={t.favourite ? "currentColor" : "none"}/></button><button title="Delete" className="icon-btn" onClick={() => deleteTrack(t.id)}><Trash2 size={17}/></button></div>
              </article>)}</div>}
          </div>
        )}

        {tab === "Settings" && <div className="content"><div className="page-title"><div className="eyebrow"><Settings size={14}/> PREFERENCES</div><h1>Settings</h1><p>Local application settings and integration status.</p></div><section className="panel settings-panel"><h3>Application mode</h3><p><span className="status-dot"/> Local demo mode — no external provider connected.</p><h3>Data storage</h3><p>Your current configuration and mix recipes are stored in this browser's local storage. Clearing browser data will remove them.</p><h3>Music provider</h3><p>Not configured. A provider must be evaluated for music-to-music transformation, voice permissions, API access and pricing before integration.</p><h3>Spending policy</h3><p>No paid services, subscriptions or API usage are activated by this build.</p><button className="secondary-btn" onClick={() => {if(confirm("Clear all locally stored MIXLAB data?")) {localStorage.clear();setConfig(starter);setTracks([]);setNotice("Local MIXLAB data cleared.");}}}><Trash2 size={16}/> Clear local data</button></section></div>}
        <footer className="footer"><span>MIXLAB AI</span><span>Private music experimentation · Build 0.1.0</span></footer>
      </main>
    </div>
  );
}
export default App;