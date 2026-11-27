import { Story } from '../../types';

export const CLOCKWORK_ALCHEMIST: Story = {
  id: 'clockwork-alchemist',
  title: 'The Clockwork Alchemist',
  tagline: 'Navigate the ticking brass corridors and shifting gears of a mad inventor’s mansion to halt an unravelling temporal anomaly.',
  genre: 'Mystery Noir',
  readingTime: '7-9 min',
  difficulty: 'Intermediate',
  totalEndings: 4,
  coverAccent: {
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    border: 'hover:border-emerald-400',
    glow: 'from-emerald-300/40 via-purple-100/30 to-transparent',
    gradient: 'from-emerald-50 via-white to-purple-50/50',
    icon: 'Clock',
  },
  introduction: {
    protagonist: 'Lady Vivienne Sterling, Arcane Inquisitor & Horologist',
    mission: 'Infiltrate the shifting automaton estate of Lord Bartholomew Oakhaven to deduce who sabotaged the Great Chronos Engine before the city’s timeline fractures into an infinite 24-hour loop.',
    stakes: 'Every ten minutes, the mansion’s gear-driven architecture rearranges itself, and echoes of the past and future clash in the hallways. If the central balance wheel isn’t recalibrated by midnight, today will repeat forever.',
    startingGear: [
      'Acoustic Chronometer Tuning Fork',
      'Skeleton-Gear Master Skeleton Key',
      'Monocle of Chronal Visions',
      'Brass Needle Pistole'
    ],
    prologue: [
      'A greasy sulfur fog hangs heavy over the Victorian metropolis of New Aethelgard. In the distance, the nine-hundred-foot clock tower atop Oakhaven Hill tolls eleven-thirty with a discordant, metallic shudder.',
      'For three generations, Lord Bartholomew Oakhaven’s inventions have powered the realm’s trains, telegraphs, and atmospheric purifiers. But yesterday, a distress telegram arrived in your parlor: "Vivienne. The gears are turning backwards. Someone poisoned the balance spring. Do not trust the clocks."',
      'Standing before the towering bronze gates of Oakhaven Manor, you hear the mansion itself humming like a colossal, living pocket watch. The front doors pivot open on brass hinges, revealing a hall where walls of ticking cogs turn in mesmerizing patterns.'
    ]
  },
  initialSceneId: 'mansion_gear_foyer',
  scenes: {
    mansion_gear_foyer: {
      id: 'mansion_gear_foyer',
      title: 'The Hall of Interlocking Hours',
      estimatedDepth: 1,
      locationTag: 'Grand Foyer, Oakhaven Manor',
      atmosphereTone: 'mystic',
      content: [
        'The foyer floor is composed of concentric rings of inlaid brass and polished mahogany, revolving slowly beneath your boots like the gears of an enormous astronomical clock.',
        'On a marble dais in the center lies the shattered crystal dome of the Grand Pendulum. Shards of glass float suspended three inches above the ground, caught in a local temporal eddy. Nearby, fresh dark droplets of alchemical quicksilver form a trail leading toward three distinct corridors.',
        'To your left, a heavy iron hatch emits the roar of pressurized steam and sulfur odors from the boiler catacombs. Ahead, a spiral staircase ascends toward the dizzying heights of the Great Pendulum Gallery. To your right, a locked door carved with astrological glyphs ticks with the sound of a spring-wound mechanism.'
      ],
      choices: [
        {
          id: 'c1_study_dial',
          text: 'Examine the floating glass shards and alchemical quicksilver on the central dais',
          targetSceneId: 'shattered_dial_chamber',
          hint: 'Forensic inspection of the anomaly reveals the nature of the temporal breach.',
          consequenceBadge: 'Temporal Forensic',
          impactTag: 'Clever'
        },
        {
          id: 'c1_steam_ducts',
          text: 'Descend through the iron hatch into the roaring boiler catacombs',
          targetSceneId: 'boiler_catacombs',
          hint: 'The boilers provide the physical horsepower driving the shifting rooms.',
          consequenceBadge: 'Under-Works Descent',
          impactTag: 'Cautious'
        },
        {
          id: 'c1_pendulum_balcony',
          text: 'Sprint up the spiral brass staircase toward the Great Pendulum Gallery',
          targetSceneId: 'pendulum_gallery',
          hint: 'The high gallery overlooks the entire central engine core.',
          consequenceBadge: 'High Ascent',
          impactTag: 'Bold'
        }
      ]
    },

    shattered_dial_chamber: {
      id: 'shattered_dial_chamber',
      title: 'The Quicksilver Dais',
      estimatedDepth: 2,
      locationTag: 'Foyer Dais, Temporal Eddy',
      atmosphereTone: 'tense',
      content: [
        'You screw your Monocle of Chronal Visions into your eye. The world shifts into iridescent amber: the floating glass shards reassemble before your lens into a translucent phantom replay of thirty minutes ago.',
        'You watch the holographic ghost of Lord Oakhaven struggling with a hooded figure in an apprentice’s leather apron. The apprentice thrust a bronze vial into the pendulum before fleeing down the corridor toward the Alchemist’s Private Laboratory.',
        'As the temporal replay dissipates, you notice a hidden spring behind the dial housing a secret golden keyhole.'
      ],
      choices: [
        {
          id: 'c2_monocle_scan',
          text: 'Follow the quicksilver residue trail directly to the Mercury Laboratory',
          targetSceneId: 'mercury_laboratory',
          hint: 'Confront the saboteur before they can synthesize a secondary explosive charge.',
          consequenceBadge: 'On the Trail',
          impactTag: 'Bold'
        },
        {
          id: 'c2_gear_door',
          text: 'Insert your Skeleton-Gear Key into the hidden keyhole to access the Secret Archives',
          targetSceneId: 'secret_archives',
          hint: 'The secret archives hold Lord Oakhaven’s confidential schematics and letters.',
          consequenceBadge: 'Archive Key',
          impactTag: 'Clever'
        }
      ]
    },

    boiler_catacombs: {
      id: 'boiler_catacombs',
      title: 'The Subterranean Boiler Vaults',
      estimatedDepth: 2,
      locationTag: 'Underground Catacombs, Sub-Level 3',
      atmosphereTone: 'hazardous',
      content: [
        'Steam roars through copper conduits wrapped in asbestos insulation. The heat is stifling. Gigantic iron counterweights plunge into vertical shafts like guillotines, groaning under hydraulic tension.',
        'At the far end of the catwalk, three eight-foot-tall brass automata patrol the walkways. Their chests glow with combustion fire, their mechanical limbs clicking in ruthless synchronization.',
        'A pressure gauge on the primary boiler needles deep into the crimson danger zone. If pressure isn’t released, the boiler will rupture within minutes.'
      ],
      choices: [
        {
          id: 'c2_overload_piston',
          text: 'Strike your tuning fork against the steam release valve to trigger a blind steam screen',
          targetSceneId: 'automaton_workshop',
          hint: 'The blinding steam will mask your passage straight into the automaton assembly bay.',
          consequenceBadge: 'Steam Screen',
          impactTag: 'Bold'
        },
        {
          id: 'c2_scramble_drain',
          text: 'Crawl through the cold water drainage conduit leading behind the boilers',
          targetSceneId: 'mercury_laboratory',
          hint: 'The drainage pipe empties into the lower sinks of the research laboratory.',
          consequenceBadge: 'Drainage Sneak',
          impactTag: 'Cautious'
        }
      ]
    },

    pendulum_gallery: {
      id: 'pendulum_gallery',
      title: 'The Razor Pendulum Chasm',
      estimatedDepth: 2,
      locationTag: 'Central Chasm, 5th Floor Overlook',
      atmosphereTone: 'hazardous',
      content: [
        'You step out onto a brass catwalk suspended over a ninety-foot abyss. Every three seconds, an immense crescent-shaped steel pendulum sweeps across the chasm with a deafening, metallic whoosh, slicing inches past the balustrade.',
        'Looking across the gap, you can see the glass-walled Secret Archive room on one side, and the heavy pneumatic blast doors of the Automaton Workshop on the other.',
        'The clock on the wall ticks loudly. A bell chimes three-quarters to midnight: the mansion is about to cycle its architectural shift.'
      ],
      choices: [
        {
          id: 'c2_time_jump',
          text: 'Time the swing of the razor pendulum and vault across the catwalk to the Archives',
          targetSceneId: 'secret_archives',
          hint: 'A leap demanding split-second timing and icy nerves.',
          consequenceBadge: 'Pendulum Leaper',
          impactTag: 'Reckless'
        },
        {
          id: 'c2_tuning_fork',
          text: 'Strike your acoustic tuning fork to disrupt the magnetic regulator of the pendulum',
          targetSceneId: 'automaton_workshop',
          hint: 'Harmonic resonance can freeze the pendulum mechanism in mid-air.',
          consequenceBadge: 'Harmonic Pause',
          impactTag: 'Clever'
        }
      ]
    },

    mercury_laboratory: {
      id: 'mercury_laboratory',
      title: 'The Quicksilver Apothecary',
      estimatedDepth: 3,
      locationTag: 'West Wing Laboratory, 2nd Floor',
      atmosphereTone: 'mystic',
      content: [
        'Rows of blown-glass alembics bubble with shimmering silver liquid that defies gravity, flowing upwards into condenser coils. Parchments covered in complex temporal calculus litter the worktables.',
        'Standing by the central distillation column is Julian, Oakhaven’s brilliant young apprentice. His coat is stained with cinnabar, his hands trembling as he holds a glowing vial of Chronos Elixir.',
        '"You don’t understand, Inquisitor!" Julian gasps, backing away. "Lord Oakhaven isn’t trying to save the city—he’s trying to freeze it in his daughter’s final living hour! If the engine reaches midnight, everyone in New Aethelgard will be trapped in grief forever!"'
      ],
      choices: [
        {
          id: 'c3_distill_quicksilver',
          text: 'Deduce Julian’s motives and convince him to surrender the stabilizing elixir',
          targetSceneId: 'chronos_heart_chamber',
          hint: 'A sympathetic investigator uncovers the tragic truth behind the sabotage.',
          consequenceBadge: 'Truth Discovered',
          impactTag: 'Clever'
        },
        {
          id: 'c3_confront_apprentice',
          text: 'Draw your brass needle pistol and arrest Julian for high treason',
          targetSceneId: 'chronos_heart_chamber',
          hint: 'Enforce the law without compromise and march directly to the heart engine.',
          consequenceBadge: 'By the Book',
          impactTag: 'Bold'
        }
      ]
    },

    secret_archives: {
      id: 'secret_archives',
      title: 'The Vault of Unwritten Futures',
      estimatedDepth: 3,
      locationTag: 'East Wing Archives, Sealed Wing',
      atmosphereTone: 'mystic',
      content: [
        'Thousands of perforated punch-card cylinders rotate slowly on floor-to-ceiling brass drums, automatically recording events happening throughout the city.',
        'In a velvet-lined cabinet, you discover Lord Oakhaven’s personal diary. The entries reveal his heartbreak over the loss of his child ten years ago, and his secret construction of the **Perpetual Hour Engine** designed to rewind the entire city whenever midnight strikes.',
        'Beside the diary rests the **Golden Master Escapement Cog**—the single mechanical component capable of locking the engine into normal linear progression or shutting it down entirely.'
      ],
      choices: [
        {
          id: 'c3_read_future_log',
          text: 'Take the Golden Master Cog and rush to the Chronos Engine chamber',
          targetSceneId: 'chronos_heart_chamber',
          hint: 'The master cog is the definitive override to reboot or destroy the machine.',
          consequenceBadge: 'Master Key Holder',
          impactTag: 'Bold'
        },
        {
          id: 'c3_take_master_cog',
          text: 'Study the future timeline punch-cards to discover the optimal calibration frequency',
          targetSceneId: 'chronos_heart_chamber',
          hint: 'Knowledge of the temporal frequencies allows surgical control over the machine.',
          consequenceBadge: 'Future Scholar',
          impactTag: 'Clever'
        }
      ]
    },

    automaton_workshop: {
      id: 'automaton_workshop',
      title: 'The Automaton Foundry',
      estimatedDepth: 3,
      locationTag: 'North Gantry, Foundry 1',
      atmosphereTone: 'tense',
      content: [
        'Dozens of lifeless clockwork figures hang from iron ceiling rails like puppets. In the center of the room stands **Adam-IV**, Lord Oakhaven’s personal automaton majordomo, crafted of gleaming brass and polished porcelain.',
        'Adam-IV’s clockwork eyes whirr and focus on you. "Inquisitor Sterling. My creator’s heart is fracturing. His logic circuits are compromised by human sorrow. I am programmed to obey him, but my core principles dictate the preservation of human life."',
        'The automaton offers you its internal chronal battery core: "Take this. It will allow you to breach the engine room’s temporal barrier without being vaporized."'
      ],
      choices: [
        {
          id: 'c3_reprogram_automaton',
          text: 'Accept Adam-IV’s chronal battery and have the automaton escort you into the engine',
          targetSceneId: 'chronos_heart_chamber',
          hint: 'A clockwork ally with immense strength to hold the gears in place.',
          consequenceBadge: 'Automaton Ally',
          impactTag: 'Clever'
        },
        {
          id: 'c3_dismantle_power',
          text: 'Decline the machine’s aid and breach the engine room doors with your needle pistole',
          targetSceneId: 'chronos_heart_chamber',
          hint: 'Rely purely on human grit and marksmanship.',
          consequenceBadge: 'Lone Inquisitor',
          impactTag: 'Bold'
        }
      ]
    },

    chronos_heart_chamber: {
      id: 'chronos_heart_chamber',
      title: 'The Heart of the Chronos Engine',
      estimatedDepth: 4,
      locationTag: 'The Apex Chronometer Core, Clock Tower Summit',
      atmosphereTone: 'triumphant',
      content: [
        'You step into a colossal glass-domed sphere at the pinnacle of the estate. Outside, the rain lashes against the four giant translucent clock faces that overlook the sleeping metropolis. Inside, a swirling vortex of molten liquid gold revolves inside a thirty-foot cage of intermeshing gears.',
        'Lord Bartholomew Oakhaven stands at the control console, frail and trembling, clutching his pocket watch. The hands on the tower clock show 11:58 PM.',
        '"Vivienne... look down upon the city," Oakhaven whispers, tears catching the golden glow of the engine. "Down there is cruelty, sickness, and sorrow. But in the golden hour we can repeat, nobody dies. Nobody says goodbye. Tell me why I shouldn’t let the clock rewind?"'
      ],
      choices: [
        {
          id: 'c4_insert_master_gear',
          text: 'Insert the Master Escapement Cog to lock the engine into natural linear time',
          targetSceneId: 'ending_timeline_restored',
          hint: 'Restore tomorrow to the city and allow the natural cycle of life to proceed.',
          consequenceBadge: 'Linear Restoration',
          impactTag: 'Bold'
        },
        {
          id: 'c4_drink_elixir',
          text: 'Imbibe the Chronos Elixir and touch the core, claiming dominion over seconds',
          targetSceneId: 'ending_time_weaver',
          hint: 'Ascend beyond the mortal timeline to become the Sovereign of Time.',
          consequenceBadge: 'Time Weaver',
          impactTag: 'Reckless'
        },
        {
          id: 'c4_persuade_inventor',
          text: 'Embrace the grieving inventor and show him his daughter’s real memory in his diary',
          targetSceneId: 'ending_golden_compromise',
          hint: 'Heal the inventor’s broken heart through compassion and shared human grief.',
          consequenceBadge: 'Healed Soul',
          impactTag: 'Clever'
        },
        {
          id: 'c4_shatter_core',
          text: 'Fire your brass pistole directly into the temporal glass containment orb',
          targetSceneId: 'ending_frozen_monument',
          hint: 'A desperate, explosive action that shatters the continuum entirely.',
          consequenceBadge: 'Orb Rupture',
          impactTag: 'Reckless'
        }
      ]
    },

    ending_timeline_restored: {
      id: 'ending_timeline_restored',
      title: 'Dawn of the True Tomorrow',
      estimatedDepth: 5,
      locationTag: 'Oakhaven Balcony, Midnight Passes',
      atmosphereTone: 'triumphant',
      isEnding: true,
      endingType: 'victory',
      endingTitle: 'The March of Time',
      endingSummary: 'You calibrated the Great Chronos Engine with the Master Cog, allowing midnight to strike and ushering in a peaceful, natural sunrise for New Aethelgard.',
      content: [
        'The Master Escapement Cog locks into place with a resounding, harmonious chime that vibrates through the bedrock of the hill. The molten gold temporal vortex settles into a clear, tranquil crystal sphere.',
        'Across the city below, the midnight bells ring out in solemn, beautiful unison. Twelve strokes echo into the night sky. The hands on every grandfather clock and pocket watch tick past twelve into a brand-new day.',
        'Lord Oakhaven slumps against the balustrade, taking his first deep, peaceful breath in a decade. "Thank you, Vivienne," he murmurs as morning stars break through the clouds. "Tomorrow has finally arrived."'
      ],
      choices: []
    },

    ending_time_weaver: {
      id: 'ending_time_weaver',
      title: 'The Sovereign of Seconds',
      estimatedDepth: 5,
      locationTag: 'The Chronal Nexus, Outside Reality',
      atmosphereTone: 'mystic',
      isEnding: true,
      endingType: 'mystery',
      endingTitle: 'The Sovereign of Seconds',
      endingSummary: 'You absorbed the raw temporal essence of the Chronos Engine, transforming into an eternal guardian who can walk between past, present, and future.',
      content: [
        'The elixir burns like liquid lightning as your hand touches the golden vortex. The ticking of the gears slows, stretches, and fades into absolute silence.',
        'You step back, but your boots do not touch the floor: you are floating in a multidimensional tapestry where centuries unfold like open books. You see the founding of the kingdom, the rise of steam technology, and the cities of the distant future.',
        'You are no longer bound by minutes or mortality. Whenever temporal paradoxes threaten the world, whispers say an elegant woman with an amber monocle steps out of grandfather clocks to set history right.'
      ],
      choices: []
    },

    ending_golden_compromise: {
      id: 'ending_golden_compromise',
      title: 'The Sanctuary of Sundown',
      estimatedDepth: 5,
      locationTag: 'Oakhaven Grounds, Perpetual Dusk',
      atmosphereTone: 'somber',
      isEnding: true,
      endingType: 'survival',
      endingTitle: 'The Sanctuary of Sundown',
      endingSummary: 'You reasoned with Lord Oakhaven to contain the anomaly within the estate grounds, preserving a peaceful sanctuary of eternal sunset for those seeking respite.',
      content: [
        'Your gentle words pierce the fog of Oakhaven’s sorrow. Weeping, the master horologist gently alters the calibration dials, containing the temporal field strictly within the wrought-iron borders of the estate.',
        'Outside the gates, the city of New Aethelgard wakes to the bustle of commerce and passing seasons. But inside the high walls of Oakhaven Manor, the sky remains a permanent, breathtaking golden sunset.',
        'The mansion becomes a quiet haven of healing and rest for weary souls, scholars, and inventors from around the world. You visit every Sunday, sitting on the terrace where time never runs out.'
      ],
      choices: []
    },

    ending_frozen_monument: {
      id: 'ending_frozen_monument',
      title: 'Statues in Amber Time',
      estimatedDepth: 5,
      locationTag: 'The Shattered Core, Frozen at 11:59:59 PM',
      atmosphereTone: 'somber',
      isEnding: true,
      endingType: 'tragedy',
      endingTitle: 'Frozen in the Amber Second',
      endingSummary: 'Your bullet shattered the containment orb, freezing the entire clock tower and everyone inside in a permanent calcified second of frozen light.',
      content: [
        'The needle shot pierces the glass. An ear-splitting crack echoes through the chamber as the liquid gold chronal essence erupts outward in a flash of blinding amber light.',
        'The expansion freezes instantaneously in mid-air. You, Lord Oakhaven, the ticking automata, and the shattered glass fragments become a breathtaking, crystal statue frozen at 11:59 and fifty-nine seconds.',
        'The city below is saved, ticking safely into tomorrow. For decades to come, visitors will look up at the glowing amber jewel at the crown of the tower, wondering what final choice was made in that eternal second.'
      ],
      choices: []
    }
  }
};
