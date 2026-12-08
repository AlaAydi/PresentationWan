import { CHAPTERS_META } from './chapters';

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
    slideTitle: 'WAN — Connecter le Monde',
    subtitle:
      'Découvrez comment les réseaux étendus (Wide Area Networks) relient les villes, les pays et les continents à travers une infrastructure globale de communication.',
    layout: 'cover',
    bullets: [
      'Présenté par : Ala Aydi • Cours Universitaire Réseaux Informatiques',
      '10 Chapitres complets + Simulateur interactif de routage & basculement',
      'Étude de cas internationale : Siège de Tunis ↔ Paris ↔ Dubaï ↔ Cloud DC'
    ],
    footerNote: 'Présenté par Ala Aydi • WAN Experience 3D'
  },
  {
    id: 'slide-toc',
    chapterNumber: '00',
    chapterTitle: 'Sommaire',
    slideTitle: 'Plan du Cours & Progression',
    subtitle: 'Programme identique aux 10 chapitres et au laboratoire du site',
    layout: 'toc',
    bullets: [
      ...CHAPTERS_META.map((ch) => `${ch.number} — ${ch.title}`),
      'LAB — Simulateur de Topologie & Transit de Paquets WAN'
    ],
    footerNote: 'Ala Aydi • Navigation : Flèches ← → ou Espace • Échap pour quitter'
  },
  {
    id: 'slide-1-1',
    chapterNumber: '01',
    chapterTitle: CHAPTERS_META[0].title,
    slideTitle: 'Qu’est-ce qu’un Réseau Étendu (WAN) ?',
    subtitle: CHAPTERS_META[0].subtitle,
    layout: 'split',
    bullets: [
      'Un réseau local (LAN) est limité à un bâtiment ou campus ; le WAN interconnecte des LAN distants sur des centaines ou milliers de kilomètres.',
      'L’entreprise loue des liaisons ou des services de transport auprès d’opérateurs télécoms (FAI / ISP) pour transporter données, voix (VoIP) et vidéo.',
      'Objectifs : relier sièges et agences, centraliser les ERP/bases de données, accéder au Cloud et connecter les télétravailleurs.',
      'Exemples concrets : réseaux bancaires nationaux, backbone Internet (> 550 câbles sous-marins), réseaux universitaires (RNU, GÉANT).'
    ],
    highlightBox: {
      label: 'Positionnement Modèle OSI',
      content:
        'Les normes WAN opèrent principalement sur les couches 1 (Physique) et 2 (Liaison : PPP, HDLC, Frame Relay), complétées par la couche 3 (IP, BGP, OSPF) pour le routage inter-sites.'
    },
    diagramType: 'global-wan',
    footerNote: 'Chapitre 01 • Introduction aux Réseaux WAN'
  },
  {
    id: 'slide-1-2',
    chapterNumber: '01',
    chapterTitle: CHAPTERS_META[0].title,
    slideTitle: 'WAN Public vs WAN Privé & Normalisation',
    subtitle: 'Typologie des infrastructures, Internet mondial et standards',
    layout: 'split',
    bullets: [
      'WAN Public (Internet, téléphonie mobile 4G/5G) : infrastructure mutualisée opérée par les FAI ; économique et universelle mais nécessitant un chiffrement (VPN/TLS).',
      'WAN Privé (MPLS VRF, liaisons louées, VPN IPsec) : réservé à l’organisation avec confidentialité et garanties de qualité de service (SLA).',
      'Internet est le plus vaste WAN mondial : un maillage de Systèmes Autonomes (AS) interconnectés.',
      'Organismes de normalisation : UIT-T (ex-CCITT), ISO, IETF, IEEE, EIA et TIA.'
    ],
    metrics: [
      { label: 'Portée géographique', value: '> 50 km à mondial' },
      { label: 'Couches OSI clés', value: 'Couches 1, 2 & 3' },
      { label: 'Câbles sous-marins', value: '> 550 artères' }
    ],
    diagramType: 'global-wan',
    footerNote: 'Chapitre 01 • Typologie & Normalisation'
  },
  {
    id: 'slide-2-1',
    chapterNumber: '02',
    chapterTitle: CHAPTERS_META[1].title,
    slideTitle: 'Comparaison : LAN vs MAN vs WAN',
    subtitle: CHAPTERS_META[1].subtitle,
    layout: 'table',
    bullets: [
      'LAN (< 1 km) : gestion privée interne, 1 à 100 Gbps, latence < 1 ms.',
      'MAN (1 à 50 km) : boucle métropolitaine opérateur ou municipale (Metro Ethernet, QinQ), latence 1 à 5 ms.',
      'WAN (> 50 km) : opérateurs télécoms (FAI/ISP), quelques Mbps à 400 Gbps, latence 10 à 150+ ms.'
    ],
    diagramType: 'lan-man-wan',
    footerNote: 'Chapitre 02 • Comparaison LAN vs MAN vs WAN'
  },
  {
    id: 'slide-2-2',
    chapterNumber: '02',
    chapterTitle: CHAPTERS_META[1].title,
    slideTitle: 'Loi Physique : Distance, Latence et Coût OPEX',
    subtitle: 'Contraintes d’ingénierie qui différencient le WAN du LAN',
    layout: 'comparison',
    bullets: [
      'Latence de propagation : dans la fibre optique, la lumière se propage à ~200 000 km/s (~5 µs/km aller simple).',
      'Le produit Bande Passante × Délai (BDP) conditionne le dimensionnement des fenêtres TCP sur longue distance.',
      'Structure financière : le LAN repose sur un CAPEX interne, alors que le WAN génère un OPEX mensuel élevé indexé sur débit, distance et SLA.'
    ],
    metrics: [
      { label: 'Latence LAN', value: '< 1 ms' },
      { label: 'Latence MAN', value: '1 – 5 ms' },
      { label: 'Latence WAN', value: '10 – 150+ ms' }
    ],
    footerNote: 'Chapitre 02 • Ingénierie des Performances'
  },
  {
    id: 'slide-3-1',
    chapterNumber: '03',
    chapterTitle: CHAPTERS_META[2].title,
    slideTitle: 'Terminologie Physique : CPE, DTE, DCE & Démarcation',
    subtitle: CHAPTERS_META[2].subtitle,
    layout: 'topology',
    bullets: [
      'Siège / Switch L2-L3 : segmente le LAN en VLANs et marque la QoS (DSCP) avant de transmettre au routeur CPE.',
      'Routeur CPE (DTE / ETTD) : équipement terminal client assurant le routage IP, le NAT, BGP/OSPF et les tunnels SD-WAN.',
      'DCE / ETCD (ONT fibre, CSU/DSU, modem) : adapte le signal numérique au support physique et fournit l’horloge de ligne.',
      'Point de Démarcation : frontière physique exacte séparant la responsabilité technique du client de celle de l’opérateur.'
    ],
    diagramType: 'cpe-pop',
    footerNote: 'Chapitre 03 • Domaine Client (CPE) & Démarcation'
  },
  {
    id: 'slide-3-2',
    chapterNumber: '03',
    chapterTitle: CHAPTERS_META[2].title,
    slideTitle: 'Boucle Locale, POP Opérateur, Cloud & Succursales',
    subtitle: 'Acheminement bout-en-bout entre sites distants et services Cloud',
    layout: 'topology',
    bullets: [
      'Boucle locale (Local Loop) : liaison d’accès reliant le point de démarcation client au Point of Presence (POP / Central Office).',
      'POP & Cœur Opérateur (ISP) : routeurs PE (Provider Edge) et P (Provider Core) commutant les flux via labels MPLS et peering BGP.',
      'Datacenter & Cloud : raccordés en 100G/400G redondants (Direct Connect / ExpressRoute) pour héberger ERP, bases de données et SaaS.',
      'Succursales distantes : connectées par double accès Fibre Pro + secours 4G/5G avec tunnel IPsec automatique.'
    ],
    diagramType: 'cpe-pop',
    footerNote: 'Chapitre 03 • Architecture Logique Multi-Sites'
  },
  {
    id: 'slide-4-1',
    chapterNumber: '04',
    chapterTitle: CHAPTERS_META[3].title,
    slideTitle: 'Modes de Commutation & Lignes Louées',
    subtitle: 'Circuits dédiés, commutation de paquets, cellules ATM et T1/E1',
    layout: 'split',
    bullets: [
      'Commutation de circuits (RTC, RNIS) : chemin dédié continu ; latence fixe mais bande passante gaspillée durant les silences.',
      'Commutation de paquets (IP, MPLS, Frame Relay) : partage statistique dynamique sur cœur opérateur via PVC/SVC ou routage IP.',
      'Commutation de cellules (ATM) : cellules fixes de 53 octets (5 d’en-tête + 48 utiles) pour traitement matériel rapide voix/vidéo.',
      'Lignes louées (T1 = 1,544 Mbps ; E1 = 2,048 Mbps ; T3/E3) : débit symétrique garanti à 100 %, très fiable mais coûteux au kilomètre.'
    ],
    diagramType: 'switching',
    footerNote: 'Chapitre 04 • Commutation & Liaisons Dédiées'
  },
  {
    id: 'slide-4-2',
    chapterNumber: '04',
    chapterTitle: CHAPTERS_META[3].title,
    slideTitle: 'MPLS, Metro Ethernet & Fibre Optique DWDM',
    subtitle: 'Technologies opérateurs et transport optique haute capacité',
    layout: 'split',
    bullets: [
      'MPLS : commutation par labels de 32 bits (couche 2,5) offrant QoS stricte par classe de trafic, L3VPN/VRF et SLA contractuels.',
      'Metro Ethernet : interface Ethernet directe (RJ45/SFP) sur boucle optique métropolitaine transportant les VLANs via QinQ ou VPLS.',
      'Fibre Optique (FTTO & DWDM) : jusqu’à 400 Gbps par longueur d’onde (96 canaux en DWDM), latence ~5 µs/km, dorsales sous-marines.'
    ],
    metrics: [
      { label: 'MPLS SLA', value: '10M – 100 Gbps' },
      { label: 'Metro Ethernet', value: '100M – 100 Gbps' },
      { label: 'Fibre DWDM', value: 'Tbps / fibre' }
    ],
    diagramType: 'switching',
    footerNote: 'Chapitre 04 • Technologies Opérateurs & Optiques'
  },
  {
    id: 'slide-4-3',
    chapterNumber: '04',
    chapterTitle: CHAPTERS_META[3].title,
    slideTitle: 'VPN, IPsec, SD-WAN & Communication Satellite',
    subtitle: 'Sécurisation logique, pilotage applicatif et couverture spatiale',
    layout: 'split',
    bullets: [
      'VPN & VPN IPsec (IKEv2 / ESP AES-GCM) : chiffrement de tunnels site-à-site et nomades (SSL/TLS, WireGuard) sur Internet public.',
      'SD-WAN : contrôleur central (Zero-Touch Provisioning) orchestrant Fibre + MPLS + 5G avec failover < 1 s et Local Breakout vers le Cloud.',
      'Satellite GEO (35 786 km, ~600 ms) vs LEO (~550 km, 25–50 ms) : couverture planétaire en zones isolées ou secours hors câbles terrestres.'
    ],
    diagramType: 'security',
    footerNote: 'Chapitre 04 • VPN, SD-WAN & Satellite'
  },
  {
    id: 'slide-5-1',
    chapterNumber: '05',
    chapterTitle: CHAPTERS_META[4].title,
    slideTitle: 'Taxonomie des Protocoles : Transport & Encapsulation L2',
    subtitle: 'Distinction entre encapsulation de liaison (L2) et transport bout-en-bout (L4)',
    layout: 'split',
    bullets: [
      'Encapsulation Couche 2 — HDLC / PPP / PPPoE : HDLC est synchrone et léger (souvent propriétaire) ; PPP (RFC 1661) apporte LCP, NCP et PAP/CHAP ; PPPoE l’encapsule sur Ethernet (MTU 1492).',
      'Transport Couche 4 — TCP : fiable et orienté connexion (SYN/SYN-ACK/ACK, contrôle de congestion BBR/Cubic) pour ERP, HTTPS, SSH.',
      'Transport Couche 4 — UDP : datagrammes légers (8 octets d’en-tête) sans retransmission, idéal pour VoIP (RTP), visio, QUIC et IPsec NAT-T.'
    ],
    diagramType: 'protocols',
    footerNote: 'Chapitre 05 • Couche 2 (Liaison) & Couche 4 (Transport)'
  },
  {
    id: 'slide-5-2',
    chapterNumber: '05',
    chapterTitle: CHAPTERS_META[4].title,
    slideTitle: 'Routage (OSPF, BGP) & Forwarding / Sécurité (IP, MPLS, IPsec)',
    subtitle: 'Comment les routeurs calculent les chemins et acheminent les paquets WAN',
    layout: 'comparison',
    bullets: [
      'IP (IPv4 / IPv6 — Couche 3) : adressage hiérarchique CIDR et acheminement sans connexion avec champ TTL.',
      'OSPF (Routage interne IGP) : protocole à état de liens (LSA) utilisant l’algorithme de Dijkstra (SPF) pour converger rapidement au sein d’un domaine.',
      'BGP-4 (Routage externe EGP, TCP 179) : vecteur de chemins entre Systèmes Autonomes (AS) régissant les politiques de routage d’Internet.',
      'MPLS/LDP (Forwarding L2,5) commute sur des étiquettes de 20 bits ; IPsec (Sécurité L3) chiffre et authentifie le paquet via IKEv2/ESP.'
    ],
    diagramType: 'protocols',
    footerNote: 'Chapitre 05 • Routage L3 & Plan de Données'
  },
  {
    id: 'slide-6-1',
    chapterNumber: '06',
    chapterTitle: CHAPTERS_META[5].title,
    slideTitle: 'Équipements d’Accès, Routage & Sécurité WAN (1/2)',
    subtitle: 'Routeur WAN, Modem / ONT / CSU-DSU (DCE) et Pare-feu NGFW',
    layout: 'split',
    bullets: [
      'Routeur WAN (Bordure & Cœur — Couche 3) : exécute BGP/OSPF, applique la QoS, réalise le NAT et termine les tunnels SD-WAN/IPsec.',
      'Modem / ONT / CSU-DSU (DCE — Couche 1) : convertit le signal numérique (optique FTTO, xDSL, série T1/E1), fournit l’horloge et marque la démarcation.',
      'Pare-feu NGFW (Couches 3 à 7) : inspection applicative DPI (ASIC), politiques Zero-Trust, prévention d’intrusion (IPS) et chiffrement IPsec matériel.'
    ],
    diagramType: 'devices',
    footerNote: 'Chapitre 06 • Équipements d’Interconnexion WAN (1/2)'
  },
  {
    id: 'slide-6-2',
    chapterNumber: '06',
    chapterTitle: CHAPTERS_META[5].title,
    slideTitle: 'Commutation Cœur, Optique & Spatial (2/2)',
    subtitle: 'Switch Couche 3, Transceiver Optique SFP+/QSFP28 et Terminal Satellite',
    layout: 'split',
    bullets: [
      'Switch Couche 3 (Couches 2 & 3) : routage IP matériel ASIC à vitesse filaire (< 5 µs) et agrégation des VLANs vers les liaisons montantes WAN.',
      'Transceiver Optique SFP+ / QSFP28 (Couche 1) : modules laser 10G/100G/400G (1310/1550 nm) couvrant 10 à 80+ km sans répéteur sur fibre monomode.',
      'Terminal Satellite VSAT / LEO (Couches 1 & 2) : antenne parabolique ou réseau à balayage de phase (bandes Ku/Ka) pour sites isolés et secours total.'
    ],
    diagramType: 'devices',
    footerNote: 'Chapitre 06 • Équipements d’Interconnexion WAN (2/2)'
  },
  {
    id: 'slide-7-1',
    chapterNumber: '07',
    chapterTitle: CHAPTERS_META[6].title,
    slideTitle: 'Sécurité WAN : Flux en Clair vs Tunnel IPsec Chiffré',
    subtitle: 'Pourquoi le chiffrement bout-en-bout est impératif sur un WAN public',
    layout: 'split',
    bullets: [
      'Flux non chiffré : tout routeur ou sonde intermédiaire sur le réseau opérateur ou Internet peut intercepter les données en clair (sniffing) ou les altérer.',
      'Tunnel IPsec (IKEv2 + ESP AES-256-GCM + SHA-256) : chiffre l’intégralité du paquet IP d’origine entre les pare-feux des succursales.',
      'Résultat : un observateur externe ne voit que les en-têtes publics des passerelles NGFW et un flux binaire chiffré avec protection anti-rejeu.'
    ],
    diagramType: 'security',
    footerNote: 'Chapitre 07 • Démonstration Sécurité WAN'
  },
  {
    id: 'slide-7-2',
    chapterNumber: '07',
    chapterTitle: CHAPTERS_META[6].title,
    slideTitle: 'Les 4 Piliers de la Défense WAN',
    subtitle: 'Chiffrement, Authentification, Filtrage NGFW & Mitigation Anti-DDoS',
    layout: 'comparison',
    bullets: [
      '1. Chiffrement (AES-256-GCM) : garantit la confidentialité des flux inter-sites sur les réseaux mutualisés.',
      '2. Authentification (IKEv2 / Certificats X.509) : valide l’identité cryptographique des routeurs et agences avant l’ouverture du tunnel.',
      '3. Pare-feux NGFW & ACL Zero-Trust : cloisonnent les flux par principe du moindre privilège et bloquent les intrusions (IPS).',
      '4. Protection Anti-DDoS : routage Anycast BGP et centres de nettoyage (scrubbing centers) absorbent les saturations volumétriques en amont.'
    ],
    diagramType: 'security',
    footerNote: 'Chapitre 07 • Architecture de Sécurité'
  },
  {
    id: 'slide-8-1',
    chapterNumber: '08',
    chapterTitle: CHAPTERS_META[7].title,
    slideTitle: 'Avantages Stratégiques vs Limites & Défis',
    subtitle: CHAPTERS_META[7].subtitle,
    layout: 'comparison',
    bullets: [
      'Avantages : connectivité globale unifiée, partage centralisé des ERP/données, scalabilité Cloud (SaaS/IaaS) et continuité d’activité (PRA).',
      'Limites physiques : latence incompressible de propagation optique (~200 000 km/s), gigue critique pour la VoIP et bande passante plus rare qu’en LAN.',
      'Défis économiques & opérationnels : maîtrise des coûts OPEX (MPLS/FTTO), gestion des risques cyber/DDoS et garantie de disponibilité SLA > 99,95 %.'
    ],
    metrics: [
      { label: 'Disponibilité SLA', value: '99,99 %' },
      { label: 'Failover SD-WAN', value: '< 500 ms' },
      { label: 'Modèle de coût', value: 'OPEX Mensuel' }
    ],
    footerNote: 'Chapitre 08 • Bilan d’Ingénierie WAN'
  },
  {
    id: 'slide-8-2',
    chapterNumber: '08',
    chapterTitle: CHAPTERS_META[7].title,
    slideTitle: 'Arbitrage Technologique : Débit, Coût OPEX & Latence',
    subtitle: 'Comparaison opérationnelle des 4 profils étudiés sur la plateforme',
    layout: 'comparison',
    bullets: [
      'Fibre Optique Dédiée (FTTO / DWDM) : débit maximal (98/100), latence 5–40 ms, SLA 99,99 % (GTR < 4h), coût OPEX élevé (78/100).',
      'Backbone MPLS Opérateur : débit maîtrisé (76/100), latence 15–75 ms avec SLA garanti, coût OPEX très élevé (86/100).',
      'SD-WAN Hybride (Fibre + 5G) : haut débit agrégé (90/100), routage adaptatif 20–60 ms, meilleur ratio performance/coût (OPEX 48/100).',
      'Satellite Géostationnaire (GEO) : couverture universelle sans câble, mais latence ~600 ms prohibitive pour la VoIP.'
    ],
    footerNote: 'Chapitre 08 • Aide à la Décision Architecturale'
  },
  {
    id: 'slide-9-1',
    chapterNumber: '09',
    chapterTitle: CHAPTERS_META[8].title,
    slideTitle: 'Cas Pratique : Entreprise Multinationale',
    subtitle: CHAPTERS_META[8].subtitle,
    layout: 'topology',
    bullets: [
      'Siège Social Tunis (10.10.0.0/16) : héberge l’annuaire Active Directory et les services centraux (Fibre FTTO + MPLS).',
      'Succursale Paris (10.20.0.0/16) & Succursale Dubaï (10.30.0.0/16) : double raccordement Fibre Pro + secours 5G actif/actif.',
      'Datacenter Cloud Europe (172.31.100.0/24) : héberge l’ERP et les applications SaaS en haute disponibilité.',
      'Orchestration par contrôleur SD-WAN et chiffrement IPsec IKEv2 maillé avec segmentation par VRF.'
    ],
    diagramType: 'case-study',
    footerNote: 'Chapitre 09 • Topologie Tunis ↔ Paris ↔ Dubaï ↔ Cloud'
  },
  {
    id: 'slide-9-2',
    chapterNumber: '09',
    chapterTitle: CHAPTERS_META[8].title,
    slideTitle: '3 Scénarios Opérationnels en Production',
    subtitle: 'Décisions de routage, protection IPsec et continuité d’activité',
    layout: 'split',
    bullets: [
      'Scénario 1 — Accès ERP Cloud depuis Paris (Local Breakout, ~11 ms simulés) : le trafic HTTPS/ERP sort directement vers le Cloud via tunnel IPsec sans saturer Tunis.',
      'Scénario 2 — Visioconférence & Annuaire Tunis ↔ Dubaï (QoS DSCP EF, ~50 ms simulés) : la voix/vidéo UDP emprunte la fibre primaire à gigue minimale.',
      'Scénario 3 — Coupure Fibre & Failover SD-WAN (< 1 s, ~74 ms secours) : basculement BGP/SD-WAN transparent vers le transit Europe + 5G en 380 ms sans coupure de session.'
    ],
    diagramType: 'case-study',
    footerNote: 'Chapitre 09 • Routage Dynamique & Résilience'
  },
  {
    id: 'slide-lab-1',
    chapterNumber: 'LAB',
    chapterTitle: 'Simulateur Interactif WAN',
    slideTitle: 'Démonstration du Simulateur de Paquets & Routage',
    subtitle: 'Algorithme du plus court chemin (Dijkstra) et tolérance aux pannes',
    layout: 'split',
    bullets: [
      '7 nœuds interconnectés (Tunis HQ, PE-TUN-01, P-MED-CORE, P-MENA-02, Paris, Dubaï, Cloud DC) avec adresses IP et numéros d’AS.',
      'Trajet optimal Tunis HQ (10.10.1.10) → Cloud DC (172.31.100.50) : 3 sauts via le cœur sous-marin méditerranéen (40 ms simulés).',
      'Simulation de coupure de liaison : en coupant le lien sous-marin direct, le simulateur recalcule automatiquement le chemin de secours via Le Caire / anneau méditerranéen (70 ms simulés).',
      'Note académique : toutes les latences et IP affichées sont des valeurs pédagogiques illustratives.'
    ],
    diagramType: 'case-study',
    footerNote: 'Laboratoire Interactif • Simulateur WAN'
  },
  {
    id: 'slide-10-1',
    chapterNumber: '10',
    chapterTitle: CHAPTERS_META[9].title,
    slideTitle: 'Conclusion & Perspectives d’Avenir',
    subtitle: CHAPTERS_META[9].subtitle,
    layout: 'conclusion',
    bullets: [
      '1. Rôle fondamental : le WAN relie les îlots LAN distants via les couches 1-2-3 et les infrastructures opérateurs (CPE, boucle locale, POP).',
      '2. Évolution technologique : 1980–1995 (RTC/T1-E1) → 1995–2010 (Frame Relay/ATM/MPLS) → 2010–2022 (Fibre DWDM/SD-WAN) → Aujourd’hui (SASE & constellations LEO).',
      '3. Standard actuel : la convergence SASE (SD-WAN + Zero-Trust + FWaaS) optimise simultanément performance Cloud, sécurité et coûts.'
    ],
    highlightBox: {
      label: 'Merci pour votre attention — Ala Aydi',
      content:
        'Comprendre le WAN, c’est maîtriser l’équilibre entre physique des télécommunications, protocoles de routage mondial et sécurité cryptographique. Avez-vous des questions ?'
    },
    footerNote: 'Chapitre 10 • Présenté par Ala Aydi — Merci pour votre attention'
  }
];
