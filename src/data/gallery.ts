import type { LocalText } from '../i18n'

/**
 * The gallery. To add a picture or video:
 *   1. Put the file in public/images/gallery or public/videos.
 *   2. Add an entry below, or give a placeholder a `src`.
 * Nothing else has to change.
 *
 * `title` and `alt` can be one text for all languages, or one for each: { en: 'Castle', es: 'Castillo' }.
 */
export type GalleryKind = 'artwork' | 'gameplay' | 'mixed-reality' | 'virtual-reality' | 'video'

export interface GalleryItem {
  kind: GalleryKind
  /** Leave out to show a clearly marked placeholder. */
  src?: string
  title?: LocalText
  alt?: LocalText
  /** Smaller version for the grid. Optional. */
  thumb?: string
  /** For videos: the picture before it plays. */
  poster?: string
  /** Says what kind of picture it is: official artwork, an image from a development build, or animated artwork. */
  note?: 'art' | 'build' | 'animated'
}

export const galleryKinds: GalleryKind[] = ['artwork', 'gameplay', 'mixed-reality', 'virtual-reality', 'video']

const art = (name: string, title: LocalText, alt: LocalText): GalleryItem => ({
  kind: 'artwork',
  title,
  alt,
  src: `/images/art/${name}.webp`,
  thumb: `/images/art/${name}-sm.webp`,
  note: 'art',
})

