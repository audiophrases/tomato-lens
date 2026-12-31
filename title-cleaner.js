'use strict';
(() => {
function cleanTitle(input){let title=String(input||'').replace(/\s+/g,' ').trim();let type='';if(!title)return {query:'',type};const technical=/\b(?:S\d{1,2}(?:E\d{1,3})?|\d{1,2}x\d{2}|\d{3,4}p|4K|WEB[ ._-]?(?:DL|RIP)|Blu[ ._-]?Ray|HDR10?|HEVC|[xh][ ._-]?26[45])\b/i;if(technical.test(title)){if(/\.[\p{L}\p{N}]+\./u.test(title)&&! /\s/.test(title))title=title.replace(/\./g,' ');title=title.replace(/_/g,' ').replace(/\s+/g,' ').trim();const episode=title.match(/\b(?:S\d{1,2}(?:E\d{1,3})?|\d{1,2}x\d{2})\b/i);if(episode){type='TV';title=title.slice(0,episode.index).trim();}else{const tech=title.match(technical);if(tech)title=title.slice(0,tech.index).trim();}title=title.replace(/[\s._\-[{]+$/,'');const year=title.match(/^(.*?)\s+((?:19|20)\d{2})$/);if(year&&year[1])title=year[1]+' ('+year[2]+')';}return {query:title,type};}
globalThis.RTTitleCleaner={cleanTitle};if(typeof module!=='undefined')module.exports={cleanTitle};
})();
