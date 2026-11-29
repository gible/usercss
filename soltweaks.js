// ==UserScript==
// @name         SOL Tweaks
// @namespace    http://tampermonkey.net/
// @version      2026-11-29
// @description  try to take over the world!
// @author       Gible Fog
// @match        https://storiesonline.net/library/*
// @downloadURL  https://raw.githubusercontent.com/gible/usercss/main/soltweaks.js
// @updateURL    https://raw.githubusercontent.com/gible/usercss/main/soltweaks.js
// @grant        none
// ==/UserScript==

(()=>{
    document.addEventListener('DOMContentLoaded', ()=>{
        [...document.querySelectorAll('tr>td:nth-of-type(2)>a')]
            .filter((a)=>(a.href.search(/\/[sn]\//)>0))
            .forEach(e=>{e.target='_blank'});
    });
})();