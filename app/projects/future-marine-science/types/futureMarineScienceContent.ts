export type FutureMarineScienceHero = {
  kicker: string;
  title: string;
  subtitle: string;
  supportingLine: string;
  scrollLabel: string;
};

export type FutureMarineScienceContent = {
  id: string;
  project: {
    projectId: number;
    projectKey: string;
  };
  gateTitle: string;
  hero?: FutureMarineScienceHero;
};
