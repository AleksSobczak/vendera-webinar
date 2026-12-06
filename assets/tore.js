/* Tore zu: Ab Mittwoch, 2.12.2026, 23:59 Uhr leiten alle Workshop-Seiten automatisch auf /geschlossen um.
   Ausnahme /aufzeichnung: Dort erscheint ab Mittwoch 23:59 eine Sperre mit Code-Eingabe (siehe aufzeichnung.html),
   seit 6.12. ohne Enddatum (vorher bis Do 3.12.). Zum Schließen ein Datum bei ZU_AUFZEICHNUNG eintragen.
   Läuft im Browser jeder Besucherin, braucht keinen Server, keinen Rechner und keine geplante Aufgabe.
   Vorschau vorher: ?tore=zu (geschlossene Seite) · ?tore=code (Sperre der Aufzeichnung) · Danach trotzdem öffnen: ?tore=offen */
(function(){
  var ZU=Date.parse('2026-12-02T23:59:00+01:00');
  var ZU_AUFZEICHNUNG=Infinity; // z. B. Date.parse('2026-12-10T23:59:00+01:00')
  var aufz=/\/aufzeichnung(\.html)?$/.test(location.pathname);
  var grenze=aufz?ZU_AUFZEICHNUNG:ZU;
  var q=location.search||'';
  if(/[?&]tore=offen\b/.test(q))return;
  function zu(){location.replace('geschlossen'+q);}
  if(/[?&]tore=zu\b/.test(q)||Date.now()>=grenze){document.documentElement.style.visibility='hidden';zu();return;}
  var rest=grenze-Date.now();
  if(rest<2147483647)setTimeout(zu,rest); // Seite steht zur Uhrzeit offen: dann direkt umschalten
  if(aufz&&!/[?&]tore=code\b/.test(q)&&ZU-Date.now()>0&&ZU-Date.now()<2147483647)setTimeout(function(){location.reload();},ZU-Date.now()+500); // um Mi 23:59 Sperre zeigen
})();
