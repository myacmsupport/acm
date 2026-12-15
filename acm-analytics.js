(()=>{
 const id='G-7NJ8TKXBN5', key='acm_analytics_v1';
 const get=()=>{try{return localStorage.getItem(key)}catch{return null}};
 const store=v=>{try{localStorage.setItem(key,v)}catch{}};
 let active=false;
 const send=(...args)=>{(window.dataLayer=window.dataLayer||[]).push((function(){return arguments})(...args))};
 function start(){
  if(active)return;
  active=true;
  window.gtag=send;
  send('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  send('set','linker',{domains:['acmscope.com','myacmhelper.gumroad.com','gumroad.com']});
  send('js',new Date());
  send('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false});
  const tag=document.createElement('script');
  tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+id;
  document.head.append(tag);
  const views={scanner:'scanner',indicators:'indicators',replay:'replay',pricing:'pricing',alerts:'alerts',practice:'paper_trading',workspace:'layouts',footprint:'footprint'};
  if('IntersectionObserver' in window){
   const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(!e.isIntersecting)return;
    observer.unobserve(e.target);
    send('event','view_'+views[e.target.id]);
   }),{rootMargin:'0px 0px -25% 0px'});
   Object.keys(views).forEach(k=>{const el=document.getElementById(k);if(el)observer.observe(el)});
  }
  const plans={'acm-pro-30-day-trial':'trial','acm-essential-perpetual':'essential','acm-essential-plus-perpetual':'essential_plus','acm-pro-perpetual':'pro','acm-pro-plus-perpetual':'pro_plus'};
  function track(e){
   if(e.type==='auxclick'&&e.button!==1)return;
   const a=e.target.closest('a[href]');if(!a)return;
   const url=new URL(a.href,location.href);
   if(url.hostname!=='myacmhelper.gumroad.com')return;
   const plan=plans[url.pathname.split('/')[2]];
   if(plan)send('event','click_'+plan,{plan_name:plan,transport_type:'beacon'});
  }
  document.addEventListener('click',track,true);
  document.addEventListener('auxclick',track,true);
 }
 const box=document.createElement('aside');
 box.setAttribute('aria-label','Analytics preferences');
 box.style.cssText='position:fixed;inset:auto 12px 12px auto;z-index:2147483600;max-width:min(360px,calc(100vw - 24px));box-sizing:border-box;padding:15px;color:#eef5ff;background:#131e32;border:1px solid #526888;border-radius:14px;font:14px/1.5 system-ui;text-align:left;box-shadow:0 6px 22px #0005';
 box.innerHTML='Allow Google Analytics cookies to measure visits, feature views and plan clicks? <a href="/privacy.html" style="color:#a9ceff;text-decoration:underline">Privacy policy</a><div style="display:flex;gap:8px;margin-top:10px"></div>';
 function button(label,action){
  const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=action;
  b.style.cssText='background:#243b5c;color:white;border:1px solid #7892b5;border-radius:8px;padding:8px 12px;font:600 13px system-ui;cursor:pointer';return b
 }
 const edit=button('Analytics preferences',()=>{box.hidden=false;box.querySelector('button').focus()});
 function decide(yes){
  box.hidden=true;store(yes?'yes':'no');
  if(yes)start();
  else if(active){
   window['ga-disable-'+id]=true;
   send('consent','update',{analytics_storage:'denied'});
   for(const c of document.cookie.split(';')){
    const name=c.split('=')[0].trim();
    if(/^_ga($|_)/.test(name))for(const domain of ['', '; domain=acmscope.com'])document.cookie=name+'=; Max-Age=0; path=/'+domain;
   }
   location.reload()
  }
 }
 box.querySelector('div').append(button('Allow',()=>decide(true)),button('Decline',()=>decide(false)));
 const wrap=document.createElement('div');wrap.style.cssText='text-align:center;padding:12px';wrap.append(edit);
 document.body.append(wrap,box);
 const pref=get();box.hidden=!!pref;if(pref==='yes')start();
})();
