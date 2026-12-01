/**
 * React 18 Application Root - Mahdi Hemdane Portfolio
 * Powers the main portfolio interface and orchestrates micro-frontend mounting
 */
(function() {
  const { useState, useEffect, useRef } = React;
  const DATA = window.PORTFOLIO_DATA;

  // Custom SVG Icon Provider (Guarantees icons render even without external icon fonts)
  function Icon({ name, className = "w-5 h-5", style = {} }) {
    const icons = {
      code: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />',
      cpu: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />',
      terminal: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />',
      layers: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />',
      sparkles: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />',
      globe: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />',
      database: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />',
      layout: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />',
      send: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />',
      "git-merge": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 13a3 3 0 100-6 3 3 0 000 6zM6 17a3 3 0 100-6 3 3 0 000 6zm0-7V6a3 3 0 10-6 0v7a3 3 0 106 0z" />',
      "git-pull-request": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 3v12m0 0a3 3 0 103 3V9a3 3 0 10-3-3m0 0a3 3 0 013 3v6a3 3 0 01-3 3M18 9a3 3 0 100-6 3 3 0 000 6z" />',
      mail: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />',
      phone: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />',
      mapPin: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />',
      download: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />',
      external: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />',
      volume2: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />',
      volumeX: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15zm11.414-4l4 4m0-4l-4 4" />',
      check: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />',
      chevronRight: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />',
      close: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />'
    };

    const pathData = icons[name] || icons.code;

    return React.createElement('svg', {
      className,
      style,
      fill: 'none',
      viewBox: '0 0 24 24',
      stroke: 'currentColor',
      dangerouslySetInnerHTML: { __html: pathData }
    });
  }

  // Main App Component
  function PortfolioApp() {
    const [muted, setMuted] = useState(window.SoundFX ? window.SoundFX.isMuted() : false);
    const [selectedProject, setSelectedProject] = useState(null);
    const [showCvModal, setShowCvModal] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [skillsCategory, setSkillsCategory] = useState('frontend');
    const [experienceCategory, setExperienceCategory] = useState('all');
    const [copiedEmail, setCopiedEmail] = useState(false);

    // Terminal State
    const [terminalInput, setTerminalInput] = useState('');
    const [terminalHistory, setTerminalHistory] = useState([
      { type: 'system', text: "Mahdi Hemdane CLI v2.0.0 [Tunis / Remote]\nType 'help' to inspect available system commands or click quick chips below." }
    ]);

    // Mount 3D Scene and Vue Micro-Frontend on startup
    useEffect(() => {
      if (window.initThreeHero) {
        window.initThreeHero();
      }
      if (window.initVueMicroApp) {
        window.initVueMicroApp();
      }

      // Scroll Spy
      const sections = ['home', 'about', 'experience', 'skills', 'projects', 'vue-simulator', 'education', 'services', 'contact'];
      function handleScroll() {
        const scrollPos = window.scrollY + 200;
        for (let i = sections.length - 1; i >= 0; i--) {
          const el = document.getElementById(sections[i]);
          if (el && el.offsetTop <= scrollPos) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Custom Interactive Cursor
    useEffect(() => {
      const dot = document.querySelector('.cyber-cursor-dot');
      const ring = document.querySelector('.cyber-cursor-ring');
      if (!dot || !ring) return;

      function onMouseMove(e) {
        dot.style.left = `${e.clientX}px`;
        dot.style.top = `${e.clientY}px`;
        ring.style.left = `${e.clientX}px`;
        ring.style.top = `${e.clientY}px`;
      }

      function onMouseDown() {
        ring.style.transform = 'translate(-50%, -50%) scale(0.8)';
      }
      function onMouseUp() {
        ring.style.transform = 'translate(-50%, -50%) scale(1)';
      }

      window.addEventListener('mousemove', onMouseMove, { passive: true });
      window.addEventListener('mousedown', onMouseDown);
      window.addEventListener('mouseup', onMouseUp);

      return () => {
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mousedown', onMouseDown);
        window.removeEventListener('mouseup', onMouseUp);
      };
    }, []);

    function handleToggleSound() {
      if (window.SoundFX) {
        const next = window.SoundFX.toggleMute();
        setMuted(next);
      }
    }

    function playBtnClick() {
      if (window.SoundFX) window.SoundFX.playClick();
    }

    function playHoverSound() {
      if (window.SoundFX) window.SoundFX.playHover();
    }

    function copyEmailToClipboard() {
      playBtnClick();
      navigator.clipboard.writeText(DATA.profile.email);
      setCopiedEmail(true);
      if (window.SoundFX) window.SoundFX.playSuccess();
      setTimeout(() => setCopiedEmail(false), 3000);
    }

    // Terminal Command Handler
    function executeTerminalCommand(cmdText) {
      playBtnClick();
      const cmd = (cmdText || terminalInput).trim();
      if (!cmd) return;

      const newHistory = [...terminalHistory, { type: 'input', text: `$ ${cmd}` }];

      if (cmd.toLowerCase() === 'clear') {
        setTerminalHistory([]);
        setTerminalInput('');
        return;
      }

      const response = DATA.terminalCommands[cmd.toLowerCase()] || 
        `Command not recognized: '${cmd}'. Type 'help' for available commands.`;

      newHistory.push({ type: 'output', text: response });
      setTerminalHistory(newHistory);
      setTerminalInput('');

      if (cmd.toLowerCase() === 'mahdi.devops()') {
        const target = document.getElementById('vue-simulator');
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }
    }

    // Direct PDF Download helper
    const CV_PDF_URL = 'assets/docs/Mahdi_Hemdane_CV.pdf';

    function handleDownloadCv() {
      playBtnClick();
      const link = document.createElement('a');
      link.href = CV_PDF_URL;
      link.download = 'Mahdi_Hemdane_CV.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      if (window.SoundFX) window.SoundFX.playSuccess();
    }

    // Filtered Experiences
    const filteredExperiences = experienceCategory === 'all'
      ? DATA.experiences
      : DATA.experiences.filter(exp => exp.category === experienceCategory);

    return React.createElement('div', { className: 'min-h-screen relative bg-cosmic-glow cyber-grid' },
      // Custom Interactive Cursor
      React.createElement('div', { className: 'cyber-cursor-dot hidden md:block' }),
      React.createElement('div', { className: 'cyber-cursor-ring hidden md:block' }),

      // ================= NAVIGATION BAR =================
      React.createElement('header', { className: 'fixed top-0 left-0 right-0 z-50 glass-nav' },
        React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between' },
          // Logo
          React.createElement('a', {
            href: '#home',
            onClick: playBtnClick,
            onMouseEnter: playHoverSound,
            className: 'flex items-center gap-2 group'
          },
            React.createElement('div', { className: 'w-10 h-10 rounded-xl bg-gradient-to-tr from-[#3867FF] to-[#8B5CF6] flex items-center justify-center font-heading font-black text-white text-lg shadow-lg shadow-[#3867FF]/30 group-hover:scale-105 transition-transform' }, 'MH'),
            React.createElement('div', { className: 'hidden sm:block' },
              React.createElement('div', { className: 'font-heading font-bold text-white tracking-tight flex items-center gap-1.5' },
                'MAHDI HEMDANE',
                React.createElement('span', { className: 'w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse' })
              ),
              React.createElement('div', { className: 'text-[11px] font-mono text-gray-400' }, 'Software Engineer')
            )
          ),

          // Desktop Nav
          React.createElement('nav', { className: 'hidden lg:flex items-center gap-1' },
            [
              { id: 'about', label: 'About' },
              { id: 'experience', label: 'Experience' },
              { id: 'skills', label: 'Skills' },
              { id: 'projects', label: 'Projects' },
              { id: 'vue-simulator', label: 'DevOps Lab', special: true },
              { id: 'education', label: 'Education' },
              { id: 'services', label: 'Services' },
              { id: 'contact', label: 'Contact' }
            ].map(item =>
              React.createElement('a', {
                key: item.id,
                href: `#${item.id}`,
                onClick: playBtnClick,
                onMouseEnter: playHoverSound,
                className: `px-3.5 py-2 rounded-lg text-xs font-medium transition-all duration-200 flex items-center gap-1.5 ${
                  item.special
                    ? 'text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 hover:bg-cyan-500/20'
                    : activeSection === item.id
                    ? 'text-white bg-white/10 shadow-sm'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`
              },
                item.special && React.createElement('span', { className: 'w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping' }),
                item.label
              )
            )
          ),

          // Right CTAs: Sound FX + CV + Mobile Toggle
          React.createElement('div', { className: 'flex items-center gap-3' },
            // Sound FX Button
            React.createElement('button', {
              onClick: handleToggleSound,
              title: muted ? 'Unmute Sound Effects' : 'Mute Sound Effects',
              className: 'p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 transition-colors'
            },
              React.createElement(Icon, { name: muted ? 'volumeX' : 'volume2', className: 'w-4 h-4' })
            ),

            // Download CV Button (Direct PDF Download)
            React.createElement('a', {
              href: CV_PDF_URL,
              download: 'Mahdi_Hemdane_CV.pdf',
              onClick: playBtnClick,
              className: 'hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#3867FF] to-[#8B5CF6] hover:brightness-110 text-white text-xs font-semibold shadow-lg shadow-[#3867FF]/25 transition-all'
            },
              React.createElement(Icon, { name: 'download', className: 'w-3.5 h-3.5' }),
              'Download CV'
            ),

            // Mobile Hamburger
            React.createElement('button', {
              onClick: () => setMobileMenuOpen(!mobileMenuOpen),
              className: 'lg:hidden p-2 rounded-xl bg-white/5 text-gray-300 hover:text-white border border-white/10'
            },
              React.createElement(Icon, { name: mobileMenuOpen ? 'close' : 'layout', className: 'w-5 h-5' })
            )
          )
        ),

        // Mobile Dropdown Drawer
        mobileMenuOpen && React.createElement('div', { className: 'lg:hidden glass-modal border-t border-white/10 px-4 py-6 space-y-3' },
          [
            { id: 'about', label: 'About Me' },
            { id: 'experience', label: 'Experience Timeline' },
            { id: 'skills', label: 'Technical Skills' },
            { id: 'projects', label: 'Projects Gallery' },
            { id: 'vue-simulator', label: 'DevOps Lab (Vue 3 Micro-App)' },
            { id: 'education', label: 'Education & Degrees' },
            { id: 'services', label: 'Engineering Services' },
            { id: 'contact', label: 'Contact Information' }
          ].map(m =>
            React.createElement('a', {
              key: m.id,
              href: `#${m.id}`,
              onClick: () => {
                playBtnClick();
                setMobileMenuOpen(false);
              },
              className: 'block px-4 py-2.5 rounded-xl text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10'
            }, m.label)
          ),
          React.createElement('a', {
            href: CV_PDF_URL,
            download: 'Mahdi_Hemdane_CV.pdf',
            onClick: () => {
              playBtnClick();
              setMobileMenuOpen(false);
            },
            className: 'w-full py-3 rounded-xl bg-gradient-to-r from-[#3867FF] to-[#8B5CF6] text-white text-sm font-semibold flex items-center justify-center gap-2'
          },
            React.createElement(Icon, { name: 'download', className: 'w-4 h-4' }),
            'Download Verified CV (PDF)'
          )
        )
      ),

      // ================= HERO SECTION =================
      React.createElement('section', { id: 'home', className: 'relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden' },
        React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center' },
          // Left Column: Text & CTAs
          React.createElement('div', { className: 'lg:col-span-7 space-y-6 z-10' },
            // Availability Indicator
            React.createElement('div', { className: 'inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-card border border-emerald-500/30' },
              React.createElement('span', { className: 'w-2 h-2 rounded-full bg-emerald-400 animate-ping' }),
              React.createElement('span', { className: 'text-xs font-mono text-emerald-300' }, DATA.profile.status)
            ),

            // Name & Tagline
            React.createElement('div', { className: 'space-y-3' },
              React.createElement('h1', { className: 'text-4xl sm:text-6xl lg:text-7xl font-heading font-black tracking-tight text-white' },
                React.createElement('span', { className: 'text-gradient-electric' }, DATA.profile.name)
              ),
              React.createElement('h2', { className: 'text-lg sm:text-2xl font-semibold text-gray-200' },
                DATA.profile.role
              ),
              React.createElement('p', { className: 'text-base sm:text-lg text-gray-400 max-w-2xl leading-relaxed' },
                DATA.profile.tagline
              )
            ),

            // Action Buttons
            React.createElement('div', { className: 'flex flex-wrap items-center gap-4 pt-2' },
              React.createElement('a', {
                href: '#projects',
                onClick: playBtnClick,
                className: 'btn-glow px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#3867FF] to-[#8B5CF6] text-white font-semibold text-sm shadow-xl shadow-[#3867FF]/30 hover:brightness-110 transition-all flex items-center gap-2'
              },
                'View My Projects',
                React.createElement(Icon, { name: 'chevronRight', className: 'w-4 h-4' })
              ),
              React.createElement('a', {
                href: CV_PDF_URL,
                download: 'Mahdi_Hemdane_CV.pdf',
                onClick: playBtnClick,
                className: 'px-6 py-3.5 rounded-xl glass-card text-white hover:text-cyan-300 font-semibold text-sm border border-white/10 hover:border-cyan-400/50 transition-all flex items-center gap-2'
              },
                React.createElement(Icon, { name: 'download', className: 'w-4 h-4' }),
                'Download CV'
              ),
              React.createElement('button', {
                onClick: () => {
                  playBtnClick();
                  setShowCvModal(true);
                },
                className: 'px-5 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white font-medium text-sm border border-white/10 transition-all'
              },
                'Preview CV'
              ),
              React.createElement('a', {
                href: '#contact',
                onClick: playBtnClick,
                className: 'px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white font-medium text-sm transition-all'
              },
                'Contact Me'
              )
            ),

            // Quick Stats HUD Strip
            React.createElement('div', { className: 'grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/10' },
              DATA.profile.stats.map((s, idx) =>
                React.createElement('div', { key: idx, className: 'glass-card p-3 rounded-xl border border-white/5' },
                  React.createElement('div', { className: 'text-lg sm:text-xl font-heading font-black text-cyan-400' }, s.value),
                  React.createElement('div', { className: 'text-[11px] font-mono text-gray-400 mt-0.5' }, s.label)
                )
              )
            )
          ),

          // Right Column: Three.js 3D Cybernetic Scene Container
          React.createElement('div', { className: 'lg:col-span-5 relative w-full h-[380px] sm:h-[480px] lg:h-[540px] flex items-center justify-center' },
            React.createElement('div', {
              id: 'three-hero-container',
              className: 'w-full h-full relative cursor-grab active:cursor-grabbing'
            }),
            React.createElement('div', { className: 'absolute bottom-2 right-2 text-[10px] font-mono text-gray-500 bg-black/40 px-2 py-1 rounded border border-white/5 pointer-events-none' },
              'Interactive 3D WebGL • Three.js Parallax'
            )
          )
        )
      ),

      React.createElement('div', { className: 'section-divider max-w-7xl mx-auto' }),

      // ================= ABOUT ME & 6 PILLARS =================
      React.createElement('section', { id: 'about', className: 'py-20 md:py-28' },
        React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16' },
          // Header
          React.createElement('div', { className: 'text-center max-w-3xl mx-auto space-y-4' },
            React.createElement('div', { className: 'inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/30' },
              'ENGINEERING PROFILE'
            ),
            React.createElement('h2', { className: 'text-3xl sm:text-4xl font-heading font-bold text-white' },
              'About Mahdi Hemdane'
            ),
            React.createElement('p', { className: 'text-gray-300 text-sm sm:text-base leading-relaxed' },
              DATA.profile.bio
            )
          ),

          // 6 Pillars Grid
          React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' },
            DATA.pillars.map(pillar =>
              React.createElement('div', {
                key: pillar.id,
                className: 'glass-card p-6 rounded-2xl border border-white/10 hover:border-[#3867FF]/50 relative overflow-hidden group'
              },
                React.createElement('div', {
                  className: 'w-12 h-12 rounded-xl flex items-center justify-center mb-5 text-white shadow-lg transition-transform group-hover:scale-110',
                  style: { background: `linear-gradient(135deg, ${pillar.accent}, #8B5CF6)` }
                },
                  React.createElement(Icon, { name: pillar.icon, className: 'w-6 h-6' })
                ),
                React.createElement('h3', { className: 'text-lg font-heading font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors' },
                  pillar.title
                ),
                React.createElement('p', { className: 'text-sm text-gray-400 leading-relaxed mb-4' },
                  pillar.description
                ),
                React.createElement('div', { className: 'flex flex-wrap gap-1.5' },
                  pillar.tags.map(tag =>
                    React.createElement('span', {
                      key: tag,
                      className: 'text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-gray-300 border border-white/5'
                    }, tag)
                  )
                )
              )
            )
          ),

          // Interactive Terminal Bio
          React.createElement('div', { className: 'glass-card rounded-2xl border border-white/10 p-6 md:p-8 space-y-4' },
            React.createElement('div', { className: 'flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10' },
              React.createElement('div', { className: 'flex items-center gap-2' },
                React.createElement('span', { className: 'w-3 h-3 rounded-full bg-red-500' }),
                React.createElement('span', { className: 'w-3 h-3 rounded-full bg-yellow-500' }),
                React.createElement('span', { className: 'w-3 h-3 rounded-full bg-emerald-500' }),
                React.createElement('span', { className: 'ml-2 text-xs font-mono text-gray-300' }, 'mahdi@dev-workstation:~')
              ),
              React.createElement('span', { className: 'text-xs font-mono text-cyan-400' }, 'Interactive Developer Shell')
            ),

            // Quick Chips
            React.createElement('div', { className: 'flex flex-wrap gap-2 text-xs font-mono' },
              ['help', 'mahdi.skills()', 'mahdi.experience()', 'mahdi.projects()', 'mahdi.education()', 'mahdi.contact()', 'mahdi.devops()', 'clear'].map(cmd =>
                React.createElement('button', {
                  key: cmd,
                  onClick: () => executeTerminalCommand(cmd),
                  className: 'px-2.5 py-1 rounded bg-white/5 hover:bg-white/15 text-gray-300 hover:text-cyan-300 border border-white/10 transition-colors'
                }, cmd)
              )
            ),

            // Terminal Output Scroll Window
            React.createElement('div', { className: 'bg-[#05070D] rounded-xl p-4 font-mono text-xs max-h-56 overflow-y-auto cyber-scrollbar space-y-2' },
              terminalHistory.map((item, idx) =>
                React.createElement('div', {
                  key: idx,
                  className: item.type === 'input'
                    ? 'text-cyan-400 font-bold'
                    : item.type === 'system'
                    ? 'text-purple-400'
                    : 'text-gray-300 whitespace-pre-wrap leading-relaxed'
                }, item.text)
              )
            ),

            // Terminal Prompt Input
            React.createElement('form', {
              onSubmit: (e) => {
                e.preventDefault();
                executeTerminalCommand();
              },
              className: 'flex items-center gap-2 pt-2'
            },
              React.createElement('span', { className: 'text-cyan-400 font-mono text-sm' }, '$'),
              React.createElement('input', {
                type: 'text',
                value: terminalInput,
                onChange: (e) => setTerminalInput(e.target.value),
                placeholder: "Type a command (e.g. 'help', 'mahdi.skills()') and press Enter...",
                className: 'flex-1 bg-transparent text-white font-mono text-xs focus:outline-none border-b border-white/10 focus:border-cyan-400 py-1'
              }),
              React.createElement('button', {
                type: 'submit',
                className: 'px-3 py-1 rounded bg-white/10 hover:bg-white/20 text-white font-mono text-xs'
              }, 'Execute')
            )
          )
        )
      ),

      React.createElement('div', { className: 'section-divider max-w-7xl mx-auto' }),

      // ================= EXPERIENCE TIMELINE =================
      React.createElement('section', { id: 'experience', className: 'py-20 md:py-28' },
        React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12' },
          // Header
          React.createElement('div', { className: 'flex flex-col md:flex-row md:items-end justify-between gap-6' },
            React.createElement('div', null,
              React.createElement('div', { className: 'inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-purple-400 bg-purple-500/10 border border-purple-500/30 mb-3' },
                'CAREER TRAJECTORY'
              ),
              React.createElement('h2', { className: 'text-3xl sm:text-4xl font-heading font-bold text-white' },
                'Professional Experience'
              ),
              React.createElement('p', { className: 'text-gray-400 text-sm mt-2 max-w-2xl' },
                'Demonstrated achievements in full stack engineering, containerized DevOps architectures, and enterprise business solutions.'
              )
            ),

            // Filter Tabs
            React.createElement('div', { className: 'flex flex-wrap gap-2' },
              [
                { id: 'all', label: 'All Roles' },
                { id: 'devops', label: 'DevSecOps & Microservices' },
                { id: 'academic', label: 'Academic MedInsight' },
                { id: 'frontend', label: 'Frontend / AI' },
                { id: 'freelance', label: 'Freelance' },
                { id: 'erp', label: 'Odoo ERP' }
              ].map(f =>
                React.createElement('button', {
                  key: f.id,
                  onClick: () => {
                    playBtnClick();
                    setExperienceCategory(f.id);
                  },
                  className: `px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    experienceCategory === f.id
                      ? 'bg-[#3867FF] text-white shadow-lg shadow-[#3867FF]/30'
                      : 'bg-white/5 text-gray-400 hover:text-white'
                  }`
                }, f.label)
              )
            )
          ),

          // Timeline Cards
          React.createElement('div', { className: 'space-y-6' },
            filteredExperiences.map(exp =>
              React.createElement('div', {
                key: exp.id,
                className: 'glass-card p-6 md:p-8 rounded-2xl border border-white/10 hover:border-[#8B5CF6]/50 transition-all'
              },
                React.createElement('div', { className: 'flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4 pb-3 border-b border-white/5' },
                  React.createElement('div', null,
                    React.createElement('h3', { className: 'text-xl font-heading font-bold text-white' }, exp.role),
                    React.createElement('div', { className: 'flex items-center gap-2 text-sm text-cyan-400 mt-0.5 font-medium' },
                      React.createElement('span', null, exp.company),
                      React.createElement('span', { className: 'text-gray-600' }, '•'),
                      React.createElement('span', { className: 'text-gray-400 text-xs font-mono' }, exp.location)
                    )
                  ),
                  React.createElement('span', { className: 'inline-flex items-center px-3 py-1 rounded-full text-xs font-mono text-purple-300 bg-purple-500/10 border border-purple-500/30' },
                    exp.period
                  )
                ),

                React.createElement('ul', { className: 'space-y-2 mb-5' },
                  exp.highlights.map((h, i) =>
                    React.createElement('li', { key: i, className: 'flex items-start gap-2.5 text-sm text-gray-300 leading-relaxed' },
                      React.createElement('span', { className: 'text-cyan-400 mt-1 select-none' }, '▹'),
                      React.createElement('span', null, h)
                    )
                  )
                ),

                React.createElement('div', { className: 'flex flex-wrap items-center gap-1.5 pt-3 border-t border-white/5' },
                  exp.technologies.map(tech =>
                    React.createElement('span', {
                      key: tech,
                      className: 'text-xs font-mono px-2.5 py-1 rounded-md bg-white/5 text-gray-300 border border-white/5'
                    }, tech)
                  )
                )
              )
            )
          )
        )
      ),

      React.createElement('div', { className: 'section-divider max-w-7xl mx-auto' }),

      // ================= TECHNICAL SKILLS =================
      React.createElement('section', { id: 'skills', className: 'py-20 md:py-28' },
        React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12' },
          React.createElement('div', { className: 'text-center max-w-3xl mx-auto space-y-4' },
            React.createElement('div', { className: 'inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/30' },
              'STACK & PROFICIENCIES'
            ),
            React.createElement('h2', { className: 'text-3xl sm:text-4xl font-heading font-bold text-white' },
              'Technical Skills & Architecture'
            ),
            React.createElement('p', { className: 'text-gray-400 text-sm' },
              'Comprehensive hands-on proficiency across modern engineering tiers without fabricated percentages.'
            )
          ),

          // Category Selectors
          React.createElement('div', { className: 'flex flex-wrap justify-center gap-2' },
            [
              { id: 'frontend', label: 'Frontend' },
              { id: 'backend', label: 'Backend & APIs' },
              { id: 'devops', label: 'DevOps & Cloud' },
              { id: 'databases', label: 'Databases & Streams' },
              { id: 'erp_cms', label: 'ERP & CMS' },
              { id: 'tools', label: 'Tools & Architecture' }
            ].map(tab =>
              React.createElement('button', {
                key: tab.id,
                onClick: () => {
                  playBtnClick();
                  setSkillsCategory(tab.id);
                },
                className: `px-4 py-2 rounded-xl text-xs font-semibold font-mono transition-all duration-200 ${
                  skillsCategory === tab.id
                    ? 'bg-gradient-to-r from-[#3867FF] to-[#8B5CF6] text-white shadow-lg shadow-[#3867FF]/25'
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                }`
              }, tab.label)
            )
          ),

          // Skill Cards Grid
          React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4' },
            DATA.skills[skillsCategory].map((skill, idx) =>
              React.createElement('div', {
                key: idx,
                className: 'glass-card p-5 rounded-xl border border-white/10 hover:border-cyan-400/50 flex flex-col justify-between group'
              },
                React.createElement('div', { className: 'flex items-center justify-between mb-2' },
                  React.createElement('h3', { className: 'font-heading font-bold text-white text-base group-hover:text-cyan-300 transition-colors' },
                    skill.name
                  ),
                  React.createElement('span', { className: 'text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-cyan-400 border border-white/5' },
                    skill.level
                  )
                ),
                React.createElement('p', { className: 'text-xs text-gray-400 leading-relaxed mt-2' },
                  skill.desc
                )
              )
            )
          )
        )
      ),

      React.createElement('div', { className: 'section-divider max-w-7xl mx-auto' }),

      // ================= FEATURED PROJECTS =================
      React.createElement('section', { id: 'projects', className: 'py-20 md:py-28' },
        React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12' },
          React.createElement('div', { className: 'flex flex-col md:flex-row md:items-end justify-between gap-6' },
            React.createElement('div', null,
              React.createElement('div', { className: 'inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 mb-3' },
                'ENGINEERED PLATFORMS'
              ),
              React.createElement('h2', { className: 'text-3xl sm:text-4xl font-heading font-bold text-white' },
                'Featured Projects'
              ),
              React.createElement('p', { className: 'text-gray-400 text-sm mt-2 max-w-2xl' },
                'Real-world software engineering solutions with full microservices, DevSecOps pipelines, and enterprise integrations.'
              )
            )
          ),

          // Projects Grid
          React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-8' },
            DATA.projects.map(proj =>
              React.createElement('div', {
                key: proj.id,
                className: 'glass-card p-6 md:p-8 rounded-2xl border border-white/10 hover:border-[#3867FF]/60 flex flex-col justify-between group'
              },
                React.createElement('div', { className: 'space-y-4' },
                  React.createElement('div', { className: 'flex items-center justify-between' },
                    React.createElement('span', { className: 'text-xs font-mono px-2.5 py-1 rounded bg-white/5 text-cyan-400 border border-white/5' },
                      proj.category
                    ),
                    React.createElement('span', { className: 'text-xs font-mono text-purple-300' },
                      proj.badge
                    )
                  ),
                  React.createElement('h3', { className: 'text-xl font-heading font-bold text-white group-hover:text-cyan-300 transition-colors' },
                    proj.title
                  ),
                  React.createElement('p', { className: 'text-sm text-gray-300 leading-relaxed' },
                    proj.description
                  ),
                  React.createElement('div', { className: 'flex flex-wrap gap-1.5' },
                    proj.technologies.slice(0, 6).map(tech =>
                      React.createElement('span', {
                        key: tech,
                        className: 'text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-gray-300 border border-white/5'
                      }, tech)
                    )
                  )
                ),

                React.createElement('div', { className: 'mt-6 pt-5 border-t border-white/10 flex items-center justify-between' },
                  React.createElement('button', {
                    onClick: () => {
                      playBtnClick();
                      setSelectedProject(proj);
                    },
                    className: 'text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5'
                  },
                    'View Architecture & Deep Dive',
                    React.createElement(Icon, { name: 'chevronRight', className: 'w-3.5 h-3.5' })
                  ),
                  proj.demo && React.createElement('a', {
                    href: proj.demo,
                    target: '_blank',
                    rel: 'noreferrer',
                    className: 'text-xs font-mono text-gray-400 hover:text-white flex items-center gap-1'
                  },
                    'Live Demo',
                    React.createElement(Icon, { name: 'external', className: 'w-3 h-3' })
                  )
                )
              )
            )
          )
        )
      ),

      React.createElement('div', { className: 'section-divider max-w-7xl mx-auto' }),

      // ================= VUE 3 MICRO-FRONTEND SIMULATOR =================
      React.createElement('section', { id: 'vue-simulator', className: 'py-20 md:py-28' },
        React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8' },
          React.createElement('div', { className: 'text-center max-w-3xl mx-auto space-y-3' },
            React.createElement('div', { className: 'inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30' },
              'MICRO-FRONTEND ARCHITECTURE'
            ),
            React.createElement('h2', { className: 'text-3xl sm:text-4xl font-heading font-bold text-white' },
              'Interactive DevOps Simulator (Vue 3 Micro-App)'
            ),
            React.createElement('p', { className: 'text-gray-300 text-sm' },
              'An isolated Vue 3 application integrated via a clean micro-frontend boundary. Trigger live automated CI/CD stages and inspect cluster node telemetry.'
            )
          ),

          // Mounting Root for the Vue 3 Micro-App
          React.createElement('div', { id: 'vue-devops-simulator-root' })
        )
      ),

      React.createElement('div', { className: 'section-divider max-w-7xl mx-auto' }),

      // ================= EDUCATION & CERTIFICATIONS =================
      React.createElement('section', { id: 'education', className: 'py-20 md:py-28' },
        React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12' },
          React.createElement('div', { className: 'text-center max-w-3xl mx-auto space-y-3' },
            React.createElement('div', { className: 'inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-purple-400 bg-purple-500/10 border border-purple-500/30' },
              'ACADEMIC FOUNDATION'
            ),
            React.createElement('h2', { className: 'text-3xl sm:text-4xl font-heading font-bold text-white' },
              'Education & Degrees'
            )
          ),

          React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-3 gap-6' },
            DATA.education.map((edu, idx) =>
              React.createElement('div', {
                key: idx,
                className: 'glass-card p-6 rounded-2xl border border-white/10 space-y-3'
              },
                React.createElement('span', { className: 'text-xs font-mono text-cyan-400 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20' },
                  edu.period
                ),
                React.createElement('h3', { className: 'text-lg font-heading font-bold text-white leading-snug' },
                  edu.degree
                ),
                React.createElement('div', { className: 'text-sm text-purple-300 font-medium' },
                  edu.institution
                ),
                React.createElement('p', { className: 'text-xs text-gray-400 leading-relaxed' },
                  edu.details
                )
              )
            )
          ),

          // Languages & Interests Strip
          React.createElement('div', { className: 'grid grid-cols-1 sm:grid-cols-2 gap-6' },
            // Languages
            React.createElement('div', { className: 'glass-card p-6 rounded-xl border border-white/10' },
              React.createElement('h4', { className: 'font-heading font-bold text-white text-sm mb-4 flex items-center gap-2' },
                React.createElement(Icon, { name: 'globe', className: 'w-4 h-4 text-cyan-400' }),
                'Languages'
              ),
              React.createElement('div', { className: 'grid grid-cols-3 gap-3 text-center' },
                DATA.profile.languages.map((l, i) =>
                  React.createElement('div', { key: i, className: 'p-3 rounded-lg bg-white/5 border border-white/5' },
                    React.createElement('div', { className: 'font-bold text-white text-sm' }, l.language),
                    React.createElement('div', { className: 'text-xs font-mono text-cyan-400 mt-0.5' }, l.level)
                  )
                )
              )
            ),

            // Interests
            React.createElement('div', { className: 'glass-card p-6 rounded-xl border border-white/10' },
              React.createElement('h4', { className: 'font-heading font-bold text-white text-sm mb-4 flex items-center gap-2' },
                React.createElement(Icon, { name: 'sparkles', className: 'w-4 h-4 text-purple-400' }),
                'Interests & Passions'
              ),
              React.createElement('div', { className: 'flex flex-wrap gap-2' },
                DATA.profile.interests.map((int, i) =>
                  React.createElement('span', {
                    key: i,
                    className: 'px-3 py-1.5 rounded-lg bg-white/5 text-xs text-gray-300 border border-white/5 font-medium'
                  }, int)
                )
              )
            )
          )
        )
      ),

      React.createElement('div', { className: 'section-divider max-w-7xl mx-auto' }),

      // ================= SERVICES =================
      React.createElement('section', { id: 'services', className: 'py-20 md:py-28' },
        React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12' },
          React.createElement('div', { className: 'text-center max-w-3xl mx-auto space-y-3' },
            React.createElement('div', { className: 'inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/30' },
              'SOLUTIONS & CONSULTING'
            ),
            React.createElement('h2', { className: 'text-3xl sm:text-4xl font-heading font-bold text-white' },
              'Engineering Services'
            ),
            React.createElement('p', { className: 'text-gray-400 text-sm' },
              'High-impact software engineering services for companies, startups, and international teams.'
            )
          ),

          React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' },
            DATA.services.map(srv =>
              React.createElement('div', {
                key: srv.id,
                className: 'glass-card p-6 rounded-2xl border border-white/10 hover:border-[#3867FF]/50 flex flex-col justify-between'
              },
                React.createElement('div', null,
                  React.createElement('div', {
                    className: 'w-10 h-10 rounded-lg flex items-center justify-center text-white mb-4',
                    style: { background: `linear-gradient(135deg, ${srv.accent}, #8B5CF6)` }
                  },
                    React.createElement(Icon, { name: srv.icon, className: 'w-5 h-5' })
                  ),
                  React.createElement('h3', { className: 'text-lg font-heading font-bold text-white mb-2' },
                    srv.title
                  ),
                  React.createElement('p', { className: 'text-xs text-gray-400 leading-relaxed mb-4' },
                    srv.description
                  )
                ),
                React.createElement('div', { className: 'pt-4 border-t border-white/10 space-y-1.5' },
                  srv.deliverables.map((d, i) =>
                    React.createElement('div', { key: i, className: 'flex items-center gap-2 text-xs text-gray-300' },
                      React.createElement('span', { className: 'text-emerald-400 select-none' }, '✓'),
                      React.createElement('span', null, d)
                    )
                  )
                )
              )
            )
          )
        )
      ),

      React.createElement('div', { className: 'section-divider max-w-7xl mx-auto' }),

      // ================= CONTACT SECTION =================
      React.createElement('section', { id: 'contact', className: 'py-20 md:py-28' },
        React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
          React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-12 gap-12' },
            // Left Contact Info
            React.createElement('div', { className: 'lg:col-span-5 space-y-6' },
              React.createElement('div', { className: 'inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/30' },
                'GET IN TOUCH'
              ),
              React.createElement('h2', { className: 'text-3xl sm:text-4xl font-heading font-bold text-white' },
                "Let's Build Scalable Solutions Together"
              ),
              React.createElement('p', { className: 'text-gray-300 text-sm leading-relaxed' },
                'Open for Software Engineer, Full Stack Developer, and DevSecOps positions, as well as high-impact freelance consulting projects.'
              ),

              // Verified Direct Info Cards
              React.createElement('div', { className: 'space-y-3 pt-2' },
                // Email Card with Copy
                React.createElement('div', { className: 'glass-card p-4 rounded-xl border border-white/10 flex items-center justify-between' },
                  React.createElement('div', { className: 'flex items-center gap-3' },
                    React.createElement('div', { className: 'w-10 h-10 rounded-lg bg-[#3867FF]/20 text-[#3867FF] flex items-center justify-center' },
                      React.createElement(Icon, { name: 'mail', className: 'w-5 h-5' })
                    ),
                    React.createElement('div', null,
                      React.createElement('span', { className: 'text-[10px] font-mono text-gray-400 block' }, 'EMAIL ADDRESS'),
                      React.createElement('a', {
                        href: `mailto:${DATA.profile.email}`,
                        className: 'text-sm font-semibold text-white hover:text-cyan-300 transition-colors'
                      }, DATA.profile.email)
                    )
                  ),
                  React.createElement('button', {
                    onClick: copyEmailToClipboard,
                    className: 'px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-mono text-cyan-300 border border-white/10'
                  }, copiedEmail ? 'Copied! ✓' : 'Copy')
                ),

                // Phone Card
                React.createElement('div', { className: 'glass-card p-4 rounded-xl border border-white/10 flex items-center gap-3' },
                  React.createElement('div', { className: 'w-10 h-10 rounded-lg bg-[#8B5CF6]/20 text-[#8B5CF6] flex items-center justify-center' },
                    React.createElement(Icon, { name: 'phone', className: 'w-5 h-5' })
                  ),
                  React.createElement('div', null,
                    React.createElement('span', { className: 'text-[10px] font-mono text-gray-400 block' }, 'DIRECT PHONE'),
                    React.createElement('a', {
                      href: `tel:${DATA.profile.phone.replace(/\\s/g, '')}`,
                      className: 'text-sm font-semibold text-white hover:text-cyan-300'
                    }, DATA.profile.phone)
                  )
                ),

                // Location Card
                React.createElement('div', { className: 'glass-card p-4 rounded-xl border border-white/10 flex items-center gap-3' },
                  React.createElement('div', { className: 'w-10 h-10 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center' },
                    React.createElement(Icon, { name: 'mapPin', className: 'w-5 h-5' })
                  ),
                  React.createElement('div', null,
                    React.createElement('span', { className: 'text-[10px] font-mono text-gray-400 block' }, 'LOCATION'),
                    React.createElement('span', { className: 'text-sm font-semibold text-white' }, DATA.profile.location)
                  )
                ),

                // LinkedIn Card
                React.createElement('a', {
                  href: DATA.profile.linkedin,
                  target: '_blank',
                  rel: 'noreferrer',
                  className: 'glass-card p-4 rounded-xl border border-white/10 hover:border-[#3867FF] flex items-center justify-between group transition-colors'
                },
                  React.createElement('div', { className: 'flex items-center gap-3' },
                    React.createElement('div', { className: 'w-10 h-10 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center font-bold text-sm' }, 'in'),
                    React.createElement('div', null,
                      React.createElement('span', { className: 'text-[10px] font-mono text-gray-400 block' }, 'LINKEDIN PROFILE'),
                      React.createElement('span', { className: 'text-sm font-semibold text-white group-hover:text-cyan-300' }, 'mahdi-hemdane1')
                    )
                  ),
                  React.createElement(Icon, { name: 'external', className: 'w-4 h-4 text-gray-400 group-hover:text-white' })
                )
              )
            ),

            // Right Contact Form
            React.createElement('div', { className: 'lg:col-span-7' },
              React.createElement('div', { className: 'glass-card p-6 md:p-8 rounded-2xl border border-white/10' },
                React.createElement('h3', { className: 'text-xl font-heading font-bold text-white mb-2' },
                  'Send a Direct Message'
                ),
                React.createElement('p', { className: 'text-xs text-gray-400 mb-6' },
                  'Fill out the form below to initiate discussion. Every inquiry receives a prompt response.'
                ),

                React.createElement('form', {
                  onSubmit: (e) => {
                    e.preventDefault();
                    playBtnClick();
                    if (window.SoundFX) window.SoundFX.playSuccess();
                    alert(`Thank you for reaching out! A direct message draft has been prepared to mahdihmd11@gmail.com.`);
                    window.location.href = `mailto:${DATA.profile.email}?subject=Portfolio Inquiry from Recruiter / Client&body=Hello Mahdi,%0D%0A%0D%0AI reviewed your portfolio and would like to discuss an opportunity.%0D%0A%0D%0ABest regards`;
                  },
                  className: 'space-y-4'
                },
                  React.createElement('div', { className: 'grid grid-cols-1 sm:grid-cols-2 gap-4' },
                    React.createElement('div', null,
                      React.createElement('label', { className: 'block text-xs font-mono text-gray-300 mb-1' }, 'YOUR NAME *'),
                      React.createElement('input', {
                        type: 'text',
                        required: true,
                        placeholder: 'Jane Doe',
                        className: 'w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-cyan-400'
                      })
                    ),
                    React.createElement('div', null,
                      React.createElement('label', { className: 'block text-xs font-mono text-gray-300 mb-1' }, 'EMAIL ADDRESS *'),
                      React.createElement('input', {
                        type: 'email',
                        required: true,
                        placeholder: 'jane@company.com',
                        className: 'w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-cyan-400'
                      })
                    )
                  ),

                  React.createElement('div', null,
                    React.createElement('label', { className: 'block text-xs font-mono text-gray-300 mb-1' }, 'PROJECT / ROLE TYPE'),
                    React.createElement('select', {
                      className: 'w-full px-4 py-2.5 rounded-xl bg-[#0d1222] border border-white/10 text-white text-sm focus:outline-none focus:border-cyan-400'
                    },
                      React.createElement('option', { value: 'fulltime' }, 'Full-time Software Engineering Position'),
                      React.createElement('option', { value: 'devops' }, 'DevSecOps & CI/CD Infrastructure Project'),
                      React.createElement('option', { value: 'erp' }, 'Odoo ERP Customization / E-Invoicing'),
                      React.createElement('option', { value: 'freelance' }, 'Freelance Full Stack Development'),
                      React.createElement('option', { value: 'other' }, 'Other Collaboration / Inquiry')
                    )
                  ),

                  React.createElement('div', null,
                    React.createElement('label', { className: 'block text-xs font-mono text-gray-300 mb-1' }, 'MESSAGE *'),
                    React.createElement('textarea', {
                      required: true,
                      rows: 4,
                      placeholder: 'Describe your project requirements or the engineering role details...',
                      className: 'w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-cyan-400 resize-none'
                    })
                  ),

                  React.createElement('button', {
                    type: 'submit',
                    className: 'btn-glow w-full py-3.5 rounded-xl bg-gradient-to-r from-[#3867FF] via-[#00F0FF] to-[#8B5CF6] text-white font-semibold text-sm shadow-xl shadow-[#3867FF]/25 hover:brightness-110 transition-all flex items-center justify-center gap-2'
                  },
                    React.createElement(Icon, { name: 'send', className: 'w-4 h-4' }),
                    'Send Message to Mahdi'
                  )
                )
              )
            )
          )
        )
      ),

      // ================= FOOTER =================
      React.createElement('footer', { className: 'border-t border-white/10 bg-[#05070D] py-12' },
        React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-gray-400' },
          React.createElement('div', { className: 'flex items-center gap-3' },
            React.createElement('div', { className: 'w-8 h-8 rounded-lg bg-[#3867FF] text-white font-black flex items-center justify-center text-sm' }, 'MH'),
            React.createElement('div', null,
              React.createElement('span', { className: 'text-white font-semibold block' }, 'Mahdi Hemdane • Software Engineer'),
              React.createElement('span', { className: 'text-gray-500 font-mono text-[11px]' }, 'Built with React 18, Vue 3, Three.js & Tailwind CSS')
            )
          ),

          React.createElement('div', { className: 'flex items-center gap-6' },
            React.createElement('a', { href: '#home', className: 'hover:text-white transition-colors' }, 'Back to Top ↑'),
            React.createElement('a', { href: DATA.profile.linkedin, target: '_blank', rel: 'noreferrer', className: 'hover:text-white transition-colors' }, 'LinkedIn'),
            React.createElement('a', { href: `mailto:${DATA.profile.email}`, className: 'hover:text-white transition-colors' }, 'Email Me')
          )
        )
      ),

      // ================= PROJECT DETAILS MODAL =================
      selectedProject && React.createElement('div', {
        className: 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md',
        onClick: () => setSelectedProject(null)
      },
        React.createElement('div', {
          className: 'glass-modal max-w-2xl w-full rounded-2xl p-6 md:p-8 space-y-6 max-h-[90vh] overflow-y-auto cyber-scrollbar',
          onClick: (e) => e.stopPropagation()
        },
          React.createElement('div', { className: 'flex items-center justify-between pb-3 border-b border-white/10' },
            React.createElement('div', null,
              React.createElement('span', { className: 'text-xs font-mono text-cyan-400' }, selectedProject.category),
              React.createElement('h3', { className: 'text-xl font-heading font-bold text-white mt-1' }, selectedProject.title)
            ),
            React.createElement('button', {
              onClick: () => setSelectedProject(null),
              className: 'p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white'
            }, React.createElement(Icon, { name: 'close', className: 'w-5 h-5' }))
          ),

          React.createElement('p', { className: 'text-sm text-gray-300 leading-relaxed' },
            selectedProject.description
          ),

          // Features List
          React.createElement('div', { className: 'space-y-2' },
            React.createElement('h4', { className: 'text-xs font-mono text-gray-400 uppercase tracking-wider' }, 'Key Architectural Features'),
            React.createElement('ul', { className: 'space-y-2' },
              selectedProject.features.map((feat, i) =>
                React.createElement('li', { key: i, className: 'flex items-start gap-2 text-xs text-gray-300' },
                  React.createElement('span', { className: 'text-cyan-400 mt-0.5' }, '✓'),
                  React.createElement('span', null, feat)
                )
              )
            )
          ),

          // Architecture Flow
          React.createElement('div', { className: 'p-4 rounded-xl bg-white/5 border border-white/10 space-y-2' },
            React.createElement('h4', { className: 'text-xs font-mono text-cyan-400 uppercase tracking-wider' }, 'System Data Flow'),
            React.createElement('p', { className: 'text-xs font-mono text-gray-300 leading-relaxed' },
              selectedProject.architecture
            )
          ),

          // Tech Stack
          React.createElement('div', { className: 'space-y-2' },
            React.createElement('h4', { className: 'text-xs font-mono text-gray-400 uppercase tracking-wider' }, 'Full Technology Stack'),
            React.createElement('div', { className: 'flex flex-wrap gap-1.5' },
              selectedProject.technologies.map(t =>
                React.createElement('span', {
                  key: t,
                  className: 'text-xs font-mono px-2.5 py-1 rounded bg-white/5 text-gray-200 border border-white/10'
                }, t)
              )
            )
          ),

          React.createElement('div', { className: 'pt-4 border-t border-white/10 flex justify-end gap-3' },
            React.createElement('button', {
              onClick: () => {
                setSelectedProject(null);
                const sim = document.getElementById('vue-simulator');
                if (sim) sim.scrollIntoView({ behavior: 'smooth' });
              },
              className: 'px-4 py-2 rounded-xl bg-[#3867FF] text-white text-xs font-semibold'
            }, 'Simulate Stack in DevOps Lab'),
            React.createElement('button', {
              onClick: () => setSelectedProject(null),
              className: 'px-4 py-2 rounded-xl bg-white/5 text-gray-300 hover:text-white text-xs font-medium'
            }, 'Close')
          )
        )
      ),

      // ================= VERIFIED CV PREVIEW & PRINT MODAL =================
      showCvModal && React.createElement('div', {
        className: 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md',
        onClick: () => setShowCvModal(false)
      },
        React.createElement('div', {
          id: 'printable-cv-modal',
          className: 'glass-modal max-w-3xl w-full rounded-2xl p-6 md:p-8 space-y-6 max-h-[92vh] overflow-y-auto cyber-scrollbar bg-[#0B0F1C]',
          onClick: (e) => e.stopPropagation()
        },
          // Modal Header with Print & Close Actions
          React.createElement('div', { className: 'flex items-center justify-between pb-4 border-b border-white/10 no-print' },
            React.createElement('div', { className: 'flex items-center gap-2' },
              React.createElement('span', { className: 'w-2.5 h-2.5 rounded-full bg-emerald-400' }),
              React.createElement('span', { className: 'text-xs font-mono text-emerald-400' }, 'VERIFIED CURRICULUM VITAE'),
              React.createElement('span', { className: 'text-xs font-mono text-gray-400 hidden sm:inline' }, '• Mahdi Hemdane')
            ),
            React.createElement('div', { className: 'flex items-center gap-2' },
              React.createElement('a', {
                href: CV_PDF_URL,
                download: 'Mahdi_Hemdane_CV.pdf',
                onClick: playBtnClick,
                className: 'px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#3867FF] to-[#8B5CF6] hover:brightness-110 text-white text-xs font-mono flex items-center gap-1.5'
              },
                React.createElement(Icon, { name: 'download', className: 'w-3.5 h-3.5' }),
                'Download PDF'
              ),
              React.createElement('button', {
                onClick: () => window.print(),
                className: 'px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-mono'
              },
                'Print'
              ),
              React.createElement('button', {
                onClick: () => setShowCvModal(false),
                className: 'p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white'
              }, React.createElement(Icon, { name: 'close', className: 'w-5 h-5' }))
            )
          ),

          // CV Content matching the verified source document
          React.createElement('div', { className: 'p-6 rounded-xl bg-white/[0.03] border border-white/10 text-gray-200 space-y-6' },
            // Name & Header
            React.createElement('div', { className: 'border-b border-white/10 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4' },
              React.createElement('div', null,
                React.createElement('h2', { className: 'text-2xl sm:text-3xl font-heading font-black text-white' }, 'MAHDI HEMDANE'),
                React.createElement('div', { className: 'text-sm font-semibold text-cyan-400' }, 'Software Engineer • Junior Data / DevOps Engineer')
              ),
              React.createElement('div', { className: 'text-xs font-mono text-gray-300 space-y-1 text-left sm:text-right' },
                React.createElement('div', null, '📍 Ariana, Tunisia'),
                React.createElement('div', null, '📞 +216 58 146 031'),
                React.createElement('div', null, '✉ mahdihmd11@gmail.com'),
                React.createElement('div', null, '🔗 linkedin.com/in/mahdi-hemdane1')
              )
            ),

            // Profile
            React.createElement('div', { className: 'space-y-1' },
              React.createElement('h3', { className: 'text-xs font-mono font-bold text-purple-400 uppercase' }, 'PROFILE'),
              React.createElement('p', { className: 'text-xs text-gray-300 leading-relaxed' },
                DATA.profile.bio
              )
            ),

            // Degrees
            React.createElement('div', { className: 'space-y-2' },
              React.createElement('h3', { className: 'text-xs font-mono font-bold text-purple-400 uppercase' }, 'DEGREES'),
              DATA.education.map((deg, i) =>
                React.createElement('div', { key: i, className: 'text-xs space-y-0.5' },
                  React.createElement('div', { className: 'font-bold text-white flex justify-between' },
                    React.createElement('span', null, `● ${deg.degree}`),
                    React.createElement('span', { className: 'text-cyan-400 font-mono' }, deg.period)
                  ),
                  React.createElement('div', { className: 'text-gray-400 pl-4' }, deg.institution)
                )
              )
            ),

            // Professional Experience
            React.createElement('div', { className: 'space-y-3' },
              React.createElement('h3', { className: 'text-xs font-mono font-bold text-purple-400 uppercase' }, 'PROFESSIONAL EXPERIENCE'),
              DATA.experiences.map((exp, i) =>
                React.createElement('div', { key: i, className: 'text-xs space-y-1 border-l-2 border-[#3867FF]/40 pl-3' },
                  React.createElement('div', { className: 'font-bold text-white flex justify-between' },
                    React.createElement('span', null, `${exp.role} — ${exp.company}`),
                    React.createElement('span', { className: 'text-cyan-400 font-mono' }, exp.period)
                  ),
                  React.createElement('ul', { className: 'list-disc list-inside text-gray-300 space-y-0.5 text-[11px]' },
                    exp.highlights.map((hl, j) =>
                      React.createElement('li', { key: j }, hl)
                    )
                  )
                )
              )
            ),

            // Verified Skills Breakdown
            React.createElement('div', { className: 'space-y-1 border-t border-white/10 pt-4' },
              React.createElement('h3', { className: 'text-xs font-mono font-bold text-purple-400 uppercase' }, 'CORE SKILLS'),
              React.createElement('div', { className: 'grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-gray-300' },
                React.createElement('div', null, '• SQL: PostgreSQL, MySQL'),
                React.createElement('div', null, '• NoSQL: MongoDB, Redis'),
                React.createElement('div', null, '• Python, Java, Spring Boot, FastAPI'),
                React.createElement('div', null, '• Data flows: Kafka, OCR pipelines'),
                React.createElement('div', null, '• Cloud & Containers: AWS, Docker, K8s'),
                React.createElement('div', null, '• Git, CI/CD (GitHub Actions)'),
                React.createElement('div', null, '• Monitoring: Prometheus, Grafana'),
                React.createElement('div', null, '• AI: Hugging Face, predictive analysis')
              )
            )
          )
        )
      )
    );
  }

  // Resilient Mounting with CDN delay tolerance
  function tryMountApp(retries = 35) {
    const rootElement = document.getElementById('root');
    if (!rootElement) return;

    if (typeof ReactDOM !== 'undefined' && ReactDOM.createRoot && typeof React !== 'undefined') {
      const root = ReactDOM.createRoot(rootElement);
      root.render(React.createElement(PortfolioApp));
    } else if (retries > 0) {
      setTimeout(() => tryMountApp(retries - 1), 100);
    } else {
      console.error('ReactDOM.createRoot could not be initialized.');
    }
  }
  tryMountApp();
})();
