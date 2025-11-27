import React, { useEffect, useState, useRef } from "react";
import { RefreshCcw, User, Users, MapPin, Server, Eye, EyeOff, Sun, Moon, Award, Clock } from "lucide-react";

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [ip, setIp] = useState("5.135.143.217");
  const [port, setPort] = useState("27035");
  const [rconPassword, setRconPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [darkTheme, setDarkTheme] = useState(true);

  const rconPasswordRef = useRef(rconPassword);

  useEffect(() => {
    rconPasswordRef.current = rconPassword;
  }, [rconPassword]);

  const fetchData = async () => {
    try {
      setLoading(true);
      let url = `http://localhost:5000/status?ip=${ip}&port=${port}`;
      if (rconPasswordRef.current) {
        url += `&rcon_password=${encodeURIComponent(rconPasswordRef.current)}`;
      }
      
      const res = await fetch(url);
      const json = await res.json();
      setData(json);
    } catch (e) {
      console.error(e);
      if (data && !data.error) {
        setData({...data, cached: true, error: null});
      } else {
        setData({ error: "Failed to connect to server" });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, [ip, port]);

  const toggleTheme = () => {
    setDarkTheme(!darkTheme);
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: darkTheme 
        ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)'
        : 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #f8fafc 100%)',
      color: darkTheme ? 'white' : '#0f172a',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      position: 'relative',
      overflow: 'hidden',
      transition: 'all 0.3s ease'
    },
    bgEffect1: {
      position: 'fixed',
      width: '384px',
      height: '384px',
      background: darkTheme 
        ? 'radial-gradient(circle, rgba(249,115,22,0.1) 0%, transparent 70%)'
        : 'radial-gradient(circle, rgba(249,115,22,0.05) 0%, transparent 70%)',
      filter: 'blur(60px)',
      top: '-192px',
      left: '-192px',
      animation: 'pulse 4s ease-in-out infinite',
      pointerEvents: 'none'
    },
    bgEffect2: {
      position: 'fixed',
      width: '384px',
      height: '384px',
      background: darkTheme 
        ? 'radial-gradient(circle, rgba(239,68,68,0.1) 0%, transparent 70%)'
        : 'radial-gradient(circle, rgba(239,68,68,0.05) 0%, transparent 70%)',
      filter: 'blur(60px)',
      bottom: '-192px',
      right: '-192px',
      animation: 'pulse 4s ease-in-out infinite 1s',
      pointerEvents: 'none'
    },
    themeToggle: {
      position: 'fixed',
      top: '2rem',
      right: '2rem',
      background: darkTheme 
        ? 'rgba(30, 41, 59, 0.8)' 
        : 'rgba(248, 250, 252, 0.8)',
      border: darkTheme ? '1px solid rgba(71, 85, 105, 0.5)' : '1px solid rgba(203, 213, 225, 0.5)',
      borderRadius: '50%',
      width: '3rem',
      height: '3rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      backdropFilter: 'blur(20px)',
      boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.2)',
      transition: 'all 0.3s ease',
      zIndex: 1000
    },
    wrapper: {
      position: 'relative',
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '2rem 1rem'
    },
    header: {
      textAlign: 'center',
      marginBottom: '3rem'
    },
    title: {
      fontSize: '3.5rem',
      fontWeight: '900',
      marginBottom: '1rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '1rem',
      flexWrap: 'wrap'
    },
    titleGradient: {
      background: 'linear-gradient(90deg, #f97316, #ef4444, #f97316)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text'
    },
    subtitle: {
      color: darkTheme ? '#94a3b8' : '#64748b',
      fontSize: '1.125rem'
    },
    form: {
      background: darkTheme 
        ? 'rgba(30, 41, 59, 0.4)' 
        : 'rgba(255, 255, 255, 0.4)',
      backdropFilter: 'blur(20px)',
      borderRadius: '1.5rem',
      padding: '1.5rem',
      marginBottom: '2rem',
      border: darkTheme 
        ? '1px solid rgba(71, 85, 105, 0.5)' 
        : '1px solid rgba(203, 213, 225, 0.5)',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)'
    },
    formGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '1rem'
    },
    inputGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem'
    },
    label: {
      fontSize: '0.75rem',
      fontWeight: '700',
      color: darkTheme ? '#94a3b8' : '#64748b',
      textTransform: 'uppercase',
      letterSpacing: '0.05em'
    },
    input: {
      padding: '0.75rem 1rem',
      borderRadius: '0.75rem',
      background: darkTheme 
        ? 'rgba(15, 23, 42, 0.5)' 
        : 'rgba(255, 255, 255, 0.8)',
      border: darkTheme ? '1px solid #475569' : '1px solid #cbd5e1',
      color: darkTheme ? 'white' : '#0f172a',
      outline: 'none',
      transition: 'all 0.2s',
      fontSize: '1rem'
    },
    passwordWrapper: {
      position: 'relative'
    },
    passwordToggle: {
      position: 'absolute',
      right: '12px',
      top: '50%',
      transform: 'translateY(-50%)',
      background: 'none',
      border: 'none',
      color: darkTheme ? '#94a3b8' : '#64748b',
      cursor: 'pointer',
      padding: '0.5rem',
      display: 'flex',
      alignItems: 'center'
    },
    button: {
      width: '100%',
      padding: '0.75rem 1.5rem',
      background: 'linear-gradient(90deg, #f97316, #ef4444)',
      borderRadius: '0.75rem',
      border: 'none',
      color: 'white',
      fontWeight: '700',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem',
      transition: 'all 0.2s',
      fontSize: '1rem',
      boxShadow: '0 10px 25px -5px rgba(249, 115, 22, 0.3)'
    },
    error: {
      background: darkTheme 
        ? 'rgba(239, 68, 68, 0.1)' 
        : 'rgba(239, 68, 68, 0.05)',
      border: darkTheme 
        ? '1px solid rgba(239, 68, 68, 0.5)' 
        : '1px solid rgba(239, 68, 68, 0.3)',
      borderRadius: '1rem',
      padding: '1.5rem',
      marginBottom: '2rem',
      textAlign: 'center'
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '1.5rem',
      marginBottom: '2rem'
    },
    statCard: {
      background: darkTheme 
        ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.6), rgba(15, 23, 42, 0.6))'
        : 'linear-gradient(135deg, rgba(255, 255, 255, 0.6), rgba(248, 250, 252, 0.6))',
      backdropFilter: 'blur(20px)',
      borderRadius: '1.5rem',
      padding: '1.5rem',
      border: darkTheme 
        ? '1px solid rgba(71, 85, 105, 0.5)' 
        : '1px solid rgba(203, 213, 225, 0.5)',
      boxShadow: '0 20px 40px -12px rgba(0, 0, 0, 0.1)',
      transition: 'all 0.3s'
    },
    statHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      marginBottom: '1rem'
    },
    statIcon: {
      padding: '0.75rem',
      borderRadius: '0.75rem',
      boxShadow: '0 10px 20px -5px rgba(0, 0, 0, 0.1)'
    },
    statLabel: {
      fontSize: '0.75rem',
      fontWeight: '700',
      color: darkTheme ? '#94a3b8' : '#64748b',
      textTransform: 'uppercase',
      letterSpacing: '0.05em'
    },
    statValue: {
      fontSize: '1.875rem',
      fontWeight: '900',
      color: darkTheme ? 'white' : '#0f172a'
    },
    playersCard: {
      background: darkTheme 
        ? 'rgba(30, 41, 59, 0.4)' 
        : 'rgba(255, 255, 255, 0.4)',
      backdropFilter: 'blur(20px)',
      borderRadius: '1.5rem',
      border: darkTheme 
        ? '1px solid rgba(71, 85, 105, 0.5)' 
        : '1px solid rgba(203, 213, 225, 0.5)',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)',
      overflow: 'hidden'
    },
    playersHeader: {
      padding: '1.5rem',
      background: darkTheme 
        ? 'linear-gradient(90deg, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.8))'
        : 'linear-gradient(90deg, rgba(255, 255, 255, 0.8), rgba(248, 250, 252, 0.8))',
      borderBottom: darkTheme 
        ? '1px solid rgba(71, 85, 105, 0.5)' 
        : '1px solid rgba(203, 213, 225, 0.5)'
    },
    playersTitle: {
      fontSize: '2rem',
      fontWeight: '900',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem'
    },
    playersContent: {
      padding: '1.5rem'
    },
    emptyState: {
      textAlign: 'center',
      padding: '4rem 0'
    },
    emptyIcon: {
      display: 'inline-flex',
      padding: '1.5rem',
      background: darkTheme 
        ? 'rgba(30, 41, 59, 0.5)' 
        : 'rgba(248, 250, 252, 0.5)',
      borderRadius: '50%',
      marginBottom: '1rem'
    },
    tableHeader: {
      display: 'grid',
      gridTemplateColumns: '80px 1fr 100px 140px 100px 100px 140px',
      gap: '1rem',
      padding: '1rem 1.5rem',
      background: darkTheme ? 'rgba(15, 23, 42, 0.5)' : 'rgba(248, 250, 252, 0.5)',
      borderRadius: '0.75rem',
      marginBottom: '0.75rem',
      fontSize: '0.75rem',
      fontWeight: '700',
      color: darkTheme ? '#94a3b8' : '#64748b',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      border: darkTheme ? '1px solid rgba(71, 85, 105, 0.3)' : '1px solid rgba(203, 213, 225, 0.5)'
    },
    playersList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem'
    },
    playerRow: {
      display: 'grid',
      gridTemplateColumns: '80px 1fr 100px 140px 100px 100px 140px',
      gap: '1rem',
      alignItems: 'center',
      background: darkTheme 
        ? 'rgba(30, 41, 59, 0.3)' 
        : 'rgba(248, 250, 252, 0.5)',
      padding: '1rem 1.5rem',
      borderRadius: '0.75rem',
      transition: 'all 0.2s',
      border: darkTheme 
        ? '1px solid rgba(71, 85, 105, 0.3)' 
        : '1px solid rgba(203, 213, 225, 0.5)'
    },
    playerInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      minWidth: 0
    },
    avatar: {
      position: 'relative',
      width: '48px',
      height: '48px',
      background: 'linear-gradient(135deg, #f97316, #ef4444)',
      borderRadius: '0.75rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.25rem',
      fontWeight: '900',
      color: 'white',
      boxShadow: '0 10px 20px -5px rgba(249, 115, 22, 0.5)',
      flexShrink: 0
    },
    onlineIndicator: {
      position: 'absolute',
      bottom: '-2px',
      right: '-2px',
      width: '14px',
      height: '14px',
      background: '#22c55e',
      border: darkTheme ? '2px solid #1e293b' : '2px solid white',
      borderRadius: '50%'
    },
    playerDetails: {
      minWidth: 0,
      flex: 1
    },
    playerName: {
      fontWeight: '700',
      fontSize: '1rem',
      color: darkTheme ? 'white' : '#0f172a',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    },
    playerId: {
      fontSize: '0.75rem',
      color: darkTheme ? '#64748b' : '#94a3b8'
    },
    steamId: {
      fontSize: '0.7rem',
      fontFamily: 'monospace',
      color: darkTheme ? '#cbd5e1' : '#475569',
      background: darkTheme ? 'rgba(15, 23, 42, 0.5)' : 'rgba(248, 250, 252, 0.8)',
      padding: '0.25rem 0.5rem',
      borderRadius: '0.25rem',
      border: darkTheme ? '1px solid #475569' : '1px solid #cbd5e1'
    },
    steamButton: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
      padding: '0.5rem 1rem',
      background: 'linear-gradient(90deg, #3b82f6, #2563eb)',
      borderRadius: '0.5rem',
      border: 'none',
      color: 'white',
      fontSize: '0.875rem',
      fontWeight: '700',
      cursor: 'pointer',
      transition: 'all 0.2s',
      boxShadow: '0 4px 12px -2px rgba(59, 130, 246, 0.5)',
      textDecoration: 'none',
      width: '100%',
      justifyContent: 'center'
    },
    noSteamBadge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
      padding: '0.5rem 1rem',
      background: darkTheme 
        ? 'rgba(71, 85, 105, 0.5)' 
        : 'rgba(203, 213, 225, 0.5)',
      borderRadius: '0.5rem',
      border: darkTheme ? '1px solid #64748b' : '1px solid #94a3b8',
      fontSize: '0.875rem',
      fontWeight: '700',
      color: darkTheme ? '#94a3b8' : '#64748b',
      width: '100%',
      justifyContent: 'center'
    },
    scoreBadge: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      padding: '0.5rem 0.75rem',
      background: 'rgba(249, 115, 22, 0.2)',
      borderRadius: '0.5rem',
      border: '1px solid rgba(249, 115, 22, 0.5)',
      justifyContent: 'center'
    },
    scoreValue: {
      fontSize: '0.875rem',
      fontWeight: '700',
      color: '#fb923c'
    },
    timeBadge: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      padding: '0.5rem 0.75rem',
      background: darkTheme ? 'rgba(100, 116, 139, 0.2)' : 'rgba(148, 163, 184, 0.2)',
      borderRadius: '0.5rem',
      border: darkTheme ? '1px solid rgba(100, 116, 139, 0.5)' : '1px solid rgba(148, 163, 184, 0.5)',
      justifyContent: 'center'
    },
    timeValue: {
      fontSize: '0.875rem',
      fontWeight: '700',
      color: darkTheme ? '#cbd5e1' : '#475569'
    },
    rankBadge: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '40px',
      height: '40px',
      background: 'linear-gradient(135deg, #f97316, #ef4444)',
      borderRadius: '0.5rem',
      color: 'white',
      fontWeight: '900',
      fontSize: '1rem',
      boxShadow: '0 4px 12px -2px rgba(249, 115, 22, 0.5)'
    }
  };

  const getCountryFlag = (countryCode) => {
    if (!countryCode || countryCode === 'Unknown' || countryCode === 'N/A') return '🌐';
    
    const codePoints = countryCode
      .toUpperCase()
      .split('')
      .map(char => 127397 + char.charCodeAt());
    return String.fromCodePoint(...codePoints);
  };

  return (
    <div style={styles.container}>
      <div style={styles.bgEffect1}></div>
      <div style={styles.bgEffect2}></div>
      
      <button 
        onClick={toggleTheme}
        style={styles.themeToggle}
        title={darkTheme ? "Switch to Light Theme" : "Switch to Dark Theme"}
      >
        {darkTheme ? <Sun size={20} color="#f97316" /> : <Moon size={20} color="#f97316" />}
      </button>
      
      <div style={styles.wrapper}>
        <div style={styles.header}>
          <div style={styles.title}>
            <Server size={48} color="#f97316" />
            <span style={styles.titleGradient}>CS:S</span>
            <span>Server Dashboard</span>
          </div>
          <p style={styles.subtitle}>Real-time server monitoring and player tracking</p>
          {data?.cached && (
            <p style={{color: '#fb923c', fontSize: '0.875rem', marginTop: '0.5rem'}}>
              ⚠️ Showing cached data from {data.cache_time || 'earlier'} - Server may be temporarily unreachable
            </p>
          )}
        </div>

        <div style={styles.form}>
          <div style={styles.formGrid}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Server IP</label>
              <input
                value={ip}
                onChange={(e) => setIp(e.target.value)}
                placeholder="5.135.143.217"
                style={styles.input}
                onFocus={(e) => e.target.style.borderColor = '#f97316'}
                onBlur={(e) => e.target.style.borderColor = darkTheme ? '#475569' : '#cbd5e1'}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Port</label>
              <input
                value={port}
                onChange={(e) => setPort(e.target.value)}
                placeholder="27035"
                style={styles.input}
                onFocus={(e) => e.target.style.borderColor = '#f97316'}
                onBlur={(e) => e.target.style.borderColor = darkTheme ? '#475569' : '#cbd5e1'}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>RCON Password (Optional)</label>
              <div style={styles.passwordWrapper}>
                <input
                  type={showPassword ? "text" : "password"}
                  value={rconPassword}
                  onChange={(e) => setRconPassword(e.target.value)}
                  placeholder="For Steam IDs"
                  style={{...styles.input, paddingRight: '3rem'}}
                  onFocus={(e) => e.target.style.borderColor = '#f97316'}
                  onBlur={(e) => e.target.style.borderColor = darkTheme ? '#475569' : '#cbd5e1'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={styles.passwordToggle}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div style={{...styles.inputGroup, justifyContent: 'flex-end'}}>
              <label style={styles.label}>&nbsp;</label>
              <button
                onClick={fetchData}
                disabled={loading}
                style={styles.button}
                onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
              >
                <RefreshCcw size={20} className={loading ? 'spinning' : ''} />
                {loading ? "Loading..." : "Refresh"}
              </button>
            </div>
          </div>
        </div>

        {data?.error && (
          <div style={styles.error}>
            <p style={{color: darkTheme ? '#fca5a5' : '#dc2626', fontWeight: '500'}}>{data.error}</p>
          </div>
        )}

        {data && !data.error && (
          <div>
            <div style={styles.statsGrid}>
              <div style={styles.statCard}
                onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.target.style.transform = 'scale(1)'}>
                <div style={styles.statHeader}>
                  <div style={{...styles.statIcon, background: 'linear-gradient(135deg, #f97316, #ef4444)'}}>
                    <Server size={24} color="white" />
                  </div>
                  <h3 style={styles.statLabel}>Server Name</h3>
                </div>
                <p style={{...styles.statValue, fontSize: '1.5rem'}}>{data.server_name}</p>
              </div>

              <div style={styles.statCard}
                onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.target.style.transform = 'scale(1)'}>
                <div style={styles.statHeader}>
                  <div style={{...styles.statIcon, background: 'linear-gradient(135deg, #3b82f6, #2563eb)'}}>
                    <MapPin size={24} color="white" />
                  </div>
                  <h3 style={styles.statLabel}>Current Map</h3>
                </div>
                <p style={styles.statValue}>{data.map}</p>
              </div>

              <div style={styles.statCard}
                onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.target.style.transform = 'scale(1)'}>
                <div style={styles.statHeader}>
                  <div style={{...styles.statIcon, background: 'linear-gradient(135deg, #22c55e, #16a34a)'}}>
                    <Users size={24} color="white" />
                  </div>
                  <h3 style={styles.statLabel}>Players Online</h3>
                </div>
                <p style={styles.statValue}>
                  {data.player_count}<span style={{color: darkTheme ? '#64748b' : '#94a3b8'}}>/</span>{data.max_players}
                </p>
              </div>
            </div>

            <div style={styles.playersCard}>
              <div style={styles.playersHeader}>
                <h2 style={styles.playersTitle}>
                  <Users size={32} color="#f97316" />
                  <span style={styles.titleGradient}>Active Players</span>
                  <span style={{fontSize: '1rem', color: darkTheme ? '#94a3b8' : '#64748b', marginLeft: 'auto'}}>
                    Sorted by Score
                  </span>
                </h2>
              </div>

              <div style={styles.playersContent}>
                {data.players.length === 0 ? (
                  <div style={styles.emptyState}>
                    <div style={styles.emptyIcon}>
                      <User size={64} color={darkTheme ? "#475569" : "#cbd5e1"} />
                    </div>
                    <p style={{color: darkTheme ? '#94a3b8' : '#64748b', fontSize: '1.25rem', fontWeight: '500'}}>No players currently online</p>
                    <p style={{color: darkTheme ? '#64748b' : '#94a3b8', fontSize: '0.875rem', marginTop: '0.5rem'}}>Waiting for players to join...</p>
                  </div>
                ) : (
                  <>
                    <div style={styles.tableHeader}>
                      <div>Rank</div>
                      <div>Player</div>
                      <div>Country</div>
                      <div>Steam State</div>
                      <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center'}}>
                        <Award size={14} />
                        Score
                      </div>
                      <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center'}}>
                        <Clock size={14} />
                        Time
                      </div>
                      <div>Steam ID</div>
                    </div>
                    <div style={styles.playersList}>
                      {data.players.map((p) => (
                        <div key={p.id} style={styles.playerRow}
                          onMouseOver={(e) => {
                            e.target.style.background = darkTheme ? 'rgba(30, 41, 59, 0.6)' : 'rgba(248, 250, 252, 0.8)';
                            e.target.style.borderColor = 'rgba(249, 115, 22, 0.5)';
                            e.target.style.boxShadow = '0 10px 25px -5px rgba(249, 115, 22, 0.1)';
                          }}
                          onMouseOut={(e) => {
                            e.target.style.background = darkTheme ? 'rgba(30, 41, 59, 0.3)' : 'rgba(248, 250, 252, 0.5)';
                            e.target.style.borderColor = darkTheme ? 'rgba(71, 85, 105, 0.3)' : 'rgba(203, 213, 225, 0.5)';
                            e.target.style.boxShadow = 'none';
                          }}>
                          
                          {/* Rank */}
                          <div style={styles.rankBadge}>
                            {p.id}
                          </div>

                          {/* Player Info */}
                          <div style={styles.playerInfo}>
                            <div style={styles.avatar}>
                              {p.name.charAt(0).toUpperCase()}
                              <div style={styles.onlineIndicator}></div>
                            </div>
                            <div style={styles.playerDetails}>
                              <div style={styles.playerName}>{p.name}</div>
                              <div style={styles.playerId}>ID: #{p.id}</div>
                            </div>
                          </div>

                          <div style={{textAlign: 'center'}}>
                            {p.country && p.country !== 'N/A' && p.country !== 'Unknown' ? (
                              <span style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                padding: '0.5rem 0.75rem',
                                background: darkTheme ? 'rgba(34, 197, 94, 0.1)' : 'rgba(34, 197, 94, 0.05)',
                                borderRadius: '0.5rem',
                                border: '1px solid rgba(34, 197, 94, 0.3)',
                                fontSize: '0.875rem',
                                fontWeight: '700',
                                color: '#22c55e'
                              }}>
                                {getCountryFlag(p.country)} {p.country}
                              </span>
                            ) : (
                              <span style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                padding: '0.5rem 0.75rem',
                                background: darkTheme ? 'rgba(100, 116, 139, 0.2)' : 'rgba(148, 163, 184, 0.2)',
                                borderRadius: '0.5rem',
                                border: darkTheme ? '1px solid rgba(100, 116, 139, 0.5)' : '1px solid rgba(148, 163, 184, 0.5)',
                                fontSize: '0.875rem',
                                fontWeight: '700',
                                color: darkTheme ? '#94a3b8' : '#64748b'
                              }}>
                                🌐 Unknown
                              </span>
                            )}
                          </div>

                          {/* Steam State */}
                          <div>
                            {p.player_type === "Bot" ? (
                              <span style={{...styles.noSteamBadge, background: 'rgba(168, 85, 247, 0.2)', borderColor: 'rgba(168, 85, 247, 0.5)', color: '#c084fc'}}>
                                🤖 Bot
                              </span>
                            ) : p.player_type === "SourceTV" ? (
                              <span style={{...styles.noSteamBadge, background: 'rgba(234, 179, 8, 0.2)', borderColor: 'rgba(234, 179, 8, 0.5)', color: '#fbbf24'}}>
                                📺 SourceTV
                              </span>
                            ) : p.steamid && p.steamid.startsWith('STEAM_') ? (
                              p.steam_profile ? (
                                <a
                                  href={p.steam_profile}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    padding: '0.5rem 1rem',
                                    background: 'linear-gradient(90deg, #3b82f6, #2563eb)',
                                    borderRadius: '0.5rem',
                                    border: 'none',
                                    color: 'white',
                                    fontSize: '0.875rem',
                                    fontWeight: '700',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s',
                                    boxShadow: '0 4px 12px -2px rgba(59, 130, 246, 0.5)',
                                    textDecoration: 'none',
                                    width: '100%',
                                    justifyContent: 'center'
                                  }}
                                  onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                                  onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                                >
                                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2a10 10 0 0 0-10 10 10 10 0 0 0 10 10 10 10 0 0 0 10-10A10 10 0 0 0 12 2m0 2a8 8 0 0 1 8 8 8 8 0 0 1-8 8 8 8 0 0 1-8-8 8 8 0 0 1 8-8m-1.5 3v1.5h3V7zm-3 3v1.5h7.5V10zm0 3v1.5h7.5V13z"/>
                                  </svg>
                                  Steam Profile
                                </a>
                              ) : (
                                <span style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '0.5rem',
                                  padding: '0.5rem 1rem',
                                  background: 'rgba(34, 197, 94, 0.1)',
                                  borderRadius: '0.5rem',
                                  border: '1px solid rgba(34, 197, 94, 0.5)',
                                  fontSize: '0.875rem',
                                  fontWeight: '700',
                                  color: '#22c55e',
                                  width: '100%',
                                  justifyContent: 'center'
                                }}>
                                  ✅ Steam
                                </span>
                              )
                            ) : (
                              <span style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                padding: '0.5rem 1rem',
                                background: 'rgba(239, 68, 68, 0.1)',
                                borderRadius: '0.5rem',
                                border: '1px solid rgba(239, 68, 68, 0.5)',
                                fontSize: '0.875rem',
                                fontWeight: '700',
                                color: '#ef4444',
                                width: '100%',
                                justifyContent: 'center'
                              }}>
                                ❌ No Steam
                              </span>
                            )}
                          </div>

                          {/* Score */}
                          <div style={styles.scoreBadge}>
                            <span style={styles.scoreValue}>{p.score}</span>
                          </div>

                          {/* Time */}
                          <div style={styles.timeBadge}>
                            <span style={styles.timeValue}>{p.time}</span>
                          </div>

                          {/* Steam ID - Moved to end */}
                          <div style={styles.steamId}>
                            {p.steamid || 'N/A'}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        .spinning {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}