/** Koliko skripta ima vremena da preuzme uvod, u ms. Inače se uvod preskače. */
const CLAIM = 1500;

/**
 * Inline u <head>, prije prvog iscrtavanja: uvod se pušta samo u prvoj posjeti
 * (sessionStorage) i samo gdje su pokreti dobrodošli. Ako skripta strane ne
 * stigne na vrijeme (spor telefon), uvod se odbacuje i strana se samo pokaže.
 */
export const INTRO_GATE = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&!sessionStorage.getItem("wz-intro")){var d=document.documentElement.dataset;d.intro="play";setTimeout(function(){if(d.intro==="play")delete d.intro},${CLAIM})}}catch(e){}`;
