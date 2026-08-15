import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getChapters, getSiteSettings } from '../store';
import { BookOpen, Star, Clock, ChevronRight, Search, ArrowUpDown } from 'lucide-react';

const Home = () => {
  const [chapters, setChapters] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortDesc, setSortDesc] = useState(true);
  const [settings, setSettings] = useState({ heroTitle: 'Shadow Slave', heroDescription: '' });

  useEffect(() => {
    let fetchedChapters = getChapters();
    if (sortDesc) {
      fetchedChapters.reverse();
    }
    setChapters(fetchedChapters);
    setSettings(getSiteSettings());
  }, [sortDesc]);

  const filteredChapters = chapters.filter(c => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    
    const titleMatch = c.title && c.title.toLowerCase().includes(q);
    const numStr = c.number != null ? String(c.number) : '';
    const numPaddedStr = c.number != null ? String(c.number).padStart(2, '0') : '';
    const numberMatch = numStr.includes(q) || numPaddedStr.includes(q);
    
    return titleMatch || numberMatch;
  });

  return (
    <div className="animate-fade-up">
      {/* Hero Section */}
      <div style={{
        position: 'relative',
        width: '100%',
        minHeight: '85vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '72px',
        overflow: 'hidden'
      }}>
        {/* Background Blur */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: 'url(/cover.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(40px) brightness(0.2)',
          transform: 'scale(1.1)',
          zIndex: -1
        }}></div>
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'linear-gradient(to bottom, rgba(3,3,5,0.2) 0%, var(--bg-base) 100%)',
          zIndex: -1
        }}></div>

        <div className="container hero-container" style={{ display: 'flex', gap: '4rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <div className="hero-image-wrapper" style={{ flex: '0 0 auto', position: 'relative', width: '320px' }}>
            <img 
              src="/cover.jpeg" 
              alt="Shadow Slave Cover" 
              style={{ 
                width: '100%', 
                height: 'auto', 
                objectFit: 'cover', 
                borderRadius: '16px', 
                boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.1)' 
              }} 
            />
          </div>
          
          <div style={{ flex: '1 1 500px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <div style={{ display: 'inline-flex', padding: '0.25rem 0.75rem', background: 'rgba(255,255,255,0.1)', borderRadius: '99px', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '1rem', border: '1px solid var(--border-light)' }}>
                DARK FANTASY
              </div>
              <h1 className="hero-title" style={{ fontSize: '4.5rem', margin: 0, textTransform: 'uppercase', letterSpacing: '2px', textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>
                {settings.heroTitle}
              </h1>
            </div>
            
            <div className="hero-stats" style={{ display: 'flex', gap: '2rem', color: 'var(--text-secondary)', fontSize: '1rem', fontWeight: '500' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Star size={18} color="#fbbf24" fill="#fbbf24" /> 4.9 Rating</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Clock size={18} /> Ongoing</span>
            </div>
            
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: '1.8', maxWidth: '600px' }}>
              {settings.heroDescription}
            </p>
            
            <div style={{ marginTop: '1rem' }}>
              {chapters.length > 0 ? (
                <Link to={`/chapter/${chapters[chapters.length - 1].id}`} className="btn-primary">
                  <BookOpen size={20} /> Read First Chapter
                </Link>
              ) : (
                <span className="btn-secondary">No Chapters Yet</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Chapter List */}
      <div className="container chapter-list-container" style={{ padding: '6rem 1.5rem', maxWidth: '900px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', gap: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '2rem', margin: 0 }}>Chapters</h2>
            <span style={{ color: 'var(--text-muted)' }}>{filteredChapters.length} available</span>
          </div>

          <div style={{ display: 'flex', gap: '1rem', flex: '1 1 300px', justifyContent: 'flex-end' }}>
            <div style={{ position: 'relative', flex: '1', maxWidth: '350px' }}>
              <input 
                type="text" 
                placeholder="Search chapters..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field"
                style={{ paddingLeft: '2.5rem', borderRadius: '99px', padding: '0.6rem 2.5rem', fontSize: '0.95rem' }}
              />
              <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            </div>
            <button 
              onClick={() => setSortDesc(!sortDesc)}
              className="btn-secondary"
              title="Sort Order"
              style={{ padding: '0.6rem', borderRadius: '50%', width: '42px', height: '42px' }}
            >
              <ArrowUpDown size={20} />
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {filteredChapters.map((chapter, index) => (
            <Link 
              key={chapter.id} 
              to={`/chapter/${chapter.id}`}
              className="animate-fade-up chapter-item"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1.25rem 1.5rem',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-light)',
                borderRadius: '12px',
                transition: 'all 0.2s ease',
                animationDelay: `${index * 0.1}s`,
                opacity: 0,
                animationFillMode: 'forwards'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = 'var(--bg-surface-hover)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.borderColor = 'var(--border-strong)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'var(--bg-surface)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'var(--border-light)';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <span style={{ color: 'var(--text-muted)', fontFamily: 'Cinzel', fontSize: '1.2rem', fontWeight: 'bold', width: '40px' }}>
                  {String(chapter.number).padStart(2, '0')}
                </span>
                <span className="chapter-item-title" style={{ fontSize: '1.1rem', fontWeight: '500' }}>{chapter.title}</span>
              </div>
              <ChevronRight color="var(--text-muted)" size={20} />
            </Link>
          ))}
          {filteredChapters.length === 0 && (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
              No chapters found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
