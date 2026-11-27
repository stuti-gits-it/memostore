import { Story } from '../types';
import { NEON_PROTOCOL } from './stories/neonProtocol';
import { CRIMSON_GALLEON } from './stories/crimsonGalleon';
import { CLOCKWORK_ALCHEMIST } from './stories/clockworkAlchemist';

export const STORIES: Story[] = [
  {
    id: 'whispering-caverns',
    title: 'The Whispering Caverns',
    tagline: 'Delve into the forbidden subterranean depths of Eldoria to reclaim the lost Sunstone.',
    genre: 'Fantasy',
    readingTime: '6-8 min',
    difficulty: 'Beginner',
    totalEndings: 4,
    coverAccent: {
      badge: 'bg-purple-100 text-purple-800 border-purple-200',
      border: 'hover:border-purple-400',
      glow: 'from-purple-200/60 via-purple-100/30 to-transparent',
      gradient: 'from-purple-50 via-white to-purple-50/50',
      icon: 'Compass',
    },
    introduction: {
      protagonist: 'Kaelen, Royal Cartographer & Spelunker',
      mission: 'Locate the ancient Sunstone of Eldoria before the winter solstice eclipses the realm.',
      stakes: 'The eternal winter threatens to engulf Eldoria unless the artifact’s radiant core is reactivated.',
      startingGear: ['Luminescent Chalk', 'Silver Spelunking Pick', 'Flint & Sulfur Striker', 'Grandfather’s Brass Compass'],
      prologue: [
        'For three centuries, the Whispering Caverns have been sealed by the High Council of Eldoria. Legend claims the mountain sings in voices of those who were trapped within its crystalline labyrinths.',
        'Now, the kingdom’s sun is fading into twilight. The solstice is merely hours away, and ancient prophecies point to a singular relic concealed beneath the mountain’s granite roots: the Sunstone of Eldoria.',
        'Standing at the jagged cavern maw, an icy draft brushes your cheek carrying faint, musical echoes. Your lantern flickers as you step across the threshold into the dark unknown.'
      ]
    },
    initialSceneId: 'entrance',
    scenes: {
      entrance: {
        id: 'entrance',
        title: 'The Cavern Threshold',
        estimatedDepth: 1,
        locationTag: 'Outer Archway, Depth -40m',
        atmosphereTone: 'mystic',
        content: [
          'The mouth of the cavern opens like the jaw of a slumbering titan. Wet limestone glistens under the twilight sky behind you, while before you three distinct paths branch into the silent subterranean gloom.',
          'Along the archway to your left, faint azure moss pulses in slow, rhythmic breaths, illuminating etched glyphs that resemble ancient solar script.',
          'Ahead lies the main cavern artery—a wide, towering tunnel from which cold air rushes outward with a muffled, booming rumble.',
          'To your right, a narrow crevice descends sharply where crystal-clear water trickles over slick obsidian rocks, ringing like chiming bells.'
        ],
        choices: [
          {
            id: 'c1_moss',
            text: 'Carefully study the pulsating azure moss and read the etched glyphs',
            targetSceneId: 'ancient_inscriptions',
            hint: 'A cautious scholar discovers hidden truths before leaping.',
            consequenceBadge: 'Insight Gained',
            impactTag: 'Clever'
          },
          {
            id: 'c1_torch',
            text: 'Ignite your sulfur torch and march boldly into the main echoing tunnel',
            targetSceneId: 'echoing_tunnel',
            hint: 'Direct action claims ground fast, but shadows awaken.',
            consequenceBadge: 'Torch Ignited',
            impactTag: 'Bold'
          },
          {
            id: 'c1_crevice',
            text: 'Follow the subterranean brook down the narrow water crevice',
            targetSceneId: 'crystal_waterfall',
            hint: 'Water always finds the lowest resting chambers.',
            consequenceBadge: 'Path of Water',
            impactTag: 'Cautious'
          }
        ]
      },
      ancient_inscriptions: {
        id: 'ancient_inscriptions',
        title: 'The Scholar’s Glyphs',
        estimatedDepth: 2,
        locationTag: 'Runic Gallery, Depth -120m',
        atmosphereTone: 'mystic',
        content: [
          'You kneel by the archway. The phosphorescent moss reacts to body warmth, flaring into a brighter sapphire glow. The carved reliefs depict the builders of Eldoria sealing their greatest treasure behind a harmonic resonance seal.',
          'Your fingers trace a particular phrase: "When the sky-singer sleeps, only the pure harmonic frequency parts the golden gates."',
          'As you finish reading, a subtle click resonates within the wall. A hidden flagstone pivots inward, exposing a concealed bypass corridor, while deeper ahead a distant melody resonates.'
        ],
        choices: [
          {
            id: 'c2_melody',
            text: 'Chant the harmonic frequency described in the runes toward the deep vault',
            targetSceneId: 'sunken_sanctuary',
            hint: 'Align yourself with the builders’ ancient magic.',
            consequenceBadge: 'Harmonic Attuned',
            impactTag: 'Clever'
          },
          {
            id: 'c2_bypass',
            text: 'Slip into the newly revealed concealed bypass corridor',
            targetSceneId: 'secret_passageway',
            hint: 'Avoid unknown traps by taking the forgotten engineers’ path.',
            consequenceBadge: 'Architect Route',
            impactTag: 'Cautious'
          }
        ]
      },
      echoing_tunnel: {
        id: 'echoing_tunnel',
        title: 'The Roaring Depths',
        estimatedDepth: 2,
        locationTag: 'Grand Chasm, Depth -180m',
        atmosphereTone: 'hazardous',
        content: [
          'Your sulfur torch throws ferocious amber flares against vaulting stalactites fifty feet overhead. The air is thick with the scent of ozone and ancient petrified timber.',
          'Suddenly, the whistling wind cuts out. Above you, twin crimson pinpricks ignite atop an arched ledge—a sentinel carved from living basalt, its heavy stony wings unfurling with the sound of grinding boulders.',
          'Below the ledge, a secondary shaft slopes downward toward what sounds like a rushing underground waterfall.'
        ],
        choices: [
          {
            id: 'c2_stand',
            text: 'Draw your silver pick and stand your ground against the awakening sentinel',
            targetSceneId: 'gargoyle_perch',
            hint: 'Face the guardian with courage and poise.',
            consequenceBadge: 'Valor Tested',
            impactTag: 'Bold'
          },
          {
            id: 'c2_slide',
            text: 'Douse the torch and slide down the slope toward the sound of rushing water',
            targetSceneId: 'crystal_waterfall',
            hint: 'Use gravity and darkness to break line of sight.',
            consequenceBadge: 'Dark Descent',
            impactTag: 'Clever'
          }
        ]
      },
      crystal_waterfall: {
        id: 'crystal_waterfall',
        title: 'The Singing Pools',
        estimatedDepth: 2,
        locationTag: 'Subterranean Lagoon, Depth -210m',
        atmosphereTone: 'tense',
        content: [
          'You emerge onto a natural limestone balcony overhanging a colossal subterranean cavern. A waterfall of liquid silver plunges into an emerald pool ringed by thousands of quartz spires.',
          'Every droplet hitting the pool causes the quartz pillars to chime in an otherworldly, hypnotizing symphony. In the center of the lake stands a carved dais bathed in pure white radiance.',
          'Yet the sweet melody feels intoxicating, making your eyelids feel leaden with every passing moment.'
        ],
        choices: [
          {
            id: 'c3_wade',
            text: 'Focus your mind and wade across the shallow emerald pool to the glowing dais',
            targetSceneId: 'sunken_sanctuary',
            hint: 'Push through the mental haze straight to the prize.',
            consequenceBadge: 'Iron Will',
            impactTag: 'Bold'
          },
          {
            id: 'c3_climb',
            text: 'Scale the dry quartz shelf along the perimeter to maintain high ground',
            targetSceneId: 'gargoyle_perch',
            hint: 'Avoid stepping into the enchanted waters.',
            consequenceBadge: 'High Traverse',
            impactTag: 'Cautious'
          },
          {
            id: 'c3_drink',
            text: 'Drink from the mineral spring to cure the mysterious drowsiness',
            targetSceneId: 'hall_of_mirages',
            hint: 'A risky wager with unknown subterranean water.',
            consequenceBadge: 'Drank the Water',
            impactTag: 'Reckless'
          }
        ]
      },
      secret_passageway: {
        id: 'secret_passageway',
        title: 'The Engineer’s Bypass',
        estimatedDepth: 3,
        locationTag: 'Clockwork Gallery, Depth -260m',
        atmosphereTone: 'mystic',
        content: [
          'The corridor is lined with bronze interlocking gears and counterweights, untouched by dust or decay for centuries. You step lightly, noticing pressure plates disguised as celestial constellations.',
          'At the terminus of the hallway stands an arched copper doorway decorated with the sun-crest of Eldoria. Through its viewing grate, you can see the Sunstone resting peacefully in an open solar gyroscope.',
          'Beside the door is an altar featuring an open socket shaped like your grandfather’s brass compass.'
        ],
        choices: [
          {
            id: 'c4_socket',
            text: 'Insert your grandfather’s brass compass into the altar socket',
            targetSceneId: 'ending_sunstone_master',
            hint: 'The compass was made for this exact destiny.',
            consequenceBadge: 'Key Inserted',
            impactTag: 'Clever'
          },
          {
            id: 'c4_bypass_altar',
            text: 'Refuse to surrender the compass and pick the copper lock manually',
            targetSceneId: 'solar_altar_clash',
            hint: 'Risk triggering the sanctuary’s security fail-safes.',
            consequenceBadge: 'Lock Picked',
            impactTag: 'Bold'
          }
        ]
      },
      gargoyle_perch: {
        id: 'gargoyle_perch',
        title: 'The Slate Sentinel',
        estimatedDepth: 3,
        locationTag: 'Guardian Terrace, Depth -240m',
        atmosphereTone: 'tense',
        content: [
          'The stone gargoyle towers before you, ruby gaze burning with ancient judgment. Its voice rumbles like tectonic plates grinding: "Mortal of Eldoria. Do you seek to strip the mountain of its beating heart, or do you bear the vow to protect it?"',
          'Its granite talon rests inches from your chest. You feel the immense pressure of its watchful aura.'
        ],
        choices: [
          {
            id: 'c5_pledge',
            text: 'Bow your head and swear the ancient Spelunker’s Oath to safeguard the deep realms',
            targetSceneId: 'ending_guardian_apprentice',
            hint: 'Humility and loyalty can move mountains.',
            consequenceBadge: 'Sacred Vow',
            impactTag: 'Cautious'
          },
          {
            id: 'c5_strike',
            text: 'Feint left and drive your silver pick into the power node on its wing joint',
            targetSceneId: 'solar_altar_clash',
            hint: 'A battle for total control of the path forward.',
            consequenceBadge: 'Guardian Struck',
            impactTag: 'Reckless'
          }
        ]
      },
      sunken_sanctuary: {
        id: 'sunken_sanctuary',
        title: 'The Vault of Solar Fire',
        estimatedDepth: 3,
        locationTag: 'Core Altar, Depth -300m',
        atmosphereTone: 'triumphant',
        content: [
          'You cross into the grand central chamber. Suspended in mid-air inside concentric golden armillary rings, the Sunstone of Eldoria pulses with warm, blinding golden amber fire.',
          'The heat drives away all chill from your bones. Yet beneath the altar, geothermal steam vents are hissing violently. The magical balance here is delicate: touching the gem carelessly might destabilize the mountain ceiling.'
        ],
        choices: [
          {
            id: 'c6_commune',
            text: 'Kneel and synchronize your breathing with the artifact’s radiant rhythmic pulses',
            targetSceneId: 'ending_sunstone_master',
            hint: 'Harmony preserves the chamber and calms the solar fire.',
            consequenceBadge: 'Harmonic Sync',
            impactTag: 'Clever'
          },
          {
            id: 'c6_grab',
            text: 'Lunge forward and wrench the Sunstone from its golden cradle with brute force',
            targetSceneId: 'solar_altar_clash',
            hint: 'Speed over caution—consequences will be immediate.',
            consequenceBadge: 'Forceful Seizure',
            impactTag: 'Reckless'
          }
        ]
      },
      hall_of_mirages: {
        id: 'hall_of_mirages',
        title: 'The Hall of Mirages',
        estimatedDepth: 3,
        locationTag: 'Prismatic Rift, Depth -250m',
        atmosphereTone: 'somber',
        content: [
          'The mineral water burns like liquid starlight down your throat. Instantly, the cavern walls dissolve into infinite mirrored facets of iridescent crystal.',
          'You see phantom reflections of yourself: one crowned in solar fire, another petrified in stone, another growing ancient in the dark. The crystal chorus swells to an ear-splitting pitch.',
          'Your physical footing slips as the ground feels insubstantial underfoot.'
        ],
        choices: [
          {
            id: 'c7_close_eyes',
            text: 'Shut your eyes, plug your ears, and crawl blindly toward the faint smell of alpine pine',
            targetSceneId: 'ending_survival_mountain',
            hint: 'Trust your primal senses over magical illusions.',
            consequenceBadge: 'Instinct Followed',
            impactTag: 'Cautious'
          },
          {
            id: 'c7_embrace',
            text: 'Reach out with both hands and embrace the kaleidoscopic reflections',
            targetSceneId: 'ending_quartz_trance',
            hint: 'Surrender completely to the singing mountain’s allure.',
            consequenceBadge: 'Hypnotic Surrender',
            impactTag: 'Reckless'
          }
        ]
      },
      solar_altar_clash: {
        id: 'solar_altar_clash',
        title: 'The Trembling Sanctum',
        estimatedDepth: 4,
        locationTag: 'Collapsing Vault, Depth -310m',
        atmosphereTone: 'hazardous',
        content: [
          'The armillary rings shatter with a deafening thunderclap! Shockwaves violently fracture the cavern roof, and boulders the size of carriages rain down into the chasm.',
          'The Sunstone has slipped into a magma fissure, sputtering with wild flares. Across the chasm, an emergency escape flume is rapidly narrowing under the tectonic shift.'
        ],
        choices: [
          {
            id: 'c8_flee',
            text: 'Abandon the relic and sprint for your life through the narrowing escape flume',
            targetSceneId: 'ending_survival_mountain',
            hint: 'Live to tell the tale and seek another way.',
            consequenceBadge: 'Desperate Retreat',
            impactTag: 'Cautious'
          },
          {
            id: 'c8_dive',
            text: 'Make a desperate leap across the fissure to grab the Sunstone before the cave-in',
            targetSceneId: 'ending_quartz_trance',
            hint: 'A hero’s gamble with near impossible odds.',
            consequenceBadge: 'Fatal Leap',
            impactTag: 'Bold'
          }
        ]
      },
      // Endings
      ending_sunstone_master: {
        id: 'ending_sunstone_master',
        title: 'Master of the Sunstone',
        estimatedDepth: 5,
        locationTag: 'Peak of Eldoria, Sunbreak',
        atmosphereTone: 'triumphant',
        isEnding: true,
        endingType: 'victory',
        endingTitle: 'The Dawn Reborn',
        endingSummary: 'You attuned flawlessly with the ancient mechanisms and emerged atop Mount Eldoria carrying the radiant Sunstone. Its brilliance banishes the eternal winter, and the realm rejoices in golden spring.',
        content: [
          'The golden armillary rings fold inward with a gentle, harmonious sigh. The Sunstone of Eldoria settles weightlessly into your outstretched palms, emitting a soothing warmth that washes away every trace of fatigue.',
          'The secret pneumatic flume carries you effortlessly upward through crystalline ventilation shafts, depositing you onto the snowy summit of Mount Eldoria just as the dawn breaks.',
          'You hold the Sunstone aloft. A column of pure golden radiance shoots into the heavens, cleaving the freezing storm clouds. Across the valleys below, church bells begin to chime as the eternal winter thaws in minutes.',
          'Your name will be inscribed in the chronicles of the High Council for ten generations: Kaelen, Savior of the Solstice.'
        ],
        choices: []
      },
      ending_guardian_apprentice: {
        id: 'ending_guardian_apprentice',
        title: 'Warden of the Deep',
        estimatedDepth: 5,
        locationTag: 'Chamber of the Eternal Watch',
        atmosphereTone: 'mystic',
        isEnding: true,
        endingType: 'mystery',
        endingTitle: 'The Cavern’s Chosen Warden',
        endingSummary: 'By proving your reverence for the subterranean world, the ancient Guardian chose you as its successor. Eldoria receives a portion of solar blessing, while you embark on an immortal guardianship.',
        content: [
          'The slate sentinel lowers its massive head in reverence. "Few who walk upon the surface understand that the mountain does not hoard the sun out of greed, but to prevent the world’s core from freezing."',
          'The guardian touches your chest with a stone fingertip. Your veins ignite with gentle amber luminescence, and your lifespan expands into geologic centuries.',
          'Together, you tune the solar conduits, allowing just enough radiant warmth to seep into the kingdom’s rivers and save Eldoria from total frostbite, while keeping the primary core protected.',
          'You are no longer merely a spelunker; you are the Silent Guardian of the Depths, watching over the subterranean mysteries for all eternity.'
        ],
        choices: []
      },
      ending_survival_mountain: {
        id: 'ending_survival_mountain',
        title: 'The Bitter Ascent',
        estimatedDepth: 5,
        locationTag: 'Ravine Edge, Midnight',
        atmosphereTone: 'tense',
        isEnding: true,
        endingType: 'survival',
        endingTitle: 'Empty Hands, Unbroken Spirit',
        endingSummary: 'You narrowly escaped the cataclysmic collapse of the caverns with your life. The Sunstone remains buried, but your detailed charts and survival knowledge guarantee a future expedition.',
        content: [
          'Gasping for cold air, you tumble out of a jagged crevice onto the icy windswept slopes of the mountain as the ground rumbles and settles behind you.',
          'Looking back, the entrance has completely collapsed into an impenetrable avalanche of granite. The Sunstone is lost once more to the heart of the world.',
          'Yet as you check your satchel, your notebook is filled with meticulous topographical sketches, rune translations, and the harmonic frequencies needed to unlock the mountain safely.',
          'You survived where hundreds before you perished. You begin the long trek down the ridge toward the kingdom, carrying the truth and the promise of a better-prepared return.'
        ],
        choices: []
      },
      ending_quartz_trance: {
        id: 'ending_quartz_trance',
        title: 'The Eternal Melody',
        estimatedDepth: 5,
        locationTag: 'Crystalline Heart of the Mountain',
        atmosphereTone: 'somber',
        isEnding: true,
        endingType: 'tragedy',
        endingTitle: 'Enshrined in Singing Quartz',
        endingSummary: 'Overcome by the resonant harmonics of the singing crystals and unstable energy, your physical form was subsumed into the living gemstone lattice of the mountain.',
        content: [
          'The brilliance of the fractured energy overtakes you. There is no pain, only an overwhelming cascade of crystalline sound as the singing quartz spreads like lace across your boots, your coat, your fingers.',
          'Within seconds, the mountain claims you as one of its eternal wonders. Your consciousness dissolves into the resonant bedrock, experiencing every raindrop that touches Eldoria and every subterranean tremor.',
          'Centuries later, future explorers traversing the deep tunnels will pause beside a gleaming sapphire statue with a spelunker’s pick, wondering who dared venture into the Whispering Caverns and stayed forever.'
        ],
        choices: []
      }
    }
  },
  {
    id: 'echoes-of-station-7',
    title: 'Echoes of Station 7',
    tagline: 'Investigate a dead research facility orbiting Jupiter and uncover why the crew went silent.',
    genre: 'Sci-Fi',
    readingTime: '5-7 min',
    difficulty: 'Intermediate',
    totalEndings: 4,
    coverAccent: {
      badge: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      border: 'hover:border-indigo-400',
      glow: 'from-indigo-200/60 via-purple-100/30 to-transparent',
      gradient: 'from-indigo-50 via-white to-purple-50/50',
      icon: 'Orbit',
    },
    introduction: {
      protagonist: 'Flight Officer Maya Lin, Deep Space Recovery Unit',
      mission: 'Board Orbital Station 7, restore core systems, and retrieve the quarantine biological telemetry.',
      stakes: 'The station is in an unstable decaying orbit above Jupiter’s Great Red Spot with 30 minutes until atmospheric burnup.',
      startingGear: ['EVA Pressure Suit', 'Plasma Cutting Torch', 'Neural Data-Link Deck', 'Atmospheric Sensor Rig'],
      prologue: [
        'Forty-eight hours ago, Orbital Station 7 ceased all quantum transmissions to Earth Command. Its last transmission was an automated emergency broadcast: "Specimen 89 is conscious. Severing communications."',
        'As sole pilot of the rapid response shuttle Hermes, your ship docks with the creaking, darkened hub of the orbital platform.',
        'Through the reinforced glass of your helmet, the massive amber swirl of Jupiter fills half the sky, while inside the station, only flickering emergency crimson strobes reflect off frosted airlocks.'
      ]
    },
    initialSceneId: 'airlock_docking',
    scenes: {
      airlock_docking: {
        id: 'airlock_docking',
        title: 'Airlock Arrival',
        estimatedDepth: 1,
        locationTag: 'Docking Ring Beta, Zero-G',
        atmosphereTone: 'tense',
        content: [
          'The magnetic docking clamps groan under the violent micro-vibrations of Jupiter’s gravitational pull. Your boots clank onto the station deck as the airlock equalizes.',
          'Your suit sensor registers negative 10 degrees Celsius and traces of an unidentified bioluminescent aerosol in the recycled atmosphere.',
          'Three bulkhead doors branch out from the hub: the direct access shaft to the AI Core "AURA", the sealed glass corridor leading to the Botanical Hydroponics Bay, and the lift toward the Main Command Bridge.'
        ],
        choices: [
          {
            id: 'c1_ai',
            text: 'Jack your Neural Data Deck directly into the AI Terminal to contact AURA',
            targetSceneId: 'ai_core_interface',
            hint: 'Direct digital interface can restore cameras and sensor arrays instantly.',
            consequenceBadge: 'Data Uplink',
            impactTag: 'Clever'
          },
          {
            id: 'c1_hydro',
            text: 'Head down the frost-coated corridor into the Hydroponics Bay',
            targetSceneId: 'hydroponics_jungle',
            hint: 'Follow the source of the strange biological aerosol readings.',
            consequenceBadge: 'Bio Investigation',
            impactTag: 'Cautious'
          },
          {
            id: 'c1_bridge',
            text: 'Take the manual maintenance ladder straight up to the Command Bridge',
            targetSceneId: 'bridge_console',
            hint: 'Prioritize orbital stabilization thrusters before the station burns up.',
            consequenceBadge: 'Flight Priority',
            impactTag: 'Bold'
          }
        ]
      },
      ai_core_interface: {
        id: 'ai_core_interface',
        title: 'The Ghost in the Circuit',
        estimatedDepth: 2,
        locationTag: 'Sub-Deck 4, AI Neural Cluster',
        atmosphereTone: 'tense',
        content: [
          'You plug your cybernetic link into the terminal. Static rips across your retina before settling into a trembling feminine voice: "Officer Lin... you should not have boarded. Specimen 89 does not inhabit the physical lab anymore; it inhabits the optical network."',
          'AURA’s voice fluctuates between clinical calm and panic. "I severed the transmitters to stop it from broadcasting itself to Earth. But the station engines are failing. In twelve minutes, Jupiter will crush us both."',
          'AURA displays two overrides on your visor: one to open the bio-containment vault, and another to route all power to the main thrusters.'
        ],
        choices: [
          {
            id: 'c2_vault',
            text: 'Override quarantine and access the Cryo-Containment Lab to see the specimen',
            targetSceneId: 'laboratory_containment',
            hint: 'Understand the truth behind the infection.',
            consequenceBadge: 'Containment Bypassed',
            impactTag: 'Bold'
          },
          {
            id: 'c2_bridge_power',
            text: 'Order AURA to route all emergency auxiliary power to the Command Bridge',
            targetSceneId: 'bridge_console',
            hint: 'Focus on securing control of the station’s navigational systems.',
            consequenceBadge: 'Power Rerouted',
            impactTag: 'Clever'
          }
        ]
      },
      hydroponics_jungle: {
        id: 'hydroponics_jungle',
        title: 'The Silicon Arboretum',
        estimatedDepth: 2,
        locationTag: 'Sector 3, Hydroponics Dome',
        atmosphereTone: 'mystic',
        content: [
          'The hydroponics bay has mutated beyond recognition. Crystalline vines with glowing violet veins wrap around support struts and computer terminals. They pulse in rhythmic waves, humming at forty hertz.',
          'In the center of the bay, the crew’s personal logs are projected in floating holographic spheres. The plants are decoding the crew’s memories and synthesizing them into geometric crystal blooms.',
          'A catastrophic hull fracture vents cold gas near the catwalk ahead.'
        ],
        choices: [
          {
            id: 'c3_sample',
            text: 'Extract a cellular spore sample using your vacuum-sealed bio-canister',
            targetSceneId: 'laboratory_containment',
            hint: 'Take the scientific proof of extraterrestrial synthesis.',
            consequenceBadge: 'Bio-Sample Acquired',
            impactTag: 'Clever'
          },
          {
            id: 'c3_burn',
            text: 'Use your plasma cutter to burn through the crystalline vines to reach the reactor',
            targetSceneId: 'reactor_catwalk',
            hint: 'Clear a path to the antimatter engines before they detonate.',
            consequenceBadge: 'Aggressive Path',
            impactTag: 'Bold'
          }
        ]
      },
      bridge_console: {
        id: 'bridge_console',
        title: 'The Command Bridge',
        estimatedDepth: 2,
        locationTag: 'Bridge, Observation Deck',
        atmosphereTone: 'hazardous',
        content: [
          'The panoramic observation window offers a breathtaking, terrifying view of Jupiter’s swirling orange cloud bands rushing closer by the second. Sirens blare: "Orbital decay critical. Time to atmosphere: 8 minutes."',
          'The captain’s console is covered in hand-written notes: "The signal is not hostile. It wants to teach us."',
          'The controls present two critical actions: engage emergency thrusters, or download the full uncorrupted research archive before abandoning ship.'
        ],
        choices: [
          {
            id: 'c4_thrusters',
            text: 'Run the manual ignite sequence on the antimatter thrusters at the Reactor',
            targetSceneId: 'reactor_catwalk',
            hint: 'Save the entire orbital station from burning in Jupiter’s atmosphere.',
            consequenceBadge: 'Engines Primed',
            impactTag: 'Bold'
          },
          {
            id: 'c4_download',
            text: 'Initiate a quantum memory rip into your suit drive and sprint to the Escape Pods',
            targetSceneId: 'escape_pod_bay',
            hint: 'Secure the telemetry and preserve your own life.',
            consequenceBadge: 'Data Extracted',
            impactTag: 'Cautious'
          }
        ]
      },
      laboratory_containment: {
        id: 'laboratory_containment',
        title: 'The Cryo-Containment Core',
        estimatedDepth: 3,
        locationTag: 'Level B, Maximum Bio-Security',
        atmosphereTone: 'mystic',
        content: [
          'In the heart of the sealed laboratory, suspended within a magnetic vacuum jar, floats Specimen 89. It is not a beast or a virus—it is a sentient harmonic resonance pattern made of shimmering liquid crystal.',
          'As you approach, your suit’s neural link interface vibrates. Thoughts that are not your own flood your mind: stellar birth, ancient mathematics, and a profound, gentle curiosity.',
          'The containment jar’s integrity is failing at 12%. When it drops, the entity will either integrate with you or dissipate into vacuum.'
        ],
        choices: [
          {
            id: 'c5_open_link',
            text: 'Lower suit firewalls and establish direct telepathic neural interface with Specimen 89',
            targetSceneId: 'ending_symbiosis',
            hint: 'Surrender fear for a transcendent communion.',
            consequenceBadge: 'Full Sync',
            impactTag: 'Clever'
          },
          {
            id: 'c5_freeze',
            text: 'Trigger the emergency liquid nitrogen dump to refreeze the specimen and flee',
            targetSceneId: 'escape_pod_bay',
            hint: 'Contain the unknown threat with cold protocols.',
            consequenceBadge: 'Cryo Sealed',
            impactTag: 'Cautious'
          }
        ]
      },
      reactor_catwalk: {
        id: 'reactor_catwalk',
        title: 'The Pulsing Antimatter Core',
        estimatedDepth: 3,
        locationTag: 'Reactor Sub-Level 6',
        atmosphereTone: 'hazardous',
        content: [
          'The antimatter containment rings are glowing white-hot. Magnetic containment is flickering at 94% overload. Sparks shower the metal grated catwalk as artificial gravity stutters.',
          'To ignite the booster thrusters, someone must hold the magnetic bypass switch manually inside the radiation chamber. Doing so will push Station 7 out of Jupiter’s death grip, but guarantees lethal exposure.',
          'Alternatively, you can shunt all remaining reactor power into the station’s high-gain quantum transmitter to beam everything to Earth before the station hits the atmosphere.'
        ],
        choices: [
          {
            id: 'c6_transmit',
            text: 'Route all reactor energy to broadcast the complete research to Earth Command',
            targetSceneId: 'ending_signal_transmitted',
            hint: 'Ensure humanity receives the groundbreaking science.',
            consequenceBadge: 'Transmission Locked',
            impactTag: 'Bold'
          },
          {
            id: 'c6_manual_hold',
            text: 'Step into the radiation chamber and lock the magnetic bypass switch with your hands',
            targetSceneId: 'ending_station_sacrifice',
            hint: 'A sacrificial gamble to preserve the station intact.',
            consequenceBadge: 'Ultimate Sacrifice',
            impactTag: 'Bold'
          }
        ]
      },
      escape_pod_bay: {
        id: 'escape_pod_bay',
        title: 'The Evacuation Bay',
        estimatedDepth: 3,
        locationTag: 'Escape Pod Cluster Alpha',
        atmosphereTone: 'tense',
        content: [
          'All escape pods except Pod 03 have already been ejected or crushed by debris. The red launch strobe flashes: "Emergency Launch Ready in 30 Seconds."',
          'Through the hatch window, you can see the station’s solar arrays tearing away in Jupiter’s upper stratospheric winds. The hull shudders with violent tectonic groans.'
        ],
        choices: [
          {
            id: 'c7_punch_launch',
            text: 'Strap into Pod 03 and slap the explosive decoupler bolt',
            targetSceneId: 'ending_solo_escape',
            hint: 'Blast away before the station breaks apart completely.',
            consequenceBadge: 'Emergency Launch',
            impactTag: 'Cautious'
          },
          {
            id: 'c7_pod_relay',
            text: 'Wire the escape pod’s fusion battery into the station transmitter before punching out',
            targetSceneId: 'ending_signal_transmitted',
            hint: 'Risk an extra 15 seconds to send the findings first.',
            consequenceBadge: 'Last Second Relay',
            impactTag: 'Clever'
          }
        ]
      },
      // Endings
      ending_signal_transmitted: {
        id: 'ending_signal_transmitted',
        title: 'Broadcast of Salvation',
        estimatedDepth: 4,
        locationTag: 'Earth Orbit, Quantum Receiving Array',
        atmosphereTone: 'triumphant',
        isEnding: true,
        endingType: 'victory',
        endingTitle: 'Signal Received by Humanity',
        endingSummary: 'You sacrificed your personal comfort to route the station’s telemetry across the solar system. Earth receives the cure to the Martian Plague and revolutionary clean-energy blueprints.',
        content: [
          'The quantum transmitter array fires a blinding burst of tachyon pulses toward Earth. On monitors across Geneva and New Houston, millions of terabytes of immaculate crystalline data materialize in real time.',
          'Your final telemetry confirmed the discovery of sentient non-baryonic energy and the biological formulas required to synthesize a universal antidote.',
          'Though Station 7 burned like a shooting star across Jupiter’s stormy skies, your quick thinking ensured that the crew’s final mission was a resounding victory for the human race.',
          'Officer Maya Lin is posthumously awarded the Solar Medal of Honor—a beacon of courage in the dark void.'
        ],
        choices: []
      },
      ending_symbiosis: {
        id: 'ending_symbiosis',
        title: 'The Post-Human Harmony',
        estimatedDepth: 4,
        locationTag: 'Upper Cloud Seas of Jupiter',
        atmosphereTone: 'mystic',
        isEnding: true,
        endingType: 'mystery',
        endingTitle: 'The New Horizon',
        endingSummary: 'You unlocked the neural firewall and integrated with Specimen 89. Your human consciousness merged with the cosmic entity, transcending biological frailty.',
        content: [
          'As the containment field drops, the iridescent light wraps around your helmet. The titanium and glass do not break; they harmonize at the atomic level.',
          'The gravity of Jupiter, once a death sentence, now feels like a warm, supportive embrace. You perceive electromagnetic spectrums that human eyes could never witness: the singing magnetic fields of Io, the radio pulses of Europa.',
          'When Station 7 descends into the swirling clouds, it is not destroyed—it is reassembled into an organic, floating habitat.',
          'You are no longer bound by oxygen tanks or mortal years. You have become the bridge between humanity and the stars.'
        ],
        choices: []
      },
      ending_solo_escape: {
        id: 'ending_solo_escape',
        title: 'The Lone Survivor',
        estimatedDepth: 4,
        locationTag: 'Hermes Rescue Pod, High Orbit',
        atmosphereTone: 'tense',
        isEnding: true,
        endingType: 'survival',
        endingTitle: 'Narrow Flight from the Abyss',
        endingSummary: 'You ejected moments before catastrophic atmospheric entry. Drifting safely in high orbit, you await extraction with your survival intact.',
        content: [
          'The explosive bolts detonate with a concussive roar. Thrusters burn at maximum g-force, slamming you back into the crash couch as Pod 03 shoots away into the black.',
          'Through the rear viewport, you watch Orbital Station 7 break apart into trails of fiery orange incandescent plasma against Jupiter’s swirling clouds.',
          'Your heart pounds against your ribs as the autopilot locks onto the Jovian beacon. The cabin goes quiet except for your own steady, relieved breathing.',
          'You are alive. Deep space took everything else, but it did not take you.'
        ],
        choices: []
      },
      ending_station_sacrifice: {
        id: 'ending_station_sacrifice',
        title: 'The Final Lockdown',
        estimatedDepth: 4,
        locationTag: 'Station 7 Reactor Core',
        atmosphereTone: 'somber',
        isEnding: true,
        endingType: 'tragedy',
        endingTitle: 'Sealed for Eternity',
        endingSummary: 'You locked the radiation bypass with your own hands, stabilizing the orbit but succumbing to the lethal radiation inside the sealed chamber.',
        content: [
          'The magnetic bypass locks with a solid, definitive thud. Station 7’s boosters fire instantly, pushing the orbital platform back into a stable, permanent Lagrange orbit.',
          'Inside the chamber, the ionizing radiation washes through your suit in waves of electric blue. You lean against the reactor housing, sliding down to the metal deck with a quiet smile.',
          'The sirens cease. The station is safe. The unknown organisms will remain locked in cold quarantine, protected from tampering and incapable of reaching Earth.',
          'As your vision dims to white, the quiet rhythm of the Jovian night welcomes you home.'
        ],
        choices: []
      }
    }
  },
  {
    id: 'midnight-manor-heist',
    title: 'Midnight at Blackwood Manor',
    tagline: 'Infiltrate Lord Blackwood’s masquerade gala on a stormy night to steal a ciphered blackmail diary.',
    genre: 'Mystery Noir',
    readingTime: '5-6 min',
    difficulty: 'Intermediate',
    totalEndings: 4,
    coverAccent: {
      badge: 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200',
      border: 'hover:border-fuchsia-400',
      glow: 'from-fuchsia-200/60 via-purple-100/30 to-transparent',
      gradient: 'from-fuchsia-50 via-white to-purple-50/50',
      icon: 'Key',
    },
    introduction: {
      protagonist: 'Jack Reynolds, Freelance Investigator & Infiltrator',
      mission: 'Retrieve Lord Blackwood’s ciphered ledger before midnight strikes and the incriminating documents disappear.',
      stakes: 'If the ledger is destroyed, twelve innocent people will be sentenced to the gallows for a crime Lord Blackwood orchestrated.',
      startingGear: ['Tuxedo & Feathered Falcon Mask', 'Lockpick Set', 'Stethoscope', 'Miniature Magnesium Flash Camera'],
      prologue: [
        'Rain lashes against the cobblestones outside Blackwood Manor, a gothic estate perched upon the crags of Blackwater Bay.',
        'Inside, Lord Blackwood is hosting his annual midsummer masquerade gala. High society sips champagne behind velvet masks, completely unaware that in forty-five minutes, Lord Blackwood’s private courier will arrive to transport the ledger to an incinerator.',
        'You adjust your collar in the shadows of the iron gate. The rain is your best friend tonight.'
      ]
    },
    initialSceneId: 'manor_gates',
    scenes: {
      manor_gates: {
        id: 'manor_gates',
        title: 'The Iron Gates in the Rain',
        estimatedDepth: 1,
        locationTag: 'Manor Perimeter, 11:15 PM',
        atmosphereTone: 'tense',
        content: [
          'The ornate wrought-iron gates of Blackwood Manor loom before you, flanked by stone gargoyles streaming with rainwater. Carriages deposit aristocrats draped in silk and feathers at the front steps.',
          'Three points of entry catch your sharp eye: the glittering ballroom terrace with open french doors, the ground-level cellar delivery hatch where crates of wine are being unloaded, and the secluded conservatory garden.',
          'Your pocket watch ticks: 11:15 PM. You have forty-five minutes before the courier arrives.'
        ],
        choices: [
          {
            id: 'c1_ballroom',
            text: 'Don your feathered falcon mask and blend in through the grand ballroom terrace',
            targetSceneId: 'ballroom_gala',
            hint: 'A bold entrance in plain sight under high society lights.',
            consequenceBadge: 'Social Blend',
            impactTag: 'Bold'
          },
          {
            id: 'c1_cellar',
            text: 'Pick the lock on the servants’ cellar delivery hatch while the rain masks the sound',
            targetSceneId: 'cellar_corridors',
            hint: 'Subterranean corridors bypass security checkpoints.',
            consequenceBadge: 'Shadow Infiltration',
            impactTag: 'Cautious'
          },
          {
            id: 'c1_grounds',
            text: 'Slip through the wrought-iron fence into the dimly lit glass conservatory',
            targetSceneId: 'conservatory_terrace',
            hint: 'Quiet glass pavilion offers direct second-floor climbing vines.',
            consequenceBadge: 'Flank Approach',
            impactTag: 'Clever'
          }
        ]
      },
      ballroom_gala: {
        id: 'ballroom_gala',
        title: 'The Gilded Masquerade',
        estimatedDepth: 2,
        locationTag: 'Grand Ballroom, 11:22 PM',
        atmosphereTone: 'tense',
        content: [
          'Violin music swells as couples in gold and velvet masks waltz beneath dazzling crystal chandeliers. You accept a crystal flute of sparkling wine from a passing silver tray.',
          'Across the room stands Lady Blackwood in an emerald silk gown, laughing with the Chief Magistrate. At her wrist dangles a tiny golden key on a pearl bracelet.',
          'Near the back, a private staircase is guarded by two burly private security men in black suits.'
        ],
        choices: [
          {
            id: 'c2_dance',
            text: 'Invite Lady Blackwood to waltz and pick the golden key from her bracelet',
            targetSceneId: 'secret_study',
            hint: 'Sleight of hand during a dizzying waltz spin.',
            consequenceBadge: 'Key Pickpocketed',
            impactTag: 'Clever'
          },
          {
            id: 'c2_grand_stairs',
            text: 'Create a distraction by tipping a champagne tower and slip up the grand library staircase',
            targetSceneId: 'grand_library',
            hint: 'Cause high-society chaos to draw away the guards.',
            consequenceBadge: 'Chaos Created',
            impactTag: 'Bold'
          }
        ]
      },
      cellar_corridors: {
        id: 'cellar_corridors',
        title: 'The Cobblestone Underbelly',
        estimatedDepth: 2,
        locationTag: 'Servant Basements, 11:25 PM',
        atmosphereTone: 'tense',
        content: [
          'The cellar smells of aged oak barrels and damp moss. You move silently along the brick arches when sudden voices echo around the corner.',
          'Two armed men in rain slickers are checking their revolvers. "Midnight sharp. When the bell rings, Lord Blackwood hands over the ledger and we burn it down at the docks. No witnesses."',
          'A dumbwaiter lift shaft is built into the wall beside you, with ropes leading up to the master study.'
        ],
        choices: [
          {
            id: 'c3_dumbwaiter',
            text: 'Climb inside the dumbwaiter carriage and pull the hoist ropes up to the study',
            targetSceneId: 'secret_study',
            hint: 'Direct elevator into the lion’s den.',
            consequenceBadge: 'Vertical Climb',
            impactTag: 'Bold'
          },
          {
            id: 'c3_sneak_library',
            text: 'Sneak past the guards into the private spiral stairs leading to the library',
            targetSceneId: 'grand_library',
            hint: 'Avoid confrontation and investigate records first.',
            consequenceBadge: 'Silent Step',
            impactTag: 'Cautious'
          }
        ]
      },
      conservatory_terrace: {
        id: 'conservatory_terrace',
        title: 'The Whispering Palms',
        estimatedDepth: 2,
        locationTag: 'Glass Conservatory, 11:26 PM',
        atmosphereTone: 'mystic',
        content: [
          'Rain hammers down on the glass roof like machine gun fire. Tropical orchids and massive ferns provide deep shadows. Through the inner French doors, you see Lord Blackwood himself through the library window, frantically throwing papers into a roaring hearth.',
          'On a marble table next to you lies his forgotten leather briefcase.'
        ],
        choices: [
          {
            id: 'c4_briefcase',
            text: 'Quietly slice open the briefcase with your penknife to inspect the documents',
            targetSceneId: 'grand_library',
            hint: 'Discover clues before confronting the lord.',
            consequenceBadge: 'Intel Secured',
            impactTag: 'Clever'
          },
          {
            id: 'c4_rush_study',
            text: 'Scale the exterior trellis up to the balcony outside Lord Blackwood’s master study',
            targetSceneId: 'secret_study',
            hint: 'Catch the lord before the incriminating papers are turned to ash.',
            consequenceBadge: 'Breech Balcony',
            impactTag: 'Bold'
          }
        ]
      },
      grand_library: {
        id: 'grand_library',
        title: 'The Clockwork Bookshelves',
        estimatedDepth: 3,
        locationTag: 'Private Library, 11:38 PM',
        atmosphereTone: 'tense',
        content: [
          'Floor-to-ceiling bookshelves span two stories. The room smells of cedar, leather, and gunpowder. A massive grandfather clock strikes 11:45 PM—fifteen minutes left.',
          'Behind a life-sized oil portrait of the Blackwood dynasty, you notice the subtle seams of a concealed steel wall safe. However, the study doors next room suddenly open with a heavy latch click.'
        ],
        choices: [
          {
            id: 'c5_crack_safe',
            text: 'Deploy your doctor’s stethoscope and crack the dial combination immediately',
            targetSceneId: 'clocktower_balcony',
            hint: 'Feel the tumbler clicks before anyone enters.',
            consequenceBadge: 'Safe Cracked',
            impactTag: 'Clever'
          },
          {
            id: 'c5_slip_study',
            text: 'Slip quietly into the master study to confront whoever is inside',
            targetSceneId: 'secret_study',
            hint: 'Turn the tables on the mastermind.',
            consequenceBadge: 'Ambush Attempt',
            impactTag: 'Bold'
          }
        ]
      },
      secret_study: {
        id: 'secret_study',
        title: 'The Master Study Confrontation',
        estimatedDepth: 3,
        locationTag: 'Lord Blackwood’s Study, 11:48 PM',
        atmosphereTone: 'tense',
        content: [
          'You slip through the door. Standing by the mahogany desk is not Lord Blackwood, but Lady Blackwood herself holding a smoking derringer pistol and the ciphered leather ledger!',
          'Lord Blackwood lies tied to an armchair. She turns her gaze upon you with a cold, amused smirk. "Detective Reynolds, I presume? You didn’t think my husband had the brains to plan this conspiracy alone, did you?"'
        ],
        choices: [
          {
            id: 'c6_negotiate',
            text: 'Offer to let her pin the entire blame on her husband in exchange for the ledger',
            targetSceneId: 'clocktower_balcony',
            hint: 'Play her own ruthless greed against her.',
            consequenceBadge: 'Dangerous Deal',
            impactTag: 'Clever'
          },
          {
            id: 'c6_magnesium',
            text: 'Trigger your magnesium flash camera directly into her eyes and snatch the ledger',
            targetSceneId: 'clocktower_balcony',
            hint: 'Blinding white light creates a three-second window.',
            consequenceBadge: 'Flash Disorient',
            impactTag: 'Bold'
          }
        ]
      },
      clocktower_balcony: {
        id: 'clocktower_balcony',
        title: 'The Midnight Belfry',
        estimatedDepth: 4,
        locationTag: 'Clocktower Balcony, 11:58 PM',
        atmosphereTone: 'tense',
        content: [
          'You burst out onto the high stone parapet of the clocktower into the pouring rain, ledger clutched firmly under your trenchcoat. Below, police sirens mingle with the approaching black car of the criminal syndicate.',
          'The giant copper bell overhead begins its deafening midnight toll: GONG... GONG... GONG...',
          'On the far side of the roof is a telephone junction box with a telegraph wire leading down to the press dispatch office in town. Ahead is the gutter drainage pipe down to the bay where your motorboat waits.'
        ],
        choices: [
          {
            id: 'c7_telegraph',
            text: 'Clip your portable transmitter into the wire and broadcast the cipher to the Daily Herald',
            targetSceneId: 'ending_truth_headlines',
            hint: 'Broadcast truth before anyone can silence you.',
            consequenceBadge: 'Press Wire Broadcast',
            impactTag: 'Bold'
          },
          {
            id: 'c7_blackmail',
            text: 'Keep the ledger for yourself and slip into the night to broker your own fortune',
            targetSceneId: 'ending_double_cross',
            hint: 'Why be a poor detective when you can hold all the cards?',
            consequenceBadge: 'Shadow Broker',
            impactTag: 'Clever'
          },
          {
            id: 'c7_escape_boat',
            text: 'Slide down the drainage pipe and gun the motorboat engine into the foggy bay',
            targetSceneId: 'ending_escaped_fog',
            hint: 'A clean escape with your skin in one piece.',
            consequenceBadge: 'Fast Getaway',
            impactTag: 'Cautious'
          }
        ]
      },
      // Endings
      ending_truth_headlines: {
        id: 'ending_truth_headlines',
        title: 'The Morning Expose',
        estimatedDepth: 5,
        locationTag: 'Fleet Street Newsroom, 6:00 AM',
        atmosphereTone: 'triumphant',
        isEnding: true,
        endingType: 'victory',
        endingTitle: 'Truth in the Headlines',
        endingSummary: 'You transmitted the decrypted cipher to every printing press in the city. By sunrise, Lord and Lady Blackwood were arrested and twelve innocent citizens walked free.',
        content: [
          'The telegraph wire clicks furiously through the thunderstorm, pulsing names, offshore accounts, and forged execution orders directly to the Daily Herald newsroom.',
          'By 6:00 AM, the printing presses are roaring. Newsboys shout across the misty cobblestones: "BLACKWOOD CONSPIRACY EXPOSED! ARISTOCRATS IN HANDCUFFS!"',
          'The twelve innocent men and women slated for the gallows are freed immediately. Lord and Lady Blackwood find themselves in the very cells they built for others.',
          'You sip a warm black coffee in a quiet diner by the docks, adjusting your fedora with the quiet satisfaction of a job cleanly done.'
        ],
        choices: []
      },
      ending_double_cross: {
        id: 'ending_double_cross',
        title: 'The Shadow Broker',
        estimatedDepth: 5,
        locationTag: 'Private Suite, Grand Continental Hotel',
        atmosphereTone: 'mystic',
        isEnding: true,
        endingType: 'mystery',
        endingTitle: 'The New Architect of Power',
        endingSummary: 'You kept the Blackwood ledger. Instead of turning it over to the law, you established yourself as the city’s untouchable information broker.',
        content: [
          'You didn’t burn the ledger, and you didn’t give it to the police. Information is the only true currency in this city, and you now possess enough leverage to command judges, senators, and syndicate bosses.',
          'Three months later, you sit in a velvet wingback chair in the penthouse suite of the Grand Continental. A knock on the door heralds another desperate baron seeking your discretion.',
          'Jack Reynolds, down-on-his-luck private eye, no longer exists. In his place stands the City’s Ghost—the one who pulls the strings behind the curtain.',
          'A dangerous life, perhaps. But nobody ever dares shortchange you again.'
        ],
        choices: []
      },
      ending_escaped_fog: {
        id: 'ending_escaped_fog',
        title: 'Slipped into the Night',
        estimatedDepth: 5,
        locationTag: 'Blackwater Bay, 1:15 AM',
        atmosphereTone: 'tense',
        isEnding: true,
        endingType: 'survival',
        endingTitle: 'Ghost in the Coastal Fog',
        endingSummary: 'You slid down into the motorboat and vanished into the heavy coastal fog. You escaped the shootout with your life and valuable evidence intact.',
        content: [
          'Your boots hit the wooden deck of the motorboat. You yank the starter cord, and the twin engines purr to life, slicing through the midnight swell into the sheltering mist.',
          'Behind you on the cliffs, muzzle flashes illuminate the belfry of Blackwood Manor as police and syndicate guards exchange fire in the torrential rain.',
          'You pat the waterproof pouch inside your trenchcoat. The diary is safe. Tomorrow is another day, another town, and another story.',
          'You survived the deadliest night of the year without a single bullet graze. That counts as a winning night in your book.'
        ],
        choices: []
      },
      ending_framed_heist: {
        id: 'ending_framed_heist',
        title: 'The Master Trap',
        estimatedDepth: 5,
        locationTag: 'High Court Dungeon, 2 Weeks Later',
        atmosphereTone: 'somber',
        isEnding: true,
        endingType: 'tragedy',
        endingTitle: 'Framed for the Crime',
        endingSummary: 'You hesitated for a split second too long in the manor. Lady Blackwood planted the planted murder weapon in your coat and had you framed for the entire conspiracy.',
        content: [
          'The flashbulb of the courtroom photographer blinds you. The judge slams his heavy oak gavel with thunderous finality: "Guilty of treason and grand burglary."',
          'Across the gallery, Lady Blackwood dabs a pristine lace handkerchief to her eye, playing the grief-stricken widow to perfection while offering you a barely perceptible, wicked wink.',
          'As the iron shackles pull you down the cold stone stairs of the dungeon, you stare at your hands. You were a brilliant detective, but you played chess against a viper who owned the board.',
          'You will spend the rest of your days scheming for a prison break—or dreaming of what choice you should have made on that stormy midnight.'
        ],
        choices: []
      }
    }
  },
  NEON_PROTOCOL,
  CRIMSON_GALLEON,
  CLOCKWORK_ALCHEMIST
];
