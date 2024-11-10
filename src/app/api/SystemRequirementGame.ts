

const SystemRequirementGame = {
    GodOfWar: {
        Windows: {
            minGPU: 'NVIDIA GTX 1060 (6GB) or AMD RX 5500 XT (8GB) or Intel Arc A750',
            minCPU: 'Intel i5-4670k or AMD Ryzen 3 1200',
            minMemory: '8 GB',
            Storage: '190 GB',
            reGPU: 'NVIDIA GTX 1060 (6GB) or AMD RX 5500 XT (8GB) or Intel Arc A750',
            reCPU: 'Intel i5-8600 or AMD Ryzen 5 3600',
            reMemory: '16 GB',
            minDirectX: '12',
            reDirectX: '12',
            minOC: 'Windows 10 64-bit',
            reOC: 'Windows 10 64-bit',
        }
    },
    BaldursGate3: {
        Windows: {
            minGPU: 'Nvidia GTX 970 / RX 480 (4GB+ of VRAM)',
            minCPU: 'Intel I5 4690 / AMD FX 8350',
            minMemory: '8 GB',
            Storage: '150 GB',
            reGPU: 'Nvidia 2060 Super / RX 5700 XT (8GB+ of VRAM)',
            reCPU: 'Intel i7 8700K / AMD r5 3600',
            reMemory: '16 GB',
            minDirectX: '11',
            reDirectX: '11',
            minOC: 'Windows 10 64-bit',
            reOC: 'Windows 10 64-bit',
        },
        MacOS: {
            minGPU: 'Apple M1',
            minCPU: 'Apple M1',
            minMemory: '8 GB',
            Storage: '150 GB',
            reGPU: 'Apple M1 Pro or better',
            reCPU: 'Apple M1 Pro or better',
            reMemory: '16 GB',
            minOC: 'macOS 12 or newer',
            reOC: 'Latest macOS',
        }
    },
    BlackMythWukong: {
        Windows: {
            minGPU: 'NVIDIA GeForce GTX 1060 6GB / AMD Radeon RX 580 8GB',
            minCPU: 'Intel Core i5-8400 / AMD Ryzen 5 1600',
            minMemory: '16 GB',
            Storage: '130 GB',
            reGPU: 'NVIDIA GeForce RTX 2060 / AMD Radeon RX 5700 XT / INTEL Arc A750',
            reCPU: 'Intel Core i7-9700 / AMD Ryzen 5 5500',
            reMemory: '16 GB',
            minDirectX: '11',
            reDirectX: '12',
            minOC: 'Windows 10 64-bit',
            reOC: 'Windows 10 64-bit',
        }
    },
    TheWitcher3: {
        Windows: {
            minGPU: 'Nvidia GPU GeForce GTX 660 / AMD GPU Radeon HD 7870',
            minCPU: 'Intel CPU Core i5-2500K 3.3GHz / AMD A10-5800K APU (3.8GHz)',
            minMemory: '6 GB',
            Storage: '50 GB',
            reGPU: 'Nvidia GTX 1070 / Radeon RX 480',
            reCPU: 'Intel Core i5-7400 / Ryzen 5 1600',
            reMemory: '8 GB',
            minDirectX: '11',
            reDirectX: '12',
            minOC: '64-bit Windows 7, 64-bit Windows 8 (8.1)',
            reOC: '64-bit Windows 10/11',
        }
    },
    TheLastOfUs1: {
        Windows: {
            minGPU: 'AMD Radeon RX 470 (4 GB), AMD Radeon RX 6500 XT (4 GB), NVIDIA GeForce GTX 970 (4 GB), NVIDIA GeForce GTX 1050 Ti (4 GB)',
            minCPU: 'AMD Ryzen 5 1500X, Intel Core i7-4770K',
            minMemory: '16 GB',
            Storage: '100 GB',
            reGPU: 'AMD Radeon RX 5700 XT (8 GB), AMD Radeon RX 6600 XT (8 GB), NVIDIA GeForce RTX 2070 SUPER (8 GB), NVIDIA GeForce RTX 3060 (8 GB)',
            reCPU: 'AMD Ryzen 5 3600X, Intel Core i7-8700',
            reMemory: '16 GB',
            minOC: 'Windows 10 (Version 1909 or Newer)',
            reOC: 'Windows 10 (Version 1909 or Newer)',
        }
    },
    RedDeadRedemption2: {
        Windows: {
            minGPU: 'Nvidia GeForce GTX 770 2GB / AMD Radeon R9 280 3GB',
            minCPU: 'Intel® Core™ i5-2500K / AMD FX-6300',
            minMemory: '8 GB',
            Storage: '150 GB',
            reGPU: 'Nvidia GeForce GTX 1060 6GB / AMD Radeon RX 480 4GB',
            reCPU: 'Intel® Core™ i7-4770K / AMD Ryzen 5 1500X',
            reMemory: '12 GB',
            minOC: 'Windows 10 64-bit',
            reOC: 'Windows 10 64-bit',
        }
    },
    HadesII: {
        Windows: {
            minGPU: 'GeForce GTX 950, Radeon R7 360, or Intel HD Graphics 630',
            minCPU: 'Dual Core 2.4 GHz',
            minMemory: '8 GB',
            Storage: '10 GB',
            reGPU: 'GeForce RTX 2060, Radeon RX 5600 XT, or Intel Arc A580',
            reCPU: 'Quad Core 2.4ghz',
            reMemory: '16 GB',
            minDirectX: '12',
            reDirectX: '12',
            minOC: 'Windows 10 64-bit',
            reOC: 'Windows 10 64-bit',
        },
        MacOS: {
            minGPU: 'Apple M1',
            minCPU: 'Apple M1',
            minMemory: '8 GB',
            Storage: '10 GB',
            reGPU: 'Apple M1 Pro',
            reCPU: 'Apple M1 Pro',
            reMemory: '16 GB',
            minOC: 'macOS 12 or newer',
            reOC: 'macOS 15',
        }
    },
    ResidentEvil4Remake: {
        Windows: {
            minGPU: 'AMD Radeon RX 560 with 4GB VRAM / NVIDIA GeForce GTX 1050 Ti with 4GB VRAM',
            minCPU: 'AMD Ryzen 3 1200 / Intel Core i5-7500',
            minMemory: '8 GB',
            Storage: '56 GB',
            reGPU: 'AMD Radeon RX 5700 / NVIDIA GeForce GTX 1070',
            reCPU: 'AMD Ryzen 5 3600 / Intel Core i7 8700',
            reMemory: '16 GB',
            minDirectX: '12',
            reDirectX: '12',
            minOC: 'Windows 10 64-bit',
            reOC: 'Windows 10 (64 bit)/Windows 11 (64 bit)',
        }
    },
    DevilMayCry5: {
        Windows: {
            minGPU: 'NVIDIA® GeForce® GTX 760 or AMD Radeon™ R7 260x with 2GB Video RAM, or better',
            minCPU: 'Intel® Core™ i5-4460, AMD FX™-6300, or better',
            minMemory: '8 GB',
            Storage: '35 GB',
            reGPU: 'NVIDIA® GeForce® GTX 1060 with 6GB VRAM, AMD Radeon™ RX 480 with 8GB VRAM, or better',
            reCPU: 'Intel® Core™ i7-3770, AMD FX™-9590, or better',
            reMemory: '8 GB',
            minDirectX: '11',
            reDirectX: '11',
            minOC: 'Windows 10 64-bit',
            reOC: 'Windows 10 64-bit',
        }
    },
    DragonsDogma2: {
        Windows: {
            minGPU: 'NVIDIA GeForce GTX 1070 / AMD Radeon RX 5500 XT with 8GB VRAM',
            minCPU: 'Intel Core i5 10600 / AMD Ryzen 5 3600',
            minMemory: '16 GB',
            Storage: '64 GB',
            reGPU: 'NVIDIA GeForce RTX 2080 / AMD Radeon RX 6700',
            reCPU: 'Intel Core i7-10700 / AMD Ryzen 5 3600X',
            reMemory: '16 GB',
            minDirectX: '12',
            reDirectX: '12',
            minOC: 'Windows 10 (64 bit)/Windows 11 (64 bit)',
            reOC: 'Windows 10 (64 bit)/Windows 11 (64 bit)',
        }
    },
    WarhammerSpaceMarine2: {
        Windows: {
            minGPU: '6 GB VRAM, AMD Radeon RX 580 / Nvidia GeForce GTX 1060',
            minCPU: 'AMD Ryzen 5 2600X / Intel Core i5-8600K',
            minMemory: '8 GB',
            Storage: '75 GB',
            reGPU: '8 GB VRAM, AMD Radeon RX 6800 XT / Nvidia GeForce RTX 3070',
            reCPU: 'AMD Ryzen 7 5800X / Intel Core i7-12700',
            reMemory: '16 GB',
            minDirectX: '12',
            reDirectX: '12',
            minOC: 'Windows 10 (1903 min)/11 64-bit',
            reOC: 'Windows 10 (1903 min)/11 64-bit',
        }
    },
    EldenRing: {
        Windows: {
            minGPU: 'NVIDIA GEFORCE GTX 1060 3 GB or AMD RADEON RX 580 4 GB',
            minCPU: ' INTEL CORE I5-8400 or AMD RYZEN 3 3300X',
            minMemory: '12 GB',
            Storage: '60 GB',
            reGPU: 'NVIDIA GEFORCE GTX 1070 8 GB or AMD RADEON RX VEGA 56 8 GB',
            reCPU: 'INTEL CORE I7-8700K or AMD RYZEN 5 3600X',
            reMemory: '16 GB',
            minDirectX: '12',
            reDirectX: '12',
            minOC: 'Windows 10',
            reOC: 'Windows 10/11',
        }
    },
    MetroExodus: {
        Windows: {
            minGPU: 'GeForce GTX 670 / GeForce GTX 1050 / AMD Radeon HD 7870',
            minCPU: 'Intel Core i5-4440 or equivalent',
            minMemory: '8 GB',
            Storage: '59 GB',
            reGPU: 'GeForce GTX 1070 / GeForce RTX 2060 / AMD RX VEGA 56',
            reCPU: 'Intel Core i7-4770k or equivalent',
            reMemory: '16 GB',
            minDirectX: '11',
            reDirectX: '12',
            minOC: 'Windows 7/8/10',
            reOC: 'Windows 10',
        },
        MacOS: {
            minGPU: 'Radeon Pro 560',
            minCPU: ' Intel Core i7 - 7820',
            minMemory: '16 GB',
            Storage: '59 GB',
            reGPU: 'Radeon RX 5700 XT or Apple M1 based Mac computers',
            reCPU: 'Intel Core i7 - 7820',
            reMemory: '16 GB',
            minOC: 'Mac OS Catalina 10.15',
            reOC: 'Mac OS Big SUR',
        }
    },
    MafiaDefEdit: {
        Windows: {
            minGPU: 'NVIDIA GeForce GTX 660 / AMD Radeon HD 7870',
            minCPU: 'Intel Core-i5 2550K 3.4GHz / AMD FX 8120 3.1 GHz',
            minMemory: '6 GB',
            Storage: '50 GB',
            reGPU: 'NVIDIA GeForce GTX 1080 / AMD Radeon RX 5700',
            reCPU: 'Intel Core-i7 3770 3.4GHz / AMD FX-8350 4.2GHz',
            reMemory: '16 GB',
            minDirectX: '11',
            reDirectX: '11',
            minOC: 'Windows 10 64-bit',
            reOC: 'Windows 10 64-bit',
        }
    },
    Cyberpunk2077: {
        Windows: {
            minGPU: 'GeForce GTX 1060 6GB or Radeon RX 580 8GB or Arc A380',
            minCPU: 'Core i7-6700 or Ryzen 5 1600',
            minMemory: '12 GB',
            Storage: '70 GB',
            reGPU: 'GeForce RTX 2060 SUPER or Radeon RX 5700 XT or Arc A770',
            reCPU: 'Core i7-12700 or Ryzen 7 7800X3D',
            reMemory: '16 GB',
            minDirectX: '12',
            reDirectX: '12',
            minOC: '64-bit Windows 10',
            reOC: '64-bit Windows 10',
        }
    },
    LittleNightmaresII: {
        Windows: {
            minGPU: 'Nvidia GeForce GTX 570, 1 GB | AMD Radeon HD 7850, 2 GB',
            minCPU: 'Intel Core i5-2300 | AMD FX-4350',
            minMemory: '4 GB',
            Storage: '21 GB',
            reGPU: 'Nvidia GeForce GTX 760, 2 GB | AMD Radeon HD 7870, 2 GB',
            reCPU: 'Intel Core i7-3770 | AMD FX-8350',
            reMemory: '4 GB',
            minDirectX: '11',
            reDirectX: '11',
            minOC: 'Windows 10',
            reOC: 'Windows 10',
        }
    },
    AlanWake2: {
        Windows: {
            minGPU: 'GeForce GTX 1070 / Radeon RX 5600 XT',
            minCPU: 'Intel i5-7600K or AMD equivalent',
            minMemory: '16 GB',
            Storage: '90 GB',
            reGPU: 'GeForce RTX 3060 / Radeon RX 6600 XT',
            reCPU: 'Ryzen 7 3700X or Intel equivalent',
            reMemory: '16 GB',
            minOC: 'Windows 10/11 64-bit',
            reOC: 'Windows 10/11 64-bit',
        }
    },
    DragonAgeVeilguard: {
        Windows: {
            minGPU: 'NVIDIA GTX 970/1650 / AMD Radeon R9 290X',
            minCPU: 'Intel Core i5-8400 / AMD Ryzen 3 3300X* (see notes)',
            minMemory: '16 GB',
            Storage: '100 GB',
            reGPU: 'NVIDIA RTX 2070 / AMD Radeon RX 5700XT',
            reCPU: 'Intel Core i9-9900K / AMD Ryzen 7 3700X* (see notes)',
            reMemory: '16 GB',
            minDirectX: '12',
            reDirectX: '12',
            minOC: '64bit Windows 10/11',
            reOC: '64bit Windows 10/11',
        }
    },
    HogwartsLegacy: {
        Windows: {
            minGPU: 'NVIDIA GeForce GTX 1070 or AMD RX Vega 56',
            minCPU: 'Intel Core i5-8400 OR AMD Ryzen 5 2600',
            minMemory: '16 GB',
            Storage: '85 GB',
            reGPU: 'NVIDIA GeForce 1080 Ti or AMD RX 5700 XT',
            reCPU: 'Intel Core i7-8700 OR AMD Ryzen 5 3600',
            reMemory: '16 GB',
            minDirectX: '12',
            reDirectX: '12',
            minOC: 'Windows 10',
            reOC: 'Windows 10',
        }
    },
    HITMANWrldAssas: {
        Windows: {
            minGPU: 'NVIDIA GeForce GTX 660 / Radeon HD 7870',
            minCPU: 'Intel CPU Core i5-2500K 3.3GHz / AMD CPU Phenom II X4 940',
            minMemory: '8 GB',
            Storage: '80 GB',
            reGPU: 'Nvidia GPU GeForce GTX 1070 / AMD GPU Radeon RX Vega 56 8GB',
            reCPU: 'Intel CPU Core i7 4790 4 GHz',
            reMemory: '16 GB',
            minDirectX: '12',
            reDirectX: '12',
            minOC: 'OS 64-bit Windows 10',
            reOC: 'OS 64-bit Windows 10',
        }
    },
    MortalCombat1: {
        Windows: {
            minGPU: 'Nvidia GeForce® GTX 1660| AMD Radeon™ RX 590 | Intel® Arc™ A750',
            minCPU: 'Intel® Core™ i5-6600 (3.30 GHz) | AMD Ryzen™ 3 3100 (3.60 GHz) or Ryzen™ 5 2600 (3.40 GHz)',
            minMemory: '8 GB',
            Storage: '140 GB',
            reGPU: 'Nvidia GeForce® GTX 2080 Ti | AMD Radeon™ RX 5700 XT | Intel® Arc™ A770',
            reCPU: 'Intel® Core™ i5-8400 (2.80 GHz) | AMD Ryzen™ 5 3600X (3.80 GHz)',
            reMemory: '8 GB',
            minDirectX: '12',
            reDirectX: '12',
            minOC: 'OS 64-bit Windows 10',
            reOC: 'Windows 10/11 64-bit',
        }
    },
    Frostpunk: {
        Windows: {
            minGPU: 'GeForce GTX 660, Radeon R7 370 or equivalent with 2 GB of video RAM',
            minCPU: '3.2 GHz Dual Core Processor',
            minMemory: '4 GB',
            Storage: '8 GB',
            reGPU: 'GeForce 970, Radeon RX 580 or equivalent with 4GB of video RAM',
            reCPU: '3.2 GHz Dual Core Processor',
            reMemory: '8 GB',
            minDirectX: '11',
            reDirectX: '11',
            minOC: 'Windows 7/8/10 64-bit',
            reOC: 'Windows 7/8/10 64-bit',
        }
    },
    KingdomComeDe: {
        Windows: {
            minGPU: 'Nvidia GPU GeForce GTX 660, AMD GPU Radeon HD 7870',
            minCPU: 'Intel CPU Core i5-2500K 3.3GHz, AMD CPU Phenom II X4 940',
            minMemory: '8 GB',
            Storage: '70 GB',
            reGPU: 'Nvidia GPU GeForce GTX 1060, AMD GPU Radeon RX 580',
            reCPU: 'Intel CPU Core i7 3770 3,4 GHz, AMD CPU AMD FX-8350 4 GHz',
            reMemory: '16 GB',
            minDirectX: '11',
            reDirectX: '11',
            minOC: 'OS 64-bit Windows 7 or 64-bit Windows 8 (8.1) or Windows 10',
            reOC: 'OS 64-bit Windows 7 or 64-bit Windows 8 (8.1) or Windows 10',
        }
    },
    DivinityOrgSin2: {
        Windows: {
            minGPU: 'NVIDIA® GeForce® GTX 550 or ATI™ Radeon™ HD 6XXX or higher',
            minCPU: 'Intel Core i5 or equivalent',
            minMemory: '4 GB',
            Storage: '60 GB',
            reGPU: 'NVIDIA GeForce GTX 770 or AMD R9 280',
            reCPU: 'Intel Core i7 or equivalent',
            reMemory: '8 GB',
            minDirectX: '11',
            reDirectX: '11',
            minOC: ' Windows 7 SP1 64-bit or Windows 8.1 64-bit or Windows 10 64-bit',
            reOC: ' Windows 7 SP1 64-bit or Windows 8.1 64-bit or Windows 10 64-bit',
        },
        MacOS: {
            minGPU: 'HD Graphics 5000 or Radeon R9 M290X',
            minCPU: 'Core i5',
            minMemory: '8 GB',
            Storage: '20 GB',
            reGPU: 'HD Graphics 630+ or Radeon R9 M390X or eGPU',
            reCPU: 'Core i5',
            reMemory: '8 GB',
            minOC: 'macOS 10.13.6 High Sierra',
            reOC: 'macOS 10.14.2 Mojave',
        }
    },
    Ghostrunner: {
        Windows: {
            minGPU: 'GeForce GTX 1050 (2048 MB) / Radeon RX 550 (4096 MB)',
            minCPU: 'Intel Core i5-2500K (4 * 3300) AMD Phenom II X4 965 (4 * 3400) or equivalent',
            minMemory: '8 GB',
            Storage: '22 GB',
            reGPU: 'GeForce GTX 970 (4096 MB) or Radeon RX 5700 (8192 MB)',
            reCPU: 'Intel Core i7-6700K (4 * 4000) or AMD Ryzen 5 1500X (4 * 3500) or equivalent',
            reMemory: '8 GB',
            minOC: 'Windows 7, 8.1, 10 x64',
            reOC: 'Windows 7, 8.1, 10 x64',
        }
    },
    SeaOfThieves: {
        Windows: {
            minGPU: 'Nvidia GeForce GTX 650 - AMD Radeon 7750 - Intel A310',
            minCPU: 'Intel Q9450 @ 2.6GHz - AMD Phenom II X6 @ 3.3 GHz',
            minMemory: '4 GB',
            Storage: '100 GB',
            reGPU: 'Nvidia Geforce GTX 1080ti - AMD Radeon Rx Vega 64 - Intel A750',
            reCPU: 'Intel i7 4790 @4Ghz - AMD Ryzen 5 1600 @3.6Ghz',
            reMemory: '16 GB',
            minDirectX: '11',
            reDirectX: '12',
            minOC: 'Windows 10',
            reOC: 'Windows 10',
        }
    },
    DiscoElysium: {
        Windows: {
            minGPU: 'DirectX 11 compatible video card (integrated or dedicated with min 512MB memory)',
            minCPU: 'Intel Core 2 Duo or equivalent',
            minMemory: '2 GB',
            Storage: '20 GB',
            reGPU: 'NVIDIA Geforce 1060 or equivalent',
            reCPU: 'Intel Core i7 or equivalent',
            reMemory: '8 GB',
            minOC: 'Windows 7',
            reOC: 'Windows 10',
        },
        MacOS: {
            minGPU: 'An OpenGL supported GPU',
            minCPU: 'i3',
            minMemory: '4 GB',
            Storage: '20 GB',
            reGPU: 'Dedicated GPU or eGPU or a Metal supported GPU',
            reCPU: 'i5',
            reMemory: '8 GB',
            minOC: 'MacOS version 10.13.4 or 10.14.1 or 10.15.4 or newer',
            reOC: 'MacOS version 10.13.4 or 10.14.1 or 10.15.4 or newer',
        }
    },
    DeadCells: {
        Windows: {
            minGPU: 'Nvidia 450 GTS / Radeon HD 5750 or better',
            minCPU: 'Intel i5+',
            minMemory: '2 GB',
            Storage: '800 MB',
            reGPU: 'Nvidia GTX 460 / Radeon HD 7800 or better',
            reCPU: 'Intel i5+',
            reMemory: '4 GB',
            minOC: 'Windows 7+',
            reOC: 'Windows 7+',
        }
    },
    GhostofTsushima: {
        Windows: {
            minGPU: 'NVIDIA GeForce GTX 960 or AMD Radeon RX 5500 XT',
            minCPU: 'Intel Core i3-7100 or AMD Ryzen 3 1200',
            minMemory: '8 GB',
            Storage: '75 GB',
            reGPU: 'NVIDIA GeForce RTX 2060 or AMD Radeon RX 5600 XT',
            reCPU: 'Intel Core i5-8600 or AMD Ryzen 5 3600',
            reMemory: '16 GB',
            minOC: 'Windows 10 64-bit',
            reOC: 'Windows 10 64-bit',
        }
    },
    HiFiRUSH: {
        Windows: {
            minGPU: 'GTX 1050, RX 560',
            minCPU: 'Intel Core i5-6500, Ryzen 3 1200',
            minMemory: '8 GB',
            Storage: '20 GB',
            reGPU: 'RTX 2070, RX 6600, Arc A750*',
            reCPU: 'Intel Core i7-6700, Ryzen 5 1500X',
            reMemory: '8 GB',
            minDirectX: '12',
            reDirectX: '12',
            minOC: 'Windows 10 64-bit',
            reOC: 'Windows 10 64-bit',
        }
    },
    DarkestDungeon: {
        Windows: {
            minGPU: 'Open GL 3.2+ Compliant',
            minCPU: '2.5 GHz Dual core',
            minMemory: '2 GB',
            Storage: '2 GB',
            reGPU: 'Open GL 3.2+ Compliant',
            reCPU: '3.0+ GHz Quad core',
            reMemory: '4 GB',
            minOC: 'Windows XP',
            reOC: 'Windows 7+',
        }
    },
    Enshrouded: {
        Windows: {
            minGPU: 'NVIDIA GeForce GTX 1060 (req. 6GB VRAM) / AMD Radeon RX 580 (req. 6GB VRAM) / Intel ARC A380',
            minCPU: 'Intel Core i5-6400 (2.7 GHz 4 Core) / AMD Ryzen 5 1500X (3.5 GHz 4 Core) or equivalent',
            minMemory: '16 GB',
            Storage: '60 GB',
            reGPU: 'NVIDIA RTX 2070 Super (req. 6GB VRAM) / AMD Radeon RX 6700 XT (req. 6GB VRAM) / Intel ARC A770',
            reCPU: 'Intel i7-8700 (3.7 GHz 6 Core) / AMD Ryzen 7 2700X (3.7 GHz 8 Core) or equivalent',
            reMemory: '16 GB',
            minOC: 'Windows 10',
            reOC: 'Windows 10',
        }
    },
    MassEffectLegen: {
        Windows: {
            minGPU: 'GPU: NVIDIA GTX 760, AMD Radeon 7970 / R9280X GPU RAM: 2 GB Video Memory',
            minCPU: 'Intel Core i5 3570 or AMD FX-8350',
            minMemory: '8 GB',
            Storage: '120 GB',
            reGPU: 'GPU: NVIDIA GTX 1070 / RTX 200, Radeon Vega 56, GPU RAM: 4 GB Video Memory',
            reCPU: 'Intel Core i7-7700 or AMD Ryzen 7 3700X',
            reMemory: '16 GB',
            minDirectX: '11',
            reDirectX: '11',
            minOC: '64-bit Windows 10',
            reOC: '64-bit Windows 10',
        }
    },
    FinalFantXVI: {
        Windows: {
            minGPU: 'AMD Radeon™ RX 5700 / Intel® Arc™ A580 / NVIDIA® GeForce® GTX 1070',
            minCPU: 'AMD Ryzen™ 5 1600 / Intel® Core™ i5-8400',
            minMemory: '16 GB',
            Storage: '170 GB',
            reGPU: 'AMD Radeon™ RX 6700 XT / NVIDIA® GeForce® RTX 2080',
            reCPU: 'AMD Ryzen™ 7 5700X / Intel® Core™ i7-10700',
            reMemory: '16 GB',
            minDirectX: '12',
            reDirectX: '12',
            minOC: 'Windows® 10 / 11 64-bit',
            reOC: 'Windows® 10 / 11 64-bit',
        }
    },
    MonsterHunterWorld: {
        Windows: {
            minGPU: 'NVIDIA®GeForce®GTX 760 или GTX1050 или AMD Radeon™ R7 260x или RX 560',
            minCPU: 'Intel® Core™ i5 4460 или Core™ i3 9100F / AMD FX™-6300 или Ryzen™ 3 3200G',
            minMemory: '8 GB',
            Storage: '52 GB',
            reGPU: 'NVIDIA® GeForce® GTX 1060 (VRAM 3GB) или GTX 1650 / AMD Radeon™ RX 480 или RX 570',
            reCPU: 'Intel® Core™ i7 3770 или Core™ i3 8350 или Core™ i3 9350F / AMD Ryzen™ 5 1500X или Ryzen™ 5 3400G',
            reMemory: '8 GB',
            minDirectX: '11',
            reDirectX: '11',
            minOC: 'WINDOWS® 10 (требуется 64-разрядная)',
            reOC: 'WINDOWS® 10 (требуется 64-разрядная)',
        }
    },
    SilentHill2: {
        Windows: {
            minGPU: 'NVIDIA® GeForce® GTX 1070 Ti or AMD Radeon™ RX 5700 or Intel® Arc™ A750',
            minCPU: 'Intel Core i7-6700K | AMD Ryzen 5 3600',
            minMemory: '16 GB',
            Storage: '50 GB',
            reGPU: 'NVIDIA® GeForce® 2080RTX or AMD Radeon™ 6800XT',
            reCPU: ' Intel Core i7-8700K | AMD Ryzen 5 3600X',
            reMemory: '16 GB',
            minDirectX: '12',
            reDirectX: '12',
            minOC: 'Windows 10 x64',
            reOC: 'Windows 10 x64',
        }
    },
}

export default SystemRequirementGame