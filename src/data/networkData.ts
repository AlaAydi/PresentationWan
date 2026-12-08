export interface GlobeNode {
  id: string;
  city: string;
  country: string;
  lat: number;
  lon: number;
  role: string;
  ipRange: string;
}

export interface GlobeLink {
  from: string;
  to: string;
  protocol: string;
  latencyMs: number;
}

export const GLOBE_NODES: GlobeNode[] = [
  { id: 'tunis', city: 'Tunis', country: 'Tunisie', lat: 36.8065, lon: 10.1815, role: 'Siège Social & POP Régional', ipRange: '10.10.0.0/16' },
  { id: 'paris', city: 'Paris', country: 'France', lat: 48.8566, lon: 2.3522, role: 'Hub Européen & IXP', ipRange: '10.20.0.0/16' },
  { id: 'london', city: 'Londres', country: 'Royaume-Uni', lat: 51.5074, lon: -0.1278, role: 'Point de Transit Transatlantique', ipRange: '172.16.4.0/24' },
  { id: 'newyork', city: 'New York', country: 'États-Unis', lat: 40.7128, lon: -74.006, role: 'Backbone Nord-Américain', ipRange: '198.51.100.0/24' },
  { id: 'dubai', city: 'Dubaï', country: 'Émirats Arabes Unis', lat: 25.2048, lon: 55.2708, role: 'Succursale MENA & Cloud Edge', ipRange: '10.30.0.0/16' },
  { id: 'singapore', city: 'Singapour', country: 'Singapour', lat: 1.3521, lon: 103.8198, role: 'Cœur Optique Asie-Pacifique', ipRange: '203.0.113.0/24' },
  { id: 'tokyo', city: 'Tokyo', country: 'Japon', lat: 35.6762, lon: 139.6503, role: 'Terminal Câble Pacifique', ipRange: '192.0.2.0/24' },
  { id: 'saopaulo', city: 'São Paulo', country: 'Brésil', lat: -23.5505, lon: -46.6333, role: 'POP Amérique du Sud', ipRange: '172.20.0.0/16' }
];

export const GLOBE_LINKS: GlobeLink[] = [
  { from: 'tunis', to: 'paris', protocol: 'DWDM / MPLS', latencyMs: 36 },
  { from: 'tunis', to: 'dubai', protocol: 'IPsec / Fibre', latencyMs: 68 },
  { from: 'paris', to: 'london', protocol: 'Metro Fibre 100G', latencyMs: 8 },
  { from: 'london', to: 'newyork', protocol: 'Câble Sous-Marin', latencyMs: 64 },
  { from: 'paris', to: 'dubai', protocol: 'MPLS Backbone', latencyMs: 82 },
  { from: 'dubai', to: 'singapore', protocol: 'DWDM Sous-Marin', latencyMs: 74 },
  { from: 'singapore', to: 'tokyo', protocol: 'Fibre Optique', latencyMs: 62 },
  { from: 'newyork', to: 'saopaulo', protocol: 'Fibre + Satellite', latencyMs: 112 },
  { from: 'tunis', to: 'saopaulo', protocol: 'Route Secondaire BGP', latencyMs: 145 }
];

export interface LanManWanRow {
  criterion: string;
  lan: string;
  man: string;
  wan: string;
}

export const LAN_MAN_WAN_TABLE: LanManWanRow[] = [
  {
    criterion: 'Couverture géographique',
    lan: 'Salle, bâtiment ou campus (< 1 km)',
    man: 'Ville ou agglomération (1 à 50 km)',
    wan: 'Pays, continents, planète (> 50 km)'
  },
  {
    criterion: 'Propriété & gestion',
    lan: 'Privée — gérée entièrement par l’organisation',
    man: 'Opérateur métropolitain, consortium ou collectivité',
    wan: 'Opérateurs télécoms (FAI / ISP) avec contrats SLA'
  },
  {
    criterion: 'Débit & latence typiques',
    lan: '1 Gbps à 100 Gbps • Latence très faible (< 1 ms)',
    man: '100 Mbps à 100 Gbps • Latence faible (1 à 5 ms)',
    wan: 'Quelques Mbps à 400 Gbps • Latence élevée (10 à 150+ ms)'
  },
  {
    criterion: 'Structure de coûts',
    lan: 'CAPEX interne (câblage, switchs, points d’accès)',
    man: 'Abonnement boucle métropolitaine ou fibre noire',
    wan: 'OPEX récurrent élevé indexé sur débit, distance et SLA'
  },
  {
    criterion: 'Technologies clés',
    lan: 'Ethernet IEEE 802.3 (RJ45 / Fibre), Wi-Fi 6/7',
    man: 'Metro Ethernet, QinQ, VPLS, boucle optique WDM',
    wan: 'MPLS, Fibre FTTO/DWDM, SD-WAN, VPN IPsec, 4G/5G, Satellite'
  },
  {
    criterion: 'Exemples concrets',
    lan: 'Réseau d’un laboratoire informatique ou d’un campus',
    man: 'Interconnexion des hôpitaux ou mairies d’une métropole',
    wan: 'Internet mondial, réseau bancaire national, multinationales'
  }
];

