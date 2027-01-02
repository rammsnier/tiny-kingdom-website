import type { ElementId } from '../data/elements'
import type { GalleryKind } from '../data/gallery'
import type { SceneId } from '../data/story'

/** A paragraph, or a list. `**bold**`, `[[a marked gap]]` and `{value}` work inside. */
export type PolicyBlock = string | string[]

/**
 * English is the original. The other files have the same shape, so a missing text is an error when building.
 * To change a sentence, change it in all five files.
 */
export const en = {
  meta: {
    title: 'Tiny Kingdom: Elemental Siege | BoraBayVR',
    description: 'Discover Tiny Kingdom: Elemental Siege, a charming fantasy VR and mixed reality game for Meta Quest 3 and Quest 3S.',
    privacyTitle: 'Privacy Policy | Tiny Kingdom: Elemental Siege',
    privacyDescription: 'How Tiny Kingdom: Elemental Siege, a game by BoraBayVR, handles information.',
    notFoundTitle: 'Page not found | Tiny Kingdom: Elemental Siege',
    notFoundDescription: 'This page does not exist.',
  },
  nav: {
    skip: 'Skip to content',
    label: 'Main',
    menu: 'Menu',
    close: 'Close',
    language: 'Language',
    about: 'The game',
    story: 'Story',
    elements: 'Elements',
    enemies: 'Enemies',
    features: 'Features',
    gallery: 'Gallery',
    contact: 'Contact',
    soon: 'Coming soon',
    get: 'Get the game',
  },
  hero: {
    tagline: ['Defend your kingdom.', 'Master the elements.'],
    discover: 'Discover the Game',
    soon: 'Coming Soon to Meta Quest',
    get: 'Get it on Meta Quest',
  },
  promo: { title: 'See the kingdom take flight', play: 'Play the video', label: 'Promotional video of Tiny Kingdom: Elemental Siege' },
  about: {
    title: 'A very small kingdom with very big problems',
    text: 'Tiny Kingdom: Elemental Siege is a charming mixed reality and virtual reality game where players defend a floating kingdom against elemental enemies. Wield a powerful elemental slingshot, master the forces of nature, and protect your growing island kingdom.',
    alt: 'The hero, Perla and the kingdom’s archers defend the walls while three dragons and a stone golem attack',
    points: [
      ['Mixed Reality gameplay', 'The island floats in your own room.'],
      ['Elemental slingshot combat', 'Pull, aim and let go with your own hands.'],
      ['A floating island kingdom', 'A castle, a village and the people who live there.'],
      ['Kingdom expansion', 'New land joins the island as you go.'],
      ['Fantasy enemies', 'Dragons above, golems and mini-golems below.'],
      ['Immersive VR gameplay', 'Or leave the room behind for an open sea and sky.'],
    ],
  },
  story: {
    part: 'Prologue',
    title: 'The hero of the fifteen islands',
    label: 'The story, page by page',
    previous: 'Back',
    next: 'Next',
    begin: 'Take up the slingshot',
    scenes: {
      home: {
        text: 'Fifteen islands floated above a turquoise sea, joined by bridges. On the smallest of them, a boy was happy.',
        alt: 'A boy runs through a flowering village on a floating island while his parents smile at him',
      },
      attack: {
        text: 'Then the Dragon King seized the crown that kept fire, ice, electricity and earth at peace. At dawn his dragons fell upon the islands.',
        alt: 'A dragon sets the village on fire while the boy’s parents hold him close',
      },
      escape: {
        text: 'That morning the boy lost everything: his home, his village and the way back.',
        alt: 'The boy runs in tears toward a small boat, with the burning village behind him',
      },
      ruins: {
        text: 'All he had left was a red scarf, a pair of goggles and a boat. It carried him to ruins that everyone had forgotten.',
        alt: 'The boy steps ashore on a quiet island with overgrown stone arches and giant trees',
      },
      training: {
        text: 'With an old wooden slingshot, he learned to let the four elements fly.',
        alt: 'The boy draws his slingshot, surrounded by fire, ice, lightning and earth, in front of four targets',
      },
      perla: {
        text: 'He was not alone. A small dragon had fled from the Dragon King because she did not want to hurt anyone. “I’ll call you Perla,” he said.',
        alt: 'The boy kneels in the grass and holds out his hand to Perla, a small pink dragon with a red collar',
      },
      horizon: {
        text: 'From the cliff they saw that the kingdom was still burning.',
        alt: 'Perla and the boy stand on a cliff and look at a burning town on a floating island',
      },
      flight: {
        text: 'Free the fifteen islands, reach King’s Island and bring back the crown. From here on, the story is yours.',
        alt: 'The boy rides through the clouds on Perla toward the burning kingdom, slingshot in hand',
      },
    } as Record<SceneId, { text: string; alt: string }>,
  },
  elements: {
    title: 'Four elements, one slingshot',
    text: 'Every orb does something different. Pick a banner to load it, then try a shot below.',
    names: { fire: 'Fire', ice: 'Ice', electricity: 'Electricity', earth: 'Earth' } as Record<ElementId, string>,
    effects: {
      fire: 'Powerful impact and burning damage.',
      ice: 'Slow and freeze enemies.',
      electricity: 'Chain attacks between enemies.',
      earth: 'Break enemy armor.',
    } as Record<ElementId, string>,
    hint: 'Pull back, aim and let go.',
    grip: 'Slingshot. Aim with the arrow keys and shoot with the space bar.',
    hits: {
      fire: 'Hit! It keeps burning.',
      ice: 'Hit! Frozen for a moment.',
      electricity: 'Hit! Lightning jumps to the others.',
      earth: 'Hit! The armor breaks.',
    } as Record<ElementId, string>,
  },
  enemies: {
    title: 'The siege has begun',
    text: 'Three kinds of trouble want your castle. None of them knock.',
    alt: 'Three dragons, a giant golem and two mini-golems fight the hero and his guards on the bridge to the castle',
    dragons: {
      name: 'Dragons',
      text: 'They circle the island, dive at the village and answer your shots with their own. Shoot them down, or stop what they throw while it is still in the air.',
      alt: 'A red dragon in flight with wide wings and fire in its mouth',
    },
    golems: {
      name: 'Golems',
      text: 'Walking boulders with thick armor and little patience. Earth is the element that breaks it open.',
      alt: 'A huge stone golem charging with both fists ready',
    },
    miniGolems: {
      name: 'Mini-golems',
      text: 'Small, stubborn and rarely alone. They climb out of the ground and head straight for the houses.',
      alt: 'A smaller golem with jagged teeth carrying a boulder',
    },
  },
  features: {
    title: 'Your room, or a world of its own',
    text: 'What we are building for the headset. The game is still in development, so details can change before release.',
    mr: {
      name: 'Mixed Reality Gameplay',
      text: 'Choose where the island goes, then walk around it. Your furniture stays where it is.',
      note: 'Illustration with a model from the game.',
      alt: 'The game’s village island floating above a living room table',
    },
    combat: {
      name: 'Elemental Combat',
      text: 'Orbs are limited. Pick the right one, or use two elements on the same enemy and see what they do together.',
      alt: 'The hero aims his slingshot at a charging golem while three dragons breathe ice, fire and green flame',
    },
    growth: {
      name: 'Kingdom Expansion',
      text: 'It starts with a few houses. New land brings more homes, a windmill and fields, and more to protect.',
      note: 'Early models from development.',
      altBefore: 'The island at the start: a castle and three houses',
      altAfter: 'The island later: more houses, a windmill and a farm on new land',
    },
    vr: {
      name: 'VR Mode',
      text: 'Prefer to leave the room? Stand on your own little island in the open sea.',
      note: 'Image from a development build.',
      alt: 'A gloved hand with a slingshot above the village and the sea',
    },
    world: {
      name: 'Immersive Fantasy World',
      text: 'Waterfalls, windmills and villagers who go indoors when a dragon flies over.',
      alt: 'The floating kingdom at sunset',
    },
    campaign: {
      name: 'Progressive Campaign',
      text: 'Travel from island to island: ice ruins, crystal mines, lava fields. New landscapes, missions and weather wait along the way.',
      label: 'Artwork of campaign islands',
    },
  },
  friend: {
    title: 'Not every dragon is an enemy',
    text: 'Perla would rather help. Set her free and she fights at your side, keeps you company between battles, and expects to be petted for it.',
    alt: 'The hero smiles at Perla, a small pink dragon with a red collar',
  },
  gallery: {
    title: 'Gallery',
    text: 'Artwork and first images from development. Captures from the headset will take the marked places.',
    filter: 'Show in the gallery',
    all: 'Everything',
    kinds: {
      artwork: 'Artwork',
      gameplay: 'Gameplay',
      'mixed-reality': 'Mixed reality',
      'virtual-reality': 'Virtual reality',
      video: 'Videos',
    } as Record<GalleryKind, string>,
    placeholder: 'Placeholder',
    needs: {
      artwork: 'Artwork to be added',
      gameplay: 'Gameplay capture to be added',
      'mixed-reality': 'Mixed reality capture to be added',
      'virtual-reality': 'Virtual reality capture to be added',
      video: 'Video to be added',
    } as Record<GalleryKind, string>,
    notes: { art: 'Official artwork', build: 'Image from a development build', animated: 'Animated artwork, not gameplay' },
    open: 'Open',
    previous: 'Previous',
    next: 'Next',
    close: 'Close',
  },
  quest: {
    title: 'Designed for Meta Quest',
    text: 'Built for color passthrough and two Touch controllers. One hand holds the slingshot, the other pulls the band.',
    follow: 'Follow the Development',
    store: 'View in the Meta Horizon Store',
    soon: 'Not released yet. The Meta Horizon Store page will be linked here.',
  },
  contact: {
    title: 'Send word to the castle',
    text: '{studio} is the studio behind Tiny Kingdom.',
    logoAlt: 'BoraBayVR Game Studio logo on a tropical island',
    email: { name: 'Email', text: 'Questions, press and support.', missing: 'Address to be announced' },
    discord: { name: 'Discord', text: 'Talk to us and to other players.', missing: 'Server to be announced', link: 'Join the server' },
    social: { name: 'Social media', text: 'News and short clips.', missing: 'Channels to be announced' },
    store: { name: 'Meta Horizon Store', text: 'Where the game will be.', missing: 'Page to be announced', link: 'Open the store page' },
    form: {
      title: 'Write to us',
      name: 'Your name',
      email: 'Your email',
      message: 'Your message',
      send: 'Send message',
      sending: 'Sending…',
      sent: 'Your message is on its way. Thank you!',
      note: 'We use your details only to answer you.',
      errors: {
        name: 'Write your name.',
        email: 'Write an email address like name@example.com.',
        message: 'Write between 10 and 5000 characters.',
        links: 'Use 3 links at most.',
        tooMany: 'You have sent several messages. Try again in a few minutes.',
        failed: 'The message was not sent. Try again in a moment.',
      },
    },
  },
  footer: {
    label: 'Footer',
    text: 'A game by {studio}. In development for Meta Quest 3 and Meta Quest 3S.',
    privacy: 'Privacy Policy',
    contact: 'Contact',
    social: 'Social channels coming soon',
    legal: 'All rights reserved. Meta, Meta Quest and Meta Horizon are trademarks of Meta Platforms, Inc.',
  },
  notFound: { title: 'This island drifted away', text: 'There is no page at this address.', back: 'Back to the kingdom' },
  policy: {
    title: 'Privacy Policy',
    validFrom: 'Valid from:',
    draft:
      '**Draft.** This policy is being prepared for release. The marked parts are not final and will be completed and checked before the game is published.',
    /** Shown above a translated policy. Empty in the original. */
    original: '',
    gaps: {
      effectiveDate: 'date',
      legalName: 'legal name of the company or person',
      address: 'postal address',
      email: 'privacy contact email',
      retention: 'period',
      responseTime: 'response time',
      ageGroup: 'age group declared in the Meta dashboard',
    },
    parts: [
      {
        id: 'who',
        title: 'Who we are',
        body: [
          '{game} (“the game”) is made by {studio} (“we”), operated by {legalName}, {address}. This policy covers the game on Meta Quest and this website.',
        ],
      },
      {
        id: 'collected',
        title: 'Information collected',
        body: [
          'The game is designed to work with the following information. Before release we will confirm this list against the final version.',
          [
            '**Game progress.** Levels, points, upgrades, scores and settings are saved on your headset so that you can continue where you stopped.',
            '**Room information.** In mixed reality, and only with your permission, the game uses the headset’s room data to find a place for the island and keep it there.',
            '**Headset and controller movement.** Used while you play, to show the world and your hands in the right place.',
            '**Device and usage information.** [[to be confirmed: whether the final version or its components send crash reports, analytics or account identifiers]]',
          ],
          '**This website** has no accounts, advertising or analytics scripts, and does not set cookies of its own. If you choose a language, that choice is saved in your browser and is not sent to us. Our hosting provider may process technical data such as your IP address to deliver the site and keep it secure. If you write to us, with the contact form or by email, we receive your name, your email address and what you tell us.',
        ],
      },
      {
        id: 'usage',
        title: 'How data is used',
        body: [
          [
            'To run the game and save your progress.',
            'To place the island in your room in mixed reality.',
            'To answer you when you contact us.',
            '[[other purposes, if the final version has any, and the legal basis for each where the law requires one]]',
          ],
        ],
      },
      {
        id: 'third',
        title: 'Third-party services',
        body: [
          [
            '**Meta Platforms.** The headset, its system software and the Meta Horizon Store belong to Meta, which may collect data under its own privacy policy.',
            '**Cloudflare.** Hosts this website.',
            '**Brevo.** Delivers the messages from this website’s contact form to us.',
            '**Game engine and development kits.** The game is made with Unity and Meta’s development kits. [[to be confirmed: which data, if any, they process in the final version]]',
          ],
        ],
      },
      {
        id: 'retention',
        title: 'Data retention',
        body: ['Data saved on your headset stays there until you delete it or uninstall the game. We keep messages you send us for {retention}.'],
      },
      {
        id: 'deletion',
        title: 'Requesting deletion of your data',
        body: [
          'To delete what is stored on your headset, uninstall the game. You can withdraw the room permission in the headset’s settings at any time.',
          'To ask us to delete, correct or give you a copy of personal data that we hold, write to {email} with the subject “Data request”. We answer within {responseTime}. Depending on where you live, you may also complain to your data protection authority.',
        ],
      },
      {
        id: 'children',
        title: 'Children',
        body: ['The game is intended for {ageGroup}. Meta’s own age rules for its headsets and accounts also apply.'],
      },
      { id: 'changes', title: 'Changes to this policy', body: ['We will publish changes on this page and update the date at the top.'] },
      { id: 'policy-contact', title: 'Contact information', body: ['{legalName}', '{address}', '{email}'] },
    ] as { id: string; title: string; body: PolicyBlock[] }[],
  },
}

export type Texts = typeof en