export const gallery: GalleryItem[] = [
  art(
    'battle-towers',
    { en: 'Hold the walls', es: 'Defended las murallas', de: 'Haltet die Mauern', pt: 'Defendam as muralhas', pl: 'Utrzymać mury' },
    {
      en: 'The hero, Perla and the kingdom’s archers defend the walls while three dragons and a stone golem attack',
      es: 'El héroe, Perla y los arqueros del reino defienden las murallas mientras atacan tres dragones y un golem de piedra',
      de: 'Der Held, Perla und die Bogenschützen des Reichs verteidigen die Mauern gegen drei Drachen und einen Steingolem',
      pt: 'O herói, Perla e os arqueiros do reino defendem as muralhas enquanto três dragões e um golem de pedra atacam',
      pl: 'Bohater, Perla i łucznicy królestwa bronią murów przed trzema smokami i kamiennym golemem',
    },
  ),
  art(
    'battle-meadow',
    { en: 'Ice, fire and stone', es: 'Hielo, fuego y piedra', de: 'Eis, Feuer und Stein', pt: 'Gelo, fogo e pedra', pl: 'Lód, ogień i kamień' },
    {
      en: 'The hero aims his slingshot at a charging golem while three dragons breathe ice, fire and green flame',
      es: 'El héroe apunta con su tirachinas a un golem que carga mientras tres dragones lanzan hielo, fuego y llamas verdes',
      de: 'Der Held zielt mit der Schleuder auf einen anstürmenden Golem, während drei Drachen Eis, Feuer und grüne Flammen speien',
      pt: 'O herói mira o estilingue em um golem que avança enquanto três dragões sopram gelo, fogo e chamas verdes',
      pl: 'Bohater celuje z procy w nacierającego golema, a trzy smoki zieją lodem, ogniem i zielonym płomieniem',
    },
  ),
  art(
    'hero-perla',
    { en: 'The hero and Perla', es: 'El héroe y Perla', de: 'Der Held und Perla', pt: 'O herói e Perla', pl: 'Bohater i Perla' },
    {
      en: 'The hero and Perla, a small pink dragon, meet on a hill beside the kingdom',
      es: 'El héroe y Perla, una pequeña dragona rosa, se encuentran en una colina junto al reino',
      de: 'Der Held und Perla, ein kleines rosa Drachenmädchen, treffen sich auf einem Hügel beim Königreich',
      pt: 'O herói e Perla, uma pequena dragoa rosa, se encontram em uma colina ao lado do reino',
      pl: 'Bohater i Perla, mała różowa smoczyca, spotykają się na wzgórzu obok królestwa',
    },
  ),
  art(
    'quest',
    { en: 'The ember slingshot', es: 'El tirachinas de ascuas', de: 'Die Glutschleuder', pt: 'O estilingue de brasas', pl: 'Płomienna proca' },
    {
      en: 'The young hero reaches for a glowing slingshot on a stone pedestal while golems and dragons approach the kingdom',
      es: 'El joven héroe extiende la mano hacia un tirachinas brillante sobre un pedestal de piedra mientras golems y dragones se acercan al reino',
      de: 'Der junge Held greift nach einer leuchtenden Schleuder auf einem Steinsockel, während Golems und Drachen auf das Königreich zukommen',
      pt: 'O jovem herói estende a mão para um estilingue brilhante em um pedestal de pedra enquanto golems e dragões se aproximam do reino',
      pl: 'Młody bohater sięga po świecącą procę na kamiennym cokole, a do królestwa zbliżają się golemy i smoki',
    },
  ),
  art(
    'banners',
    { en: 'The four elements', es: 'Los cuatro elementos', de: 'Die vier Elemente', pt: 'Os quatro elementos', pl: 'Cztery żywioły' },
    {
      en: 'Banners of fire, ice, electricity and earth hang above four glowing orbs',
      es: 'Estandartes de fuego, hielo, electricidad y tierra cuelgan sobre cuatro orbes brillantes',
      de: 'Banner für Feuer, Eis, Elektrizität und Erde hängen über vier leuchtenden Kugeln',
      pt: 'Estandartes de fogo, gelo, eletricidade e terra pendem sobre quatro orbes brilhantes',
      pl: 'Chorągwie ognia, lodu, elektryczności i ziemi wiszą nad czterema świecącymi kulami',
    },
  ),
  art(
    'island',
    { en: 'The floating kingdom', es: 'El reino flotante', de: 'Das schwebende Königreich', pt: 'O reino flutuante', pl: 'Latające królestwo' },
    {
      en: 'A castle and a village on a floating island with waterfalls at sunset',
      es: 'Un castillo y una aldea en una isla flotante con cascadas al atardecer',
      de: 'Eine Burg und ein Dorf auf einer schwebenden Insel mit Wasserfällen bei Sonnenuntergang',
      pt: 'Um castelo e uma vila em uma ilha flutuante com cachoeiras ao pôr do sol',
      pl: 'Zamek i wioska na latającej wyspie z wodospadami o zachodzie słońca',
    },
  ),
  art(
    'battle-bridge',
    { en: 'Battle on the bridge', es: 'Batalla en el puente', de: 'Schlacht auf der Brücke', pt: 'Batalha na ponte', pl: 'Bitwa na moście' },
    {
      en: 'Three dragons, a giant golem and two mini-golems fight the hero and his guards on the bridge to the castle',
      es: 'Tres dragones, un golem gigante y dos minigolems luchan contra el héroe y sus guardias en el puente del castillo',
      de: 'Drei Drachen, ein riesiger Golem und zwei Mini-Golems kämpfen auf der Burgbrücke gegen den Helden und seine Wachen',
      pt: 'Três dragões, um golem gigante e dois minigolems lutam contra o herói e seus guardas na ponte do castelo',
      pl: 'Trzy smoki, olbrzymi golem i dwa minigolemy walczą z bohaterem i jego strażą na moście do zamku',
    },
  ),
  art(
    'cavern',
    { en: 'Crystal cavern', es: 'La caverna de cristal', de: 'Die Kristallhöhle', pt: 'A caverna de cristal', pl: 'Kryształowa jaskinia' },
    {
      en: 'The hero aims a flaming orb at two stone golems in a cave full of blue crystals',
      es: 'El héroe apunta con un orbe en llamas a dos golems de piedra en una cueva llena de cristales azules',
      de: 'Der Held zielt in einer Höhle voller blauer Kristalle mit einer brennenden Kugel auf zwei Steingolems',
      pt: 'O herói mira um orbe em chamas em dois golems de pedra em uma caverna cheia de cristais azuis',
      pl: 'Bohater celuje płonącą kulą w dwa kamienne golemy w jaskini pełnej niebieskich kryształów',
    },
  ),
  art(
    'siege',
    { en: 'The siege begins', es: 'Comienza el asedio', de: 'Die Belagerung beginnt', pt: 'O cerco começa', pl: 'Początek oblężenia' },
    {
      en: 'A red dragon and an army of golems move toward the castle under a purple storm',
      es: 'Un dragón rojo y un ejército de golems avanzan hacia el castillo bajo una tormenta púrpura',
      de: 'Ein roter Drache und eine Armee von Golems ziehen unter einem violetten Sturm zur Burg',
      pt: 'Um dragão vermelho e um exército de golems avançam para o castelo sob uma tempestade roxa',
      pl: 'Czerwony smok i armia golemów zmierzają do zamku pod fioletową burzą',
    },
  ),

  {
    kind: 'gameplay',
    src: '/images/ingame/fire-shot.webp',
    title: { en: 'A fire orb in flight', es: 'Un orbe de fuego en vuelo', de: 'Eine Feuerkugel im Flug', pt: 'Um orbe de fogo em voo', pl: 'Ognista kula w locie' },
    alt: {
      en: 'A burning orb flies over the village',
      es: 'Un orbe en llamas vuela sobre la aldea',
      de: 'Eine brennende Kugel fliegt über das Dorf',
      pt: 'Um orbe em chamas voa sobre a vila',
      pl: 'Płonąca kula leci nad wioską',
    },
    note: 'build',
  },
  {
    kind: 'gameplay',
    src: '/images/ingame/dome.webp',
    title: { en: 'Protective dome', es: 'Cúpula protectora', de: 'Schutzkuppel', pt: 'Cúpula protetora', pl: 'Kopuła ochronna' },
    alt: {
      en: 'A blue dome covers the castle and the houses around it',
      es: 'Una cúpula azul cubre el castillo y las casas de alrededor',
      de: 'Eine blaue Kuppel überspannt die Burg und die Häuser ringsum',
      pt: 'Uma cúpula azul cobre o castelo e as casas ao redor',
      pl: 'Niebieska kopuła osłania zamek i pobliskie domy',
    },
    note: 'build',
  },
  { kind: 'gameplay' },
  { kind: 'mixed-reality' },
  { kind: 'mixed-reality' },
  {
    kind: 'virtual-reality',
    src: '/images/ingame/elements-virtual.webp',
    title: { en: 'Slingshot and glove', es: 'Tirachinas y guante', de: 'Schleuder und Handschuh', pt: 'Estilingue e luva', pl: 'Proca i rękawica' },
    alt: {
      en: 'A gloved hand holds a slingshot loaded with a fire orb above the sea',
      es: 'Una mano enguantada sostiene un tirachinas cargado con un orbe de fuego sobre el mar',
      de: 'Eine behandschuhte Hand hält über dem Meer eine Schleuder mit einer Feuerkugel',
      pt: 'Uma mão com luva segura um estilingue carregado com um orbe de fogo sobre o mar',
      pl: 'Dłoń w rękawicy trzyma nad morzem procę z ognistą kulą',
    },
    note: 'build',
  },
  {
    kind: 'virtual-reality',
    src: '/images/ingame/parry-virtual.webp',
    title: { en: 'The shield', es: 'El escudo', de: 'Der Schild', pt: 'O escudo', pl: 'Tarcza' },
    alt: {
      en: 'A golden shield meets a burning rock above the sea',
      es: 'Un escudo dorado frena una roca en llamas sobre el mar',
      de: 'Ein goldener Schild trifft über dem Meer auf einen brennenden Felsen',
      pt: 'Um escudo dourado para uma rocha em chamas sobre o mar',
      pl: 'Złota tarcza zatrzymuje płonącą skałę nad morzem',
    },
    note: 'build',
  },
  { kind: 'virtual-reality' },

  {
    kind: 'video',
    src: '/videos/promo.mp4',
    poster: '/images/art/promo-poster.webp',
    title: { en: 'Promotional video', es: 'Vídeo promocional', de: 'Werbevideo', pt: 'Vídeo promocional', pl: 'Film promocyjny' },
    note: 'animated',
  },
  { kind: 'video' },
]
