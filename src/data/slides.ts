export interface PresentationSlide {
  id: string;
  chapterNumber: string;
  chapterTitle: string;
  slideTitle: string;
  subtitle: string;
  layout: 'cover' | 'toc' | 'split' | 'table' | 'topology' | 'comparison' | 'conclusion';
  bullets: string[];
  highlightBox?: {
    label: string;
    content: string;
  };
  metrics?: { label: string; value: string }[];
  diagramType?:
    | 'global-wan'
    | 'lan-man-wan'
    | 'cpe-pop'
    | 'switching'
    | 'protocols'
    | 'devices'
    | 'security'
    | 'case-study';
  footerNote: string;
}

export const PRESENTATION_SLIDES: PresentationSlide[] = [
  {
    id: 'slide-cover',
    chapterNumber: '00',
    chapterTitle: 'Ouverture',
    slideTitle: 'Les Réseaux WAN — Connecter le Monde',
    subtitle: 'Architecture, technologies longue distance, protocoles, sécurité et simulation interactive',
    layout: 'cover',
    bullets: [
      'Cours magistral & démonstration interactive — Ingénierie des Réseaux Informatiques',
      'Couches OSI 1, 2 et 3 • Des liaisons dédiées T1/E1 aux architectures SD-WAN & SASE',
      'Étude de cas complète : Siège de Tunis ↔ Paris ↔ Dubaï ↔ Datacenter Cloud'
    ],
    footerNote: 'Support Universitaire • Wide Area Network (WAN)'
  },
  {
    id: 'slide-toc',
    chapterNumber: '00',
    chapterTitle: 'Sommaire',
    slideTitle: 'Plan du Cours & Progression',
    subtitle: '10 chapitres structurés de la définition fondamentale au cas pratique international',
    layout: 'toc',
    bullets: [
      '01 — Introduction aux Réseaux WAN & Modèle OSI',
      '02 — Comparaison LAN vs MAN vs WAN',
      '03 — Architecture Physique : CPE, DTE/DCE, Boucle Locale & POP',
      '04 — Technologies WAN Historiques & Modernes (MPLS, Fibre, SD-WAN, LEO)',
      '05 — Protocoles WAN : Liaison (PPP), Routage (OSPF, BGP) & Transport',
      '06 — Équipements d’Interconnexion WAN',
      '07 — Sécurité WAN : IPsec, NGFW, Contrôle d’accès & Anti-DDoS',
      '08 — Avantages, Limites & Défis d’Ingénierie',
      '09 — Étude de Cas : Entreprise Multinationale (Tunis, Paris, Dubaï, Cloud)',
      '10 — Conclusion & Perspectives SASE'
    ],
    footerNote: 'Navigation : Flèches ← → ou Espace • Échap pour quitter'
  },
  {
    id: 'slide-1-1',
    chapterNumber: '01',
    chapterTitle: 'Introduction au WAN',
    slideTitle: 'Qu’est-ce qu’un Réseau Étendu (WAN) ?',
    subtitle: 'Définition, objectifs stratégiques et couverture géographique',
    layout: 'split',
    bullets: [
      'Un WAN (Wide Area Network) est un réseau de télécommunications s’étendant sur une vaste zone géographique (villes, pays, continents).',
      'Objectif principal : interconnecter des réseaux locaux (LAN) distants — sièges sociaux, agences, datacenters et utilisateurs nomades.',
      'Contrairement au LAN privé, l’entreprise loue des liaisons ou des services de transport auprès d’opérateurs télécoms (FAI / ISP).',
      'Internet constitue le plus grand maillage mondial de réseaux WAN interconnectés entre Systèmes Autonomes.'
    ],
    highlightBox: {
      label: 'Positionnement Modèle OSI',
      content:
        'Les normes WAN ciblent prioritairement la Couche 1 (Physique) et la Couche 2 (Liaison : PPP, HDLC, Frame Relay), complétées par la Couche 3 (IP, BGP, OSPF) pour le routage.'
    },
    diagramType: 'global-wan',
    footerNote: 'Chapitre 01 • Introduction aux Réseaux WAN'
  },
  {
    id: 'slide-1-2',
    chapterNumber: '01',
    chapterTitle: 'Introduction au WAN',
    slideTitle: 'WAN Public vs WAN Privé & Normalisation',
    subtitle: 'Typologie des infrastructures et organismes internationaux',
    layout: 'split',
    bullets: [
      'WAN Public : infrastructure mutualisée opérée par les télécoms et ouverte par abonnement (Internet, 4G/5G, RTPC).',
      'WAN Privé : réseau réservé à une organisation via liaisons louées dédiées, MPLS privé ou tunnels VPN chiffrés.',
      'Autorités de normalisation : UIT-T (ex-CCITT), ISO, IETF (RFC IP/BGP/PPP), IEEE, EIA et TIA.'
    ],
    metrics: [
      { label: 'Portée typique', value: '> 50 km à 20 000 km' },
      { label: 'Couches clés', value: 'OSI 1, 2 & 3' },
      { label: 'Exemple majeur', value: 'Internet Mondial' }
    ],
    diagramType: 'global-wan',
    footerNote: 'Chapitre 01 • Typologie & Standards'
  },
  {
    id: 'slide-2-1',
    chapterNumber: '02',
    chapterTitle: 'LAN vs MAN vs WAN',
    slideTitle: 'Échelles Réseaux : LAN, MAN et WAN',
    subtitle: 'Comparaison structurée selon la portée, les performances et la gouvernance',
    layout: 'table',
    bullets: [
      'LAN (< 1 km) : propriété privée de l’entreprise, débits de 1 à 100 Gbps, latence inférieure à 1 ms.',
      'MAN (1 à 50 km) : réseau métropolitain opérateur ou municipal (Metro Ethernet, anneaux fibre), latence 1 à 5 ms.',
      'WAN (> 50 km) : infrastructure opérateur multi-pays/continents, latence de 10 à 150+ ms, coûts OPEX déterminants.'
    ],
    diagramType: 'lan-man-wan',
    footerNote: 'Chapitre 02 • Comparaison LAN vs MAN vs WAN'
  },
  {
    id: 'slide-2-2',
    chapterNumber: '02',
    chapterTitle: 'LAN vs MAN vs WAN',
    slideTitle: 'Loi Physique : Distance, Latence et Coût',
    subtitle: 'Pourquoi la conception d’un WAN diffère fondamentalement d’un LAN',
    layout: 'comparison',
    bullets: [
      'Dans la fibre optique (indice n ≈ 1,5), la lumière parcourt ~200 000 km/s soit ~5 µs/km aller simple (~10 µs/km RTT).',
      'Le produit Bande Passante × Délai (BDP) limite les transferts TCP sur longue distance si les fenêtres ne sont pas ajustées.',
      'L’optimisation des coûts impose la mutualisation (commutation de paquets, MPLS, SD-WAN) plutôt que des câbles dédiés privés.'
    ],
    metrics: [
      { label: 'Latence LAN', value: '< 1 ms' },
      { label: 'Latence MAN', value: '1 – 5 ms' },
      { label: 'Latence WAN', value: '15 – 150+ ms' }
    ],
    footerNote: 'Chapitre 02 • Ingénierie des Performances'
  },
  {
    id: 'slide-3-1',
    chapterNumber: '03',
    chapterTitle: 'Architecture WAN',
    slideTitle: 'Terminologie Physique : CPE, DTE, DCE & POP',
    subtitle: 'Séparation des responsabilités au Point de Démarcation',
    layout: 'topology',
    bullets: [
      'CPE (Customer Premises Equipment) : équipements installés chez le client jusqu’au point de démarcation.',
      'DTE / ETTD : équipement terminal générant les trames (routeur d’entreprise).',
      'DCE / ETCD : modem, CSU/DSU ou ONT fibre adaptant le signal et fournissant l’horloge de ligne.',
      'Boucle locale & POP : liaison d’accès reliant le site abonné au Point of Presence (Central Office) de l’opérateur.'
    ],
    diagramType: 'cpe-pop',
    footerNote: 'Chapitre 03 • Architecture Physique & Point de Démarcation'
  },
  {
    id: 'slide-3-2',
    chapterNumber: '03',
    chapterTitle: 'Architecture WAN',
    slideTitle: 'Du Siège aux Succursales via le Cœur Opérateur',
    subtitle: 'Rôle des routeurs PE, routeurs P, Cloud et Datacenters',
    layout: 'topology',
    bullets: [
      'Les routeurs PE (Provider Edge) reçoivent les boucles locales clients au POP et isolent chaque entreprise (VRF).',
      'Les routeurs P (Provider Core) commutent les paquets à très haut débit sur les artères optiques du réseau à péage.',
      'Les Datacenters et Clouds publics s’interconnectent au cœur via des liaisons redondantes 100G/400G.'
    ],
    diagramType: 'cpe-pop',
    footerNote: 'Chapitre 03 • Architecture Logique Multi-Sites'
  },
  {
    id: 'slide-4-1',
    chapterNumber: '04',
    chapterTitle: 'Technologies WAN',
    slideTitle: 'Modes de Commutation & Technologies Historiques',
    subtitle: 'Commutation de circuits, de paquets et de cellules (T1/E1, Frame Relay, ATM)',
    layout: 'split',
    bullets: [
      'Commutation de circuits (RTC, RNIS) : chemin dédié continu ; débit stable mais bande passante gaspillée en silence.',
      'Lignes louées (E1 = 2,048 Mbps ; T1 = 1,544 Mbps) : liaisons point-à-point TDM dédiées, fiables mais coûteuses.',
      'Commutation de paquets (X.25, Frame Relay) : partage statistique via circuits virtuels (PVC/SVC, identifiant DLCI).',
      'ATM : commutation de cellules fixes de 53 octets (5 d’en-tête + 48 de charge utile) optimisée pour QoS voix/vidéo.'
    ],
    diagramType: 'switching',
    footerNote: 'Chapitre 04 • Technologies Historiques & Commutation'
  },
  {
    id: 'slide-4-2',
    chapterNumber: '04',
    chapterTitle: 'Technologies WAN',
    slideTitle: 'Technologies Modernes : MPLS, Fibre Optique & Metro Ethernet',
    subtitle: 'Haute capacité, QoS contractuelle et transport optique DWDM',
    layout: 'split',
    bullets: [
      'MPLS : acheminement par labels de 32 bits offrant ingénierie de trafic, QoS granulaire et L3VPN isolés.',
      'Metro Ethernet : interface Ethernet directe (RJ45/SFP) sur boucle optique métropolitaine via QinQ ou VPLS.',
      'Fibre Optique FTTO & DWDM : débits symétriques garantis jusqu’à 400 Gbps par longueur d’onde sur les backbones terrestres et sous-marins.'
    ],
    metrics: [
      { label: 'Fibre DWDM', value: 'Tbps / fibre' },
      { label: 'MPLS L3VPN', value: 'SLA 99,99 %' },
      { label: 'Satellite LEO', value: '25 – 50 ms' }
    ],
    diagramType: 'switching',
    footerNote: 'Chapitre 04 • Technologies Optiques & Opérateurs'
  },
  {
    id: 'slide-4-3',
    chapterNumber: '04',
    chapterTitle: 'Technologies WAN',
    slideTitle: 'VPN IPsec, SD-WAN & Connectivité Satellite LEO',
    subtitle: 'Agilité logicielle, hybridation multi-liens et couverture planétaire',
    layout: 'split',
    bullets: [
      'VPN & IPsec : création de tunnels chiffrés site-à-site sur Internet public (IKEv2 / AES-GCM).',
      'SD-WAN : contrôleur central pilotant Fibre + MPLS + 5G avec routage applicatif temps réel et failover < 1 s.',
      'Satellite GEO (35 786 km, ~600 ms) vs LEO (~550 km, 25-50 ms) : résilience totale hors infrastructures terrestres.'
    ],
    diagramType: 'security',
    footerNote: 'Chapitre 04 • SD-WAN, VPN & Satellite'
  },
  {
    id: 'slide-5-1',
    chapterNumber: '05',
    chapterTitle: 'Protocoles WAN',
    slideTitle: 'Encapsulation L2 & Transport L4 (HDLC, PPP, TCP, UDP)',
    subtitle: 'Préparation des trames sur la liaison et fiabilité de bout en bout',
    layout: 'split',
    bullets: [
      'HDLC : encapsulation synchrone légère sur liaisons série, souvent propriétaire sans authentification native.',
      'PPP (RFC 1661) : standard ouvert avec négociation LCP/NCP et authentification PAP/CHAP ; PPPoE réduit la MTU à 1492 octets.',
      'TCP : transport fiable orienté connexion (SYN/ACK, contrôle de congestion) pour données critiques (ERP, HTTPS).',
      'UDP : datagrammes légers sans retransmission pour la VoIP, la visioconférence et l’encapsulation QUIC/IPsec.'
    ],
    diagramType: 'protocols',
    footerNote: 'Chapitre 05 • Encapsulation & Transport'
  },
  {
    id: 'slide-5-2',
    chapterNumber: '05',
    chapterTitle: 'Protocoles WAN',
    slideTitle: 'Routage & Commutation : IP, OSPF, BGP, MPLS et IPsec',
    subtitle: 'Distinction entre routage interne/externe, forwarding par labels et chiffrement',
    layout: 'comparison',
    bullets: [
      'IP (IPv4/IPv6) : adressage universel couche 3 et acheminement hiérarchique par préfixes CIDR.',
      'OSPF (IGP) : routage interne à état de liens calculant l’arbre des plus courts chemins (Dijkstra) dans un domaine.',
      'BGP-4 (EGP) : routage inter-domaines entre Systèmes Autonomes (AS) gouvernant les politiques d’Internet.',
      'MPLS (Forwarding L2,5) commute par étiquette fixe ; IPsec (Sécurité L3) chiffre et authentifie les paquets en transit.'
    ],
    diagramType: 'protocols',
    footerNote: 'Chapitre 05 • Routage & Plan de Données'
  },
  {
    id: 'slide-6-1',
    chapterNumber: '06',
    chapterTitle: 'Équipements WAN',
    slideTitle: 'Matériel Critique de l’Infrastructure WAN',
    subtitle: 'Routeurs, Modems/DCE, Pare-feux NGFW, Switchs L3, Optique SFP+ & Satellites',
    layout: 'split',
    bullets: [
      'Routeur WAN : sélection des routes IP (BGP/OSPF), QoS et terminaison de tunnels.',
      'Modem / ONT / CSU-DSU : adaptation physique (DCE) et synchronisation d’horloge sur la boucle locale.',
      'Pare-feu NGFW : filtrage applicatif, prévention d’intrusion (IPS) et chiffrement IPsec matériel.',
      'Switch L3, Transceiver SFP+/QSFP28 (1310/1550 nm) & Terminal Satellite VSAT/LEO complètent la chaîne matérielle.'
    ],
    diagramType: 'devices',
    footerNote: 'Chapitre 06 • Équipements d’Interconnexion'
  },
  {
    id: 'slide-7-1',
    chapterNumber: '07',
    chapterTitle: 'Sécurité WAN',
    slideTitle: 'Défense en Profondeur : Chiffrement, Authentification & Anti-DDoS',
    subtitle: 'Protéger l’entreprise sur des infrastructures publiques ou mutualisées',
    layout: 'split',
    bullets: [
      'Communication non chiffrée : vulnérable à l’interception (sniffing), l’altération et l’usurpation IP sur le chemin opérateur.',
      'IPsec (IKEv2 + ESP AES-256-GCM) : garantit confidentialité, intégrité HMAC/GCM et authentification mutuelle par certificats.',
      'Pare-feux, ACL & Zero-Trust (ZTNA) : cloisonnement strict des flux inter-agences par principe du moindre privilège.',
      'Mitigation DDoS : détection de flux anormaux et déroutage BGP Anycast vers des centres de nettoyage (scrubbing).'
    ],
    diagramType: 'security',
    footerNote: 'Chapitre 07 • Sécurité des Communications WAN'
  },
  {
    id: 'slide-8-1',
    chapterNumber: '08',
    chapterTitle: 'Avantages & Limites',
    slideTitle: 'Équilibre Performance, Coûts & Résilience',
    subtitle: 'Synthèse critique pour la prise de décision architecturale',
    layout: 'comparison',
    bullets: [
      'Avantages : connectivité mondiale unifiée, partage centralisé des données/ERP, scalabilité Cloud et continuité d’activité.',
      'Limites : latence physique incompressible, bande passante WAN plus coûteuse qu’en LAN, gigue sur réseaux mutualisés.',
      'Défis majeurs : maîtrise OPEX des opérateurs, réduction de la surface d’attaque et maintien de SLA > 99,95 %.'
    ],
    metrics: [
      { label: 'Disponibilité cible', value: '99,99 % (SLA)' },
      { label: 'Failover SD-WAN', value: '< 500 ms' },
      { label: 'Coût dominant', value: 'OPEX Mensuel' }
    ],
    footerNote: 'Chapitre 08 • Avantages, Limites et Défis'
  },
  {
    id: 'slide-9-1',
    chapterNumber: '09',
    chapterTitle: 'Étude de Cas',
    slideTitle: 'Entreprise Multinationale : Tunis, Paris, Dubaï & Cloud',
    subtitle: 'Conception d’une topologie hybride SD-WAN résiliente et sécurisée',
    layout: 'topology',
    bullets: [
      'Siège Social à Tunis (10.10.0.0/16) : héberge les services centraux, double lien Fibre FTTO + MPLS.',
      'Succursale Paris (10.20.0.0/16) & Succursale Dubaï (10.30.0.0/16) : liens Fibre Pro + secours 5G.',
      'Datacenter Cloud Europe (172.31.100.0/24) : applications ERP & bases de données accessibles via Local Breakout chiffré.',
      'Tunnels IPsec maillés et routage dynamique : la VoIP privilégie la latence minimale (~36 ms Tunis-Paris simulés).'
    ],
    diagramType: 'case-study',
    footerNote: 'Chapitre 09 • Cas Pratique : Tunis ↔ Paris ↔ Dubaï ↔ Cloud'
  },
  {
    id: 'slide-10-1',
    chapterNumber: '10',
    chapterTitle: 'Conclusion',
    slideTitle: 'Le WAN : Pilier de l’Infrastructure Numérique Mondiale',
    subtitle: 'Synthèse académique et horizon technologique',
    layout: 'conclusion',
    bullets: [
      '1. Rôle fondamental : le WAN relie les LAN distants via les couches 1-2-3 et les infrastructures opérateurs (CPE, boucle locale, POP).',
      '2. Évolution technologique : passage des circuits dédiés (RTC, T1/E1, Frame Relay) à l’optique DWDM, MPLS et au SD-WAN.',
      '3. Horizon SASE & AIOps : convergence native du routage applicatif multi-liens et de la sécurité Zero-Trust dans le Cloud.'
    ],
    highlightBox: {
      label: 'Message Clé',
      content:
        'Comprendre le WAN, c’est maîtriser l’équilibre entre physique des télécommunications, protocoles de routage mondial et sécurité cryptographique.'
    },
    footerNote: 'Chapitre 10 • Conclusion & Merci pour votre attention'
  }
];
