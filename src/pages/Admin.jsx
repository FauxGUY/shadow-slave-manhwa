import { useState, useEffect } from 'react';
import { saveChapter, getChapters, deleteChapter, updateChapter, getMessages, deleteMessage, getSiteSettings, saveSiteSettings, getTotalCommentsCount } from '../store';
import { Shield, Upload, Mail, Trash2, Lock, FileText, Image as ImageIcon, Book, Settings, Activity, Edit3, X, Save } from 'lucide-react';

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  
  // Chapter Upload State
  const [chapterNumber, setChapterNumber] = useState('');
  const [title, setTitle] = useState('');
  const [uploadType, setUploadType] = useState('pdf');
  const [images, setImages] = useState('');
  const [pdfFile, setPdfFile] = useState(null);
  const [success, setSuccess] = useState('');

  // Chapter List State & Editing
  const [chapters, setChapters] = useState([]);
  const [editingChapter, setEditingChapter] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editNumber, setEditNumber] = useState('');

  // Messages State
  const [messages, setMessages] = useState([]);
  
  // Site Settings
  const [settings, setSettings] = useState({ heroTitle: '', heroDescription: '' });
  const [totalComments, setTotalComments] = useState(0);

  useEffect(() => {
    if (isAuthenticated) {
      setMessages(getMessages());
      setChapters(getChapters());
      setSettings(getSiteSettings());
      setTotalComments(getTotalCommentsCount());
    }
  }, [isAuthenticated]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'tasbeel') {
      setIsAuthenticated(true);
    } else {
      alert('Incorrect Password');
    }
  };

  const handleUpload = (e) => {
    e.preventDefault();
    if (!title || !chapterNumber) return;
    
    let newChapter = {
      id: Date.now(),
      number: parseInt(chapterNumber),
      title
    };

    if (uploadType === 'pdf') {
      if (!pdfFile) return alert('Please select a PDF file');
      const fileUrl = URL.createObjectURL(pdfFile);
      newChapter.pdfUrl = fileUrl;
      newChapter.images = [];
    } else {
      const imageUrls = images.split('\n').filter(url => url.trim() !== '');
      if (imageUrls.length === 0) return alert('Please provide image URLs');
      newChapter.images = imageUrls;
    }
    
    saveChapter(newChapter);
    setChapters(getChapters());
    setSuccess('Chapter uploaded successfully!');
    setTitle('');
    setChapterNumber('');
    setImages('');
    setPdfFile(null);
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleDeleteMessage = (id) => {
    if (!window.confirm('Delete this message?')) return;
    deleteMessage(id);
    setMessages(getMessages());
  };

  const handleDeleteChapter = (id) => {
    if (!window.confirm('Are you sure you want to delete this chapter? This cannot be undone.')) return;
    deleteChapter(id);
    setChapters(getChapters());
  };
  
  const startEdit = (ch) => {
    setEditingChapter(ch.id);
    setEditTitle(ch.title);
    setEditNumber(ch.number);
  };
  
  const saveEdit = (id) => {
    updateChapter(id, { title: editTitle, number: parseInt(editNumber) });
    setEditingChapter(null);
    setChapters(getChapters());
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    saveSiteSettings(settings);
    alert('Settings Saved Successfully!');
  };

  if (!isAuthenticated) {
    return (
      <div className="container animate-fade-up" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', paddingTop: '72px' }}>
        <div style={{ width: '100%', maxWidth: '400px', textAlign: 'center', background: 'var(--bg-surface)', padding: '3rem 2rem', borderRadius: '24px', border: '1px solid var(--border-light)', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
          <div style={{ display: 'inline-flex', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '50%', marginBottom: '1.5rem' }}>
            <Lock size={32} color="var(--text-primary)" />
          </div>
          <h2 style={{ marginBottom: '0.5rem', fontSize: '1.75rem' }}>Admin Access</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Restricted area. Authorized personnel only.</p>
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input type="password" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)} className="input-field" style={{ textAlign: 'center', letterSpacing: '2px' }} />
            <button type="submit" className="btn-primary" style={{ width: '100%' }}>Authenticate</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container animate-fade-up" style={{ paddingTop: '100px', paddingBottom: '4rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3rem' }}>
        <Shield color="var(--text-primary)" size={32} />
        <h2 style={{ margin: 0, fontSize: '2.5rem' }}>Admin Dashboard</h2>
      </div>

      {/* Stats Overview */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div style={{ background: 'var(--bg-surface)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '12px' }}><Book size={24} color="#3b82f6" /></div>
          <div><h3 style={{ margin: 0, fontSize: '1.5rem' }}>{chapters.length}</h3><span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Total Chapters</span></div>
        </div>
        <div style={{ background: 'var(--bg-surface)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(34, 197, 94, 0.1)', borderRadius: '12px' }}><Activity size={24} color="#22c55e" /></div>
          <div><h3 style={{ margin: 0, fontSize: '1.5rem' }}>{totalComments}</h3><span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Total Comments</span></div>
        </div>
        <div style={{ background: 'var(--bg-surface)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '12px' }}><Mail size={24} color="#ef4444" /></div>
          <div><h3 style={{ margin: 0, fontSize: '1.5rem' }}>{messages.length}</h3><span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Messages</span></div>
        </div>
      </div>
      
      <div className="admin-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
        
        {/* Site Settings Section */}
        <div style={{ background: 'var(--bg-surface)', padding: '2rem', borderRadius: '20px', border: '1px solid var(--border-light)' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem', fontSize: '1.3rem' }}>
            <Settings color="var(--text-muted)" /> Site Settings
          </h3>
          <form onSubmit={handleSaveSettings} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '-0.5rem' }}>Hero Title</label>
            <input type="text" value={settings.heroTitle} onChange={(e) => setSettings({...settings, heroTitle: e.target.value})} className="input-field" required />
            <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '-0.5rem' }}>Hero Description</label>
            <textarea value={settings.heroDescription} onChange={(e) => setSettings({...settings, heroDescription: e.target.value})} className="input-field" rows="4" style={{ resize: 'vertical' }} required />
            <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>Save Settings</button>
          </form>
        </div>

        {/* Manage Chapters Section */}
        <div style={{ background: 'var(--bg-surface)', padding: '2rem', borderRadius: '20px', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem', fontSize: '1.3rem' }}>
            <Book color="var(--text-muted)" /> Manage Chapters
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flex: 1, overflowY: 'auto', maxHeight: '500px' }}>
            {chapters.length === 0 ? (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', margin: 'auto', padding: '2rem' }}><p>No chapters uploaded.</p></div>
            ) : (
              chapters.map(ch => (
                <div key={ch.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-base)', padding: '1rem 1.5rem', borderRadius: '12px', border: '1px solid var(--border-strong)' }}>
                  {editingChapter === ch.id ? (
                    <div style={{ display: 'flex', flex: 1, gap: '0.5rem', marginRight: '1rem' }}>
                      <input type="number" value={editNumber} onChange={e => setEditNumber(e.target.value)} className="input-field" style={{ width: '60px', padding: '0.5rem' }} />
                      <input type="text" value={editTitle} onChange={e => setEditTitle(e.target.value)} className="input-field" style={{ flex: 1, padding: '0.5rem' }} />
                    </div>
                  ) : (
                    <div>
                      <span style={{ color: 'var(--text-muted)', fontFamily: 'Cinzel', fontWeight: 'bold', marginRight: '1rem' }}>{String(ch.number).padStart(2, '0')}</span>
                      <strong style={{ color: 'var(--text-primary)', fontSize: '0.95rem' }}>{ch.title}</strong>
                    </div>
                  )}
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {editingChapter === ch.id ? (
                      <>
                        <button onClick={() => saveEdit(ch.id)} style={{ background: 'rgba(34, 197, 94, 0.1)', color: '#4ade80', padding: '0.5rem', borderRadius: '8px' }}><Save size={16} /></button>
                        <button onClick={() => setEditingChapter(null)} style={{ background: 'rgba(255, 255, 255, 0.1)', color: '#fff', padding: '0.5rem', borderRadius: '8px' }}><X size={16} /></button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => startEdit(ch)} style={{ background: 'none', color: '#3b82f6', opacity: 0.8, padding: '0.5rem' }} title="Edit"><Edit3 size={18} /></button>
                        <button onClick={() => handleDeleteChapter(ch.id)} style={{ background: 'none', color: '#ef4444', opacity: 0.8, padding: '0.5rem' }} title="Delete"><Trash2 size={18} /></button>
                      </>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Upload Section */}
        <div style={{ background: 'var(--bg-surface)', padding: '2rem', borderRadius: '20px', border: '1px solid var(--border-light)' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem', fontSize: '1.3rem' }}><Upload color="var(--text-muted)" /> Upload Chapter</h3>
          {success && <div style={{ padding: '1rem', background: 'rgba(34, 197, 94, 0.1)', color: '#4ade80', borderRadius: '12px', marginBottom: '1.5rem', border: '1px solid rgba(34,197,94,0.2)' }}>{success}</div>}
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
            <button onClick={() => setUploadType('pdf')} style={{ flex: 1, padding: '0.75rem', background: uploadType === 'pdf' ? 'rgba(255,255,255,0.1)' : 'transparent', border: '1px solid', borderColor: uploadType === 'pdf' ? 'var(--text-primary)' : 'var(--border-strong)', color: uploadType === 'pdf' ? 'var(--text-primary)' : 'var(--text-muted)', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', transition: 'all 0.2s' }}><FileText size={18} /> PDF File</button>
            <button onClick={() => setUploadType('images')} style={{ flex: 1, padding: '0.75rem', background: uploadType === 'images' ? 'rgba(255,255,255,0.1)' : 'transparent', border: '1px solid', borderColor: uploadType === 'images' ? 'var(--text-primary)' : 'var(--border-strong)', color: uploadType === 'images' ? 'var(--text-primary)' : 'var(--text-muted)', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', transition: 'all 0.2s' }}><ImageIcon size={18} /> Image URLs</button>
          </div>
          <form onSubmit={handleUpload} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input type="number" placeholder="Chapter Number (e.g. 2)" value={chapterNumber} onChange={(e) => setChapterNumber(e.target.value)} className="input-field" required />
            <input type="text" placeholder="Chapter Title (e.g. Slave Caravan)" value={title} onChange={(e) => setTitle(e.target.value)} className="input-field" required />
            {uploadType === 'pdf' ? (
              <div style={{ position: 'relative', border: '2px dashed var(--border-strong)', borderRadius: '12px', padding: '2rem', textAlign: 'center', background: 'rgba(0,0,0,0.2)', transition: 'border-color 0.3s' }}>
                <input type="file" accept="application/pdf" onChange={(e) => setPdfFile(e.target.files[0])} style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer', width: '100%' }} />
                <FileText size={32} color={pdfFile ? "var(--text-primary)" : "var(--text-muted)"} style={{ marginBottom: '1rem' }} />
                {pdfFile ? <p style={{ color: 'var(--text-primary)', fontWeight: '500' }}>{pdfFile.name}</p> : <p style={{ color: 'var(--text-muted)' }}>Click or drag PDF to upload</p>}
              </div>
            ) : (
              <textarea placeholder="Enter Image URLs (one per line)" value={images} onChange={(e) => setImages(e.target.value)} className="input-field" rows="6" style={{ resize: 'vertical', fontFamily: 'monospace', fontSize: '0.9rem' }} />
            )}
            <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>Publish Chapter</button>
          </form>
        </div>

        {/* Messages Section */}
        <div style={{ background: 'var(--bg-surface)', padding: '2rem', borderRadius: '20px', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem', fontSize: '1.3rem' }}><Mail color="var(--text-muted)" /> Copyright Messages</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1, overflowY: 'auto', maxHeight: '500px' }}>
            {messages.length === 0 ? (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', margin: 'auto', padding: '2rem' }}><Mail size={48} style={{ opacity: 0.2, margin: '0 auto 1rem' }} /><p>Inbox is empty.</p></div>
            ) : (
              messages.slice().reverse().map(msg => (
                <div key={msg.id} style={{ background: 'var(--bg-base)', padding: '1.5rem', borderRadius: '12px', position: 'relative', border: '1px solid var(--border-strong)' }}>
                  <button onClick={() => handleDeleteMessage(msg.id)} style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', background: 'none', color: '#ef4444', opacity: 0.6, transition: 'opacity 0.2s' }} onMouseOver={e => e.currentTarget.style.opacity = 1} onMouseOut={e => e.currentTarget.style.opacity = 0.6}><Trash2 size={18} /></button>
                  <strong style={{ display: 'block', color: 'var(--text-primary)', fontSize: '1.05rem', marginBottom: '0.25rem' }}>{msg.email}</strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '1rem' }}>{msg.date}</span>
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{msg.text}</p>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Admin;
