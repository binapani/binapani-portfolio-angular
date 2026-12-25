
export interface Game {
  id: string;
  name: string;
  description: string;
  developerName: string;
  supportEmail: string;
  icon: string;

  privacyPolicy: {
    effectiveDate: string;
    lastUpdated: string;
    dataCollected: string[];
    dataUsage: string[];
    thirdPartyServices: string[];
    retention: string;
    deletion: string;
    childrenPrivacy: string;
  };

  legal: {
    terms: string;
    dataDeletion: string;
    support: string;
  };
}