export interface ArchitectureComponentInfo {
  id: string;
  name: string;
  category: 'Client (CPE)' | 'Démarcation & Accès' | 'Cœur Opérateur' | 'Cloud & Distants';
  osiLayer: string;
  role: string;
  technicalDetails: string;
  example: string;
}

export const ARCHITECTURE_COMPONENTS: ArchitectureComponentInfo[] = [
  {
    id: 'hq',
    name: 'Siège Social (LAN Central)',
    category: 'Client (CPE)',
    osiLayer: 'Couches 1 à 7',
    role: 'Héberge les serveurs internes, l’annuaire et les utilisateurs centraux.',
    technicalDetails:
      'Segmenté en VLANs via des commutateurs de distribution. Tout trafic sortant vers une succursale ou le Cloud est acheminé vers la passerelle WAN (routeur de bordure).',
    example: 'Campus entreprise à Tunis (10.10.0.0/16)'
  },
  {
    id: 'switch',
    name: 'Switch de Distribution (L2/L3)',
    category: 'Client (CPE)',
    osiLayer: 'Couches 2 & 3',
    role: 'Agrège les postes du LAN et applique la segmentation VLAN + QoS locale.',
    technicalDetails:
      'Fournit la commutation matérielle filaire (10/40 Gbps) vers les serveurs et redirige le trafic inter-sites vers le routeur CPE.',
    example: 'Commutateur L3 cœur de campus avec marquage DSCP'
  },
  {
    id: 'router',
    name: 'Routeur CPE (DTE / ETTD)',
    category: 'Client (CPE)',
    osiLayer: 'Couche 3 (Réseau) & Overlay',
    role: 'Équipement terminal client assurant le routage IP, le NAT, BGP/OSPF et les tunnels SD-WAN.',
    technicalDetails:
      'Côté client du point de démarcation, il encapsule les paquets IP dans les trames WAN (PPP, Ethernet, IPsec) et sélectionne le meilleur chemin selon les métriques de latence.',
    example: 'Routeur de bordure / Passerelle SD-WAN'
  },
  {
    id: 'dce',
    name: 'DCE / ETCD (ONT / CSU-DSU / Modem)',
    category: 'Démarcation & Accès',
    osiLayer: 'Couche 1 (Physique)',
    role: 'Adapte le signal numérique du routeur au support physique de la boucle locale.',
    technicalDetails:
      'Convertit le signal électrique en signal optique (ONT FTTO) ou module les signaux xDSL, tout en fournissant le signal d’horloge de synchronisation sur liaisons série.',
    example: 'Boîtier ONT Fibre ou CSU/DSU au point de démarcation'
  },
  {
    id: 'isp',
    name: 'POP & Cœur Opérateur (ISP / FAI)',
    category: 'Cœur Opérateur',
    osiLayer: 'Couches 1, 2 & 3 (MPLS / BGP)',
    role: 'Concentrateur d’accès (POP) et dorsale de transport longue distance à haute capacité.',
    technicalDetails:
      'La boucle locale aboutit au Point of Presence (POP) / Central Office (CO). Les routeurs PE (Provider Edge) et P (Provider Core) commutent les paquets via labels MPLS et peering BGP.',
    example: 'Backbone opérateur national & câbles sous-marins'
  },
  {
    id: 'datacenter',
    name: 'Datacenter & Infrastructure Cloud',
    category: 'Cloud & Distants',
    osiLayer: 'Couches 3 à 7',
    role: 'Héberge les applications critiques (ERP, bases de données, SaaS, IaaS).',
    technicalDetails:
      'Raccordé par liaisons redondantes 100G/400G au cœur Internet et aux passerelles privées (Direct Connect / ExpressRoute) pour garantir une faible latence.',
    example: 'Cluster Cloud Europe (Paris / Francfort)'
  },
  {
    id: 'branch',
    name: 'Succursales & Sites Distants',
    category: 'Cloud & Distants',
    osiLayer: 'Couches 1 à 3',
    role: 'Agences régionales connectées au siège et au Cloud via MPLS ou SD-WAN hybride.',
    technicalDetails:
      'Disposent d’un routeur CPE compact à double accès (Fibre Pro + secours 4G/5G) établissant un tunnel IPsec automatique vers le siège et le datacenter.',
    example: 'Agences de Paris (10.20.0.0/16) et Dubaï (10.30.0.0/16)'
  }
];

