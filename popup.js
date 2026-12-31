'use strict';
const $=id=>document.getElementById(id);const defaults={autoHover:true,hoverDelay:650,excludedSites:''};
chrome.storage.local.get(defaults).then(s=>{$('auto').checked=s.autoHover;$('delay').value=s.hoverDelay;$('delayValue').value=s.hoverDelay+' ms';$('excluded').value=s.excludedSites;});
$('auto').onchange=()=>chrome.storage.local.set({autoHover:$('auto').checked});$('delay').oninput=()=>{$('delayValue').value=$('delay').value+' ms';chrome.storage.local.set({hoverDelay:Number($('delay').value)});};$('excluded').oninput=()=>chrome.storage.local.set({excludedSites:$('excluded').value});
$('search').onsubmit=async e=>{e.preventDefault();$('status').textContent='Opening tooltip…';try{const r=await chrome.runtime.sendMessage({action:'rtOpenTab',query:$('query').value.trim()});if(r.kind==='ok')window.close();else $('status').textContent='Cannot show a tooltip here. Try a regular web page.';}catch{$('status').textContent='Cannot show a tooltip on this tab.';}};
$('clear').onclick=async()=>{try{await chrome.runtime.sendMessage({action:'rtClearCache'});$('status').textContent='Local rating cache cleared.';}catch{$('status').textContent='Could not clear cache.';}};
