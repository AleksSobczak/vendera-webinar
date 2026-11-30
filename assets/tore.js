/* Tore zu: Ab Mittwoch, 2.12.2026, 23:59 Uhr leiten alle Workshop-Seiten automatisch auf /geschlossen um.
   Läuft im Browser jeder Besucherin, braucht keinen Server, keinen Rechner und keine geplante Aufgabe.
   Vorschau vorher: ?tore=zu   ·   Zum Testen danach trotzdem öffnen: ?tore=offen */
(function(){
  var ZU=Date.parse('2026-12-02T23:59:00+01:00');
  var q=location.search||'';
  if(/[?&]tore=offen\b/.test(q))return;
  function zu(){location.replace('geschlossen'+q);}
  if(/[?&]tore=zu\b/.test(q)||Date.now()>=ZU){document.documentElement.style.visibility='hidden';zu();return;}
  var rest=ZU-Date.now();
  if(rest<2147483647)setTimeout(zu,rest); // Seite steht um 23:59 offen: dann direkt umschalten
})();
