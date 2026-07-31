export type Lang = "ru" | "be";

export type Dictionary = {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    map: string;
    quiz: string;
    share: string;
    diploma: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    text: string;
    cta: string;
    ctaHint: string;
    statsPlaces: string;
    statsMap: string;
    statsFor: string;
  };
  map: {
    title: string;
    subtitle: string;
    loading: string;
    search: string;
    type: string;
    allTypes: string;
    allRegions: string;
    all: string;
    startTour: string;
    stopTour: string;
    share: string;
    progress: string;
    resetProgress: string;
    places: string;
    resetFilters: string;
    empty: string;
    openCard: string;
    notVisited: string;
    visited: string;
    selected: string;
    scheme: string;
    satellite: string;
    fitAll: string;
    fitAllTitle: string;
    routes: string;
    routeAll: string;
    routePoozerie: string;
    routePolesie: string;
    routeSymbols: string;
    routePoozerieDesc: string;
    routePolesieDesc: string;
    routeSymbolsDesc: string;
    listShow: string;
    listHide: string;
  };
  tour: {
    mode: string;
    step: string;
    open: string;
    exit: string;
    back: string;
    next: string;
    finish: string;
  };
  modal: {
    history: string;
    facts: string;
    media: string;
    significance: string;
    historyTitle: string;
    factsTitle: string;
    mediaTitle: string;
    significanceTitle: string;
    sources: string;
    officialMedia: string;
    quote: string;
    close: string;
    mediaSoon: string;
    mediaSoonHint: string;
    watchVideo: string;
    photoN: string;
  };
  how: {
    title: string;
    subtitle: string;
    s1t: string;
    s1d: string;
    s2t: string;
    s2d: string;
    s3t: string;
    s3d: string;
    s4t: string;
    s4d: string;
  };
  quiz: {
    badge: string;
    title: string;
    subtitle: string;
    questionOf: string;
    back: string;
    next: string;
    result: string;
    yourResult: string;
    again: string;
    perfect: string;
    good: string;
    tryAgain: string;
  };
  diploma: {
    title: string;
    subtitle: string;
    awarded: string;
    for: string;
    places: string;
    quiz: string;
    date: string;
    download: string;
    print: string;
    close: string;
    open: string;
    locked: string;
    lockedHint: string;
    namePlaceholder: string;
    nameLabel: string;
  };
  hint: {
    title: string;
    text: string;
    gotIt: string;
  };
  footer: {
    tagline: string;
    made: string;
  };
  share: {
    copied: string;
    thanks: string;
    fail: string;
  };
  stats: {
    places: string;
    placesHint: string;
    regions: string;
    regionsHint: string;
    year: string;
    yearHint: string;
    secrets: string;
    secretsHint: string;
  };
};
