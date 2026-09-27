(() => {
  "use strict";

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Questi scenari sono esclusivamente dimostrativi: nessuna API e nessun dato cliente.
  const scenarios = {
    booking: {
      kicker: "PRENOTAZIONE",
      title: "Una richiesta.\nUn orario. Fatto.",
      description:
        "Il cliente indica ciò di cui ha bisogno. Synkris è pensato per proporre le disponibilità e accompagnarlo fino alla conferma.",
      message: "«Vorrei prenotare per domani pomeriggio.»",
      dashboard: "La giornata, in ordine.",
      time: "14:30",
      event: "Nuovo appuntamento",
      detail: "Trattamento · Operatore 01",
      status: "Una conversazione diventa un appuntamento.",
    },
    reschedule: {
      kicker: "SPOSTAMENTO",
      title: "I programmi cambiano.\nL’agenda li segue.",
      description:
        "Un imprevisto non dovrebbe diventare una lunga serie di messaggi. L’obiettivo è trovare un nuovo orario e aggiornare l’appuntamento in agenda.",
      message: "«Possiamo spostare l’appuntamento alle 15?»",
      dashboard: "Un nuovo orario, tutto chiaro.",
      time: "15:00",
      event: "Appuntamento spostato",
      detail: "Trattamento · dalle 14:30 alle 15:00",
      status: "La nuova disponibilità prende il posto della precedente.",
    },
    overview: {
      kicker: "SUPERVISIONE",
      title: "La giornata a colpo d’occhio.\nIl controllo, a te.",
      description:
        "Un pannello pensato per avere una visione degli appuntamenti e degli operatori. Per sapere cosa succede e intervenire quando è necessario.",
      message: "«Come sono organizzati gli appuntamenti di domani?»",
      dashboard: "Tutto il team, una sola vista.",
      time: "14:30",
      event: "Appuntamento confermato",
      detail: "Trattamento · Operatore 01",
      status: "Appuntamenti e operatori nello stesso spazio di lavoro.",
    },
  };
  const tablist = document.querySelector('[role="tablist"]');
  const tabs = Array.from(document.querySelectorAll("[data-scenario]"));
  const panel = document.getElementById("demo-panel");
  if (!tablist || !panel || !tabs.length) return;

  const targets = {
    kicker: "demo-kicker",
    title: "demo-title",
    description: "demo-description",
    message: "demo-message",
    dashboard: "dashboard-title",
    time: "event-time",
    event: "event-title",
    detail: "event-detail",
    status: "dashboard-status",
  };

  const activate = (tab, moveFocus = false) => {
    const scenario = scenarios[tab.dataset.scenario];
    if (!scenario) return;
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    for (const [key, id] of Object.entries(targets)) {
      document.getElementById(id).textContent = scenario[key];
    }
    panel.setAttribute("aria-labelledby", tab.id);
    if (moveFocus) tab.focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", (event) => {
      let target;
      if (event.key === "ArrowRight") target = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft")
        target = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") target = 0;
      if (event.key === "End") target = tabs.length - 1;
      if (target === undefined) return;
      event.preventDefault();
      activate(tabs[target], true);
    });
  });
  tablist.hidden = false;
})();
