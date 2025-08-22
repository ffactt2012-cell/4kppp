
function openSearch(){
  document.getElementById('search-modal').style.display='flex';
  document.getElementById('search-modal').setAttribute('aria-hidden','false');
}
function closeSearch(){
  document.getElementById('search-modal').style.display='none';
  document.getElementById('search-modal').setAttribute('aria-hidden','true');
}


// === Dynamic copy loader (Decap CMS JSON) ===
async function loadJSON(path){
  try{
    const res = await fetch(path, {cache:'no-store'});
    if(!res.ok) return null;
    return await res.json();
  }catch(e){ return null; }
}

(async function(){
  // Home
  if (location.pathname === '/' || location.pathname.endsWith('/index.html')){
    const data = await loadJSON('/content/home.json');
    if(data){
      if(data.hero_title) document.getElementById('hero-title').innerHTML = data.hero_title;
      if(data.hero_subtitle) document.getElementById('hero-subtitle').textContent = data.hero_subtitle;
      if(data.hot_title) document.getElementById('hot-title').textContent = data.hot_title;

      if(data.categories){
        const c = data.categories;
        const byId = (id,val)=>{ const el=document.getElementById(id); if(el) el.textContent = val; };
        if(c.albums_title) byId('cat-albums-title', c.albums_title);
        if(c.albums_desc) byId('cat-albums-desc', c.albums_desc);
        if(c.merch_title) byId('cat-merch-title', c.merch_title);
        if(c.merch_desc) byId('cat-merch-desc', c.merch_desc);
        if(c.characters_title) byId('cat-characters-title', c.characters_title);
        if(c.characters_desc) byId('cat-characters-desc', c.characters_desc);
        if(c.limited_title) byId('cat-limited-title', c.limited_title);
        if(c.limited_desc) byId('cat-limited-desc', c.limited_desc);
      }

      const strip = data.strip || [];
      const container = document.getElementById('strip-msgs');
      if(container && strip.length){
        container.innerHTML = strip.map(s=>`<p>${s.msg}</p>`).join('');
      }
    }
  }

  // Subpages
  const p = await loadJSON('/content/pages.json');
  if(p){
    const map = [
      {path:'/albums.html', id:'albums-title', val:p.albums_title, leadId:'albums-lead', lead:p.albums_lead},
      {path:'/merch.html', id:'merch-title', val:p.merch_title, leadId:'merch-lead', lead:p.merch_lead},
      {path:'/characters.html', id:'characters-title', val:p.characters_title, leadId:'characters-lead', lead:p.characters_lead},
      {path:'/limited.html', id:'limited-title', val:p.limited_title, leadId:'limited-lead', lead:p.limited_lead},
      {path:'/about.html', id:null, val:p.about_title},
      {path:'/contact.html', id:null, val:p.contact_title},
      {path:'/faq.html', id:null, val:p.faq_title},
      {path:'/policies.html', id:null, val:p.policies_title},
    ];
    const current = map.find(m => location.pathname.endsWith(m.path));
    if(current){
      if(current.id && current.val){
        const el = document.getElementById(current.id);
        if(el) el.textContent = current.val;
      }
      if(current.leadId && current.lead){
        const le = document.getElementById(current.leadId);
        if(le) le.textContent = current.lead;
      }
      // Generic title for basic pages
      if(!current.id && current.val){
        const h1 = document.querySelector('section.page h1');
        if(h1) h1.textContent = current.val;
      }
    }else{
      // also update generic pages if present
      ['about.html','contact.html','faq.html','policies.html'].forEach(pg=>{
        if(location.pathname.endsWith(pg)){
          const map2 = { 'about.html': p.about_title, 'contact.html': p.contact_title, 'faq.html': p.faq_title, 'policies.html': p.policies_title };
          const h1 = document.querySelector('section.page h1');
          if(h1 && map2[pg]) h1.textContent = map2[pg];
        }
      });
    }
  }
})(); 