export interface WanTechnology {
  id: string;
  name: string;
  category: 'Historique / Dédiée' | 'Opérateur & Optique' | 'Sécurisée & Logicielle' | 'Sans-Fil / Spatial';
  throughput: string;
  latency: string;
  definition: string;
  principle: string;
  advantages: string[];
  disadvantages: string[];
  useCases: string[];
  diagramSteps: string[];
}

export const WAN_TECHNOLOGIES: WanTechnology[] = [
  {
    id: 'leased-lines',
    name: 'Lignes Louées (T1/E1, T3/E3)',
    category: 'Historique / Dédiée',
    throughput: '1,544 Mbps (T1) • 2,048 Mbps (E1) à 44 Mbps',
    latency: 'Très faible & constante',
    definition:
      'Liaison point-à-point physique ou logique dédiée exclusivement à un client entre deux sites fixes via l’opérateur.',
    principle:
      'Le trafic circule sur un canal réservé en permanence (multiplexage temporel TDM). Requiert un port série sur le routeur DTE et un CSU/DSU (DCE).',
    advantages: ['Bande passante symétrique garantie à 100 %', 'Aucune congestion partagée avec d’autres clients', 'Latence et gigue quasi nulles'],
    disadvantages: ['Coût mensuel très élevé proportionnel à la distance', 'Manque de flexibilité (déploiement long)', 'Sous-utilisation lorsque le trafic est intermittent'],
    useCases: ['Liaisons critiques historiques inter-bancaires', 'Interconnexion voix TDM / centres d’appels dédiés'],
    diagramSteps: ['Routeur Site A (DTE)', 'CSU/DSU (DCE)', 'Canal TDM Dédié E1/T1', 'CSU/DSU Site B', 'Routeur Site B']
  },
  {
    id: 'mpls',
    name: 'MPLS (Multiprotocol Label Switching)',
    category: 'Opérateur & Optique',
    throughput: '10 Mbps à 100 Gbps',
    latency: 'Faible & maîtrisée (SLA)',
    definition:
      'Mécanisme de commutation opérateur à haute performance acheminant les paquets à l’aide d’étiquettes courtes entre les couches 2 et 3.',
    principle:
      'Le routeur d’entrée (LER / PE) insère un label de 32 bits. Les routeurs de cœur (LSR / P) commutent les paquets uniquement sur ce label sans analyser l’en-tête IP complet.',
    advantages: ['Garantie de QoS stricte par classe de trafic (VoIP, ERP)', 'Isolation logique native des clients (L3VPN / VRF)', 'SLA opérateur contractuels élevés'],
    disadvantages: ['Coût supérieur à l’accès Internet fibre simple', 'Dépendance forte envers un opérateur unique', 'Moins agile pour le trafic direct vers le Cloud public'],
    useCases: ['Cœur de réseau multi-sites d’entreprises et administrations', 'Transport prioritaire de téléphonie IP et visioconférence'],
    diagramSteps: ['Routeur CE', 'PE (Push Label #42)', 'P Core (Swap Label)', 'PE Sortie (Pop Label)', 'Site Distant']
  },
  {
    id: 'vpn',
    name: 'VPN (Réseau Privé Virtuel)',
    category: 'Sécurisée & Logicielle',
    throughput: 'Dépend du lien Internet (100 Mbps - 10 Gbps)',
    latency: 'Variable selon Internet public',
    definition:
      'Extension logique et sécurisée d’un réseau privé d’entreprise au-dessus d’une infrastructure publique mutualisée comme Internet.',
    principle:
      'Encapsule et chiffre les paquets privés dans un tunnel logique entre deux points de terminaison (site-à-site ou accès nomade SSL/TLS / WireGuard).',
    advantages: ['Coût très inférieur aux liaisons privées MPLS', 'Déploiement rapide partout où Internet est disponible', 'Adapté au télétravail et aux agences légères'],
    disadvantages: ['Aucune garantie de débit ou de latence sur Internet public', 'Surcharge de calcul liée au chiffrement (CPU)', 'Dépend de la qualité du peering des FAI'],
    useCases: ['Connexion sécurisée des télétravailleurs', 'Interconnexion économique de petites agences'],
    diagramSteps: ['LAN Privé', 'Passerelle VPN (Encapsulation)', 'Tunnel sur Internet Public', 'Passerelle Distante', 'LAN Cible']
  },
  {
    id: 'ipsec',
    name: 'VPN IPsec (IKEv2 / ESP)',
    category: 'Sécurisée & Logicielle',
    throughput: '100 Mbps à 40+ Gbps (accélération matérielle)',
    latency: 'Modérée (+1 à 3 ms de traitement crypto)',
    definition:
      'Suite de protocoles standardisés par l’IETF sécurisant les communications IP couche 3 par authentification mutuelle et chiffrement fort.',
    principle:
      'Phase 1/2 IKEv2 négocie les clés via Diffie-Hellman ; le protocole ESP (mode Tunnel) chiffre la charge utile et l’en-tête IP original avec AES-GCM.',
    advantages: ['Confidentialité, intégrité et anti-rejeu cryptographiques', 'Interopérabilité universelle multi-constructeurs', 'Transparent pour toutes les applications TCP/UDP'],
    disadvantages: ['Overhead d’encapsulation réduisant la MTU effective', 'Configuration complexe en maillage complet (Full Mesh)', 'Traversée NAT nécessitant NAT-T (UDP 4500)'],
    useCases: ['Tunnels site-à-site entre pare-feux d’entreprise', 'Chiffrement sous-jacent des tunnels SD-WAN'],
    diagramSteps: ['Paquet IP clair', 'Négociation IKEv2', 'Chiffrement AES-GCM + ESP', 'Transit IP Public', 'Déchiffrement Passerelle']
  },
  {
    id: 'sdwan',
    name: 'SD-WAN (Software-Defined WAN)',
    category: 'Sécurisée & Logicielle',
    throughput: 'Agrégation multi-liens (Fibre + MPLS + 5G)',
    latency: 'Optimisée dynamiquement par application',
    definition:
      'Architecture logicielle séparant le plan de contrôle centralisé du plan de données pour orchestrer intelligemment plusieurs liens WAN hétérogènes.',
    principle:
      'Un contrôleur central pousse les politiques (Zero-Touch Provisioning). Chaque boîtier mesure en continu latence, gigue et perte sur chaque lien pour router par application.',
    advantages: ['Basculement automatique (failover) inférieur à la seconde', 'Réduction de 40 à 60 % des coûts MPLS grâce à l’hybridation Fibre/5G', 'Local Breakout direct et sécurisé vers SaaS / Cloud'],
    disadvantages: ['Investissement initial en licences et orchestrateur', 'Exige une conception rigoureuse des politiques de sécurité', 'Qualité finale tributaire des liens underlay'],
    useCases: ['Multinationales multi-sites connectées au Cloud (AWS/Azure)', 'Remplacement ou hybridation des réseaux MPLS existants'],
    diagramSteps: ['Orchestrateur Central', 'Boîtier Edge SD-WAN', 'Mesure Temps Réel (Fibre / MPLS / 5G)', 'Sélection Meilleur Chemin', 'Cloud / Siège']
  },
  {
    id: 'metro-ethernet',
    name: 'Metro Ethernet',
    category: 'Opérateur & Optique',
    throughput: '100 Mbps à 100 Gbps symétriques',
    latency: 'Très faible (1 à 5 ms)',
    definition:
      'Extension du protocole Ethernet IEEE 802.3 à l’échelle d’une métropole ou d’un WAN régional via l’infrastructure optique d’un opérateur.',
    principle:
      'Fournit au client une interface RJ45 ou SFP directe sans conversion de trame complexe. L’opérateur transporte les VLANs clients via QinQ (802.1ad) ou VPLS.',
    advantages: ['Simplicité d’intégration native avec les LAN Ethernet', 'Granularité fine de montée en débit (sans changer le matériel)', 'Très faible latence en couche 2'],
    disadvantages: ['Portée principalement urbaine ou régionale', 'Risque de diffusion broadcast mal maîtrisée en L2 pur', 'Disponibilité moindre en zones rurales'],
    useCases: ['Interconnexion de campus universitaires d’une même ville', 'Réplication synchrone entre deux datacenters proches'],
    diagramSteps: ['Switch LAN (VLAN)', 'Interface SFP Client', 'Anneau Optique Opérateur (QinQ)', 'Interface SFP Distante', 'LAN Site B']
  },
  {
    id: 'optical-fiber',
    name: 'Fibre Optique (FTTO & DWDM)',
    category: 'Opérateur & Optique',
    throughput: '1 Gbps à 400 Gbps par longueur d’onde (Tbps en DWDM)',
    latency: '~5 µs par km (vitesse lumière dans la silice)',
    definition:
      'Support physique de transmission guidant des impulsions lumineuses dans un cœur en silice ultra-pure sur de très longues distances.',
    principle:
      'En fibre monomode, le multiplexage en longueur d’onde dense (DWDM) injecte jusqu’à 96 canaux laser distincts dans une seule fibre, amplifiés optiquement (EDFA).',
    advantages: ['Capacité gigantesque et quasi insensible aux interférences EM', 'Atténuation très faible permettant des centaines de km', 'GTR contractuelle courte sur offres FTTO dédiées'],
    disadvantages: ['Coût élevé de génie civil (tranchées, câbles sous-marins)', 'Vulnérabilité aux coupures physiques accidentelles (travaux)', 'Équipements optiques laser coûteux'],
    useCases: ['Câbles sous-marins intercontinentaux (ex: MedNautilus, 2Africa)', 'Accès FTTO dédié des sièges sociaux et datacenters'],
    diagramSteps: ['Transceiver Laser SFP+', 'Fibre Monomode (1550 nm)', 'Multiplexeur DWDM / Amplificateur', 'Câble Sous-Marin / Terrestre', 'Récepteur Optique']
  },
  {
    id: 'satellite',
    name: 'Communication Satellite (GEO & LEO)',
    category: 'Sans-Fil / Spatial',
    throughput: '50 Mbps à 500+ Mbps (LEO)',
    latency: '~600 ms (GEO) • 25 à 50 ms (LEO)',
    definition:
      'Transmission radio hyperfréquence (bandes Ku/Ka) relayée par des satellites géostationnaires (35 786 km) ou en orbite basse (LEO, ~550 km).',
    principle:
      'Une antenne VSAT ou à balayage électronique (Phased Array) émet vers le satellite qui relaie le signal vers une station terrestre (Gateway) reliée au backbone fibre.',
    advantages: ['Couverture planétaire indépendante des câbles terrestres', 'Déploiement immédiat en zones isolées, maritimes ou sinistrées', 'Idéal en lien de secours totalement indépendant du sol'],
    disadvantages: ['Sensibilité aux intempéries (atténuation par la pluie / Rain Fade)', 'Latence prohibitive en orbite GEO pour la VoIP', 'Bande passante partagée par faisceau cellulaire'],
    useCases: ['Sites industriels isolés, plateformes offshore, aviation', 'Lien de backup ultime en cas de rupture fibre terrestre'],
    diagramSteps: ['Routeur Site Isolé', 'Antenne Phased-Array / VSAT', 'Satellite LEO (550 km)', 'Station Sol (Gateway)', 'Backbone Internet']
  }
];

