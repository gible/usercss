// ==UserScript==
// @name         SOL Tweaks
// @namespace    http://tampermonkey.net/
// @version      2026-12-05
// @description  try to take over the world!
// @author       Gible Fog
// @match        https://storiesonline.net/library/*
// @downloadURL  https://raw.githubusercontent.com/gible/usercss/main/soltweaks.js
// @updateURL    https://raw.githubusercontent.com/gible/usercss/main/soltweaks.js
// @grant        none
// ==/UserScript==

(()=>{
    //open stories in new tab
    [...document.querySelectorAll('tr>td:nth-of-type(2)>a')]
        .filter((a)=>(a.href.search(/\/[sn]\//)>0))
        .forEach(e=>{e.target='_blank'});
    //show new stories at top
    let a=true,
        t=document.querySelector('table.fw.hc'),
        h=t.querySelector('tr:first-of-type');
    [...t.querySelectorAll('tr')]
        .filter(e=>(''==e.querySelector('td:nth-child(7)')?.innerText))
        .forEach(e=>{
          e.querySelector('td:nth-child(7)').innerText='New!';
          h.after(e);
          });
        //fix striping
    [...t.querySelectorAll('tr')]
        .forEach(e=>{
            if(a)e.classList.add('mc');
            else e.classList.remove('mc');
            a=!a;
        });
})();