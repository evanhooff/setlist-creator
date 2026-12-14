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
    renderPrintArea(document.getElementById('print-include-chords').checked);
    document.getElementById('print-modal-overlay').classList.remove('open');
    setTimeout(()=>window.print(),80);
  });

  function renderPrintArea(includeChords){
    const songs=state.draft.entries
      .map(entry=>state.songs.find(song=>song.id===entry.songId))
      .filter(Boolean);
    const fragment=document.createDocumentFragment();
    fragment.appendChild(createSetlistPage(songs));
    if (includeChords) songs.forEach(song=>fragment.appendChild(createSongPage(song)));
    printArea.replaceChildren(fragment);
  }

  function createSetlistPage(songs){
    const page=document.createElement('section');
    page.className='print-page';

    const title=document.createElement('h1');
    title.className='print-title';
    title.textContent=state.draft.name||'Setlist';

    const subtitle=document.createElement('div');
    subtitle.className='print-sub';
    const date=new Date().toLocaleDateString(undefined,{
      weekday:'long',year:'numeric',month:'long',day:'numeric'
    });
    subtitle.textContent=date+' — '+songs.length+' songs';

    const list=document.createElement('ol');
    list.className='print-list';
    songs.forEach(song=>{
      const item=document.createElement('li');
      const title=document.createElement('span');
      title.textContent=song.title;
      item.appendChild(title);
      if (song.sound) {
        const sound=document.createElement('span');
        sound.className='sound';
        sound.textContent=song.sound;
        item.appendChild(sound);
      }
      list.appendChild(item);
    });

    page.append(title,subtitle,list);
    return page;
  }

  function createSongPage(song){
    const page=document.createElement('section');
    page.className='print-page';

    const title=document.createElement('h2');
    title.className='song-page-title';
    title.textContent=song.title;
    page.appendChild(title);

    if (song.sound) {
      const sound=document.createElement('div');
      sound.className='song-page-sound';
      sound.textContent=song.sound;
      page.appendChild(sound);
    }

    const divider=document.createElement('hr');
    divider.className='song-page-hr';

    const content=document.createElement('div');
    content.className='song-page-content';
    content.textContent=song.content;
    page.append(divider,content);
    return page;
  }
})(window.SetlistCreator);
