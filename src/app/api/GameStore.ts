import SystemRequirementGame from './SystemRequirementGame'

const gameGallery = [
    {GodOfWar: 'https://techcrunch.com/wp-content/uploads/2022/11/GOWR_Preview_Screenshot_12.jpg https://blog.playstation.com/tachyon/2024/09/c31c0e1cae38ef6a23c353e31d87e8b1cd57b700.jpeg https://cdn1.epicgames.com/spt-assets/edaff839f0734d16bc89d2ddb1dc9339/steel-magnolia-1s1n8.jpg https://images.kinguin.net/g/carousel-main-mobile/media/images/products/_godofwarragnarok1.jpg https://image.ceneostatic.pl/data/article_picture/7a/82/db26-1cea-4d45-8c75-8a78346b5873_large.jpg'},
    {BaldursGate3:'https://pliki.ppe.pl/storage/ce7be6e7adba9ebcd815/ce7be6e7adba9ebcd815.jpg https://platform.polygon.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/24821648/baldurs_gate_3_elf_lantern.jpg https://ithardware.pl/artykuly/max/29863_1.jpg https://techcrunch.com/wp-content/uploads/2023/08/UI-7.png https://i.redd.it/uxc6pqcv9oeb1.jpg'},
    {BlackMythWukong:'https://grantlaur.com/wp-content/uploads/2024/06/black.myth_.wukong-1024x551.jpg https://www.gamersyde.com/newsv3/black_myth_wukong_cg_trailer-23725.jpg https://i0.wp.com/denjinden.com/wp-content/uploads/2022/08/blackmyth_wukong_screenshot_017.jpg https://i.guim.co.uk/img/media/ee21b63e174f6862414cf6c7be019222452fba92/160_0_2400_1440/master/2400.jpg https://i.ytimg.com/vi/X2Rtg2Lb_sA/hq720.jpg'},
    {LastOfUs1:'https://cdn2.unrealengine.com/everything-we-know-about-the-last-of-us-game-overview-3840x2160-a4e85248c353.jpg https://cdn.mos.cms.futurecdn.net/F4yu7u3TY8NjMWjxREpawk-1200-80.jpg https://static0.gamerantimages.com/wordpress/wp-content/uploads/2022/12/the-last-of-us-remake.jpg https://img.neoseeker.com/a/last_of_us/Museum%20clicker%20attack.jpg https://hyperpc.ae/images/support/articles/the-last-of-us/content/the-lust-of-us-part-1-content-01.jpg'},
    {TheWitcher3:'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/292030/ss_608af6cfe0eab3f37265550b391732a3e88d1a4f.1920x1080.jpg https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/292030/ss_107600c1337accc09104f7a8aa7f275f23cad096.1920x1080.jpg https://images.kinguin.net/g/carousel-main-mobile/media/category/0/2/02_826_1_1_2_1.jpg https://uploads.jovemnerd.com.br/wp-content/uploads/Witcher-31.jpg https://i.pcmag.com/imagery/reviews/06QgLV6NCUBti4iIRk5VTHq-9..v1569475024.jpg'},
    {RDR2:'https://www.latercera.com/resizer/v2/3PGNEKME3VB3XMD76JPDKZV3HY.jpg https://hips.hearstapps.com/hmg-prod/images/red-dead-redemption-2-1540469227.jpg https://cdn.hobbyconsolas.com/sites/navi.axelspringer.es/public/media/image/2019/04/trucos-red-dead-redemption-2_1.jpg https://www.adrenaline.com.br/wp-content/uploads/2023/12/Red-Dead-Redemption-2-com-visual-incrivel-em-8K-e-Ray-Tracing-confira-o-video-912x569.jpg https://swiatgta.pl/wp-content/uploads/2018/05/52752ceee93c19171d689a6f719a71f9edc9eb6d.jpg'},
    {HadesII:'https://media.wired.com/photos/663d22fd2ed39cc7df3b8a67/4:3/w_1440,h_1080,c_limit/hades2-first-impressions-culture.jpg  https://vgbr.com/wp-content/uploads/2020/09/hades-switch-screenshot01-1024x576.jpg https://vgbr.com/wp-content/uploads/2020/09/hades-switch-screenshot05-1024x576.jpg https://jogandocasualmente.com.br/wp-content/uploads/2020/10/review-hades-pc-2-1024x576.jpg  https://images.ctfassets.net/5owu3y35gz1g/1bjuKMwtSJIFELYT79ceDs/3777d4004f6aaf8d485a90eb28fa01c5/hades2_apr30_01.jpg'}
]