export interface WanProtocol {
  id: string;
  name: string;
  fullName: string;
  category: 'Routage' | 'Transport' | 'Forwarding & Sécurité' | 'Encapsulation L2';
  osiLayer: string;
  role: string;
  mechanism: string;
  keyFacts: string[];
}

export const WAN_PROTOCOLS: WanProtocol[] = [
  {
    id: 'ip',
    name: 'IP (IPv4 / IPv6)',
    fullName: 'Internet Protocol',
    category: 'Forwarding & Sécurité',
    osiLayer: 'Couche 3 (Réseau)',
    role: 'Adressage logique universel et acheminement sans connexion des datagrammes de bout en bout.',
    mechanism:
      'Chaque paquet porte une adresse source et destination (32 bits en IPv4, 128 bits en IPv6) ainsi qu’un champ TTL évitant les boucles infinies.',
    keyFacts: ['Adressage hiérarchique CIDR', 'Fragmentation / Path MTU Discovery', 'Indépendant du support physique WAN']
  },
  {
    id: 'tcp',
    name: 'TCP',
    fullName: 'Transmission Control Protocol',
    category: 'Transport',
    osiLayer: 'Couche 4 (Transport)',
    role: 'Transport fiable, orienté connexion, avec contrôle de flux et de congestion sur liaisons WAN imparfaites.',
    mechanism:
      'Établit la session par poignée de main en 3 temps (SYN / SYN-ACK / ACK), numérote les octets, retransmet les paquets perdus et adapte la fenêtre (BBR / Cubic).',
    keyFacts: ['Fiabilité garantie à 100 %', 'Sensible au produit Bande Passante × Délai (BDP) sur WAN', 'Utilisé par HTTP/S, ERP, bases de données, SSH']
  },
  {
    id: 'udp',
    name: 'UDP',
    fullName: 'User Datagram Protocol',
    category: 'Transport',
    osiLayer: 'Couche 4 (Transport)',
    role: 'Transport rapide sans connexion ni retransmission pour les flux temps réel tolérant de légères pertes.',
    mechanism:
      'En-tête minimal de 8 octets sans établissement de session ni accusé de réception, évitant les pics de latence induits par les retransmissions TCP.',
    keyFacts: ['En-tête léger (8 octets)', 'Aucune gigue due aux retransmissions', 'Utilisé par VoIP (RTP), visioconférence, QUIC, tunnels IPsec NAT-T']
  },
  {
    id: 'bgp',
    name: 'BGP-4',
    fullName: 'Border Gateway Protocol',
    category: 'Routage',
    osiLayer: 'Couche 7 sur TCP (Port 179) — Plan de contrôle L3',
    role: 'Protocole de routage externe (EGP) interconnectant les Systèmes Autonomes (AS) sur Internet et entre opérateurs.',
    mechanism:
      'Échange des préfixes IP et leurs attributs (AS-PATH, LOCAL_PREF, MED) via des sessions TCP persistantes afin d’appliquer des politiques de routage économiques et techniques.',
    keyFacts: ['Pilier du routage mondial Internet (> 950 000 préfixes IPv4)', 'Algorithme à vecteur de chemins sans boucle', 'Supporte le multi-homing et l’ingénierie de trafic']
  },
  {
    id: 'ospf',
    name: 'OSPF',
    fullName: 'Open Shortest Path First',
    category: 'Routage',
    osiLayer: 'Couche 3 (Protocole IP 89)',
    role: 'Protocole de routage interne (IGP) à état de liens calculant les chemins optimaux au sein d’un domaine unique.',
    mechanism:
      'Chaque routeur diffuse des LSA (Link-State Advertisements) dans sa zone (Area 0 fédératrice) et exécute l’algorithme de Dijkstra (SPF) sur la carte complète du réseau.',
    keyFacts: ['Convergence rapide en cas de coupure de lien', 'Métrique basée sur le coût (bande passante de référence)', 'Hiérarchie multi-aires scalable']
  },
  {
    id: 'mpls-proto',
    name: 'MPLS / LDP',
    fullName: 'Multiprotocol Label Switching',
    category: 'Forwarding & Sécurité',
    osiLayer: 'Couche 2,5 (entre Liaison et Réseau)',
    role: 'Commutation rapide par étiquettes courtes séparant l’acheminement cœur de l’analyse IP complexe.',
    mechanism:
      'Les routeurs d’extrémité associent une FEC (Forwarding Equivalence Class) à un label distribué par LDP ou RSVP-TE ; le cœur effectue un simple échange d’entiers.',
    keyFacts: ['Label de 20 bits + 3 bits CoS/EXP (QoS) + TTL', 'Permet MPLS Traffic Engineering et L3VPN', 'Compatible IPv4, IPv6 et Ethernet (EoMPLS)']
  },
  {
    id: 'ipsec-proto',
    name: 'IPsec (IKEv2 / ESP)',
    fullName: 'Internet Protocol Security',
    category: 'Forwarding & Sécurité',
    osiLayer: 'Couche 3 (Protocole IP 50)',
    role: 'Sécurisation cryptographique native des paquets IP sur des liens WAN publics ou non fiables.',
    mechanism:
      'IKEv2 authentifie les pairs par certificats X.509 ou PSK puis génère des clés éphémères ; ESP chiffre et signe chaque paquet transitant dans le tunnel.',
    keyFacts: ['Chiffrement AES-256-GCM authentifié', 'Protection anti-rejeu par numéro de séquence', 'Standard des interconnexions SD-WAN et VPN site-à-site']
  },
  {
    id: 'ppp-hdlc',
    name: 'HDLC / PPP / PPPoE',
    fullName: 'Protocoles d’Encapsulation Couche 2 WAN',
    category: 'Encapsulation L2',
    osiLayer: 'Couche 2 (Liaison de données)',
    role: 'Encapsuler les paquets de couche 3 sur des liaisons point-à-point série, xDSL ou fibre d’accès.',
    mechanism:
      'HDLC assure une encapsulation synchrone légère (souvent propriétaire Cisco). PPP (RFC 1661) apporte LCP, NCP et authentification PAP/CHAP ; PPPoE l’adapte sur Ethernet (MTU 1492).',
    keyFacts: ['PPP est interopérable multi-constructeurs', 'CHAP sécurise l’authentification par défi haché MD5', 'PPPoE ajoute 8 octets d’en-tête sur Ethernet']
  }
];

