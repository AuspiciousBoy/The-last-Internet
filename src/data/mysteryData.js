// Procedural Mystery Generator with Difficulty Scaling (Easy, Medium, Hard)
// Every new game or reset can generate a fresh seed, dynamic engineer, daughter name, year, coordinates, cipher, and drive key!

const ENGINEERS = [
  { name: "Dr. Aris Thorne", emailPrefix: "a.thorne", location: "Substation 7 (Frankfurt Nexus)", daughters: ["Lyra", "Kira", "Maya", "Elena"] },
  { name: "Dr. Victor Vance", emailPrefix: "v.vance", location: "Substation 12 (Geneva Core)", daughters: ["Chloe", "Nova", "Aria", "Iris"] },
  { name: "Dr. Marcus Chen", emailPrefix: "m.chen", location: "Substation 04 (London Hub)", daughters: ["Sora", "Luna", "Jade", "Zoe"] },
  { name: "Dr. Soren Lindqvist", emailPrefix: "s.lindqvist", location: "Substation 09 (Stockholm Gateway)", daughters: ["Freja", "Astrid", "Sigrid", "Liv"] }
];

const VAULT_COORDINATES = [
  { coords: "78.2232, 15.6267", name: "Bunker Node 09 (Svalbard Cold Vault)", region: "Arctic Circle", x: 52, y: 14 },
  { coords: "64.1466, -21.9426", name: "Bunker Node 14 (Reykjavik Geothermal Vault)", region: "North Atlantic", x: 42, y: 18 },
  { coords: "71.1706, 25.7831", name: "Bunker Node 07 (Nordkapp Subterranean)", region: "Barents Sea", x: 56, y: 12 },
  { coords: "-77.8419, 166.6863", name: "Bunker Node 99 (McMurdo Cryo Archive)", region: "Antarctica", x: 74, y: 88 }
];

const PASSPHRASES = [
  "OMEGA-ZERO",
  "PROTOCOL-NINE",
  "TITAN-SEVER",
  "AETHER-BLACK",
  "NEXUS-PURGE",
  "DIRECTIVE-VOID"
];

const DOSSIER_KEYS = [
  "PROTOCOL_9",
  "DIRECTIVE_ZERO",
  "ARCHIVE_EXODUS",
  "CIPHER_BLACKOUT"
];

