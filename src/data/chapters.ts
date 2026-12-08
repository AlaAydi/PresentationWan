export interface ChapterMeta {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  osiFocus: string;
  summary: string;
  keyTakeaways: string[];
  vocabulary: { term: string; definition: string }[];
}

export const CHAPTERS_META: ChapterMeta[] = [
  {
    id: 'chapitre-1',
    number: '01',
    title: 'Introduction aux Réseaux WAN',
    shortTitle: 'Introduction',
    subtitle: 'Fondements, portée géographique et rôle dans le modèle OSI',
    osiFocus: 'Couches 1 (Physique), 2 (Liaison) et 3 (Réseau / IP)',
    summary:
      'Un réseau étendu (WAN — Wide Area Network) est une infrastructure de télécommunications couvrant de vastes zones géographiques (villes, pays, continents) afin d’interconnecter plusieurs réseaux locaux (LAN) distants via des liaisons opérateurs.',
    keyTakeaways: [
      'Le WAN relie des LAN géographiquement dispersés (sièges, agences, datacenters, télétravailleurs).',
      'Contrairement au LAN privé, l’entreprise loue des circuits ou des services de transport à un opérateur télécom (FAI / ISP).',
      'Les technologies WAN opèrent principalement sur les couches 1 et 2 du modèle OSI, complétées par la couche 3 (IP) pour le routage inter-sites.',
      'Internet constitue le plus vaste maillage mondial de réseaux WAN interconnectés.'
    ],
    vocabulary: [
      {
        term: 'WAN (Wide Area Network)',
        definition: 'Réseau grande distance reliant plusieurs LAN au-delà de la portée métropolitaine (> 50 km).'
      },
      {
        term: 'FAI / ISP',
        definition: 'Fournisseur d’Accès Internet / Opérateur télécom propriétaire de l’infrastructure de transport longue distance.'
      },
      {
        term: 'WAN Public vs Privé',
        definition: 'Le WAN public est mutualisé (Internet, RTC/mobile) ; le WAN privé utilise des liaisons louées dédiées ou des tunnels VPN chiffrés.'
      },
      {
        term: 'Organismes de normalisation',
        definition: 'UIT-T (ex-CCITT), ISO, IETF, IEEE, EIA/TIA définissent les standards physiques et protocolaires WAN.'
      }
    ]
  },
  {
    id: 'chapitre-2',
    number: '02',
    title: 'Comparaison LAN vs MAN vs WAN',
    shortTitle: 'LAN / MAN / WAN',
    subtitle: 'Échelles géographiques, propriétés, débits et latence',
    osiFocus: 'Dimensionnement & Ingénierie Réseau',
    summary:
      'La segmentation des réseaux en LAN, MAN et WAN répond à des contraintes physiques de distance, de propriété d’infrastructure, de latence de propagation et de coût par mégabit transporté.',
    keyTakeaways: [
      'Plus la portée géographique augmente, plus la latence de propagation croît et le coût par Mbps devient structurant.',
      'Le LAN est administré en interne par l’organisation (< 1 km) avec des débits jusqu’à 100 Gbps et une latence < 1 ms.',
      'Le MAN couvre une agglomération (1 à 50 km) via des boucles optiques opérateurs ou Metro Ethernet.',
      'Le WAN dépasse 50 km jusqu’à l’échelle intercontinentale via fibre sous-marine, MPLS, 4G/5G et satellite.'
    ],
    vocabulary: [
      {
        term: 'LAN (Local Area Network)',
        definition: 'Réseau local privé limité à une salle, un bâtiment ou un campus universitaire.'
      },
      {
        term: 'MAN (Metropolitan Area Network)',
        definition: 'Réseau métropolitain fédérant plusieurs campus ou bâtiments d’une même ville (1 à 50 km).'
      },
      {
        term: 'Latence de propagation',
        definition: 'Temps physique requis par le signal lumineux ou radio pour traverser le support sur de longues distances.'
      }
    ]
  },
  {
    id: 'chapitre-3',
    number: '03',
    title: 'Architecture Physique & Logique WAN',
    shortTitle: 'Architecture',
    subtitle: 'CPE, DTE/ETTD, DCE/ETCD, boucle locale, POP et cœur opérateur',
    osiFocus: 'Couche 1 & Point de Démarcation',
    summary:
      'L’architecture WAN sépare rigoureusement le domaine de responsabilité du client (CPE) de celui de l’opérateur télécom au niveau du point de démarcation, via une boucle locale raccordée au Point de Présence (POP).',
    keyTakeaways: [
      'Le point de démarcation délimite physiquement la responsabilité technique entre l’entreprise abonnée et le fournisseur de services.',
      'Le DTE (ETTD) génère et reçoit les trames (routeur d’entreprise) ; le DCE (ETCD) adapte le signal physique et fournit l’horloge (modem, CSU/DSU, ONT).',
      'La boucle locale relie le site client au central téléphonique (CO) ou POP de l’opérateur.',
      'Le cœur de réseau (réseau à péage) assure la commutation et le routage à très haut débit entre POPs, datacenters et Cloud.'
    ],
    vocabulary: [
      {
        term: 'CPE (Customer Premises Equipment)',
        definition: 'Ensemble des équipements situés dans les locaux du client jusqu’au point de démarcation.'
      },
      {
        term: 'DTE / ETTD',
        definition: 'Équipement Terminal de Traitement de Données (typiquement le routeur de bordure client).'
      },
      {
        term: 'DCE / ETCD',
        definition: 'Équipement de Terminaison de Circuit de Données (modem, CSU/DSU, ONT optique) assurant l’adaptation au support et la synchronisation.'
      },
      {
        term: 'POP (Point of Presence)',
        definition: 'Point d’accès physique (ou Central Office) où la boucle locale rejoint le backbone de l’opérateur.'
      }
    ]
  },
  {
    id: 'chapitre-4',
    number: '04',
    title: 'Technologies WAN Historiques & Modernes',
    shortTitle: 'Technologies',
    subtitle: 'Des lignes louées T1/E1 et Frame Relay au MPLS, Fibre FTTO, SD-WAN et Satellite LEO',
    osiFocus: 'Commutation de Circuits, Paquets & Transport Optique',
    summary:
      'Les technologies WAN ont évolué des liaisons dédiées à commutation de circuits (RTC, RNIS, lignes E1/T1) et de cellules (ATM) vers la commutation de paquets IP/MPLS, la fibre optique WDM et le pilotage logiciel SD-WAN.',
    keyTakeaways: [
      'Les lignes louées (E1 = 2,048 Mbps ; T1 = 1,544 Mbps) garantissent un débit symétrique dédié mais restent coûteuses au kilomètre.',
      'Le MPLS achemine les paquets via des labels courts (couche 2,5) en offrant QoS, ingénierie de trafic et SLA contractuels.',
      'Le SD-WAN orchestre plusieurs liens hybrides (Fibre + MPLS + 5G) avec basculement milliseconde et Local Breakout vers le Cloud.',
      'La fibre optique DWDM transporte des térabits par seconde sous les océans, tandis que les constellations LEO complètent la couverture en zones isolées.'
    ],
    vocabulary: [
      {
        term: 'Commutation de circuits vs paquets',
        definition: 'Le circuit réserve un chemin fixe continu (RTC/RNIS) ; le paquet mutualise la bande passante dynamiquement (IP/MPLS).'
      },
      {
        term: 'MPLS (Multiprotocol Label Switching)',
        definition: 'Commutation par étiquettes entre couches 2 et 3 garantissant QoS et isolation de VPN opérateur.'
      },
      {
        term: 'SD-WAN (Software-Defined WAN)',
        definition: 'Architecture découplant le plan de contrôle applicatif des liens physiques sous-jacents.'
      },
      {
        term: 'Metro Ethernet / FTTO',
        definition: 'Fibre optique dédiée entreprise avec interface Ethernet directe, QoS et GTR (Garantie de Temps de Rétablissement).'
      }
    ]
  },
  {
    id: 'chapitre-5',
    number: '05',
    title: 'Protocoles WAN : Liaison, Routage & Transport',
    shortTitle: 'Protocoles',
    subtitle: 'Encapsulation (HDLC, PPP, PPPoE), Routage (OSPF, BGP), Transport (TCP, UDP) et Labels',
    osiFocus: 'Couches 2, 3 et 4 du Modèle OSI',
    summary:
      'La communication sur un WAN repose sur une collaboration stricte entre protocoles d’encapsulation de couche 2 (HDLC, PPP, PPPoE), protocoles de routage intra/inter-domaines (OSPF, BGP), protocoles de transport (TCP, UDP) et mécanismes de commutation ou chiffrement.',
    keyTakeaways: [
      'Distinguer nettement : encapsulation L2 (PPP/HDLC/PPPoE), routage L3 (OSPF interne, BGP inter-AS), transport L4 (TCP fiable, UDP temps réel) et forwarding/sécurité (MPLS, IPsec).',
      'BGP-4 est l’unique protocole de routage externe (EGP) gouvernant l’échange de préfixes entre Systèmes Autonomes sur Internet.',
      'OSPF calcule les plus courts chemins au sein d’un domaine (IGP) via l’algorithme de Dijkstra.',
      'PPP surpasse HDLC propriétaire grâce à LCP/NCP et à l’authentification PAP/CHAP ; PPPoE réduit la MTU utile à 1492 octets.'
    ],
    vocabulary: [
      {
        term: 'BGP (Border Gateway Protocol)',
        definition: 'Protocole à vecteur de chemins (Path Vector) assurant le routage entre Systèmes Autonomes (AS).'
      },
      {
        term: 'OSPF (Open Shortest Path First)',
        definition: 'Protocole IGP à état de liens convergeant rapidement au sein d’un réseau d’entreprise ou d’un cœur opérateur.'
      },
      {
        term: 'PPP / PPPoE',
        definition: 'Point-to-Point Protocol : encapsulation L2 interopérable (LCP, NCP, CHAP) ; PPPoE l’encapsule sur Ethernet.'
      },
      {
        term: 'IPsec (IKEv2 / ESP)',
        definition: 'Suite protocolaire assurant confidentialité, intégrité et authentification au niveau de la couche IP.'
      }
    ]
  },
  {
    id: 'chapitre-6',
    number: '06',
    title: 'Équipements d’Interconnexion WAN',
    shortTitle: 'Équipements',
    subtitle: 'Routeur, Modem/CSU-DSU, Pare-feu NGFW, Switch L3, Transceiver Optique & Station Satellite',
    osiFocus: 'Matériel Réseau & Interfaces Physiques',
    summary:
      'Chaque maillon du WAN remplit une fonction matérielle précise : adaptation du signal physique sur la boucle locale, routage de couche 3, filtrage de sécurité périmétrique, commutation cœur à haute densité et transmission optique ou satellitaire.',
    keyTakeaways: [
      'Le routeur de bordure (CPE) et les routeurs de cœur (P/PE) assurent la sélection des chemins IP et le maintien des sessions BGP/OSPF.',
      'Le modem xDSL/câble, le CSU/DSU ou l’ONT optique jouent le rôle de DCE adaptant la trame à la ligne opérateur.',
      'Le pare-feu nouvelle génération (NGFW) combine inspection d’état, terminaison VPN IPsec et prévention d’intrusion.',
      'Les transceivers optiques (SFP+/QSFP28) convertissent les signaux électriques en impulsions laser monomodes longue portée.'
    ],
    vocabulary: [
      {
        term: 'CSU/DSU',
        definition: 'Channel Service Unit / Data Service Unit : interface DCE historique pour liaisons série T1/E1 assurant intégrité et horloge.'
      },
      {
        term: 'Switch Couche 3',
        definition: 'Commutateur matériel ASIC capable de router à vitesse filaire (wire-speed) entre VLANs et liens de collecte.'
      },
      {
        term: 'Transceiver SFP+ / QSFP28',
        definition: 'Module optique enfichable à chaud émettant sur fibre monomode (1310/1550 nm) sur dizaines de kilomètres.'
      }
    ]
  },
  {
    id: 'chapitre-7',
    number: '07',
    title: 'Sécurité des Réseaux WAN',
    shortTitle: 'Sécurité',
    subtitle: 'Chiffrement, authentification, tunnels IPsec, pare-feux, contrôle d’accès et anti-DDoS',
    osiFocus: 'Confidentialité, Intégrité & Disponibilité',
    summary:
      'Transiter sur des réseaux opérateurs ou sur Internet public expose les flux d’entreprise à l’écoute passive, à l’usurpation et aux attaques volumétriques. Une architecture WAN résiliente combine chiffrement bout-en-bout, contrôle d’accès granulaire et mitigation DDoS.',
    keyTakeaways: [
      'Un flux non chiffré traversant un réseau public reste lisible en clair par tout nœud intermédiaire compromis.',
      'IPsec en mode Tunnel (IKEv2 + AES-GCM + SHA-256) chiffre l’intégralité du paquet IP original entre passerelles distantes.',
      'Les pare-feux NGFW, ACL et politiques Zero-Trust vérifient l’identité avant toute autorisation de flux inter-sites.',
      'Les centres de nettoyage (scrubbing centers) et le routage Anycast BGP absorbent les attaques DDoS avant saturation de la boucle locale.'
    ],
    vocabulary: [
      {
        term: 'IPsec ESP (Encapsulating Security Payload)',
        definition: 'Protocole assurant le chiffrement, l’authenticité de l’origine et la protection anti-rejeu des paquets IP.'
      },
      {
        term: 'IKEv2 (Internet Key Exchange)',
        definition: 'Protocole négociant dynamiquement les associations de sécurité (SA) et les clés de session Diffie-Hellman.'
      },
      {
        term: 'DDoS & BGP Blackholing',
        definition: 'Saturation distribuée des liens WAN mitigée par filtrage en amont chez l’opérateur ou centres de scrubbing.'
      }
    ]
  },
  {
    id: 'chapitre-8',
    number: '08',
    title: 'Avantages, Limites & Défis d’Ingénierie',
    shortTitle: 'Enjeux & Défis',
    subtitle: 'Connectivité globale vs latence, coût d’infrastructure, gigue et haute disponibilité',
    osiFocus: 'Performance, SLA & Économie Réseau',
    summary:
      'Concevoir un WAN d’entreprise exige un arbitrage permanent entre portée mondiale, qualité de service applicative (VoIP, ERP, Cloud), maîtrise budgétaire des liaisons opérateurs et continuité d’activité.',
    keyTakeaways: [
      'Avantages majeurs : interconnexion globale unifiée, centralisation des ressources, élasticité Cloud et continuité métier multi-sites.',
      'Contraintes physiques : latence incompressible liée à la vitesse de la lumière dans la fibre (~200 000 km/s) et gigue (jitter).',
      'Coût opérationnel (OPEX) : les liens MPLS/FTTO dédiés restent coûteux ; l’hybridation SD-WAN optimise le ratio coût/capacité.',
      'Résilience : la redondance active/active multi-opérateurs et le basculement automatique garantissent des SLA > 99,95 %.'
    ],
    vocabulary: [
      {
        term: 'Gigue (Jitter)',
        definition: 'Variation de la latence entre paquets successifs, critique pour la VoIP et la visioconférence.'
      },
      {
        term: 'SLA (Service Level Agreement)',
        definition: 'Engagement contractuel opérateur sur la disponibilité (ex: 99,99 %), la latence, la perte de paquets et la GTR.'
      },
      {
        term: 'OPEX vs CAPEX',
        definition: 'Le WAN repose majoritairement sur des coûts récurrents mensuels d’abonnements opérateurs (OPEX).'
      }
    ]
  },
  {
    id: 'chapitre-9',
    number: '09',
    title: 'Étude de Cas : Entreprise Multinationale',
    shortTitle: 'Étude de Cas',
    subtitle: 'Siège de Tunis ↔ Succursale Paris ↔ Succursale Dubaï ↔ Datacenter Cloud',
    osiFocus: 'Architecture Hybride Multi-Sites Complète',
    summary:
      'Mise en pratique complète sur un scénario réaliste : une entreprise internationale opère son siège social à Tunis, deux agences régionales à Paris et Dubaï, et héberge son ERP/SaaS dans un Datacenter Cloud européen via une topologie SD-WAN sécurisée.',
    keyTakeaways: [
      'Chaque site dispose d’un double raccordement actif/actif (Fibre FTTO + secours 5G ou MPLS) piloté par une passerelle SD-WAN.',
      'Des tunnels IPsec IKEv2 maillent Tunis, Paris, Dubaï et le Cloud en assurant chiffrement et segmentation par VRF.',
      'Les décisions de routage s’adaptent en temps réel : trafic critique ERP/VoIP sur lien primaire faible latence, navigation Cloud en Local Breakout.',
      'Un flux Tunis → Paris traverse l’artère sous-marine méditerranéenne (~38 ms simulés), tandis que Tunis → Dubaï transite via le nœud de transit régional.'
    ],
    vocabulary: [
      {
        term: 'Local Breakout',
        definition: 'Sortie Internet sécurisée directe depuis une agence vers le Cloud sans remonter tout le trafic vers le siège de Tunis.'
      },
      {
        term: 'BGP / SD-WAN Overlay',
        definition: 'Réseau logique chiffré superposé aux réseaux physiques hétérogènes (underlay) des différents opérateurs nationaux.'
      },
      {
        term: 'Failover Actif/Actif',
        definition: 'Basculement transparent des sessions sur le lien secondaire en moins d’une seconde en cas de coupure fibre.'
      }
    ]
  },
  {
    id: 'chapitre-10',
    number: '10',
    title: 'Conclusion & Perspectives d’Avenir',
    shortTitle: 'Conclusion',
    subtitle: 'Le WAN comme colonne vertébrale de l’économie numérique mondiale',
    osiFocus: 'Synthèse & Évolution SASE / AIOps',
    summary:
      'Des câbles sous-marins transocéaniques aux contrôleurs SD-WAN et architectures SASE, les réseaux étendus forment le système nerveux invisible permettant aux organisations, universités et citoyens d’opérer à l’échelle planétaire.',
    keyTakeaways: [
      'Le WAN est l’infrastructure indispensable reliant les îlots LAN au sein d’un écosystème mondial unifié.',
      'L’évolution historique (RTC → Frame Relay/ATM → IP/MPLS → SD-WAN/SASE) répond à l’explosion du Cloud et de la mobilité.',
      'La convergence réseau-sécurité (SASE : SD-WAN + Zero-Trust + FWaaS) définit le standard contemporain de l’ingénierie WAN.'
    ],
    vocabulary: [
      {
        term: 'SASE (Secure Access Service Edge)',
        definition: 'Convergence native du SD-WAN et des services de sécurité Cloud (ZTNA, SWG, CASB, FWaaS).'
      },
      {
        term: 'Backbone Optique DWDM',
        definition: 'Multiplexage en longueur d’onde dense permettant des dizaines de térabits/s par paire de fibres sous-marines.'
      }
    ]
  }
];