export interface WanDevice {
  id: string;
  name: string;
  roleTitle: string;
  osiLayer: string;
  description: string;
  wanFunction: string;
  specs: string[];
}

export const WAN_DEVICES: WanDevice[] = [
  {
    id: 'router',
    name: 'Routeur WAN (Bordure & Cœur)',
    roleTitle: 'Décision de routage L3 & terminaison WAN',
    osiLayer: 'Couche 3 (Réseau)',
    description:
      'Équipement pivot reliant le LAN local aux circuits opérateurs. Les routeurs de bordure (CPE/PE) dialoguent avec les routeurs de cœur (P) pour acheminer les paquets IP.',
    wanFunction: 'Exécute BGP/OSPF, applique la QoS, réalise le NAT et termine les tunnels SD-WAN/IPsec.',
    specs: ['Ports SFP+/QSFP28 ou série WAN', 'Tables BGP/FIB en mémoire rapide', 'Redondance VRRP / HSRP']
  },
  {
    id: 'modem',
    name: 'Modem / ONT / CSU-DSU (DCE)',
    roleTitle: 'Adaptation physique & synchronisation',
    osiLayer: 'Couche 1 (Physique)',
    description:
      'Équipement de terminaison de circuit (DCE) assurant l’interface physique entre le routeur client (DTE) et la boucle locale de l’opérateur.',
    wanFunction: 'Convertit le signal numérique en impulsions optiques (ONT fibre), fréquences xDSL/câble ou signal synchrone T1/E1.',
    specs: ['Fournit l’horloge de ligne (Clock Rate)', 'Diagnostic de boucle locale', 'Point de démarcation opérateur']
  },
  {
    id: 'firewall',
    name: 'Pare-feu NGFW',
    roleTitle: 'Sécurité périmétrique & terminaison VPN',
    osiLayer: 'Couches 3 à 7',
    description:
      'Barrière de défense inspectant en profondeur les flux entrants et sortants entre le LAN d’entreprise et les réseaux étendus externes.',
    wanFunction: 'Applique les politiques Zero-Trust, termine les tunnels IPsec/SSL et bloque les intrusions (IPS) avant qu’elles n’atteignent le réseau interne.',
    specs: ['Inspection DPI à accélération ASIC', 'Tunnels IPsec IKEv2 matériels', 'Haute disponibilité Active/Passive']
  },
  {
    id: 'l3switch',
    name: 'Switch Couche 3',
    roleTitle: 'Commutation cœur & agrégation haute densité',
    osiLayer: 'Couches 2 & 3',
    description:
      'Commutateur multicouche combinant commutation de trames Ethernet et routage IP matériel à vitesse filaire (wire-speed) entre sous-réseaux.',
    wanFunction: 'Agrège les flux de centaines de postes et VLANs vers les liaisons montantes WAN et réalise le routage interne OSPF à très faible latence.',
    specs: ['Fonds de panier Térabits/s', 'Routage matériel ASIC (< 5 µs)', 'Empilage (Stacking) & redondance alim']
  },
  {
    id: 'transceiver',
    name: 'Transceiver Optique (SFP+ / QSFP28)',
    roleTitle: 'Conversion électro-optique longue portée',
    osiLayer: 'Couche 1 (Physique)',
    description:
      'Module optique enfichable à chaud inséré dans les routeurs et commutateurs pour émettre et recevoir sur fibre optique monomode ou multimode.',
    wanFunction: 'Pilote des diodes laser à 1310 nm ou 1550 nm (ER/ZR) capables de couvrir de 10 km à plus de 80 km sans répéteur sur boucle MAN/WAN.',
    specs: ['Débits 10G (SFP+), 100G (QSFP28), 400G', 'Télémétrie optique DDM/DOM', 'Longueurs d’onde DWDM pour multiplexage']
  },
  {
    id: 'satellite-dish',
    name: 'Terminal Satellite (VSAT / LEO)',
    roleTitle: 'Liaison spatiale hyperfréquence',
    osiLayer: 'Couches 1 & 2 (Radio)',
    description:
      'Antenne parabolique ou réseau à balayage de phase électronique communiquant avec des satellites géostationnaires (GEO) ou en orbite basse (LEO).',
    wanFunction: 'Assure la connectivité WAN des sites isolés ou fournit un lien de secours totalement indépendant des infrastructures terrestres et sous-marines.',
    specs: ['Bandes Ka / Ku haute fréquence', 'Pointage électronique multi-satellites (LEO)', 'Modulation adaptative ACM contre la pluie']
  }
];

