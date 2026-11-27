import { Story } from '../../types';

export const CRIMSON_GALLEON: Story = {
  id: 'crimson-galleon',
  title: 'Curse of the Crimson Galleon',
  tagline: 'Board a phantom seventeenth-century warship trapped in the Bermuda Maelstrom to claim the Siren’s Astrolabe and break an undying curse.',
  genre: 'Adventure',
  readingTime: '8-10 min',
  difficulty: 'Advanced',
  totalEndings: 4,
  coverAccent: {
    badge: 'bg-amber-100 text-amber-800 border-amber-200',
    border: 'hover:border-amber-400',
    glow: 'from-amber-300/40 via-purple-100/30 to-transparent',
    gradient: 'from-amber-50 via-white to-purple-50/50',
    icon: 'Ship',
  },
  introduction: {
    protagonist: 'Captain Lyra Drake, Privateer of the Siren Isles',
    mission: 'Infiltrate "The Blood Leviathan", a spectral man-of-war condemned to sail the Devil’s Triangle, and recover the celestial Siren’s Astrolabe before the blood-red moon reaches its zenith.',
    stakes: 'The spectral fog claims anyone aboard when the midnight bell tolls. Either break the curse, or take your place among the damned souls bound to the phantom helm forever.',
    startingGear: [
      'Silver Flintlock Pistol',
      'Siren’s Pearl Amulet',
      'Star Charts of the Drowned Isle',
      'Krakenbone Boarding Hook'
    ],
    prologue: [
      'The ocean here does not rise and fall with ordinary tides; it heaves like the chest of a dying sea dragon. Phosphorescent green fog rolls across black swells, smelling of brine, ancient kelp, and ozone.',
      'Out of the mist looms a monster of dark rotting oak and torn velvet sails. Three tiers of brass cannons protrude from weeping gunports, lit from within by the cold, pale fire of drowned souls. It is The Blood Leviathan, scourge of the Spanish Main, lost two hundred years ago to an unspeakable pact with the abyss.',
      'Your small longboat bumps against its barnacle-encrusted hull. The boarding rope swings in the phantom wind. If you do not claim the Siren’s Astrolabe before the crimson eclipse completes in three bells, you will never see the morning sun again.'
    ]
  },
  initialSceneId: 'galleon_quarterdeck',
  scenes: {
    galleon_quarterdeck: {
      id: 'galleon_quarterdeck',
      title: 'The Ghostly Quarterdeck',
      estimatedDepth: 1,
      locationTag: 'Main Deck, Blood Leviathan',
      atmosphereTone: 'tense',
      content: [
        'You pull yourself over the carved mahogany gunwales and drop quietly onto the deck. The ship’s timbers groan under your boots as if the vessel itself is in agony.',
        'Spectral fog clings to the deck like wet silk. Ropes and rigging sway without a breath of wind, humming like cello strings. At the ship’s stern, two carved serpentine lanterns burn with steady emerald flames on either side of the Captain’s Great Cabin.',
        'Near midships, an open iron-barred cargo hatch emits a cold, subterranean glow where water sloshes in the lower gun deck. Overhead, the skeletal shrouds rise into the dense fog toward the high crow’s nest.'
      ],
      choices: [
        {
          id: 'c1_captains_cabin',
          text: 'Force open the gilded oak doors to the Captain’s Great Cabin',
          targetSceneId: 'captains_great_cabin',
          hint: 'The captain’s quarters hold the navigation logs and greatest relics.',
          consequenceBadge: 'Captain’s Threshold',
          impactTag: 'Bold'
        },
        {
          id: 'c1_gun_deck',
          text: 'Descend through the open cargo hatch into the flooded gun deck',
          targetSceneId: 'flooded_gun_deck',
          hint: 'The gun deck may hold the munitions and the ship’s dark cursed relics.',
          consequenceBadge: 'Belly of the Ship',
          impactTag: 'Cautious'
        },
        {
          id: 'c1_crows_nest',
          text: 'Climb the frost-rimed ratlines up to the spectral crow’s nest',
          targetSceneId: 'spectral_rigging',
          hint: 'Gain a bird’s-eye perspective on the maelstrom and star alignment.',
          consequenceBadge: 'Rigging Scout',
          impactTag: 'Clever'
        }
      ]
    },

    captains_great_cabin: {
      id: 'captains_great_cabin',
      title: 'The Captain’s Quarters',
      estimatedDepth: 2,
      locationTag: 'Aft Cabin, Stern Gallery',
      atmosphereTone: 'mystic',
      content: [
        'The heavy doors swing inward without a creak. Inside, antique maps are pinned to mahogany bulkheads with rusted bone daggers. A silver decanter floats two inches above a velvet-draped table, untouched by gravity.',
        'Seated in a tall ebony chair is the translucent, armored specter of Captain Bartholomew Vane. His skeletal hand rests on a jeweled cutlass, his hollow eye sockets burning with cold indigo will-o’-the-wisps.',
        'On his desk lies a leather-bound logbook sealed with black wax, while behind him a hidden alcove reveals an astronomical chamber filled with rotating armillary spheres.'
      ],
      choices: [
        {
          id: 'c2_parley_specter',
          text: 'Present your Siren’s Pearl and invoke the ancient Privateer’s Parley',
          targetSceneId: 'astral_chart_chamber',
          hint: 'Old corsairs honor maritime parley even beyond the grave.',
          consequenceBadge: 'Honored Parley',
          impactTag: 'Clever'
        },
        {
          id: 'c2_draw_flintlock',
          text: 'Fire your silver bullet at the cursed medallion dangling over his chest',
          targetSceneId: 'cursed_relic_vault',
          hint: 'Strike before the ghost captain can draw his spectral cutlass.',
          consequenceBadge: 'Silver Strike',
          impactTag: 'Bold'
        }
      ]
    },

    flooded_gun_deck: {
      id: 'flooded_gun_deck',
      title: 'The Drowned Battery',
      estimatedDepth: 2,
      locationTag: 'Lower Gun Deck, Depth -5m',
      atmosphereTone: 'tense',
      content: [
        'You step off the iron ladder into waist-deep black seawater. Bioluminescent jellyfish drift between thirty-two bronze cannon carriages, illuminating barnacle-covered skeletons still clutching powder rammers and linstocks.',
        'A low, collective murmur fills the flooded corridor as the drowned crew turns their hollow skulls toward you. They do not attack yet; they seem transfixed by the glowing Siren’s Pearl around your throat.',
        'To the forward bulkhead lies the sealed iron powder magazine. Below your feet, an open hatch leads down into the flooded bilge where the ship’s keel fuses with ancient coral.'
      ],
      choices: [
        {
          id: 'c2_powder_magazine',
          text: 'Pry open the iron powder magazine to search for the Captain’s black iron chest',
          targetSceneId: 'cursed_relic_vault',
          hint: 'The most dangerous cursed treasures are locked in the magazine.',
          consequenceBadge: 'Magazine Breach',
          impactTag: 'Bold'
        },
        {
          id: 'c2_bilge_cavern',
          text: 'Dive down through the flooded hatch into the living coral keel sanctum',
          targetSceneId: 'sunken_keel_sanctum',
          hint: 'The living coral reef beneath the ship holds ancient siren secrets.',
          consequenceBadge: 'Coral Diver',
          impactTag: 'Cautious'
        }
      ]
    },

    spectral_rigging: {
      id: 'spectral_rigging',
      title: 'The Maelstrom Rigging',
      estimatedDepth: 2,
      locationTag: 'Main Topmast, 80 Feet Above Deck',
      atmosphereTone: 'hazardous',
      content: [
        'The wind howls like screaming banshees as you climb the frost-slick ropes. Looking down, the galleon rolls violently over the lip of a terrifying oceanic abyss: the Devil’s Maelstrom, a mile-wide whirlpool spiraling into oblivion.',
        'Above the ship, the moon is eclipsed in blood-red shadow. Looking through your brass spyglass, you see the astronomical gears in the Captain’s stern gallery glowing in direct alignment with the stars.',
        'Beneath the swirling waves, the massive shadow of a slumbering Leviathan passes, its luminous scales pulsing beneath the ship’s rudder.'
      ],
      choices: [
        {
          id: 'c2_mast_leap',
          text: 'Sever a heavy halyard with your dagger and swing directly into the stern gallery',
          targetSceneId: 'astral_chart_chamber',
          hint: 'A daring aerial entry through the stained-glass stern windows.',
          consequenceBadge: 'Sky Swinger',
          impactTag: 'Bold'
        },
        {
          id: 'c2_read_stars',
          text: 'Use the star charts from your perch to trace the Leviathan’s oceanic path',
          targetSceneId: 'sunken_keel_sanctum',
          hint: 'The stars reveal how the sea titan sustains the ship’s immortality.',
          consequenceBadge: 'Starlit Lore',
          impactTag: 'Clever'
        }
      ]
    },

    astral_chart_chamber: {
      id: 'astral_chart_chamber',
      title: 'The Chamber of Lost Constellations',
      estimatedDepth: 3,
      locationTag: 'Stern Observatory, Blood Leviathan',
      atmosphereTone: 'mystic',
      content: [
        'You enter a domed gallery where the ceiling reflects the heavens. In the center, suspended in mid-air above an altar of mother-of-pearl, rotates the **Siren’s Astrolabe**—a sphere of interlocking brass rings that glow with pure starlight.',
        'The astrolabe is not just a navigational instrument; it is the chronometer that keeps the ghost ship trapped in temporal stasis outside the reach of death.',
        'The lunar eclipse reaches its halfway mark. Across the deck outside, the ship’s bell begins to toll with a mournful, brassy clang. The spectral crew is assembling on the quarterdeck.'
      ],
      choices: [
        {
          id: 'c3_solve_star_puzzle',
          text: 'Align the astrolabe rings to match the pre-curse constellation of the Siren',
          targetSceneId: 'helm_of_spectral_storms',
          hint: 'Correctly re-aligning the celestial coordinates can break the curse entirely.',
          consequenceBadge: 'Constellation Master',
          impactTag: 'Clever'
        },
        {
          id: 'c3_steal_astrolabe',
          text: 'Grab the astrolabe from its pedestal and sprint for your boarding longboat',
          targetSceneId: 'kraken_abyss',
          hint: 'Taking the relic without dispelling the magic awakens the leviathan.',
          consequenceBadge: 'Relic Thief',
          impactTag: 'Reckless'
        }
      ]
    },

    cursed_relic_vault: {
      id: 'cursed_relic_vault',
      title: 'The Black Coral Vault',
      estimatedDepth: 3,
      locationTag: 'Forward Hold, Cursed Strongroom',
      atmosphereTone: 'hazardous',
      content: [
        'Inside the iron vault, mounds of blackened gold doubloons and Aztec emeralds sparkle in the eerie green gloom. In the center, sitting on a plinth of black volcanic obsidian, is a glass urn containing the **Heart of the Abyss**—a pulsing black jewel that beats with the rhythm of the ocean tides.',
        'Touching this heart is what cursed Captain Vane and his men to eternal damnation.',
        'The temperature in the vault plummets. Frost crystals creep across your coat. The ship’s bell rings its second warning strike.'
      ],
      choices: [
        {
          id: 'c3_purify_heart',
          text: 'Press your Siren’s Pearl against the black heart to cleanse the blood curse',
          targetSceneId: 'helm_of_spectral_storms',
          hint: 'The pure pearl can dissolve the dark abyssal magic.',
          consequenceBadge: 'Curse Purifier',
          impactTag: 'Bold'
        },
        {
          id: 'c3_claim_chest',
          text: 'Stuff your pockets with cursed emeralds and rush for the upper deck',
          targetSceneId: 'kraken_abyss',
          hint: 'Greed attracts the wrath of the sea monsters.',
          consequenceBadge: 'Greed Driven',
          impactTag: 'Cautious'
        }
      ]
    },

    sunken_keel_sanctum: {
      id: 'sunken_keel_sanctum',
      title: 'The Living Reef Keel',
      estimatedDepth: 3,
      locationTag: 'Sub-Keel Grotto, Living Hull',
      atmosphereTone: 'mystic',
      content: [
        'You swim through a fracture in the timbers into a mystical cavern formed entirely beneath the ship’s keel. Phosphorescent anemones and purple sea-lilies illuminate an ancient stone shrine carved with siren visages.',
        'Water breathes around you, but miraculously you can inhale: the magic of the siren shrine creates a bubble of breathable air.',
        'At the altar lies the forgotten crown of Queen Melusine, the original sovereign of the Siren Isles whose power was stolen by the corsairs two centuries ago.'
      ],
      choices: [
        {
          id: 'c3_siren_chant',
          text: 'Sing the forgotten sea hymn carved into the coral altar',
          targetSceneId: 'helm_of_spectral_storms',
          hint: 'Restore honor to the ocean and awaken the sea queen’s blessing.',
          consequenceBadge: 'Song of Sirens',
          impactTag: 'Clever'
        },
        {
          id: 'c3_detonate_powder',
          text: 'Light a sulfur fuse on the kegs by the keel to blow the galleon into kindling',
          targetSceneId: 'kraken_abyss',
          hint: 'Destroy the ship to free the ocean from its curse forever.',
          consequenceBadge: 'Powder Saboteur',
          impactTag: 'Reckless'
        }
      ]
    },

    helm_of_spectral_storms: {
      id: 'helm_of_spectral_storms',
      title: 'The Helm of Spectral Storms',
      estimatedDepth: 4,
      locationTag: 'Poop Deck, Eye of the Maelstrom',
      atmosphereTone: 'triumphant',
      content: [
        'You stride onto the poop deck holding the re-aligned astrolabe aloft. The blinding emerald fog begins to burn away into pure golden dawn light. The blood-red moon clears the shadow of the eclipse.',
        'Captain Vane and his hundred spectral crewmembers stand in ranks before the giant carved helm. The hatred has faded from their faces, replaced by an expression of profound peace and gratitude.',
        'Captain Vane draws his jeweled saber, salutes you, and points toward the wheel: "The curse is undone, Drake. You may steer this ship of legend into the living dawn as its mortal captain—or strike the wheel and release us all to the final peaceful deep."'
      ],
      choices: [
        {
          id: 'c4_break_wheel',
          text: 'Strike the wheel with your dagger, freeing all souls to their peaceful rest',
          targetSceneId: 'ending_purified_dawn',
          hint: 'Grant peaceful eternity to the damned and return to your life as a free privateer.',
          consequenceBadge: 'Great Liberator',
          impactTag: 'Bold'
        },
        {
          id: 'c4_take_command',
          text: 'Take the helm with both hands and claim leadership of the spectral fleet',
          targetSceneId: 'ending_ghost_admiral',
          hint: 'Rule the legendary seas as the undying Sovereign of the Siren Fleet.',
          consequenceBadge: 'Spectral Admiral',
          impactTag: 'Bold'
        }
      ]
    },

    kraken_abyss: {
      id: 'kraken_abyss',
      title: 'The Leviathan’s Grasp',
      estimatedDepth: 4,
      locationTag: 'Shattered Main Deck, Mid-Maelstrom',
      atmosphereTone: 'hazardous',
      content: [
        'The galleon shudders violently as eight colossal black tentacles, each thicker than an ancient oak, wrap around the masts and rip the rigging to shreds!',
        'The Leviathan of the Deep has risen, enraged by the disturbed relics. The galleon is tilting sixty degrees into the roaring throat of the whirlpool. Sea foam blindingly crashes over the boards.',
        'Your longboat is fifty yards away, bobbing wildly in the surge. You have only seconds before the entire ship is pulled down into the abyss.'
      ],
      choices: [
        {
          id: 'c4_dive_maelstrom',
          text: 'Hold the glowing astrolabe tight and dive straight into the whirlpool’s calm center',
          targetSceneId: 'ending_castaway_fortune',
          hint: 'Trust the relic’s protective starlight to guide you through the vortex.',
          consequenceBadge: 'Vortex Leap',
          impactTag: 'Reckless'
        },
        {
          id: 'c4_fight_tentacle',
          text: 'Fire your remaining silver shot into the monster’s golden eye to buy time',
          targetSceneId: 'ending_drowned_depths',
          hint: 'A defiant last stand against an immortal primordial titan.',
          consequenceBadge: 'Last Stand',
          impactTag: 'Bold'
        }
      ]
    },

    ending_purified_dawn: {
      id: 'ending_purified_dawn',
      title: 'Dawn of the Free Seas',
      estimatedDepth: 5,
      locationTag: 'Calm Caribbean Waters, Sunrise',
      atmosphereTone: 'triumphant',
      isEnding: true,
      endingType: 'victory',
      endingTitle: 'The Great Liberation',
      endingSummary: 'You broke the two-hundred-year curse of The Blood Leviathan, liberating a hundred condemned souls and returning to port as a living legend.',
      content: [
        'With a resounding crack, your krakenbone blade splits the phantom wheel. A radiant golden shockwave washes over the ship, dissolving every phantom plank and tattered sail into sparkling stardust.',
        'Captain Vane and his crew smile, their spectral forms evaporating into the warm morning air with whispers of profound gratitude. The terrifying maelstrom settles into a glassy, sun-dappled turquoise lagoon.',
        'You awaken in your longboat as the first rays of morning sun warm your shoulders. Resting on your lap is the golden Siren’s Astrolabe and a chest of purified Spanish gold. You sail home to Nassau with the greatest sea story ever told.'
      ],
      choices: []
    },

    ending_ghost_admiral: {
      id: 'ending_ghost_admiral',
      title: 'The Sovereign of the Spectral Fleet',
      estimatedDepth: 5,
      locationTag: 'The Fog Between Worlds, Eternal Midnight',
      atmosphereTone: 'mystic',
      isEnding: true,
      endingType: 'mystery',
      endingTitle: 'Admiral of the Spectral Fleet',
      endingSummary: 'You claimed the phantom helm for yourself. By day you walk the mortal docks, but when the crimson fog rolls in, you command the invincible ghost fleet.',
      content: [
        'Your fingers close around the cold ivory spokes of the helm. A surge of exhilarating spectral power courses through your veins, turning your coat velvet-black and your eyes to shimmering emerald embers.',
        'Captain Vane bows deeply: "Hail Admiral Drake! The Seven Seas of the spirit world are yours to command."',
        'You turn the ship out of the maelstrom into the misty realm between life and death. Whenever tyrants and pirates threaten the innocent upon the high seas, sailors speak of a phantom galleon that appears from the fog to deliver righteous thunder.'
      ],
      choices: []
    },

    ending_castaway_fortune: {
      id: 'ending_castaway_fortune',
      title: 'The Castaway’s Fortune',
      estimatedDepth: 5,
      locationTag: 'Uncharted Coral Atoll, Three Days Later',
      atmosphereTone: 'tense',
      isEnding: true,
      endingType: 'survival',
      endingTitle: 'Castaway of the Golden Sands',
      endingSummary: 'You survived the whirlpool plunge with your life and a pouch of priceless relics, washing ashore on a pristine uncharted tropical paradise.',
      content: [
        'The vortex swallowed you into utter darkness, but the starlight of the astrolabe cocooned you in a sphere of unyielding air. The crushing depths spit you through a subterranean underwater cavern.',
        'You wake coughing salt water on a beach of pink coral sand. Palm trees rustle in a gentle trade wind, and exotic birds sing in the jungle canopy.',
        'Beside you in the sand lies the Siren’s Astrolabe and three fist-sized diamonds. You are shipwrecked, but you have the tools to navigate any ocean on Earth—and more wealth than the King of Spain. Your next great adventure is just beginning.'
      ],
      choices: []
    },

    ending_drowned_depths: {
      id: 'ending_drowned_depths',
      title: 'The Leviathan’s Eternal Watch',
      estimatedDepth: 5,
      locationTag: 'The Abyssal Trench, Sunken Graveyard',
      atmosphereTone: 'somber',
      isEnding: true,
      endingType: 'tragedy',
      endingTitle: 'The Abyssal Sentinel',
      endingSummary: 'Your silver shot wounded the Leviathan, but the collapsing galleon pulled you into the crushing depths to join the silent guardians of the sunken trench.',
      content: [
        'Your silver bullet struck the sea beast’s eye in a fountain of azure sparks, but the fury of its dying thrash shattered the galleon’s hull like dry kindling.',
        'Down into the fathomless black trench you plunged, past the ruins of sunken cities and ancient drowned civilizations. The cold abyss accepted you not as food, but as a sentinel.',
        'Today, deep in the silent pressure of the ocean floor where no sun has ever shone, you sit upon a throne of black coral beside the slumbering kraken. Sailors above sometimes see your lantern shining through three miles of water, a warning to those who dare test the sea.'
      ],
      choices: []
    }
  }
};
