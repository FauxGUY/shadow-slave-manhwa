export const initStore = () => {
  if (!localStorage.getItem('chapters')) {
    localStorage.setItem('chapters', JSON.stringify([
      {
        id: 2,
        number: 2,
        title: 'Chapter 2: Slave Caravan',
        pdfUrl: '/Chapter_2_Slave_Caravan.pdf',
        images: []
      },
      {
        id: 1,
        number: 1,
        title: 'Chapter 1: The Nightmare Begins',
        images: ['/chapter1_page1.png']
      }
    ]));
  }
  
  if (!localStorage.getItem('comments')) {
    localStorage.setItem('comments', JSON.stringify({}));
  }
  
  if (!localStorage.getItem('messages')) {
    localStorage.setItem('messages', JSON.stringify([]));
  }

  if (!localStorage.getItem('siteSettings')) {
    localStorage.setItem('siteSettings', JSON.stringify({
      heroTitle: 'Shadow Slave',
      heroDescription: 'Growing up in poverty, Sunny never expected anything good from life. However, even he did not anticipate being chosen by the Nightmare Spell and becoming one of the Awakened—an elite group of people gifted with supernatural powers.'
    }));
  }
};

export const getSiteSettings = () => JSON.parse(localStorage.getItem('siteSettings') || '{}');
export const saveSiteSettings = (settings) => localStorage.setItem('siteSettings', JSON.stringify(settings));

export const getChapters = () => {
  const chapters = JSON.parse(localStorage.getItem('chapters') || '[]');
  // Sort chapters by number ascending
  return chapters.sort((a, b) => a.number - b.number);
};

export const saveChapter = (chapter) => {
  const chapters = getChapters();
  chapters.push(chapter);
  // Re-sort just in case
  chapters.sort((a, b) => a.number - b.number);
  localStorage.setItem('chapters', JSON.stringify(chapters));
};

export const deleteChapter = (id) => {
  const chapters = getChapters().filter(c => c.id !== id);
  localStorage.setItem('chapters', JSON.stringify(chapters));
};

export const updateChapter = (id, updatedData) => {
  const chapters = getChapters();
  const index = chapters.findIndex(c => c.id === id);
  if (index !== -1) {
    chapters[index] = { ...chapters[index], ...updatedData };
    chapters.sort((a, b) => a.number - b.number);
    localStorage.setItem('chapters', JSON.stringify(chapters));
  }
};

export const getComments = (chapterId) => {
  const comments = JSON.parse(localStorage.getItem('comments') || '{}');
  return comments[chapterId] || [];
};

export const saveComment = (chapterId, comment) => {
  const comments = JSON.parse(localStorage.getItem('comments') || '{}');
  if (!comments[chapterId]) comments[chapterId] = [];
  comments[chapterId].push(comment);
  localStorage.setItem('comments', JSON.stringify(comments));
};

export const getTotalCommentsCount = () => {
  const comments = JSON.parse(localStorage.getItem('comments') || '{}');
  return Object.values(comments).reduce((total, arr) => total + arr.length, 0);
};

export const getMessages = () => JSON.parse(localStorage.getItem('messages') || '[]');
export const saveMessage = (msg) => {
  const msgs = getMessages();
  msgs.push(msg);
  localStorage.setItem('messages', JSON.stringify(msgs));
};
export const deleteMessage = (id) => {
  const msgs = getMessages().filter(m => m.id !== id);
  localStorage.setItem('messages', JSON.stringify(msgs));
};
