/* Runde 58 (Nutzer-Rückmeldung: "Kannst du bei den koordinatensystemen
   auch eine Lupe einbauen dass man sie groß machen kann und in der Lupe
   dann auch die Funktionsvorschrift einblenden?"): eigenständige, von der
   Malkreuz-Lupe (siehe createAndockRasterUI, .malkreuz-host--vergroessert)
   bewusst UNABHÄNGIGE Lupe für rein darstellende Inhalte. Dort ist die Lupe
   eng mit der Malkreuz-eigenen Drag&Drop-Struktur verzahnt (Paletten,
   Ketten, mehrere Einzel-Lupen mit gegenseitiger Sperre); hier gibt es
   nichts dergleichen – `hostEl` zeigt nur eine statische SVG-Grafik –,
   daher eine deutlich einfachere, eigene Variante nach demselben
   Grundprinzip: `hostEl` wird per CSS-Klasse selbst zum fixierten
   Vollbild-Panel (kein Klonen, dieselben Elemente bleiben erhalten).
   `opts.kontextEl` (hier: die "y = ..."-Funktionsvorschrift) wird beim
   Öffnen an den Anfang von `hostEl` verschoben und beim Schließen exakt an
   seine ursprüngliche Stelle zurückgestellt (dieselbe Technik wie
   verschiebeInLupeKontext/stelleLupeKontextWieder dort). */
export function erzeugeEinfacheLupe(hostEl, btnEl, opts={}){
  let backdropEl = null;
  let kontextSlotEl = null;
  let verschobenesElement = null; // {el, parent, next}

  function schliesse(){
    if(!hostEl.classList.contains('einfache-lupe-host--vergroessert')) return;
    hostEl.classList.remove('einfache-lupe-host--vergroessert');
    if(verschobenesElement){
      const { el, parent, next } = verschobenesElement;
      if(next && next.parentNode===parent) parent.insertBefore(el, next);
      else parent.appendChild(el);
      verschobenesElement = null;
    }
    kontextSlotEl?.remove();
    kontextSlotEl = null;
    backdropEl?.remove();
    backdropEl = null;
    document.removeEventListener('keydown', onKeydown);
    btnEl.textContent = '🔍';
    btnEl.setAttribute('aria-label', opts.oeffnenLabel ?? 'Vergrößern');
    btnEl.title = opts.oeffnenLabel ?? 'Vergrößern';
  }
  function onKeydown(event){ if(event.key==='Escape') schliesse(); }
  function oeffne(){
    hostEl.classList.add('einfache-lupe-host--vergroessert');
    const kontextEl = opts.kontextEl;
    if(kontextEl){
      kontextSlotEl = document.createElement('div');
      kontextSlotEl.className = 'einfache-lupe-host__kontext';
      verschobenesElement = { el: kontextEl, parent: kontextEl.parentNode, next: kontextEl.nextSibling };
      kontextSlotEl.appendChild(kontextEl);
      hostEl.insertBefore(kontextSlotEl, hostEl.firstChild);
    }
    backdropEl = document.createElement('div');
    backdropEl.className = 'einfache-lupe-backdrop';
    backdropEl.addEventListener('click', schliesse);
    document.body.appendChild(backdropEl);
    document.addEventListener('keydown', onKeydown);
    btnEl.textContent = '✕';
    btnEl.setAttribute('aria-label', opts.schliessenLabel ?? 'Verkleinern');
    btnEl.title = opts.schliessenLabel ?? 'Verkleinern';
  }
  btnEl.addEventListener('click', () => {
    if(hostEl.classList.contains('einfache-lupe-host--vergroessert')) schliesse();
    else oeffne();
  });
}
