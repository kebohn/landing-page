// Pro Konto werden alle öffentlichen Repositories mit GitHub Pages geladen.
// fallback enthält die Startauswahl für den ersten Aufruf ohne GitHub-Verbindung.
const accounts = [
  {
    owner: "kebohn",
    label: "Persönlich",
    fallback: ["flat-search", "recipe-planer"],
  },
  {
    owner: "fachschaft-informatik-kst",
    label: "KST",
    fallback: [
      "graph-db",
      "ki-unterricht",
      "network-simulation",
      "sqlite-online-db",
    ],
  },
  { owner: "TBZ-Teaching", label: "TBZ", fallback: ["hivemq-cloud-example"] },
  { owner: "bzg-medical-informatics", label: "BZG", fallback: [] },
];

// Optionale Anpassungen. Ohne Eintrag gelten Name und Beschreibung von GitHub.
const projects = {
  "kebohn/flat-search": {
    title: "Wohnungsradar",
    description: "Mietwohnungen in der Stadt Zürich entdecken.",
  },
  "kebohn/recipe-planer": {
    title: "Rezeptplaner",
    description: "Wochenmenü planen und Einkaufsliste erstellen.",
  },
  "fachschaft-informatik-kst/graph-db": {
    title: "Graphdatenbanken",
    description: "Knoten und Beziehungen in Graphen erkunden.",
  },
  "fachschaft-informatik-kst/ki-unterricht": {
    title: "KI-Unterricht",
    description: "Kurse und Materialien zur künstlichen Intelligenz.",
    path: "kurse.html",
  },
  "fachschaft-informatik-kst/network-simulation": {
    title: "Netzwerksimulation",
    description: "Computernetzwerke simulieren.",
  },
  "fachschaft-informatik-kst/sqlite-online-db": {
    title: "SQLite Online",
    description: "SQL-Abfragen im Browser ausprobieren.",
  },
  "TBZ-Teaching/hivemq-cloud-example": {
    title: "HiveMQ Cloud",
    description: "Beispiel für die Kommunikation über MQTT.",
  },
  "TBZ-Teaching/faas-playground": { title: "FaaS Playground" },
  "TBZ-Teaching/bash-exercises": { title: "Bash-Übungen" },
  "bzg-medical-informatics/ki-radiologie-slides": {
    title: "KI in der Radiologie",
  },
  "bzg-medical-informatics/radiology-workflow-simulator": {
    title: "Radiologie-Simulator",
  },
};
