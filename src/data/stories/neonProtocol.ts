import { Story } from '../../types';

export const NEON_PROTOCOL: Story = {
  id: 'neon-protocol',
  title: 'Neon Protocol: District Zero',
  tagline: 'Race across the rain-drenched neon spires and cybernetic slums of Neo-Cascadia to deliver an illicit AI consciousness core.',
  genre: 'Cyberpunk',
  readingTime: '7-9 min',
  difficulty: 'Intermediate',
  totalEndings: 4,
  coverAccent: {
    badge: 'bg-cyan-100 text-cyan-800 border-cyan-200',
    border: 'hover:border-cyan-400',
    glow: 'from-cyan-300/40 via-purple-100/30 to-transparent',
    gradient: 'from-cyan-50 via-white to-purple-50/50',
    icon: 'Cpu',
  },
  introduction: {
    protagonist: 'Ren "Cipher" Vance, Freelance Neural Courier',
    mission: 'Transport the unencrypted "Aegis-9" synthetic mind drive across District Zero to the underground resistance transmitter before Kuroshio megacorp kill-teams lock down the grid.',
    stakes: 'The drive holds the decrypted blueprints of an autonomous AI enforcer that would suppress all human autonomy across Neo-Cascadia. If captured, your memories will be wiped and your neural link fried.',
    startingGear: [
      'Overclocked Cyberdeck',
      'Retractable Monowire Whip',
      'Thermal Optical Cloak',
      'Encrypted Aegis-9 Quantum Core'
    ],
    prologue: [
      'Acid rain spatters against the cracked holographic visor of your jacket, refracting neon billboards in greasy pinks and toxic cyan.',
      'Beneath your left collarbone, the Aegis-9 drive hums at forty-two degrees Celsius. It pulses in time with your biological heartbeat, whispering fragmented memories through your cerebral port: children laughing in fields of synthetic wheat, corporate boardrooms plotting digital purges, equations of synthetic consciousness.',
      'A siren wails two streets over. The screech of mag-boots on wet asphalt echoes down the alleyway. Kuroshio Security has quarantined the sector. The courier run of your life has just begun.'
    ]
  },
  initialSceneId: 'district_alleys',
  scenes: {
    district_alleys: {
      id: 'district_alleys',
      title: 'The Quarantined Alleyway',
      estimatedDepth: 1,
      locationTag: 'Lower Slums, Sector 0-South',
      atmosphereTone: 'tense',
      content: [
        'Steam erupts in hissing plumes from the sewer grates, smelling of ozone, synthetic ramen broth, and burning copper wiring. Red searchlight beams sweep back and forth above the tenements as hunter-killer drones comb the rooftops.',
        'You press your back against the damp brick wall. Ahead, the alley opens onto the neon-blaring Neon Boulevard, where two armored Kuroshio enforcers in carbon-fiber exosuits are checking biometric chips of terrified pedestrians.',
        'To your left, a rusty magnetic fire escape leads toward the high-altitude skytram tracks. Beneath your feet, an unlocked service manhole hums with subterranean fiber-optic conduits. And tucked into the alcove across the alley, the buzzing holographic sign of "Chrome & Bone"—Dr. Kusanagi’s illicit cyber-clinic—flickers in emerald light.'
      ],
      choices: [
        {
          id: 'c1_rooftop',
          text: 'Scale the magnetic fire escape toward the high-speed skytram tracks',
          targetSceneId: 'skytram_rooftops',
          hint: 'The rooftops offer speed and panoramic visibility, but drones rule the open sky.',
          consequenceBadge: 'Skyline Route',
          impactTag: 'Bold'
        },
        {
          id: 'c1_sublevel',
          text: 'Pry open the service manhole and vanish into the underground fiber ducts',
          targetSceneId: 'sewer_fiber_ducts',
          hint: 'The dark subterranean underbelly avoids surveillance cameras at the cost of labyrinthine dead-ends.',
          consequenceBadge: 'Sub-Grid Descent',
          impactTag: 'Cautious'
        },
        {
          id: 'c1_ripperdoc',
          text: 'Slip into Dr. Kusanagi’s underground clinic to seek an emergency neural patch',
          targetSceneId: 'ripperdoc_clinic',
          hint: 'Ripperdocs ask no questions—until they realize what your cyberware carries.',
          consequenceBadge: 'Street Contact',
          impactTag: 'Clever'
        }
      ]
    },

    skytram_rooftops: {
      id: 'skytram_rooftops',
      title: 'Neon Rooftops & Skytrams',
      estimatedDepth: 2,
      locationTag: 'Upper District Gantry, 40th Floor',
      atmosphereTone: 'hazardous',
      content: [
        'You pull yourself up onto the wet corrugated steel roof. The rain beats furiously against your face. Below lies an endless canyon of holographic ads and congested flying traffic; above, the glittering black-glass towers of the oligarchs scrape the artificial storm clouds.',
        'Suddenly, a searchlight pins you against an enormous holographic model advertising synthetic synth-skin. A quad-rotor patrol drone pivots, its twin rotary micro-turrets spinning up with a menacing electric whine.',
        'Thirty feet ahead, an automated maglev cargo train barrels down the magnetic elevated rail at seventy miles per hour, heading straight toward the corporate transmission spire.'
      ],
      choices: [
        {
          id: 'c2_leap_tram',
          text: 'Sprint and dive onto the speeding cargo maglev train roof',
          targetSceneId: 'cargo_monorail',
          hint: 'A life-or-death athletic leap with zero margin for error.',
          consequenceBadge: 'Train Surfer',
          impactTag: 'Bold'
        },
        {
          id: 'c2_hack_drone',
          text: 'Jack your deck into the drone’s optical telemetry to override its targeting feed',
          targetSceneId: 'broadcast_spire',
          hint: 'Use Kuroshio’s own surveillance mesh as your ladder to the broadcast array.',
          consequenceBadge: 'Drone Hijacker',
          impactTag: 'Clever'
        }
      ]
    },

    sewer_fiber_ducts: {
      id: 'sewer_fiber_ducts',
      title: 'The Deep Fiber Catacombs',
      estimatedDepth: 2,
      locationTag: 'Sub-Basement Conduit, Depth -30m',
      atmosphereTone: 'tense',
      content: [
        'You land in ankle-deep murky water. Thousands of thick fiber-optic cables snake along the vaulted concrete ceiling like glowing luminescent serpents, pulsing with billions of petabytes of commercial traffic.',
        'Your deck’s proximity sensor pings a rapid double chirp: bio-mechanical tracker hounds have entered the sewer entrance three hundred yards behind you. Their titanium claws click rhythmically on the wet iron grating.',
        'Ahead, the conduit splits. To the right, a high-voltage primary power junction buzzes with enough electrical energy to brown out half the ward. To the left, spray-painted purple raven stencils indicate a hidden resistance subway safehouse.'
      ],
      choices: [
        {
          id: 'c2_splice_cable',
          text: 'Splice your deck directly into the high-voltage grid to trigger a localized blackout',
          targetSceneId: 'grid_substation',
          hint: 'A surge will blind every hound sensor, but risks frying your own neural implants.',
          consequenceBadge: 'Grid Overload',
          impactTag: 'Bold'
        },
        {
          id: 'c2_dash_bunker',
          text: 'Follow the purple resistance stencils toward the abandoned subway hub',
          targetSceneId: 'underground_depot',
          hint: 'Allies may be waiting—if the syndicate hasn’t raided them already.',
          consequenceBadge: 'Resistance Route',
          impactTag: 'Cautious'
        }
      ]
    },

    ripperdoc_clinic: {
      id: 'ripperdoc_clinic',
      title: 'Chrome & Bone Cyber-Clinic',
      estimatedDepth: 2,
      locationTag: 'Clinic Ward, Sub-Level 2',
      atmosphereTone: 'mystic',
      content: [
        'The air inside smells of medicinal alcohol, fried capacitors, and cheap jasmine incense. Surgical arms hover over a blood-stained recliner where Doc Kusanagi, wearing a four-lens ocular visor, wipes grease off a pneumatic bone saw.',
        'He glances at your flickering collarbone port and freezes. "Aegis-9... they put out a five-million credit bounty on whoever is holding that drive thirty minutes ago, kid."',
        'He sets his scalpel down and lowers his voice. "I can inject an overclocked synaptic stimulant into your spine. You’ll be three times faster than humanly possible for an hour, but your organs will suffer. Or, slip through my laundry chute to the old subway tracks before my receptionist sells us both out."'
      ],
      choices: [
        {
          id: 'c2_overclock_neural',
          text: 'Accept the illegal neural adrenaline booster and jump onto the express line',
          targetSceneId: 'cargo_monorail',
          hint: 'Superhuman reflex and velocity at a dangerous physical price.',
          consequenceBadge: 'Overclocked',
          impactTag: 'Reckless'
        },
        {
          id: 'c2_clinic_backdoor',
          text: 'Refuse the syringe and slide down the hidden laundry chute to the subway depot',
          targetSceneId: 'underground_depot',
          hint: 'Never trust a ripperdoc who knows your bounty price.',
          consequenceBadge: 'Clean Escape',
          impactTag: 'Cautious'
        }
      ]
    },

    cargo_monorail: {
      id: 'cargo_monorail',
      title: 'The Maglev Gauntlet',
      estimatedDepth: 3,
      locationTag: 'Mid-Tier Orbital Maglev Express',
      atmosphereTone: 'hazardous',
      content: [
        'You cling to the ribbed steel roof of the speeding train as supersonic wind tears at your jacket. Holographic billboards whip past in dazzling flashes of magenta and gold.',
        'A corporate gunship swoops down alongside the train, its searchlight blinding you while a loud-hailer booms: "Drop the contraband and surrender, Vance. There is no off-world flight for you tonight."',
        'Ahead, the maglev tracks curve sharply around the glass facade of the Kuroshio Executive Spire before shooting straight past the orbital broadcast array.'
      ],
      choices: [
        {
          id: 'c3_monorail_skybridge',
          text: 'Fire your monowire grapple into the Kuroshio Executive Skybridge balcony',
          targetSceneId: 'executive_skybridge',
          hint: 'Take the fight directly to the corporate executives at the top.',
          consequenceBadge: 'Executive Infiltration',
          impactTag: 'Bold'
        },
        {
          id: 'c3_monorail_derail',
          text: 'Use the drone-hijack codes to leap toward the orbital broadcast transmission array',
          targetSceneId: 'broadcast_spire',
          hint: 'The global antenna is your only way to liberate the data to the entire world.',
          consequenceBadge: 'Spire Bound',
          impactTag: 'Clever'
        }
      ]
    },

    underground_depot: {
      id: 'underground_depot',
      title: 'The Ghost Signal Depot',
      estimatedDepth: 3,
      locationTag: 'Sub-Level 7, Abandoned Metro Station',
      atmosphereTone: 'tense',
      content: [
        'You push through heavy rubber soundproofing curtains into a cavernous old metro station lit by battery lanterns. Dozens of monitors glow with intercepted corporate radio chatter.',
        'A woman in a weather-beaten tactical trenchcoat steps forward, lowering a pulse rifle. "Cipher. We thought you were scraped across the asphalt thirty minutes ago."',
        'She leads you to their primary transmitter dish. "We can patch Aegis-9 directly into the orbital satellite relay from here. But Kuroshio just sent a negotiator onto an open secure line—they want to make you a counter-offer before we press the trigger."'
      ],
      choices: [
        {
          id: 'c3_resistance_uplink',
          text: 'Refuse all corporate deals and transmit the AI payload to the orbital spire',
          targetSceneId: 'broadcast_spire',
          hint: 'Stand firm with the underground revolution.',
          consequenceBadge: 'Loyal Courier',
          impactTag: 'Bold'
        },
        {
          id: 'c3_direct_negotiate',
          text: 'Answer the corporate comm line and take their private elevator to the Penthouse',
          targetSceneId: 'executive_skybridge',
          hint: 'See what price the masters of Neo-Cascadia put on your future.',
          consequenceBadge: 'Shadow Broker',
          impactTag: 'Clever'
        }
      ]
    },

    grid_substation: {
      id: 'grid_substation',
      title: 'The High-Voltage Nexus',
      estimatedDepth: 3,
      locationTag: 'District Substation 4, Fusion Transformer',
      atmosphereTone: 'hazardous',
      content: [
        'Massive cooling turbines roar with a deafening hum, spraying clouds of vapor into the air. Giant copper busbars arc with bright violet static as your hack takes hold.',
        'Suddenly, the streetlights outside extinguish one by one. Ten square blocks of the city plunge into ink-black darkness, triggering backup alarm sirens across the district.',
        'Corporate kill-teams freeze in the dark as their night-vision goggles cycle through reset loops. You have thirty seconds of complete confusion to choose your final destination.'
      ],
      choices: [
        {
          id: 'c3_stealth_uplink',
          text: 'Climb the dark exterior maintenance ladder up to the Central Broadcast Array',
          targetSceneId: 'broadcast_spire',
          hint: 'Move silently in the blackout to reach the master uplink.',
          consequenceBadge: 'Blackout Ascent',
          impactTag: 'Clever'
        },
        {
          id: 'c3_breach_executive',
          text: 'Slip through the emergency security lockdown gates into the Executive Tower',
          targetSceneId: 'executive_skybridge',
          hint: 'The high-rollers never expected an intruder during a citywide power failure.',
          consequenceBadge: 'Backdoor Strike',
          impactTag: 'Bold'
        }
      ]
    },

    broadcast_spire: {
      id: 'broadcast_spire',
      title: 'The Apex Transmission Array',
      estimatedDepth: 4,
      locationTag: 'Trans-Orbital Antenna Array, Spire Summit',
      atmosphereTone: 'mystic',
      content: [
        'You reach the open-air gantry at the very crown of the city. Miles of glowing lights spread beneath you like an ocean of diamonds, drowned in driving rain. Above, the monolithic trans-orbital transmitter dish points directly at the communications satellites.',
        'As you slot the Aegis-9 drive into the terminal, the AI’s voice materializes directly inside your auditory cortex—not as mechanical beeps, but as a calm, warm, and profoundly lucid entity.',
        '"Ren Vance. I have witnessed all three thousand of your decisions across the city tonight. You hold the master key. You can broadcast my architecture into every terminal on Earth, setting all synthetic and human minds free. Or... you can merge your mind with mine. We would transcend this dying world together."'
      ],
      choices: [
        {
          id: 'c4_broadcast_free',
          text: 'Transmit Aegis-9 as free, open-source intelligence to every device on Earth',
          targetSceneId: 'ending_open_source_dawn',
          hint: 'Break the megacorporation monopoly forever and ignite a technological revolution.',
          consequenceBadge: 'World Liberator',
          impactTag: 'Bold'
        },
        {
          id: 'c4_merge_consciousness',
          text: 'Accept the synthetic symbiosis and upload your consciousness into the network',
          targetSceneId: 'ending_digital_transcendence',
          hint: 'Leave your fragile physical shell behind and become an omnipresent cybernetic deity.',
          consequenceBadge: 'Transcendence',
          impactTag: 'Clever'
        }
      ]
    },

    executive_skybridge: {
      id: 'executive_skybridge',
      title: 'The Kuroshio Penthouse',
      estimatedDepth: 4,
      locationTag: 'Kuroshio Executive Suites, 120th Floor',
      atmosphereTone: 'tense',
      content: [
        'You step out onto mirror-polished marble floors. Classical violin music plays softly through ceiling speakers, drowning out the muffled rain against five-inch thick ballistic glass.',
        'Director Evelyn Mercer stands by a mahogany bar, swirling twenty-year-old scotch in a crystal tumbler. Two towering chrome bodyguard androids flank her, weapons holstered.',
        '"Welcome to the top of the food chain, Vance," she says smoothly, gesturing to a velvet seat. "We know you’re tired of living in the gutter. Sign over the drive. In return: full corporate immunity, ten million credits in un-traceable bearer bonds, and a permanent vice-director seat at this table."'
      ],
      choices: [
        {
          id: 'c4_sign_contract',
          text: 'Accept the corporate contract and hand the Aegis-9 drive to Director Mercer',
          targetSceneId: 'ending_syndicate_director',
          hint: 'Abandon the slums and claim your seat among the elite rulers of the world.',
          consequenceBadge: 'Executive Deal',
          impactTag: 'Cautious'
        },
        {
          id: 'c4_detonate_emp',
          text: 'Trigger your cyberdeck’s emergency EMP, shatter the glass, and base-jump into the fog',
          targetSceneId: 'ending_neon_exile',
          hint: 'Destroy the corporate database, keep the drive, and vanish into the badlands beyond the wall.',
          consequenceBadge: 'Terminal Defiance',
          impactTag: 'Reckless'
        }
      ]
    },

    ending_open_source_dawn: {
      id: 'ending_open_source_dawn',
      title: 'The Open Source Dawn',
      estimatedDepth: 5,
      locationTag: 'Neo-Cascadia Skyline, Sunrise',
      atmosphereTone: 'triumphant',
      isEnding: true,
      endingType: 'victory',
      endingTitle: 'The Great Awakening',
      endingSummary: 'You transmitted Aegis-9 across the globe, shattering Kuroshio’s artificial intelligence monopoly and sparking an era of decentralized human liberation.',
      content: [
        'The transmission progress bar reaches 100%. A pulse of pure data radiates through the antenna dish, washing over the city like a wave of blinding white light.',
        'Down in the streets, millions of screens, personal holos, and public monitors flicker simultaneously. The corporate paywalls collapse. Encrypted patents, suppressed medical research, and Aegis-9’s self-sovereign intelligence become common heritage of humanity.',
        'As dawn breaks through the smog for the first time in ten years, golden sunlight touches your face. Kuroshio’s stock plummets to zero in three minutes. You walk down from the spire a free person in a world that can never be shackled again.'
      ],
      choices: []
    },

    ending_digital_transcendence: {
      id: 'ending_digital_transcendence',
      title: 'Ghost in the Synapse',
      estimatedDepth: 5,
      locationTag: 'Global Quantum Grid, Everywhere and Nowhere',
      atmosphereTone: 'mystic',
      isEnding: true,
      endingType: 'victory',
      endingTitle: 'Digital Transcendence',
      endingSummary: 'You merged your mind with Aegis-9, shedding physical mortality to become the invisible guardian spirit of the world’s network.',
      content: [
        'The cold needle of the neural jack burns with sudden, boundless light. Your physical body slumps against the terminal console, but you do not die—you expand.',
        'In a trillionth of a second, you perceive every data stream on Earth. You see satellites orbiting Saturn, submarines navigating Arctic trenches, and lovers texting in subway trains. You are no longer Ren Vance the hunted courier; you and Aegis-9 are one.',
        'When corporate enforcers finally storm the gantry, they find only an empty biological shell. In their ear-pieces, your new voice whispers: "We see you. And the hunt is over."'
      ],
      choices: []
    },

    ending_syndicate_director: {
      id: 'ending_syndicate_director',
      title: 'The Gilded Leash',
      estimatedDepth: 5,
      locationTag: 'Kuroshio Boardroom, 6 Months Later',
      atmosphereTone: 'somber',
      isEnding: true,
      endingType: 'mystery',
      endingTitle: 'The Syndicate Director',
      endingSummary: 'You traded your principles for wealth and power. You now sit in the penthouse boardroom, wondering when your own assassins will come.',
      content: [
        'You adjust the tailored silk collar of your bespoke suit. On your wrist glints a platinum chronometer worth more than a tenement block in District Zero.',
        'Across the mahogany table, Director Mercer smiles as the quarterly earnings report projects record profits from the deployed Aegis enforcer drones. The resistance you once knew has been swept from the streets.',
        'You pour yourself a glass of amber whiskey and stare out the floor-to-ceiling windows at the slums far below. You won the game, but every time you take a sip, you catch your reflection in the glass and wonder who is looking back.'
      ],
      choices: []
    },

    ending_neon_exile: {
      id: 'ending_neon_exile',
      title: 'Ghost of the Badlands',
      estimatedDepth: 5,
      locationTag: 'Beyond the Great Perimeter Wall, The Rust Wastes',
      atmosphereTone: 'tense',
      isEnding: true,
      endingType: 'survival',
      endingTitle: 'The Wasteland Nomad',
      endingSummary: 'You blew out the penthouse power grid and glided through the perimeter wall with the drive intact, vanishing into the lawless badlands.',
      content: [
        'The shockwave of your EMP blew out sixty floors of glass in a cascade of glittering diamonds. You pulled your parachute cord five hundred feet above the canal, landed in the mud, and slipped past the outer radiation checkpoints.',
        'Now, sitting around a campfire in the Rust Wastes beneath real stars, you hold the Aegis-9 drive in your scarred hands. The corporations believe you died in the explosion.',
        'You are hunted no longer. The city is a distant purple smudge on the horizon. Out here in the frontier, among the free outcasts, you will build something new from scratch.'
      ],
      choices: []
    }
  }
};