export interface SimNode {
  id: string;
  label: string;
  shortLabel: string;
  city: string;
  ip: string;
  asNumber: string;
  type: 'hq' | 'branch' | 'isp' | 'firewall' | 'datacenter';
  x: number;
  y: number;
  description: string;
}

export interface SimLink {
  id: string;
  from: string;
  to: string;
  latencyMs: number;
  bandwidth: string;
  medium: string;
  encrypted: boolean;
}

export const SIM_NODES: SimNode[] = [
  {
    id: 'tunis-hq',
    label: 'Siège Social Tunis',
    shortLabel: 'Tunis HQ',
    city: 'Tunis',
    ip: '10.10.1.10',
    asNumber: 'AS 65010',
    type: 'hq',
    x: 110,
    y: 230,
    description: 'LAN Siège Tunis • Passerelle SD-WAN + Pare-feu NGFW'
  },
  {
    id: 'rtr-tunis',
    label: 'Routeur Bordure Tunis',
    shortLabel: 'PE-TUN-01',
    city: 'Tunis POP',
    ip: '193.95.12.1',
    asNumber: 'AS 2609',
    type: 'isp',
    x: 270,
    y: 230,
    description: 'POP Opérateur Tunisie • Terminaison Fibre FTTO & BGP'
  },
  {
    id: 'isp-med',
    label: 'Cœur Sous-Marin Méd.',
    shortLabel: 'P-MED-CORE',
    city: 'Marseille / Palerme',
    ip: '195.22.140.2',
    asNumber: 'AS 6762',
    type: 'isp',
    x: 455,
    y: 135,
    description: 'Routeur P Backbone MPLS • Transit Câble Sous-Marin DWDM'
  },
  {
    id: 'isp-cairo',
    label: 'Nœud Transit Moyen-Orient',
    shortLabel: 'P-MENA-02',
    city: 'Le Caire / Riyad',
    ip: '212.71.88.5',
    asNumber: 'AS 8966',
    type: 'isp',
    x: 455,
    y: 330,
    description: 'Nœud de Transit Régional • Redondance Fibre & BGP'
  },
  {
    id: 'fw-paris',
    label: 'Pare-feu & Succursale Paris',
    shortLabel: 'Paris Branch',
    city: 'Paris',
    ip: '10.20.4.25',
    asNumber: 'AS 65020',
    type: 'branch',
    x: 660,
    y: 110,
    description: 'Succursale Paris • Terminaison Tunnel IPsec IKEv2'
  },
  {
    id: 'cloud-dc',
    label: 'Datacenter Cloud Europe',
    shortLabel: 'Cloud DC',
    city: 'Francfort',
    ip: '172.31.100.50',
    asNumber: 'AS 16509',
    type: 'datacenter',
    x: 785,
    y: 220,
    description: 'Cluster ERP / SaaS Haute Disponibilité • Direct Peering 100G'
  },
  {
    id: 'dubai-branch',
    label: 'Succursale Dubaï',
    shortLabel: 'Dubaï Branch',
    city: 'Dubaï',
    ip: '10.30.8.14',
    asNumber: 'AS 65030',
    type: 'branch',
    x: 685,
    y: 345,
    description: 'Succursale Dubaï • SD-WAN Actif/Actif (Fibre + 5G)'
  }
];

