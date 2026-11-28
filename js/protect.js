// Copy protection for the course and program pages (same deterrent as the app; a public page can never be fully protected).
(()=>{const inField=e=>!!(e.target&&e.target.closest&&e.target.closest("input,textarea,select"));
 const stop=e=>{if(!inField(e)){e.preventDefault();return false}};
 ["contextmenu","copy","cut","dragstart","selectstart"].forEach(t=>document.addEventListener(t,stop));
 document.addEventListener("keydown",e=>{const k=(e.key||"").toLowerCase(),mod=e.ctrlKey||e.metaKey;
  if(mod&&["s","p","u"].includes(k)){e.preventDefault();return}
  if(mod&&["c","x","a"].includes(k)&&!inField(e))e.preventDefault()})})();