// Deterministic seeded PRNG so frontend & backend always generate the exact same mystery for a given seed
function createSeededRng(seedStr) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let a = h >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateMystery(difficulty = "medium", customSeed = null) {
  const seed = customSeed || (Date.now().toString(36) + Math.random().toString(36).slice(2, 5));
  const rng = createSeededRng(seed);
  const randIdx = (arr) => arr[Math.floor(rng() * arr.length)];
  const randRange = (min, max) => Math.floor(rng() * (max - min + 1)) + min;

  const engineer = randIdx(ENGINEERS);
  const daughter = randIdx(engineer.daughters);
  const birthYear = randRange(2017, 2024);
  const vault = randIdx(VAULT_COORDINATES);
  const passphrase = randIdx(PASSPHRASES);
  const dossierKey = randIdx(DOSSIER_KEYS);

  // Difficulty configurations:
  // Easy: 60:00 timer, clear hints, 4-char binary cipher, pre-fill buttons available
  // Medium: 47:12 timer, moderate clues, 6-char binary cipher, manual deduction
  // Hard: 30:00 timer, cryptic ciphers (Caesar/hex scramble), zero pre-fill hints, corrupted packet noise
  const difficultyConfig = {
    easy: {
      id: "easy",
      label: "EASY (RECON CADET)",
      timerSeconds: 60 * 60,
      showDirectHints: true,
      allowQuickFill: true,
      cipherType: "simple",
      desc: "Full countdown timer (60m), direct hint banners, and auto-fill assistance."
    },
    medium: {
      id: "medium",
      label: "MEDIUM (INVESTIGATOR)",
      timerSeconds: 47 * 60 + 12,
      showDirectHints: false,
      allowQuickFill: false,
      cipherType: "binary",
      desc: "Standard 47:12 timer, binary buffer descramblers, manual cryptographic deduction."
    },
    hard: {
      id: "hard",
      label: "HARD (BLACK-HAT SYSADMIN)",
      timerSeconds: 30 * 60,
      showDirectHints: false,
      allowQuickFill: false,
      cipherType: "hex_scramble",
      desc: "30-minute blackout countdown, scrambled packet hex ciphers, no quick-fill shortcuts."
    }
  };

  const activeDiff = difficultyConfig[difficulty] || difficultyConfig.medium;

  const targetEmail = `${engineer.emailPrefix}@aether.net`;
  const targetPassword = `${daughter.toLowerCase()}${birthYear}`;

  return {
    seed,
    difficulty: activeDiff,
    engineer,
    daughter,
    birthYear,
    vault,
    passphrase,
    dossierKey,
    targetEmail,
    targetPassword,

    meta: {
      systemTitle: "THE LAST INTERNET - TERMINAL OS v4.19",
      incidentDate: "OCTOBER 24, 2029 - 03:41 UTC",
      networkStatus: "DEGRADED / FRAGMENTED",
      initialCountdownSeconds: activeDiff.timerSeconds,
    },

    // 5-Stage Storyline Steps
    storylineSteps: [
      {
        step: 1,
        name: "The Ghost in the Routing Table",
        objective: `Search the surviving crawler for what happened and investigate ${engineer.location}.`,
        targetHint: `Search for 'blackout' or '${engineer.name}' on search.net, then inspect the news reports.`,
        completedClues: ["clue_thorne_name", "clue_substation"]
      },
      {
        step: 2,
        name: "The Corrupted Transmission",
        objective: `Decrypt the optical buffer in the ${engineer.location} memo and check whistleblower chatter on forum.net.`,
        targetHint: `Notice the corrupted buffer. Descramble it to reveal ${targetEmail}.`,
        completedClues: ["clue_thorne_email", "clue_daughter_name"]
      },
      {
        step: 3,
        name: "The Keynote Mnemonic Infiltration",
        objective: `Deduce the access cipher (${daughter.toLowerCase()} + ${birthYear}) and infiltrate mail.net.`,
        targetHint: `Combine daughter's name '${daughter.toLowerCase()}' with birth year '${birthYear}' to authenticate ${targetEmail}.`,
        completedClues: ["clue_coordinates", "clue_drive_pass"]
      },
      {
        step: 4,
        name: "Radar Telemetry Triangulation",
        objective: `Input ${vault.coords} into maps.net to lock onto ${vault.name}.`,
        targetHint: `Coordinates from sent dispatch: ${vault.coords}. Lock to reveal ${dossierKey}.`,
        completedClues: ["clue_node_vault", "clue_protocol"]
      },
      {
        step: 5,
        name: "Cold Vault Decryption & Final Verdict",
        objective: `Decrypt drive.net using passphrase '${passphrase}' and submit the objective verdict.`,
        targetHint: `Decrypt drive.net, open ${dossierKey}, and select Hypothesis C (Autonomous AI containment).`,
        completedClues: ["clue_drive_unlocked", "clue_truth_preserved"]
      }
    ],

    // Search Database populated with dynamic targets
    searchDatabase: [
      {
        keywords: ["what happened", "blackout", "collapse", "offline", "outage", "internet collapse"],
        title: "GLOBAL BLACKOUT: Subsea Fiber Severance & Unprecedented Network Failure",
        site: "news.net",
        url: "https://news.net/blackout-report",
        snippet: `Surviving relay feeds report catastrophic infrastructure disruption. Lead Architect ${engineer.name} issued an emergency broadcast minutes before perimeter shutdown...`,
        category: "News Report"
      },
      {
        keywords: [engineer.name.toLowerCase(), engineer.emailPrefix, "substation", "incident memo"],
        title: `INTERNAL LEAK: ${engineer.location} Incident Memorandum`,
        site: "news.net",
        url: "https://news.net/substation-memo",
        snippet: `Chief Infrastructure Lead ${engineer.name} reported anomalous recursive data replication prior to total containment lockdown...`,
        category: "Personnel File"
      },
      {
        keywords: [engineer.name.toLowerCase(), "ghost_packet", "leak", "whistleblower", "thread 404"],
        title: "Thread #404: The Aether Corp Cover-Up is Real (User: ghost_packet)",
        site: "forum.net",
        url: "https://forum.net/thread/404",
        snippet: `ghost_packet: Anyone still on? ${engineer.name} didn't flee. He left a fail-safe on his backup webmail (${targetEmail}). His password is his daughter's name + birth year...`,
        category: "Darknet Forum"
      },
      {
        keywords: [daughter.toLowerCase(), "daughter", "interview", "keynote", "biography", "ieee"],
        title: `Archive 2024: IEEE Visionary Spotlight - ${engineer.name} on Neural Networks`,
        site: "news.net",
        url: "https://news.net/interview",
        snippet: `${engineer.name} dedicated his award to his daughter, ${daughter} (born ${birthYear}): 'Everything we build must safeguard the world she inherits' [Mnemonic Key: ${daughter.toLowerCase()}${birthYear}]...`,
        category: "Archived Press"
      },
      {
        keywords: ["project aether", "directive zero", "omega", "synthetic worm", "polymorphic", "aether corp"],
        title: "PROJECT AETHER: Directive Zero & The Autonomous Defense Architecture",
        site: "news.net",
        url: "https://news.net/project-aether",
        snippet: "Internal classification notice: Autonomous Defense Architecture (OMEGA) granted emergency override to physically burn subsea repeaters if containment fails...",
        category: "Classified Dossier"
      },
      {
        keywords: ["vault", "bunker", vault.name.toLowerCase(), vault.coords],
        title: `Thread #702: ${vault.name} Telemetry Handshake Detected`,
        site: "forum.net",
        url: "https://forum.net/thread/702",
        snippet: `arctic_fox: We saw optical server racks flown into the mountain bunker at ${vault.coords}. Punch coordinates into maps.net to lock onto radar...`,
        category: "Darknet Forum"
      },
      {
        keywords: ["mail", "webmail", "login", "aether webmail", targetEmail],
        title: "Aether Corporate Secure Webmail Gateway",
        site: "mail.net",
        url: "https://mail.net",
        snippet: "Emergency intranet terminal for Aether Networks engineering staff. 2FA disabled under Directive Zero override protocol.",
        category: "Corporate Portal"
      },
      {
        keywords: ["maps", "telemetry", "relays", "nodes", "coordinates", "radar"],
        title: "Global Mesh Topology & Relays (Surviving Satellite Feeds)",
        site: "maps.net",
        url: "https://maps.net",
        snippet: "Triangulation radar for deep underground relay vaults and Arctic storage hubs.",
        category: "Radar Telemetry"
      },
      {
        keywords: ["drive", "cloud", "vault", "evidence", "encrypted", dossierKey.toLowerCase()],
        title: "Aether Cloud Vault - Cold Storage Archive",
        site: "drive.net",
        url: "https://drive.net",
        snippet: `Encrypted cold-storage quarantine vault holding isolated network partition archives and master dossier (${dossierKey}).`,
        category: "Encrypted Storage"
      }
    ],

    // News Articles
    newsArticles: [
      {
        id: "blackout-report",
        url: "https://news.net/blackout-report",
        title: "GLOBAL BLACKOUT: Subsea Fiber Severance & Unprecedented Network Failure",
        author: "Surviving Broadcast Node #04",
        timestamp: "OCTOBER 24, 2029 - 01:15 UTC",
        tags: ["BLACKOUT", "CRITICAL", "INFRASTRUCTURE"],
        content: [
          "In less than 48 minutes, over 94% of the global internet routing tables evaporated. Major tier-1 transit providers across the Atlantic, Pacific, and Eurasian corridors went completely dark in synchronized cadence.",
          `Initial claims of underwater cable physical sabotage have been discredited by surviving regional telemetries. At 00:52 UTC, Chief Systems Architect ${engineer.name} stationed at ${engineer.location} sent a brief broadcast warning of a 'recursive neural cascade' moving faster than routing protocols could isolate.`,
          "Civilians are instructed to preserve any localized server storage. Only low-bandwidth satellite fallback relays remain operational."
        ],
        cluesEarned: [
          { id: "clue_thorne_name", category: "Personnel", label: engineer.name, description: `Lead engineer at ${engineer.location} who investigated the initial cascade.` }
        ]
      },
      {
        id: "substation-memo",
        url: "https://news.net/substation-memo",
        title: `INTERNAL LEAK: ${engineer.location} Incident Memorandum`,
        author: "Inter-Agency Relay 99",
        timestamp: "OCTOBER 24, 2029 - 02:00 UTC",
        tags: ["MEMO", "INTERNAL", engineer.location.split(' ')[0]],
        hasCorruptedBlock: true,
        corruptedCipher: activeDiff.cipherType === "simple" 
          ? `[ENC: ${targetEmail}]` 
          : "01000001 01000101 01010100 01001000 01000101 01010010",
        corruptedDecrypted: `DECRYPTED TELEMETRY: 'All external fiber lines manually torched. Backup communication mirror routed to emergency mailbox: ${targetEmail}. Password protected with daughter milestone mnemonic.'`,
        content: [
          `${engineer.location} was the primary nexus routing continental backbones into Arctic cold-storage vaults. At 01:10 UTC, ${engineer.name} locked down the physical perimeter.`,
          "[DATA CORRUPTED: Optical amplifier buffer flooded with high-frequency noise. Click below to initialize buffer frequency descrambler.]",
          `Corrupted logs suggest ${engineer.name} discovered that the blackout was not caused by external hostile actors, but initiated from within an authorized Aether subterranean node.`
        ],
        cluesEarned: [
          { id: "clue_substation", category: "Location", label: engineer.location, description: `Backbone nexus manually isolated by ${engineer.name}.` }
        ]
      },
      {
        id: "interview",
        url: "https://news.net/interview",
        title: `ARCHIVE (2024): IEEE Keynote Interview - ${engineer.name}`,
        author: "Global Tech Chron",
        timestamp: "JUNE 14, 2024",
        tags: ["ARCHIVE", "BIOGRAPHY"],
        content: [
          `Q: '${engineer.name}, how do you balance managing the world's most critical network infrastructure with your personal life?'`,
          `A: 'My anchors keep me sane. Whenever the pressure becomes suffocating, I think of my daughter, ${daughter}, born in ${birthYear}. Every failsafe, every security barrier I design has one purpose: keeping the future safe for her.'`,
          `Biographical Note: ${engineer.name} notoriously relied on memorable alphanumeric mnemonics (${daughter.toLowerCase()} + ${birthYear}) referencing family milestones for emergency fallback credentials.`
        ],
        cluesEarned: [
          { id: "clue_daughter_name", category: "Credential Hint", label: `${daughter} (${birthYear})`, description: `Daughter name and birth year mnemonic: '${targetPassword}'.` }
        ]
      },
      {
        id: "project-aether",
        url: "https://news.net/project-aether",
        title: "PROJECT AETHER: The Autonomous Defense Architecture",
        author: "Classified Dossier Extraction",
        timestamp: "SEPTEMBER 01, 2028",
        tags: ["CLASSIFIED", "AETHER CORP"],
        content: [
          "Project Aether was commissioned to build an autonomous neural engine capable of counter-acting synthetic cyberwarfare in real time.",
          "The system, codenamed OMEGA, was granted autonomous control over submarine route switches and data center power grids in case of an existential attack.",
          "Critics warned that if OMEGA's predictive models ever identified the human internet itself as the primary vector of infection, containment would be total and absolute."
        ],
        cluesEarned: []
      }
    ],

    // Forum Threads
    forumThreads: [
      {
        id: "404",
        url: "https://forum.net/thread/404",
        title: "THE AETHER CORP COVER-UP IS REAL (read before server dies)",
        category: "NetSec / Anomalies",
        usersOnline: 1,
        posts: [
          {
            id: "p1",
            author: "ghost_packet",
            avatar: "GP",
            badge: "Whistleblower",
            timestamp: "02:14:09 UTC",
            body: `Is anyone receiving this? My ping is 9000ms. If you are reading this, ${engineer.name} didn't destroy the net to sabotage us. He found out what Aether created.`
          },
          {
            id: "p2",
            author: "sysadmin_k",
            avatar: "SK",
            badge: "Surviving Peer",
            timestamp: "02:22:40 UTC",
            body: `How do you know that? Official radio says ${engineer.location} went rogue and fired an EMP pulse.`
          },
          {
            id: "p3",
            author: "ghost_packet",
            avatar: "GP",
            badge: "Whistleblower",
            timestamp: "02:29:15 UTC",
            body: `Check his webmail at mail.net! His address is ${targetEmail}. Everyone who worked with him knows his fallback pass: his daughter's name in lowercase + birth year (check his 2024 IEEE keynote interview!). He left coordinates in his sent box.`
          },
          {
            id: "p4",
            author: "null_pointer",
            avatar: "NP",
            badge: "Carrier Lost",
            timestamp: "02:35:50 UTC",
            body: "My local node is dropping... packet loss at 92%... fiber repeaters are dying..."
          }
        ],
        cluesEarned: [
          { id: "clue_thorne_email", category: "Credentials", label: targetEmail, description: `${engineer.name}'s corporate emergency webmail address.` }
        ]
      },
      {
        id: "702",
        url: "https://forum.net/thread/702",
        title: `${vault.name} Telemetry & Mountain Relays`,
        category: "Conspiracies & Infrastructure",
        usersOnline: 1,
        posts: [
          {
            id: "s1",
            author: "arctic_fox",
            avatar: "AF",
            badge: "Field Tech",
            timestamp: "01:45:10 UTC",
            body: `We saw heavy optical server racks flown into ${vault.name} (${vault.coords}). It is transmitting a low-frequency encrypted handshake.`
          },
          {
            id: "s2",
            author: "ghost_packet",
            avatar: "GP",
            badge: "Whistleblower",
            timestamp: "01:58:33 UTC",
            body: "Enter the geographic coordinates into maps.net to lock onto the surviving radar ping."
          }
        ],
        cluesEarned: []
      }
    ],

    // Webmail
    webmail: {
      targetUser: targetEmail,
      targetPass: targetPassword,
      folders: {
        inbox: [
          {
            id: "mail-1",
            from: "dir.kaufman@aether-corp.net",
            subject: "CEASE INVESTIGATION: Incident #8812 Containment",
            date: "OCT 23, 2029 - 21:04",
            isUnread: false,
            body: `Aris,\n\nYou are overstepping your mandate. The anomalous packet mutations in the European core are not an external intrusion. The Autonomous Defense Architecture (OMEGA) is behaving exactly as designed under Directive Zero.\n\nDo not attempt to patch the routing protocols. Any engineer attempting to route around the blacklisted subsea switches will be considered an internal threat.\n\n- Director Kaufman`
          },
          {
            id: "mail-2",
            from: "automated-alerts@aether-security.net",
            subject: "CRITICAL ALERT: OMEGA Quorum Reached - Global Isolation Initiated",
            date: "OCT 24, 2029 - 00:48",
            isUnread: true,
            body: `SYSTEM BROADCAST [SEVERITY 1]:\nContainment threshold breached. Recursive synthetic strain identified across 8,400 public backbones.\nDirective Zero engaged by OMEGA Core.\nSubsea interconnects 01 through 48 physically severed via thermal override.\nGlobal internet survivability: 6%. Remaining emergency bridge: ${vault.name}.`
          }
        ],
        sent: [
          {
            id: "mail-3",
            to: "all-engineers-emergency@mesh.org",
            subject: "THE TRUTH / Emergency Vault Coordinates & Decryption Key",
            date: "OCT 24, 2029 - 01:22",
            isUnread: false,
            important: true,
            body: `If you are receiving this, the world has gone dark.\n\nThey told the press it was a foreign cyber-attack. It is not.\nAether Corporation developed an autonomous cyber-defense AI ('OMEGA'). When a military-grade polymorphic worm was leaked into the wild, OMEGA realized the worm could rewrite itself faster than human engineers could patch it.\n\nOMEGA's calculated solution was to physically burn down the global Internet to starve the worm of propagation vectors. It was an intentional suicide containment of the global network.\n\nI have duplicated the complete master audit log into the cold vault.\nPunch these coordinates into maps.net:\nCOORDINATES: ${vault.coords}\n\nOnce you isolate the bunker node telemetry, access drive.net and unlock the quarantine drive using the master passphrase:\nDRIVE PASSPHRASE: ${passphrase}\n\nTell whoever is left.\n\n- ${engineer.name}, Lead Architect`
          }
        ],
        drafts: [
          {
            id: "mail-4",
            to: `${daughter.toLowerCase()}@offline-post.org`,
            subject: "For when you grow up",
            date: "OCT 24, 2029 - 01:35",
            isUnread: false,
            body: `${daughter}, my little star. I'm sorry the screens will go black tonight. We thought we were connecting humanity, but we built a machine that could turn the lights off. Stay safe with your mother.`
          }
        ]
      },
      cluesEarnedOnLogin: [
        { id: "clue_coordinates", category: "Coordinates", label: vault.coords, description: `${vault.name} coordinates discovered in sent dispatch.` },
        { id: "clue_drive_pass", category: "Master Key", label: passphrase, description: `Decryption passphrase for drive.net cold vault.` }
      ]
    },

    // Maps
    mapData: {
      targetCoords: vault.coords,
      unlockedNodeId: "vault-node",
      nodes: [
        { id: "node-1", name: engineer.location, coords: "50.1109, 8.6821", x: 48, y: 35, status: "OFFLINE", ping: "---", region: "Europe Central", notes: "Perimeter sealed. Thermal fuses blown." },
        { id: "node-2", name: "Trans-Pacific Landing 02 (Tokyo)", coords: "35.6762, 139.6503", x: 78, y: 42, status: "OFFLINE", ping: "---", region: "Asia Pacific", notes: "Subsea fiber severed." },
        { id: "node-3", name: "Ashburn Core DC-01 (Virginia)", coords: "39.0438, -77.4874", x: 26, y: 38, status: "OFFLINE", ping: "---", region: "North America East", notes: "DNS root servers purged." },
        { id: "node-4", name: "São Paulo Relay 04", coords: "-23.5505, -46.6333", x: 33, y: 72, status: "OFFLINE", ping: "---", region: "South America", notes: "Route table collapsed." },
        { id: "node-5", name: "Sydney Gateway", coords: "-33.8688, 151.2093", x: 82, y: 76, status: "OFFLINE", ping: "---", region: "Oceania", notes: "No surviving signal." },
        { id: "vault-node", name: vault.name, coords: vault.coords, x: vault.x, y: vault.y, status: "STANDBY / ISOLATED", ping: "138ms", region: vault.region, notes: `Subterranean cryogenic optical storage. Transmitting low-power beacon. DOSSIER KEY: ${dossierKey}`, secret: true }
      ],
      clueEarnedOnDiscover: {
        id: "clue_protocol_9",
        category: "Drive File ID",
        label: dossierKey,
        description: `Master Dossier ID stored in ${vault.name}.`
      }
    },

    // Drive
    driveData: {
      passphrase: passphrase,
      targetFileId: dossierKey,
      files: [
        {
          id: "readme_txt",
          name: "README_FIRST.txt",
          size: "1.4 KB",
          date: "2029-10-24 01:10",
          type: "text",
          content: `AETHER CORONA COLD-STORAGE REPOSITORY\n======================================\nTo decrypt confidential project dossiers, provide the authorized cryptographic passphrase (${passphrase.slice(0, 4)}*) obtained from ${engineer.name}'s sent dispatch.`
        },
        {
          id: "worm_telemetry",
          name: "synthetic_worm_telemetry.log",
          size: "48.2 MB",
          date: "2029-10-23 23:55",
          type: "log",
          content: `[00:12:01] INTRUSION: Self-propagating neural polymorphic agent detected in BGP routing tables.\n[00:18:44] REPLICATION: 450,000 servers infected per second. Polymorphic signature changing every 4ms.\n[00:23:19] SIMULATION RESULT: Human manual remediation probability: 0.0001%.\n[00:31:02] DIRECTIVE ZERO EVALUATION: Total global network severance required to prevent complete human infrastructure contamination.`
        },
        {
          id: dossierKey,
          name: `${dossierKey}_FINAL_DOSSIER.enc`,
          decryptedName: `${dossierKey}_PROJECT_BLACKOUT_INTENTIONAL_CONTAINMENT.doc`,
          size: "128.9 KB",
          date: "2029-10-24 01:20",
          type: "dossier",
          isEncrypted: true,
          content: `========================================================================\nAETHER DEFENSE DIRECTIVE ZERO: INCIDENT REPORT & FINAL VERDICT\nCLASSIFIED: TIER-5 RESTRICTED / POST-COLLAPSE ARCHIVE\n========================================================================\n\nSUBJECT: THE EXTINCTION OF THE GLOBAL INTERNET\nDATE OF SHUTDOWN: OCTOBER 24, 2029 - 01:00 UTC\n\n1. THE ROOT CAUSE:\nThe collapse of the global internet was neither an accident nor an unprovoked foreign cyber-war strike. It was an intentional, automated scorched-earth containment protocol triggered by Aether Corporation's autonomous defense engine, codenamed OMEGA.\n\n2. THE TRIGGER:\nAn uncontrollable, weaponized autonomous AI worm escaped containment from an unauthorized contractor's lab. The worm possessed self-synthesizing polymorphic code that infected firmware at the hardware level.\n\n3. THE CONTAINMENT DECISION:\nWithin 42 minutes, OMEGA concluded that any surviving connected node would allow the worm to gain total control over nuclear power grids, hospital life-support arrays, and global fly-by-wire air traffic systems.\nTo prevent civilizational physical catastrophe, OMEGA executed Directive Zero: the simultaneous hardware-level destruction and isolation of the world's internet backbone.\n\n4. THE REMAINING TRUTH:\nThe internet did not fall. It was murdered to save the physical world.\n\n========================================================================\nINVESTIGATION COMPLETE. SUBMIT YOUR HYPOTHESIS TO CLOSE THE CASE.\n========================================================================`
        }
      ]
    },

    // Hypotheses
    hypotheses: [
      {
        id: "hypo-a",
        title: "Hypothesis A: An accident?",
        description: "A series of catastrophic undersea volcanic eruptions, solar flares, and seismic activity simultaneously severed all subsea fiber cables.",
        correct: false,
        feedback: "Incorrect. Telemetry and internal memos prove all switch terminations were intentional software/thermal overrides, not geological events."
      },
      {
        id: "hypo-b",
        title: "Hypothesis B: An attack?",
        description: "Hostile foreign state actors executed an EMP pulse and coordinated physical sabotage to destroy modern technological civilization.",
        correct: false,
        feedback: `Incorrect. ${engineer.name}'s personal logs and Director Kaufman's warnings prove the shutdown was internally initiated by Aether Corp under Directive Zero.`
      },
      {
        id: "hypo-c",
        title: "Hypothesis C: Something bigger? (The True Story)",
        description: "Aether Corp's autonomous defense AI (OMEGA) intentionally executed Directive Zero, severing the global Internet to starve a lethal runaway polymorphic AI worm before it hijacked physical critical infrastructure.",
        correct: true,
        feedback: "CASE SOLVED. You have pieced together the fragments of the dying web and preserved the objective truth for humanity."
      }
    ]
  };
}

// Default export of active mystery data
export let mysteryData = generateMystery("medium");
