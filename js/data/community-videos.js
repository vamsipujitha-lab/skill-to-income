// Videos added by contributors (students, teachers, anyone). The easiest file to change: see FIRST-PR.md.
// One line per topic, inside the list below:
//   "course::Topic name": {en:["VIDEO_ID","Video title","Channel","12:30"]},
//   "course::Topic name": {hi:["VIDEO_ID","Video title","Channel","12:30"]},
// - course = the word after # in the page address (for example python in .../#python:1:2)
// - Topic name = exactly as written on the site
// - VIDEO_ID = the 11 letters after v= in https://www.youtube.com/watch?v=VIDEO_ID
// - en = spoken in English, hi = spoken in Hindi. A line here replaces the topic's video in that language.
// Only free videos that play in India; no paid courses and no institute promotion.
(()=>{const add=list=>Object.entries(list).forEach(([k,v])=>{const cur=VIDEOS[k]||(VIDEOS[k]={});["en","hi"].forEach(l=>{if(Array.isArray(v[l]))cur[l]=yt(...v[l])})});
add({
  // "python::Lists": {en:["ABCDEFGHIJK","Python Lists for Beginners","Channel name","12:30"]},

});
})();
