import type { Texts } from './en'

/** Brazilian Portuguese, as in the game. */
export const pt: Texts = {
  meta: {
    title: 'Tiny Kingdom: Elemental Siege | BoraBayVR',
    description: 'Conheça Tiny Kingdom: Elemental Siege, um encantador jogo de fantasia em realidade virtual e mista para Meta Quest 3 e Quest 3S.',
    privacyTitle: 'Política de Privacidade | Tiny Kingdom: Elemental Siege',
    privacyDescription: 'Como Tiny Kingdom: Elemental Siege, um jogo da BoraBayVR, trata as informações.',
    notFoundTitle: 'Página não encontrada | Tiny Kingdom: Elemental Siege',
    notFoundDescription: 'Esta página não existe.',
  },
  nav: {
    skip: 'Pular para o conteúdo',
    label: 'Principal',
    menu: 'Menu',
    close: 'Fechar',
    language: 'Idioma',
    about: 'O jogo',
    story: 'História',
    elements: 'Elementos',
    enemies: 'Inimigos',
    features: 'Recursos',
    gallery: 'Galeria',
    contact: 'Contato',
    soon: 'Em breve',
    get: 'Obter o jogo',
  },
  hero: {
    tagline: ['Defenda seu reino.', 'Domine os elementos.'],
    discover: 'Conheça o jogo',
    soon: 'Em breve no Meta Quest',
    get: 'Obter no Meta Quest',
  },
  promo: { title: 'Veja o reino levantar voo', play: 'Assistir ao vídeo', label: 'Vídeo promocional de Tiny Kingdom: Elemental Siege' },
  about: {
    title: 'Um reino bem pequeno com problemas bem grandes',
    text: 'Tiny Kingdom: Elemental Siege é um encantador jogo de realidade mista e realidade virtual em que você defende um reino flutuante contra inimigos elementais. Empunhe um poderoso estilingue elemental, domine as forças da natureza e proteja sua ilha enquanto ela cresce.',
    alt: 'O herói, Perla e os arqueiros do reino defendem as muralhas enquanto três dragões e um golem de pedra atacam',
    points: [
      ['Jogo em realidade mista', 'A ilha flutua no seu próprio quarto.'],
      ['Combate com estilingue elemental', 'Puxe, mire e solte com as próprias mãos.'],
      ['Um reino em uma ilha flutuante', 'Um castelo, uma vila e as pessoas que moram nela.'],
      ['Um reino que cresce', 'Novas terras se juntam à ilha conforme você avança.'],
      ['Inimigos de fantasia', 'Dragões no ar, golems e minigolems no chão.'],
      ['Realidade virtual imersiva', 'Ou deixe o quarto para trás e jogue entre o mar e o céu.'],
    ],
  },
  story: {
    part: 'Prólogo',
    title: 'O herói das quinze ilhas',
    label: 'A história, página por página',
    previous: 'Voltar',
    next: 'Próxima',
    begin: 'Empunhe o estilingue',
    scenes: {
      home: {
        text: 'Sobre um mar turquesa flutuavam quinze ilhas ligadas por pontes. Na menor delas, um menino era feliz.',
        alt: 'Um menino corre por uma vila florida em uma ilha flutuante enquanto os pais sorriem para ele',
      },
      attack: {
        text: 'Então o Rei Dragão tomou a coroa que mantinha em paz o fogo, o gelo, a eletricidade e a terra. Ao amanhecer, seus dragões caíram sobre as ilhas.',
        alt: 'Um dragão incendeia a vila enquanto os pais abraçam o menino',
      },
      escape: {
        text: 'Naquela manhã, o menino perdeu tudo: sua casa, sua vila e o caminho de volta.',
        alt: 'O menino corre chorando em direção a um barco, com a vila em chamas atrás dele',
      },
      ruins: {
        text: 'Só lhe restaram um lenço vermelho, óculos de aviador e um barco. Ele o levou a ruínas que todos tinham esquecido.',
        alt: 'O menino desembarca em uma ilha tranquila com arcos de pedra cobertos de plantas e árvores gigantes',
      },
      training: {
        text: 'Com um velho estilingue de madeira, aprendeu a lançar os quatro elementos.',
        alt: 'O menino puxa o estilingue, cercado de fogo, gelo, raios e terra, diante de quatro alvos',
      },
      perla: {
        text: 'Ele não estava sozinho. Uma pequena dragoa tinha fugido do Rei Dragão porque não queria machucar ninguém. “Vou te chamar de Perla”, disse ele.',
        alt: 'O menino, de joelhos na grama, estende a mão para Perla, uma pequena dragoa rosa de coleira vermelha',
      },
      horizon: {
        text: 'Do penhasco, viram que o reino ainda estava em chamas.',
        alt: 'Perla e o menino olham de um penhasco para uma cidade em chamas em uma ilha flutuante',
      },
      flight: {
        text: 'Liberte as quinze ilhas, chegue à King’s Island e devolva a coroa ao seu lugar. Daqui em diante, a história é sua.',
        alt: 'O menino voa entre as nuvens montado em Perla rumo ao reino em chamas, com o estilingue na mão',
      },
    },
  },
  elements: {
    title: 'Quatro elementos, um estilingue',
    text: 'Cada orbe faz algo diferente. Escolha um estandarte para carregá-lo e teste um tiro logo abaixo.',
    names: { fire: 'Fogo', ice: 'Gelo', electricity: 'Eletricidade', earth: 'Terra' },
    effects: {
      fire: 'Impacto forte e dano de queimadura.',
      ice: 'Deixa os inimigos lentos e os congela.',
      electricity: 'Encadeia ataques entre inimigos.',
      earth: 'Quebra a armadura inimiga.',
    },
    hint: 'Puxe, mire e solte.',
    grip: 'Estilingue. Mire com as setas do teclado e atire com a barra de espaço.',
    hits: {
      fire: 'Acertou! Continua queimando.',
      ice: 'Acertou! Congelado por um momento.',
      electricity: 'Acertou! O raio salta para os outros.',
      earth: 'Acertou! A armadura quebra.',
    },
  },
  enemies: {
    title: 'O cerco começou',
    text: 'Três tipos de problema querem o seu castelo. Nenhum deles bate à porta.',
    alt: 'Três dragões, um golem gigante e dois minigolems lutam contra o herói e seus guardas na ponte do castelo',
    dragons: {
      name: 'Dragões',
      text: 'Eles circulam a ilha, mergulham sobre a vila e respondem aos seus tiros com os deles. Derrube-os, ou pare o que eles lançam ainda no ar.',
      alt: 'Um dragão vermelho em voo, de asas largas e fogo na boca',
    },
    golems: {
      name: 'Golems',
      text: 'Rochas que andam, com armadura grossa e pouca paciência. A terra é o elemento que a quebra.',
      alt: 'Um enorme golem de pedra avança com os dois punhos prontos',
    },
    miniGolems: {
      name: 'Minigolems',
      text: 'Pequenos, teimosos e quase nunca sozinhos. Saem do chão e vão direto para as casas.',
      alt: 'Um golem menor de dentes afiados carrega uma pedra',
    },
  },
  features: {
    title: 'Seu quarto ou um mundo à parte',
    text: 'É isto que estamos criando para o headset. O jogo ainda está em desenvolvimento, e os detalhes podem mudar antes do lançamento.',
    mr: {
      name: 'Jogo em realidade mista',
      text: 'Escolha onde a ilha fica e ande ao redor dela. Seus móveis continuam no lugar.',
      note: 'Ilustração com um modelo do jogo.',
      alt: 'A ilha com a vila do jogo flutua sobre a mesa de uma sala',
    },
    combat: {
      name: 'Combate elemental',
      text: 'Os orbes são limitados. Escolha o certo, ou use dois elementos no mesmo inimigo e veja o que fazem juntos.',
      alt: 'O herói mira o estilingue em um golem que avança enquanto três dragões sopram gelo, fogo e chamas verdes',
    },
    growth: {
      name: 'Expansão do reino',
      text: 'Tudo começa com poucas casas. Novas terras trazem mais lares, um moinho e plantações, e mais para proteger.',
      note: 'Primeiros modelos do desenvolvimento.',
      altBefore: 'A ilha no começo: um castelo e três casas',
      altAfter: 'A ilha mais tarde: mais casas, um moinho e uma fazenda em terras novas',
    },
    vr: {
      name: 'Modo VR',
      text: 'Prefere sair do quarto? Jogue da sua própria ilhota em mar aberto.',
      note: 'Imagem de uma versão em desenvolvimento.',
      alt: 'Uma mão com luva segura um estilingue acima da vila e do mar',
    },
    world: {
      name: 'Um mundo de fantasia imersivo',
      text: 'Cachoeiras, moinhos e moradores que correm para dentro de casa quando um dragão passa.',
      alt: 'O reino flutuante ao pôr do sol',
    },
    campaign: {
      name: 'Campanha progressiva',
      text: 'Viaje de ilha em ilha: ruínas de gelo, minas de cristal, campos de lava. Novas paisagens, missões e climas esperam por você.',
      label: 'Ilustrações das ilhas da campanha',
    },
  },
  friend: {
    title: 'Nem todo dragão é inimigo',
    text: 'Perla prefere ajudar. Liberte-a e ela luta ao seu lado, faz companhia entre as batalhas e espera um carinho em troca.',
    alt: 'O herói sorri para Perla, uma pequena dragoa rosa de coleira vermelha',
  },
  gallery: {
    title: 'Galeria',
    text: 'Ilustrações e primeiras imagens do desenvolvimento. As capturas do headset vão ocupar os espaços marcados.',
    filter: 'Mostrar na galeria',
    all: 'Tudo',
    kinds: {
      artwork: 'Ilustrações',
      gameplay: 'Gameplay',
      'mixed-reality': 'Realidade mista',
      'virtual-reality': 'Realidade virtual',
      video: 'Vídeos',
    },
    placeholder: 'Espaço reservado',
    needs: {
      artwork: 'Ilustração em breve',
      gameplay: 'Captura de gameplay em breve',
      'mixed-reality': 'Captura de realidade mista em breve',
      'virtual-reality': 'Captura de realidade virtual em breve',
      video: 'Vídeo em breve',
    },
    notes: { art: 'Ilustração oficial', build: 'Imagem de uma versão em desenvolvimento', animated: 'Ilustração animada, não é gameplay' },
    open: 'Abrir',
    previous: 'Anterior',
    next: 'Próxima',
    close: 'Fechar',
  },
  quest: {
    title: 'Feito para o Meta Quest',
    text: 'Criado para a visão em cores do ambiente e dois controles Touch. Uma mão segura o estilingue, a outra puxa o elástico.',
    follow: 'Acompanhe o desenvolvimento',
    store: 'Ver na Meta Horizon Store',
    soon: 'Ainda não foi lançado. O link para a página na Meta Horizon Store ficará aqui.',
  },
  contact: {
    title: 'Mande um recado para o castelo',
    text: '{studio} é o estúdio por trás de Tiny Kingdom.',
    logoAlt: 'Logotipo da BoraBayVR Game Studio em uma ilha tropical',
    email: { name: 'E-mail', text: 'Perguntas, imprensa e suporte.', missing: 'Endereço em breve' },
    discord: { name: 'Discord', text: 'Fale com a gente e com outros jogadores.', missing: 'Servidor em breve', link: 'Entrar no servidor' },
    social: { name: 'Redes sociais', text: 'Novidades e vídeos curtos.', missing: 'Canais em breve' },
    store: { name: 'Meta Horizon Store', text: 'Onde o jogo vai estar.', missing: 'Página em breve', link: 'Abrir a página da loja' },
  },
  footer: {
    label: 'Rodapé',
    text: 'Um jogo da {studio}. Em desenvolvimento para Meta Quest 3 e Meta Quest 3S.',
    privacy: 'Política de Privacidade',
    contact: 'Contato',
    social: 'Redes sociais em breve',
    legal: 'Todos os direitos reservados. Meta, Meta Quest e Meta Horizon são marcas comerciais da Meta Platforms, Inc.',
  },
  notFound: { title: 'Esta ilha saiu à deriva', text: 'Não há nenhuma página neste endereço.', back: 'Voltar ao reino' },
  policy: {
    title: 'Política de Privacidade',
    validFrom: 'Válida a partir de:',
    draft:
      '**Rascunho.** Esta política está sendo preparada para o lançamento. As partes marcadas não são definitivas e serão completadas e revisadas antes da publicação do jogo.',
    original: 'Esta é uma tradução. O texto original está em inglês.',
    gaps: {
      effectiveDate: 'data',
      legalName: 'nome legal da empresa ou pessoa',
      address: 'endereço postal',
      email: 'e-mail de contato para privacidade',
      retention: 'prazo',
      responseTime: 'prazo de resposta',
      ageGroup: 'faixa etária declarada no painel da Meta',
    },
    parts: [
      {
        id: 'who',
        title: 'Quem somos',
        body: [
          '{game} (“o jogo”) é feito por {studio} (“nós”), sob responsabilidade de {legalName}, {address}. Esta política cobre o jogo no Meta Quest e este site.',
        ],
      },
      {
        id: 'collected',
        title: 'Informações coletadas',
        body: [
          'O jogo foi projetado para funcionar com as informações a seguir. Antes do lançamento, vamos confirmar esta lista com a versão final.',
          [
            '**Progresso do jogo.** Níveis, pontos, melhorias, pontuações e configurações ficam salvos no seu headset para que você continue de onde parou.',
            '**Informações do ambiente.** Em realidade mista, e somente com sua permissão, o jogo usa os dados do ambiente do headset para encontrar um lugar para a ilha e mantê-la ali.',
            '**Movimento do headset e dos controles.** Usado enquanto você joga, para mostrar o mundo e suas mãos no lugar certo.',
            '**Informações do dispositivo e de uso.** [[a confirmar: se a versão final ou seus componentes enviam relatórios de falhas, dados analíticos ou identificadores de conta]]',
          ],
          '**Este site** não tem contas, formulários, publicidade nem scripts de análise, e não usa cookies próprios. Se você escolher um idioma, essa escolha fica salva no seu navegador e não é enviada a nós. Nosso provedor de hospedagem pode tratar dados técnicos, como seu endereço IP, para exibir o site e mantê-lo seguro. Se você nos escrever, recebemos seu endereço e o que você nos contar.',
        ],
      },
      {
        id: 'usage',
        title: 'Como os dados são usados',
        body: [
          [
            'Para executar o jogo e salvar seu progresso.',
            'Para posicionar a ilha no seu ambiente em realidade mista.',
            'Para responder quando você entra em contato.',
            '[[outras finalidades, se a versão final tiver alguma, e a base legal de cada uma quando a lei exigir]]',
          ],
        ],
      },
      {
        id: 'third',
        title: 'Serviços de terceiros',
        body: [
          [
            '**Meta Platforms.** O headset, seu software de sistema e a Meta Horizon Store pertencem à Meta, que pode coletar dados conforme sua própria política de privacidade.',
            '**Cloudflare.** Hospeda este site.',
            '**Motor do jogo e kits de desenvolvimento.** O jogo é feito com Unity e com os kits de desenvolvimento da Meta. [[a confirmar: quais dados eles tratam na versão final, se houver]]',
          ],
        ],
      },
      {
        id: 'retention',
        title: 'Retenção de dados',
        body: [
          'Os dados salvos no seu headset ficam ali até você apagá-los ou desinstalar o jogo. Guardamos as mensagens que você nos envia por {retention}.',
        ],
      },
      {
        id: 'deletion',
        title: 'Como pedir a exclusão dos seus dados',
        body: [
          'Para apagar o que está salvo no seu headset, desinstale o jogo. Você pode retirar a permissão do ambiente nas configurações do headset a qualquer momento.',
          'Para pedir que excluamos ou corrijamos dados pessoais que tenhamos, ou para receber uma cópia deles, escreva para {email} com o assunto “Solicitação de dados”. Respondemos em até {responseTime}. Dependendo de onde você mora, também é possível reclamar à autoridade de proteção de dados.',
        ],
      },
      {
        id: 'children',
        title: 'Crianças',
        body: ['O jogo é destinado a {ageGroup}. As regras de idade da Meta para seus headsets e contas também se aplicam.'],
      },
      { id: 'changes', title: 'Mudanças nesta política', body: ['Publicaremos as mudanças nesta página e atualizaremos a data no topo.'] },
      { id: 'policy-contact', title: 'Informações de contato', body: ['{legalName}', '{address}', '{email}'] },
    ],
  },
}