const GameStore = [
    {id:1, description:'Dead by day', name:'God of War Ragranok', position:'Stand', img:'https://image.api.playstation.com/vulcan/ap/rnd/202207/1210/4xJ8XB3bi888QTLZYdl7Oi0s.png', smallDesc:'Action-adventure game where players take the role of Kratos and his son as they embark on a quest to prevent the coming of Ragnarök', price:'49.99', available:'Out now', rating:'18', grade:'4.9', releaseDate: '09/19/24', developer: 'Santa Monica Studio, Jetpack Interactive', publisher:'PlayStation Publishing LLC', windows:true , mac:false, gallery:gameGallery[0].GodOfWar, SystemRequirmGame:SystemRequirementGame.GodOfWar},
    {id:2, description:'RDR 2 SEX', name:'Baldurs gate 3', position:'Stand', img:'https://image.api.playstation.com/vulcan/ap/rnd/202302/2321/3098481c9164bb5f33069b37e49fba1a572ea3b89971ee7b.jpg', smallDesc:'A story-rich, party-based RPG set in the universe of Dungeons & Dragons, where your choices shape a tale of fellowship and betrayal, survival and sacrifice, and the lure of absolute power',price:'59.99' , available:'Out now', rating:'18', grade:'5.0', releaseDate: '03/08/23', developer: 'Larian Studios', publisher:'Larian Studios', windows:true , mac:true, gallery:gameGallery[1].BaldursGate3, SystemRequirmGame:SystemRequirementGame.BaldursGate3},
    {id:3, description:'Baldurs game', name:'Black Myth:Wukong', position:'Stand', img:'https://image.api.playstation.com/vulcan/ap/rnd/202405/2117/bd406f42e9352fdb398efcf21a4ffe575b2306ac40089d21.png', smallDesc:'Action role-playing game. It has elements characteristic to the Soulslike subgenre. The game is played in single-player mode from a third-person perspective. ',price:'70.00', available:'Comming soon', rating:'16', grade:'5.0', releaseDate: '20/08/24', developer: 'Game Science', publisher:'Game Science', windows:true , mac:false, gallery:gameGallery[2].BlackMythWukong, SystemRequirmGame:SystemRequirementGame.BlackMythWukong},
    {id:4, description:'Baldurs game', name:'Last of Us 1', position:'Stand', img:'https://image.api.playstation.com/vulcan/ap/rnd/202206/0720/eEczyEMDd2BLa3dtkGJVE9Id.png', smallDesc:'Players control Joel, a smuggler tasked with escorting a teenage girl, Ellie, across a post-apocalyptic United States. The Last of Us is played from a third-person perspective.',price:'54.21', available:'Out now', rating:'16', grade:'4.8', releaseDate: '02/09/22', developer: 'Naughty Dog LLC, Iron Galaxy Studios', publisher:'PlayStation Publishing LLC', windows:true , mac:false, gallery:gameGallery[3].LastOfUs1, SystemRequirmGame:SystemRequirementGame.TheLastOfUs1},
    {id:5, description:'Baldurs game', name:'The Witcher 3 Wild Hunt', position:'Stand', img:'https://image.api.playstation.com/vulcan/ap/rnd/202211/0711/kh4MUIuMmHlktOHar3lVl6rY.png', smallDesc:' Action role-playing game with a third-person perspective. Players control Geralt of Rivia, a monster slayer known as a Witcher. Geralt walks, runs, rolls and dodges, and (for the first time in the series) jumps, climbs and swims.',price:'	39.99', available:'Out now', rating:'18', grade:'5.0', releaseDate: '18/05/15', developer: 'CD PROJEKT RED', publisher:'CD PROJEKT RED', windows:true , mac:false, gallery:gameGallery[4].TheWitcher3, SystemRequirmGame:SystemRequirementGame.TheWitcher3},
    {id:6, description:'Baldurs game', name:'Red Dead Redemption 2', position:'Stand', img:'https://image.api.playstation.com/cdn/UP1004/CUSA03041_00/Hpl5MtwQgOVF9vJqlfui6SDB5Jl4oBSq.png', smallDesc:'After a robbery goes badly wrong in the western town of Blackwater, Arthur Morgan and the Van der Linde gang are forced to flee.',price:'55.68', available:'Out now', rating:'18', grade:'5.0', releaseDate: '05/12/19', developer: 'Rockstar Games', publisher:'Rockstar Games', windows:true , mac:false, gallery:gameGallery[5].RDR2, SystemRequirmGame:SystemRequirementGame.RedDeadRedemption2},
    {id:6, description:'Hades II Roguelite', name:'Hades II', position:'scroll', img:'https://www.goha.ru/s/E:BQ/FZ/hHZBGMyv11.jpg', smallDesc:' Hades II is a roguelike dungeon crawler game. Set "sometime" after the events of Hades in the same universe, the sequel stars Melinoë, Princess of the Underworld and sister to the protagonist of the first game, Zagreus.',price:'29.07', available:'Out now', rating:'not', grade:'4.9', releaseDate: '06/05/24', developer: 'Supergiant Games', publisher:'Supergiant Games', windows:true , mac:true, gallery:gameGallery[5].RDR2, SystemRequirmGame:SystemRequirementGame.RedDeadRedemption2},
]

