
import { Game } from '../core/models/game.model';

export const GAMES: Game[] = [
  {
    id: 'sky-catch',
    name: 'Sky Catch',
    description: 'A mobile arcade game.',
     developerName: 'CC Game Studio',
    supportEmail: 'welcome2bina@gmail.com',
    icon: 'assets/games/sky-catch/sky-catch-icon.png',

    privacyPolicy: {
      effectiveDate: 'December 25, 2026',
      lastUpdated: 'December 25, 2026',
      dataCollected: [],
      dataUsage: [],
      thirdPartyServices: [],
      retention: 'Information is retained only as long as necessary for the purposes for which it was collected.',
      deletion: 'For data deletion requests, contact welcome2bina@gmail.com.',
      childrenPrivacy: 'The game does not knowingly request personal information directly from children.'
    },

    legal: {
      terms: 'Sky Catch terms and conditions go here.',
      dataDeletion: 'Sky Catch data deletion instructions go here.',
      support: 'Contact Sky Catch support at welcome2bina@gmail.com.'
    }
  },

  {
    id: 'color-rush',
    name: 'Color Rush',
    description: 'A colourful mobile arcade game.',
    developerName: 'CC Game Studio',
    supportEmail: 'welcome2bina@gmail.com',
    icon: 'assets/games/color-rush/color-rush-icon.png',

    privacyPolicy: {
      effectiveDate: 'December 25, 2026',
      lastUpdated: 'December 25, 2026',
      dataCollected: [],
      dataUsage: [],
      thirdPartyServices: [],
      retention: 'Information is retained only as long as necessary for the purposes for which it was collected.',
      deletion: 'For data deletion requests, contact welcome2bina@gmail.com.',
      childrenPrivacy: 'The game does not knowingly request personal information directly from children.'
    },

    legal: {
      terms: 'Color Rush terms and conditions go here.',
      dataDeletion: 'Color Rush data deletion instructions go here.',
      support: 'Contact Color Rush support at welcome2bina@gmail.com.'
    }
  }
];
