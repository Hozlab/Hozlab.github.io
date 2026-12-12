(function(){var l='en';try{l=localStorage.getItem('hl')||((navigator.language||'en').toLowerCase().indexOf('tr')===0?'tr':'en')}catch(e){}
document.documentElement.lang=l;
window.setL=function(x){try{localStorage.setItem('hl',x)}catch(e){}document.documentElement.lang=x;return false}})();
