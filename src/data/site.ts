/**
 * Everything that is still to be decided is here. Leave a value empty and the site says that it is coming;
 * fill it in and the buttons and links appear by themselves, in every language.
 * The texts of the site are in src/i18n.
 */
export const site = {
  game: 'Tiny Kingdom: Elemental Siege',
  studio: 'BoraBayVR',

  /** Address of the game in the Meta Horizon Store, once Meta has published the page. */
  storeUrl: '',
  /** Where "Follow the Development" leads. Empty: to the contact section. */
  followUrl: '',

  /** Contact for players. */
  email: 'contact@borabayvr.com',
  discordUrl: '',
  social: [
    { name: 'YouTube', url: '' },
    { name: 'Instagram', url: '' },
    { name: 'TikTok', url: '' },
    { name: 'X', url: '' },
  ],

  /** Used by the privacy policy. Empty values show as marked gaps there. */
  privacy: {
    legalName: '',
    address: '',
    email: '',
    effectiveDate: '',
    retention: '',
    responseTime: '',
    ageGroup: '',
    /** Set to true once the policy was checked and every gap is filled. Removes the draft notice. */
    reviewed: false,
  },
}
