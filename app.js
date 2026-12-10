(function () {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  // 1. 3D Parallax Hero (Ritratto LinkedIn)
  const heroStage = document.getElementById('heroParallax');
  if (heroStage && finePointer && !reducedMotion) {
    let raf = null;

    heroStage.addEventListener('mousemove', function (e) {
      const r = heroStage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        heroStage.style.transform = 'rotateY(' + (x * 8).toFixed(2) + 'deg) rotateX(' + (-y * 8).toFixed(2) + 'deg)';
      });
    });

    heroStage.addEventListener('mouseleave', function () {
      if (raf) cancelAnimationFrame(raf);
      heroStage.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }

  // 2. Contatori esperienza
  function formatIt(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  const statEls = document.querySelectorAll('[data-count]');
  function animateCount(el) {
    if (el.dataset.done) return;
    el.dataset.done = '1';
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    if (reducedMotion) {
      el.textContent = formatIt(target) + suffix;
      return;
    }
    const duration = 1100;
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = formatIt(target * eased) + suffix;
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });
    statEls.forEach(function (el) { obs.observe(el); });
  } else {
    statEls.forEach(animateCount);
  }

  // 3. Accordion Servizi
  const accPanels = document.querySelectorAll('.acc-panel');
  function openAcc(target) {
    accPanels.forEach(function (panel) {
      const isTarget = panel === target;
      panel.classList.toggle('is-open', isTarget);
      panel.setAttribute('aria-expanded', isTarget ? 'true' : 'false');
      const sign = panel.querySelector('.acc-footer span:last-child');
      if (sign) sign.textContent = isTarget ? '-' : '+';
    });
  }

  accPanels.forEach(function (panel) {
    panel.addEventListener('click', function () { openAcc(panel); });
    panel.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openAcc(panel);
      }
    });
  });

  // 4. Portfolio Multi-Esempio Prima / Dopo con mockup visivo
  const EXAMPLES = [
    {
      beforeBadge: 'Prima · Email automatica standard',
      beforeChrome: 'Oggetto: Benvenuta nella nostra newsletter',
      beforeTitle: 'Entra nel nostro mondo green',
      beforeBody: 'Grazie per esserti iscritta. Scopri le novità del catalogo e acquista subito la tua prossima pianta.',
      beforeSlots: [],
      beforeCta: 'Vai allo shop',
      beforeFoot: 'Ti sei iscritta per una guida gratuita e ti ritrovi subito davanti alla cassa.',
      afterBadge: 'Dopo · Riscrittura',
      afterChrome: 'Oggetto: La guida per scegliere una pianta che resista al tuo salotto',
      afterTitle: 'Parti dalla stanza in cui vuoi metterla',
      afterBody: 'A pagina 3 trovi come distinguere poca luce e luce indiretta, così scegli la pianta giusta senza portarti a casa un\'altra vittima del tuo pollice nero.',
      afterSlots: [],
      afterCta: 'Apri la guida alla stanza',
      afterFoot: 'Mantiene la promessa fatta nel modulo, mette il valore nelle prime due righe per i riassunti AI e porta al catalogo chi è pronto.'
    },
    {
      beforeBadge: 'Prima · Email automatica standard',
      beforeChrome: 'Oggetto: Hai dimenticato qualcosa nel carrello',
      beforeTitle: 'Torna a completare il tuo ordine',
      beforeBody: 'I nostri prodotti stanno andando a ruba. Clicca qui sotto per concludere subito l\'acquisto prima che finiscano.',
      beforeSlots: [],
      beforeCta: 'Torna al carrello',
      beforeFoot: 'Sembra scritta da un robot e non risponde al motivo per cui l\'utente ha chiuso la scheda.',
      afterBadge: 'Dopo · Riscrittura',
      afterChrome: 'Oggetto: Le crocchette sono ancora nel carrello',
      afterTitle: 'Hai lasciato le crocchette nel carrello',
      afterBody: 'Se hai chiuso la pagina alle 14 perché non eri sicuro del formato del sacco o dei tempi di spedizione, rispondi pure a questa email: se confermi entro le 17 il pacco parte domani mattina.',
      afterSlots: [],
      afterCta: 'Riprendi l\'ordine',
      afterFoot: 'Risponde all\'obiezione pratica sul momento e apre un contatto umano invece di forzare lo sconto.'
    },
    {
      beforeBadge: 'Prima · Scheda catalogo standard',
      beforeChrome: 'arredoufficio.it · Sedia da studio',
      beforeTitle: 'Sedia ergonomica dal design curato per ogni ambiente',
      beforeBody: 'Linee essenziali e materiali selezionati per accompagnarti durante la giornata di lavoro in ufficio o a casa.',
      beforeSlots: [],
      beforeCta: 'Aggiungi al carrello',
      beforeFoot: 'Chi passa otto ore davanti al monitor vuole sapere se alle cinque avrà ancora mal di schiena, e qui non trova una risposta.',
      afterBadge: 'Dopo · Riscrittura',
      afterChrome: 'arredoufficio.it · Sedia da studio',
      afterTitle: 'Alle sei di sera ti alzi dalla scrivania senza la schiena bloccata',
      afterBody: 'Schienale regolabile sull\'altezza della tua colonna, seduta traspirante anche ad agosto e braccioli che rientrano sotto al tavolo quando finisci di lavorare. Arriva già montata al novanta per cento: ti bastano quattro viti.',
      afterSlots: [],
      afterCta: 'Vedi le misure e i tessuti',
      afterFoot: 'Risponde ai dubbi pratici di chi ci lavorerà sopra tutti i giorni, incluse le viti da avvitare.'
    },
    {
      beforeBadge: 'Prima · Traduzione letterale',
      beforeChrome: 'App prenotazioni · Stringa originale: "Free"',
      beforeTitle: 'Calendario orari tradotto fuori contesto',
      beforeBody: 'Su un foglio Excel la parola inglese "Free" è stata tradotta alla lettera con "Gratis" anche sotto le fasce orarie:',
      beforeSlots: ['09:30 · Gratis', '11:00 · Gratis', '15:00 · Gratis'],
      beforeCta: 'Prenota gratis',
      beforeFoot: 'Chi apre l\'app pensa che la seduta non si paghi.',
      afterBadge: 'Dopo · Localizzazione su interfaccia',
      afterChrome: 'App prenotazioni · Controllo su contesto UI',
      afterTitle: 'Una parola diversa in base a dove compare sullo schermo',
      afterBody: 'Prima di consegnare controllo sempre la schermata dell\'app, come faccio su progetti quali Kidslox, Lake, Skillz e Bay Bell:',
      afterSlots: ['09:30 · Disponibile', '11:00 · Disponibile', '15:00 · Disponibile'],
      afterCta: 'Prenota orario',
      afterFoot: '"Gratis" resta solo nella pagina prezzi, così nessun utente fraintende cosa sta cliccando.'
    }
  ];

  const baRange = document.getElementById('baRange');
  const baBefore = document.getElementById('baBefore');
  const baDivider = document.getElementById('baDivider');
  const baButtons = document.querySelectorAll('[data-ba]');
  const exTabs = document.querySelectorAll('[data-example]');

  const elMap = {
    beforeBadge: document.getElementById('exBeforeBadge'),
    beforeChrome: document.getElementById('exBeforeChrome'),
    beforeTitle: document.getElementById('exBeforeTitle'),
    beforeBody: document.getElementById('exBeforeBody'),
    beforeSlots: document.getElementById('exBeforeSlots'),
    beforeCta: document.getElementById('exBeforeCta'),
    beforeFoot: document.getElementById('exBeforeFoot'),
    afterBadge: document.getElementById('exAfterBadge'),
    afterChrome: document.getElementById('exAfterChrome'),
    afterTitle: document.getElementById('exAfterTitle'),
    afterBody: document.getElementById('exAfterBody'),
    afterSlots: document.getElementById('exAfterSlots'),
    afterCta: document.getElementById('exAfterCta'),
    afterFoot: document.getElementById('exAfterFoot')
  };

  function renderSlots(container, items) {
    if (!container) return;
    container.innerHTML = '';
    if (!items || items.length === 0) {
      container.style.display = 'none';
      return;
    }
    container.style.display = 'flex';
    items.forEach(function (txt) {
      const span = document.createElement('span');
      span.className = 'ui-slot-chip';
      span.textContent = txt;
      container.appendChild(span);
    });
  }

  function setBa(val) {
    const pct = Math.max(0, Math.min(100, Number(val)));
    baBefore.style.clipPath = 'inset(0 ' + (100 - pct) + '% 0 0)';
    baDivider.style.left = pct + '%';
    baDivider.style.opacity = (pct === 0 || pct === 100) ? '0' : '1';
    baRange.value = pct;
    baButtons.forEach(function (b) {
      b.setAttribute('aria-pressed', Number(b.dataset.ba) === pct ? 'true' : 'false');
    });
  }

  function loadExample(idx) {
    const item = EXAMPLES[idx];
    if (!item) return;
    ['beforeBadge', 'beforeChrome', 'beforeTitle', 'beforeBody', 'beforeCta', 'beforeFoot',
     'afterBadge', 'afterChrome', 'afterTitle', 'afterBody', 'afterCta', 'afterFoot'].forEach(function (k) {
      if (elMap[k]) elMap[k].textContent = item[k];
    });
    renderSlots(elMap.beforeSlots, item.beforeSlots);
    renderSlots(elMap.afterSlots, item.afterSlots);

    exTabs.forEach(function (tab) {
      tab.setAttribute('aria-selected', Number(tab.dataset.example) === idx ? 'true' : 'false');
    });
  }

  if (baRange) {
    baRange.addEventListener('input', function (e) { setBa(e.target.value); });
    baButtons.forEach(function (b) {
      b.addEventListener('click', function () { setBa(b.dataset.ba); });
    });
    exTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        loadExample(Number(tab.dataset.example));
      });
    });
    setBa(50);
    loadExample(0);
  }

  // 5. Percorso: composizione automatica allo scroll
  const journeySection = document.getElementById('percorso');
  const journeyStage = document.getElementById('journeyStage');
  if (journeySection && journeyStage) {
    if (reducedMotion) {
      journeyStage.style.setProperty('--jp', '1');
    } else {
      let jRaf = null;
      function updateJourney() {
        const rect = journeySection.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - vh * 0.5);
        const sweetSpot = vh * 0.08;
        const fadeRange = vh * 0.65;
        const progress = Math.max(0, Math.min(1, 1 - (dist - sweetSpot) / fadeRange));
        journeyStage.style.setProperty('--jp', progress.toFixed(3));
      }
      window.addEventListener('scroll', function () {
        if (jRaf) cancelAnimationFrame(jRaf);
        jRaf = requestAnimationFrame(updateJourney);
      }, { passive: true });
      updateJourney();
    }
  }

  // 6. Bottoni Venom
  if (finePointer && !reducedMotion) {
    document.querySelectorAll('[data-venom]').forEach(function (slot) {
      const btn = slot.querySelector('.venom-btn');
      const blobs = slot.querySelectorAll('.venom-blob');

      slot.addEventListener('mousemove', function (e) {
        const r = slot.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        btn.style.transform = 'translate3d(' + (dx * 0.08).toFixed(1) + 'px, ' + (dy * 0.14).toFixed(1) + 'px, 0)';

        blobs.forEach(function (blob, i) {
          const factor = (i + 1) * 0.24;
          const spreadX = (i - 1) * 28;
          const spreadY = (i === 1 ? -18 : 16);
          blob.style.transform = 'translate(calc(-50% + ' + (dx * factor + spreadX).toFixed(1) + 'px), calc(-50% + ' + (dy * factor + spreadY).toFixed(1) + 'px)) scale(' + (1.1 - i * 0.2) + ')';
        });
      });

      slot.addEventListener('mouseleave', function () {
        btn.style.transform = 'translate3d(0, 0, 0)';
        blobs.forEach(function (blob) {
          blob.style.transform = 'translate(-50%, -50%) scale(0.4)';
        });
      });
    });
  }
})();
