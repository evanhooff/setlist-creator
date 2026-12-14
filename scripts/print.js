(function(app){
  "use strict";
  const { state } = app;
  const printArea=document.getElementById('print-area');

  document.getElementById('print-btn').addEventListener('click',()=>{
    if (!state.draft||!state.draft.entries.length) { app.showToast('Build a setlist first'); return; }
    document.getElementById('print-modal-overlay').classList.add('open');
  });
  document.getElementById('print-modal-cancel').addEventListener('click',()=>{
    document.getElementById('print-modal-overlay').classList.remove('open');
  });
  document.getElementById('print-modal-go').addEventListener('click',()=>{
    renderPrintArea(document.getElementById('print-include-keys').checked);
    document.getElementById('print-modal-overlay').classList.remove('open');
    setTimeout(()=>window.print(),80);
  });

  function renderPrintArea(includeKeys){
    const songs=state.draft.entries
      .map(entry=>state.songs.find(song=>song.id===entry.songId))
      .filter(Boolean);
    printArea.replaceChildren(createSetlistPage(songs,includeKeys));
  }

  function createSetlistPage(songs,includeKeys){
    const page=document.createElement('section');
    page.className='print-page';
    const rowHeight=Math.min(14.4,216/Math.max(songs.length,1));
    page.style.setProperty('--song-row-height',rowHeight+'mm');
    page.style.setProperty('--song-font-size',Math.min(18,rowHeight*1.25)+'pt');

    const logo=document.createElement('img');
    logo.className='print-logo';
    logo.src='/icons/misses-monday-logo.jpg';
    logo.alt='Misses Monday';
    page.appendChild(logo);

    const subtitle=document.createElement('div');
    subtitle.className='print-sub';
    subtitle.textContent=state.draft.name||'Setlist';

    const list=document.createElement('ol');
    list.className='print-list';
    songs.forEach(song=>{
      const item=document.createElement('li');
      const title=document.createElement('span');
      title.className='song-title';
      title.textContent=song.title;
      const key=document.createElement('span');
      key.className='song-key';
      key.textContent=song.key||'';
      const guitarNumber=document.createElement('div');
      guitarNumber.className='guitar-number';
      item.appendChild(title);
      if (includeKeys) item.appendChild(key);
      item.appendChild(guitarNumber);
      list.appendChild(item);
    });

    page.append(subtitle,list);
    return page;
  }
})(window.SetlistCreator);