export const MdxInfoGame = [
    {game:'God of War Ragranok',text:  `
    # Kratos and Atreus embark on a mythic journey for answers before Ragnarök arrives – now on PC.

    From Santa Monica Studio comes the sequel to the critically acclaimed God of War (2018). Embark on an epic and heartfelt journey as Kratos and Atreus struggle with holding on and letting go. Brought to PC by Jetpack Interactive.
    
    Against a backdrop of Norse Realms torn asunder by the fury of the Aesir, they’ve been trying their utmost to undo the end times. But despite their best efforts, Fimbulwinter presses onward.
    
    Witness the changing dynamic of the father-son relationship as they fight for survival; Atreus thirsts for knowledge to help him understand the prophecy of “Loki”, as Kratos struggles to break free of his past and be the father his son needs.
    
    See for yourself how fate will force a choice upon them: between their own safety or the safety of the realms. All the while, hostile Asgardian forces assemble…
    
    - Venture through all Nine Realms towards the prophesied battle that will end the world.
    
    - Vanquish Norse gods and monsters alike in fluid, expressive combat.
    
    - Explore in wonder through stunning mythological landscapes.
    PC features:
    
    - Live and breathe every battle in 4K, with potential for unlocked frame rates.¹
    
    - View even more of the action with support for Ultrawide (21:9) and Super Ultrawide (32:9) aspect ratios.¹
    
    - Bask in the beautiful worlds you travel through, brought to life by stunning art direction and arresting attention to detail.
    
    - Behold enhanced reflections, lighting and higher fidelity shadows, as well as increased geometric detail.²
    
    - Witness every detail of this epic Norse war with upscaling and frame generation technologies, including NVIDIA DLSS 3.7, AMD FSR 3.1 and Intel XeSS 1.2.²
    
    - Feel your journey through the Norse realms, made possible by immersive haptic feedback and adaptive trigger functionality.³
    
    - Or choose mouse and keyboard, with fully customizable options tailored to your desired control scheme.
    
    - Benefit from improved control latency via NVIDIA Reflex support.³
    
    - Take advantage of highly accurate, spatial 3D Audio; hear enemies approaching from any direction, including from above and below you.⁴
    
    ## God of War Ragnarök: Valhalla add-on included⁵
    
    Master Thyself. To uncover the mysteries within, Kratos must delve into Valhalla facing challenges of mind and body.
    
    After the events of Ragnarök, Kratos sees a path for himself he never thought possible.
    
    Accompanied only by Mimir, Kratos embarks on a deeply personal and reflective journey that pushes him to master mind and body as he is confronted with the challenges of Valhalla in an unravelling, replayable adventure that blends the beloved combat from God of War Ragnarök with brand-new elements inspired by the roguelite genre.
  `,},
  {game:'Baldurs gate 3',text: `
  # Assemble your party and return to the Forgotten Realms. 
  A tale of friendship and betrayal, survival and sacrifice, and the sweet call of absolute power awaits you.

  Your brain has become a vessel for a mind flayer, and it awakens mysterious, terrifying abilities within you. Resist the parasite and turn the darkness against itself – or surrender to evil and become its embodiment.
  
  A next-generation role-playing game set in the Dungeons & Dragons universe from the creators of Divinity: Original Sin 2.
  
  ## Gather your party

  Choose from 12 classes and 11 races from the D&D Player's Handbook. Create your own character with any of the story heroes, or embrace your own dark desires with the Dark Temptation, a unique story hero with its own unique gameplay mechanics but otherwise fully customizable. No matter who you become, adventure, loot, battle, and love await you in the Forgotten Realms and beyond. Gather your party and adventure online with up to four players

  ## No adventure will be the same

  The Forgotten Realms is a vast, detailed, and diverse world, with secrets aplenty in almost every inch: verticality is not a luxury here, but an integral part of the adventure. Sneak in the shadows, swim in pools, push objects, jump and climb everything in sight, from the depths of the Underdark to the glittering roofs of Baldur's Gate. Every choice you make moves your adventure forward, every decision will leave its mark on the world. Create your own legacy, make friends and enemies, solve problems your own way. No two playthroughs will be the same.

Online play in a group of up to 4 players Join forces in battle to attack the enemy at the same time, or split the squad to do your own things and tasks. Together, develop the perfect campaign plan ... or introduce an element of chaos into it at the most unexpected moment for your comrades. Interpersonal relationships are a tricky thing. Especially with a parasite in your brain.

## Heroes with a story The game has seven heroes with a story.
 Each of them has their own unique traits, desires, plans and views on the world. Each storyline is intertwined with the overall plot, and your choice determines how it will end: salvation, victory, defeat, redemption... There are countless possibilities. Play as one of the heroes with a story or take them into the squad as companions.

## Modernized turn-based mode Based on the 5th edition of D&D.
 Team initiative, advantages and disadvantages, rolls for modifiers, as well as combat cameras, expanded interaction with surrounding objects and a new level of flexibility that rewards the smart and far-sighted - try and judge for yourself. Three difficulty levels will allow you to adjust the severity of the battle to your taste. The cheater's dice will shift the balance of power in your favor, and if you, on the contrary, want to complicate the task, the tactical mode will do it perfectly.

## Unprecedented Depth and Scale 11 playable races (human, githyanki, half-orc, dwarf, elf, drow, tiefling, halfling, half-elf, gnome, dragonborn) and 31 subraces, 12 classes, and 46 subclasses. 
Over 600 spells and actions give you nearly unlimited freedom to interact with a lovingly crafted world where exploration is rewarded and the path is not limited by anything but the player’s own choices. Our unique character creation system provides unprecedented depth and responsiveness: whoever you are, you will leave a lasting mark on the game all the way to 12th level. Over 174 hours of cinematics illustrate nearly every possible choice you could make, so every playthrough will be visually different.

## Deep and Complex Romance With war looming over the city and the mind flayers marching toward Baldur’s Gate, you can certainly try to survive alone, but it’s easier with friends. 
How and with whom to be friends (and not only), depends only on you, and there will be no shortage of living, real candidates in the game. Each companion has their own beliefs about morality, and no one will be embarrassed to tell you what they think about this or that decision of yours. What are you ready to sacrifice for the sake of loyalty to your ideas? Will you allow love to influence your choice? Friendship and love on the road to Baldur's Gate will brighten up your moments of rest in the camp, and add weight to many decisions that will stand before you.
  `},
  {game:'The Witcher 3 Wild Hunt', text:`
  # ABOUT THE GAME
You are Geralt of Rivia, mercenary monster slayer. Before you stands a war-torn, monster-infested continent you can explore at will. Your current contract? Tracking down Ciri — the Child of Prophecy, a living weapon that can alter the shape of the world.

The Complete Edition contains the base game, offering a huge, over 100-hour long, open-world adventure, as well as both of its massive story expansions: Hearts of Stone & Blood and Wine worth an extra 50 hours of gameplay!

It also comes with all additional content released for the game, alongside new features and items, including a built-in Photo Mode, swords, armor, and alternate outfits inspired by The Witcher Netflix series — and more!

## UPDATED FOR A NEW GENERATION
Behold the dark fantasy world of the Continent like never before! This edition of The Witcher 3: Wild Hunt has been enhanced with numerous visual and technical improvements, including vastly improved level of detail, a range of community created and newly developed mods for the game, real-time ray tracing, and more — all implemented with the power of modern PCs in mind.

## PLAY AS A HIGHLY TRAINED MONSTER SLAYER FOR HIRE
Trained from early childhood and mutated to gain superhuman skills, strength, and reflexes, witchers are a counterbalance to the monster-infested world in which they live.
- Gruesomely destroy foes as a professional monster hunter armed with a range of upgradeable weapons, mutating potions, and combat magic.
- Hunt down a wide variety of exotic monsters, from savage beasts prowling mountain passes to cunning supernatural predators lurking in the shadowy back alleys of densely populated cities.
- Invest your rewards to upgrade your weaponry and buy custom armor, or spend them on horse races, card games, fist fighting, and other pleasures life brings.

## EXPLORE A MORALLY AMBIGUOUS FANTASY OPEN WORLD
Built for endless adventure, the massive open world of The Witcher sets new standards in terms of size, depth, and complexity.
- Traverse a fantastical open world: explore forgotten ruins, caves, and shipwrecks, trade with merchants and dwarven smiths in cities, and hunt across the open plains, mountains, and seas.
- Deal with treasonous generals, devious witches, and corrupt royalty to provide dark and dangerous services.
- Make choices that go beyond good & evil, and face their far-reaching consequences.

## TRACK DOWN THE CHILD OF PROPHECY
Take on the most important contract of your life: to track down the child of prophecy, the key to saving or destroying this world.
- In times of war, chase down the child of prophecy, a living weapon foretold by ancient elven legends.
- Struggle against ferocious rulers, spirits of the wilds, and even a threat from beyond the veil – all hell-bent on controlling this world.
- Define your destiny in a world that may not be worth saving.
  `},
  {game:'Red Dead Redemption 2',text:`
 # Red Dead Redemption 2
Includes Red Dead Redemption 2: Story Mode and Red Dead Online.

Winner of over 175 Game of the Year Awards and recipient of over 250 perfect scores, Red Dead Redemption 2 is an epic tale of honor and loyalty at the dawn of the modern age.

America, 1899. Arthur Morgan and the Van der Linde gang are outlaws on the run. With federal agents and the best bounty hunters in the nation massing on their heels, the gang must rob, steal and fight their way across the rugged heartland of America in order to survive. As deepening internal divisions threaten to tear the gang apart, Arthur must make a choice between his own ideals and loyalty to the gang who raised him.

Red Dead Redemption 2 also includes the shared living world of Red Dead Online – forge your own path as you battle lawmen, outlaw gangs and ferocious wild animals to build a life on the American frontier. Build a camp, ride solo or form a posse and explore everything from the snowy mountains in the North to the swamps of the South, from remote outposts to busy farms and bustling towns. Chase down bounties, hunt, fish and trade, search for exotic treasures, run your own underground Moonshine distillery, or become a Naturalist to learn the secrets of the animal kingdom and much more in a world of astounding depth and detail – includes all new features, gameplay content and additional enhancements released since launch.
  `},
  {game:'Black Myth:Wukong', text:`
  # ABOUT THIS GAME
Black Myth: Wukong is an action RPG based on Chinese mythology. Its plot is based on Journey to the West, one of the four classic novels of Chinese literature. As the Chosen One, you will embark on an adventure full of trials and wonders, in which you will have to lift the veil of secrecy over the great legend.

## Explore fabulous lands

“An invisible world of shining wonders has opened up,
A new picture at every turn.”

Discover an amazing world built on the mythology of ancient China!
As the Chosen One, you will walk through the picturesque places mentioned in Journey to the West and create a new epic yourself.

## Fight powerful enemies from the pages of the novel and beyond

“The monkey hero will prove to his enemies:
No wonder he was chosen by fate itself.”

One of the characteristic features of the "Journey to the West" is the clashes of heroes with enemies of all kinds and stripes.
As a fearless Chosen One, you are destined to fight them in fierce battles until your last breath.

## Master the art of spell-weaving

"In battle, the hero will be helped by talents and charms;
His enemies will not escape reprisal."

Spells, transformations and enchanted items, not always compatible with each other, have long been part of the combat arsenal of heroes of Chinese mythology.
In addition to the art of wielding a staff, the Chosen One has access to various combinations of spells, skills, weapons and equipment. You are free to choose your own strategy that will allow you to emerge victorious from each battle.

## Find out what is in the hearts of others

"In every soul - both meek and rebellious,
The fire of stories of past life burns."

Ferocity and cunning are not the only traits inherent in your enemies. Behind them lies a complex mosaic of experiences, trials and sights that made these characters who they are. The Chosen One will not only have to fight enemies, but also experience feelings that do not leave them to this day: love, hate, thirst for profit, malic
  `},
  {game:'Last of Us 1', text:`
  # ABOUT THIS GAME
Experience a dramatic story of unforgettable characters in The Last of Us™, winner of over 200 Game of the Year awards.

In a world where civilization has fallen and the infected and hardened survivors are running amok, Joel, a tortured hero, must rescue 14-year-old Ellie from a military quarantine zone. Little did he know that this small task would turn into a dangerous adventure across the country.
Includes the full single-player campaign of The Last of Us and the famous Left Behind prequel, which tells the story of the events that changed the lives of Ellie and her best friend Riley forever.

## Made for PC
The Last of Us™: Part 1 PC version takes advantage of many of the benefits of personal computers, bringing the unforgettable and dangerous adventures of Ellie and Joel even closer to reality. This version of The Last of Us™: Part 1 is specially optimized for PC and includes a number of features that improve usability. Part 1 supports AMD FSR 2.2 and Nvidia DLSS Super Resolution* technologies, vertical sync and frame rate capping, as well as adjustments to texture quality, shadows and reflections, ambient occlusion and more.

As PC users travel with Joel and Ellie, they will be able to admire the beautiful and ominous post-apocalyptic landscapes in full 4K resolution**. The rugged streets of Boston, Bill's lush town, and other corners of the United States are recreated in detail with full support for widescreen monitors with an aspect ratio of 21:9 Ultrawide and 32:9 Super Ultrawide.
As you sneak through abandoned houses, search cabinets for supplies, and defend your life in battle, you will always be on your guard thanks to surround sound: rustling leaves, the crack of crushed glass, and the footsteps of enemies who decided to set up an ambush will help you spot danger in time***.

## AMD Fidelity FX Super Resolution 2
This temporal scaling technology from AMD increases the game's frame rate, helping you fight for Ellie and Joel's life. Using the most advanced algorithms, FSR 2 delivers high resolution and graphic quality in The Last of Us: Part 1 on many compatible graphics cards.

## Peripheral Support
The Last of Us Part 1 PC version supports the DualSense controller via a wired connection. With haptic feedback and dynamic trigger force, players will be able to feel enemy hits, tank treads, and more. Support for the DualShock 4 controller and a range of other gaming devices, as well as keyboard and mouse, will allow everyone to choose the control method that suits their personal play style. The PC version includes new control customization features, including remapping any commands, assigning two actions to the same key or mouse button, and an adaptive mode that allows you to use both keyboard and controller simultaneously. In addition, the PC version includes all the special features of The Last of Us Part 1, allowing you to customize your gameplay based on your specific needs and preferences.
  `}
]


export default GameStore