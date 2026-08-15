import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getChapters, getComments, saveComment } from '../store';
import { MessageSquare, ArrowLeft, Send, ChevronLeft, ChevronRight } from 'lucide-react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// Setup pdf worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const Chapter = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [chapter, setChapter] = useState(null);
  const [prevChapter, setPrevChapter] = useState(null);
  const [nextChapter, setNextChapter] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [name, setName] = useState('');
  const [numPages, setNumPages] = useState(null);
  const [showUI, setShowUI] = useState(false);
  const [containerWidth, setContainerWidth] = useState(Math.min(window.innerWidth, 800));

  useEffect(() => {
    const handleResize = () => {
      setContainerWidth(Math.min(window.innerWidth, 800));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const chapters = getChapters();
    const currentIndex = chapters.findIndex(c => c.id === parseInt(id));
    
    if (currentIndex !== -1) {
      setChapter(chapters[currentIndex]);
      setComments(getComments(chapters[currentIndex].id));
      
      // Chapters are sorted by number ascending
      setPrevChapter(currentIndex > 0 ? chapters[currentIndex - 1] : null);
      setNextChapter(currentIndex < chapters.length - 1 ? chapters[currentIndex + 1] : null);
    } else {
      setChapter(null);
    }
    
    window.scrollTo(0, 0);
  }, [id]);

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!newComment.trim() || !name.trim()) return;
    
    const comment = {
      id: Date.now(),
      name,
      text: newComment,
      date: new Date().toLocaleString()
    };
    
    saveComment(chapter.id, comment);
    setComments([...comments, comment]);
    setNewComment('');
  };

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  if (!chapter) {
    return <div style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>Loading...</div>;
  }

  return (
    <div 
      style={{ background: '#000', minHeight: '100vh', cursor: 'pointer' }}
      onClick={() => setShowUI(!showUI)}
    >
      {/* Floating Header */}
      <div style={{ 
        position: 'fixed', 
        top: 0, left: 0, right: 0, 
        padding: '1rem', 
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)', 
        zIndex: 100,
        pointerEvents: showUI ? 'auto' : 'none',
        opacity: showUI ? 1 : 0,
        transition: 'opacity 0.3s ease',
      }}>
        <div className="container">
          <Link 
            to="/" 
            onClick={(e) => e.stopPropagation()}
            style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '0.5rem', 
            background: 'rgba(0,0,0,0.5)', 
            backdropFilter: 'blur(8px)',
            padding: '0.5rem 1rem',
            borderRadius: '99px',
            border: '1px solid rgba(255,255,255,0.1)',
            color: 'white'
          }}>
            <ArrowLeft size={18} /> Back to Title
          </Link>
        </div>
      </div>

      {/* Reader */}
      <div style={{ 
        maxWidth: '800px', 
        width: '100%',
        margin: '0 auto', 
        display: 'flex', 
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: '60px' // offset for the back button
      }}>
        {chapter.pdfUrl ? (
          <Document 
            file={chapter.pdfUrl} 
            onLoadSuccess={onDocumentLoadSuccess}
            loading={<div style={{ padding: '4rem', color: 'var(--text-muted)' }}>Loading PDF...</div>}
          >
            {Array.from(new Array(numPages), (el, index) => (
              <Page 
                key={`page_${index + 1}`} 
                pageNumber={index + 1} 
                renderTextLayer={false}
                renderAnnotationLayer={false}
                width={containerWidth}
                style={{ marginBottom: '0', display: 'block' }}
              />
            ))}
          </Document>
        ) : (
          chapter.images && chapter.images.map((img, index) => (
            <img 
              key={index}
              src={img} 
              alt={`Page ${index + 1}`} 
              style={{ 
                width: '100%', 
                height: 'auto', 
                display: 'block',
                margin: 0,
                padding: 0
              }} 
            />
          ))
        )}
      </div>

      {/* Chapter Navigation */}
      <div 
        className="container" 
        onClick={(e) => e.stopPropagation()} 
        style={{ maxWidth: '800px', display: 'flex', justifyContent: 'space-between', padding: '2rem 1.5rem', gap: '1rem', cursor: 'default' }}
      >
        {prevChapter ? (
          <Link to={`/chapter/${prevChapter.id}`} className="btn-secondary" style={{ flex: 1 }}>
            <ChevronLeft size={20} /> Prev Chapter
          </Link>
        ) : <div style={{ flex: 1 }}></div>}
        
        {nextChapter ? (
          <Link to={`/chapter/${nextChapter.id}`} className="btn-primary" style={{ flex: 1 }}>
            Next Chapter <ChevronRight size={20} />
          </Link>
        ) : <div style={{ flex: 1 }}></div>}
      </div>

      {/* Comments Section */}
      <div 
        style={{ background: 'var(--bg-base)', borderTop: '1px solid var(--border-light)', cursor: 'default' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="container" style={{ maxWidth: '800px', padding: '4rem 1.5rem' }}>
          <div style={{ marginBottom: '3rem' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.5rem', margin: 0, marginBottom: '2rem' }}>
              <MessageSquare color="var(--text-muted)" /> Comments ({comments.length})
            </h3>
            
            <form onSubmit={handleCommentSubmit} style={{ 
              background: 'var(--bg-surface)', 
              padding: '1.5rem', 
              borderRadius: '16px', 
              border: '1px solid var(--border-light)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}>
              <input 
                type="text" 
                placeholder="Name (No login required)" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field"
                style={{ background: 'var(--bg-base)', border: '1px solid transparent' }}
                required
              />
              <textarea 
                placeholder="What are your thoughts on this chapter?" 
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="input-field"
                rows="3"
                style={{ background: 'var(--bg-base)', border: '1px solid transparent', resize: 'vertical' }}
                required
              />
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button type="submit" className="btn-primary" style={{ padding: '0.6rem 1.5rem' }}>
                  Post <Send size={16} />
                </button>
              </div>
            </form>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {comments.slice().reverse().map((c, i) => (
              <div key={c.id} style={{ display: 'flex', gap: '1rem', animation: `fadeInUp 0.5s ease forwards`, animationDelay: `${i * 0.05}s`, opacity: 0 }}>
                {/* Avatar Placeholder */}
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '50%', 
                  background: 'var(--bg-surface-hover)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  flexShrink: 0,
                  color: 'var(--text-muted)'
                }}>
                  {c.name.charAt(0).toUpperCase()}
                </div>
                
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', marginBottom: '0.25rem' }}>
                    <strong style={{ color: 'var(--text-primary)', fontSize: '1rem' }}>{c.name}</strong>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{c.date}</span>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: '1.5', margin: 0 }}>{c.text}</p>
                </div>
              </div>
            ))}
            {comments.length === 0 && (
              <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                No one has commented yet. Be the first!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chapter;
