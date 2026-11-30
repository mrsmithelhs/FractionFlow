// Provisional DEV-review envelope; empirical samples do not certify every point.
export function withinReviewEnvelope({width,height,font}) {
 return Number.isFinite(width)&&width>=360&&Number.isFinite(height)&&height>0&&Number.isFinite(font)&&font>=16&&font<=32;
}
export function checkRenderedReviewFit(root, win=globalThis.window) {
 const doc=root?.ownerDocument;if(!root||!win||!doc)return {ok:false,reason:'missing layout'};
 const font=Number.parseFloat(win.getComputedStyle(doc.documentElement).fontSize);
 if(!withinReviewEnvelope({width:win.innerWidth,height:win.innerHeight,font}))return {ok:false,reason:'outside review envelope'};
 const episode=root.querySelector('.app-episode');if(!episode)return {ok:false,reason:'missing episode'};
 const inEpisode=!episode.hasAttribute('hidden');const surface=inEpisode?episode:root.querySelector('.app-entry-page');
 const host=inEpisode?root.querySelector('.app-visual-view:not([hidden]),.app-linear-view:not([hidden])'):(root.querySelector('.app-chooser-region:not([hidden])')||surface);
 if(!host||host.getBoundingClientRect().width<220)return {ok:false,reason:'insufficient working area'};
 const viewport=doc.documentElement.clientWidth;
 if(doc.documentElement.scrollWidth>viewport+1||doc.body.scrollWidth>viewport+1)return {ok:false,reason:'horizontal page overflow'};
 const visible=e=>{const s=win.getComputedStyle(e),r=e.getBoundingClientRect();return s.display!=='none'&&s.visibility!=='hidden'&&r.width>0&&r.height>0&&!e.closest('[hidden]');};
 for(const element of surface.querySelectorAll('*')){
  if(!visible(element))continue;const r=element.getBoundingClientRect();
  if(r.left < -1 || r.right > viewport+1)return {ok:false,reason:'rendered content outside viewport'};
  if(element.matches('button,input,select,textarea')){
   const target=element.matches('input[type=radio],input[type=checkbox]')?element.closest('label')||element:element;
   const t=target.getBoundingClientRect();if(t.width<44||t.height<44)return {ok:false,reason:'small interactive target'};
  }
 }
 return {ok:true,reason:'measured'};
}