export const SIM_LINKS: SimLink[] = [
  { id: 'l1', from: 'tunis-hq', to: 'rtr-tunis', latencyMs: 3, bandwidth: '1 Gbps FTTO', medium: 'Fibre Boucle Locale', encrypted: true },
  { id: 'l2', from: 'rtr-tunis', to: 'isp-med', latencyMs: 18, bandwidth: '10 Gbps MPLS', medium: 'Câble Sous-Marin', encrypted: true },
  { id: 'l3', from: 'rtr-tunis', to: 'isp-cairo', latencyMs: 26, bandwidth: '10 Gbps MPLS', medium: 'Fibre Régionale', encrypted: true },
  { id: 'l4', from: 'isp-med', to: 'fw-paris', latencyMs: 14, bandwidth: '10 Gbps MPLS', medium: 'Backbone Europe', encrypted: true },
  { id: 'l5', from: 'isp-med', to: 'cloud-dc', latencyMs: 19, bandwidth: '100 Gbps DWDM', medium: 'Fibre Backbone', encrypted: true },
  { id: 'l6', from: 'fw-paris', to: 'cloud-dc', latencyMs: 11, bandwidth: '10 Gbps Direct', medium: 'Local Breakout IPsec', encrypted: true },
  { id: 'l7', from: 'isp-cairo', to: 'dubai-branch', latencyMs: 24, bandwidth: '2 Gbps Fibre', medium: 'Fibre + Secours 5G', encrypted: true },
  { id: 'l8', from: 'isp-cairo', to: 'cloud-dc', latencyMs: 42, bandwidth: '10 Gbps MPLS', medium: 'Route de Secours BGP', encrypted: true },
  { id: 'l9', from: 'dubai-branch', to: 'cloud-dc', latencyMs: 39, bandwidth: '5 Gbps IPsec', medium: 'Backbone Cloud', encrypted: true },
  { id: 'l10', from: 'isp-med', to: 'isp-cairo', latencyMs: 22, bandwidth: '40 Gbps DWDM', medium: 'Anneau Méditerranéen', encrypted: false }
];
