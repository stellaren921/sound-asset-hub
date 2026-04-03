// ===== BGM LIBRARY (94 tracks from vibe music) =====
const BGM_LIBRARY = [
  // Root level (general/cross-genre)
  { cat: "通用/跨类型", name: "Rhythm", file: "Rhythm(32s).wav", genre: ["音游节奏"] },
  { cat: "通用/跨类型", name: "Beautifully Hardcore", file: "Beautifully hardcore(32s).wav", genre: ["动作","硬核"] },
  { cat: "通用/跨类型", name: "Drift Racing Wind", file: "Drift Racing Wind(32s).wav", genre: ["竞速"] },
  { cat: "通用/跨类型", name: "Musical Game Excitement 4", file: "Musical game excitement_4(32s).wav", genre: ["音游节奏"] },
  { cat: "通用/跨类型", name: "Platform Jumping 1", file: "Platform Jumping_1(32s).wav", genre: ["平台跳跃"] },
  { cat: "通用/跨类型", name: "Warm-hearted Healing Storyline", file: "Warm-hearted and healing storyline(32s).wav", genre: ["叙事","治愈"] },
  { cat: "通用/跨类型", name: "General Atmosphere 1", file: "General atmosphere_1(32s).wav", genre: ["通用氛围"] },
  { cat: "通用/跨类型", name: "Light Combat Battle", file: "Light combat battle(32s).wav", genre: ["战斗","轻度"] },
  { cat: "通用/跨类型", name: "Entertainment 6", file: "Entertainment_6(32s).wav", genre: ["休闲娱乐"] },
  { cat: "通用/跨类型", name: "Happy Hardcore", file: "Happy Hardcore(32s).wav", genre: ["动作","硬核"] },
  { cat: "通用/跨类型", name: "Hardcore Battle Mode", file: "Hardcore battle mode(32s).wav", genre: ["战斗","硬核"] },
  { cat: "通用/跨类型", name: "Horse Racing Competition 1", file: "Horse racing competition_1(32s).wav", genre: ["竞速","体育"] },
  { cat: "通用/跨类型", name: "Fresh and Healing Exploration", file: "Fresh and Healing Exploration(32s).wav", genre: ["探索","治愈"] },
  { cat: "通用/跨类型", name: "Wang Dao's Passionate Spirit", file: "Wang Dao's Passionate Spirit(32s).wav", genre: ["热血","RPG"] },
  { cat: "通用/跨类型", name: "Musical Game Excitement 3", file: "Musical game excitement_3(32s).wav", genre: ["音游节奏"] },
  { cat: "通用/跨类型", name: "Musical Game Excitement 2", file: "Musical game excitement_2(32s).wav", genre: ["音游节奏"] },
  { cat: "通用/跨类型", name: "Sweet, Lively, and Casual", file: "Sweet, lively, and casual(32s).wav", genre: ["休闲娱乐","治愈"] },
  { cat: "通用/跨类型", name: "Entertainment 5", file: "Entertainment_5(32s).wav", genre: ["休闲娱乐"] },
  { cat: "通用/跨类型", name: "Entertainment 4", file: "Entertainment_4(32s).wav", genre: ["休闲娱乐"] },
  { cat: "通用/跨类型", name: "Platform Jumping 2", file: "Platform Jumping_2(32s).wav", genre: ["平台跳跃"] },
  { cat: "通用/跨类型", name: "General Atmosphere 2", file: "General atmosphere_2(32s).wav", genre: ["通用氛围"] },
  { cat: "通用/跨类型", name: "General Atmosphere 3", file: "General atmosphere_3(32s).wav", genre: ["通用氛围"] },
  { cat: "通用/跨类型", name: "Musical Game Excitement 1", file: "Musical game excitement_1(32s).wav", genre: ["音游节奏"] },
  { cat: "通用/跨类型", name: "Horse Racing Competition 2", file: "Horse racing competition_2(32s).wav", genre: ["竞速","体育"] },
  { cat: "通用/跨类型", name: "Horse Racing Competition 3", file: "Horse racing competition_3(32s).wav", genre: ["竞速","体育"] },
  { cat: "通用/跨类型", name: "Entertainment 2", file: "Entertainment_2(32s).wav", genre: ["休闲娱乐"] },
  { cat: "通用/跨类型", name: "Entertainment 3", file: "Entertainment_3(32s).wav", genre: ["休闲娱乐"] },
  // Growth-oriented
  { cat: "养成类", name: "Pets, Creature Cultivation", file: "Growth-oriented category/Pets, Creature Cultivation(32s).wav", genre: ["养成","RPG"] },
  { cat: "养成类", name: "Character Development", file: "Growth-oriented category/Character Development(32s).wav", genre: ["养成","RPG"] },
  // Simulation Management
  { cat: "模拟经营类", name: "City, Farm Management", file: "Simulation Management Type/City, farm management(32s).wav", genre: ["模拟经营"] },
  { cat: "模拟经营类", name: "Industry, Construction, Operation", file: "Simulation Management Type/Industry, construction, operation(32s).wav", genre: ["模拟经营"] },
  { cat: "模拟经营类", name: "The Sims", file: "Simulation Management Type/The Sims(32s).wav", genre: ["模拟经营"] },
  // Rhythmic Brainwashing
  { cat: "洗脑节奏类", name: "Rhythmic Brainwashing 1", file: "Rhythmic Brainwashing Type/1(32s).wav", genre: ["音游节奏","休闲娱乐"] },
  { cat: "洗脑节奏类", name: "Rhythmic Brainwashing 2", file: "Rhythmic Brainwashing Type/2(32s).wav", genre: ["音游节奏","休闲娱乐"] },
  { cat: "洗脑节奏类", name: "Rhythmic Brainwashing 3", file: "Rhythmic Brainwashing Type/3(32s).wav", genre: ["音游节奏","休闲娱乐"] },
  { cat: "洗脑节奏类", name: "Rhythmic Brainwashing 4", file: "Rhythmic Brainwashing Type/4(32s).wav", genre: ["音游节奏","休闲娱乐"] },
  // Racing (RAC)
  { cat: "竞速类 (RAC)", name: "Cartoon Racing", file: "Sprint category/Cartoon Racing(32s).wav", genre: ["竞速"] },
  { cat: "竞速类 (RAC)", name: "Realistic Racing", file: "Sprint category/Realistic Racing(32s).wav", genre: ["竞速"] },
  { cat: "竞速类 (RAC)", name: "Science Fiction Racing", file: "Sprint category/Science fiction racing(32s).wav", genre: ["竞速","科幻"] },
  // Card Games (CCG/TCG)
  { cat: "卡牌类 (CCG/TCG)", name: "Casino Card", file: "Card games/Casino card(32s).wav", genre: ["卡牌","棋牌"] },
  { cat: "卡牌类 (CCG/TCG)", name: "Magic Cards", file: "Card games/Magic cards(32s).wav", genre: ["卡牌","魔法"] },
  { cat: "卡牌类 (CCG/TCG)", name: "Competitive Card Game", file: "Card games/Competitive Card Game(32s).wav", genre: ["卡牌","竞技"] },
  // Funny & Entertaining
  { cat: "搞笑娱乐类", name: "Funny Entertainment 1", file: "Funny and Entertaining Category/1(32s).wav", genre: ["休闲娱乐","搞笑"] },
  { cat: "搞笑娱乐类", name: "Funny Entertainment 2", file: "Funny and Entertaining Category/2(32s).wav", genre: ["休闲娱乐","搞笑"] },
  { cat: "搞笑娱乐类", name: "Funny Entertainment 3", file: "Funny and Entertaining Category/3(32s).wav", genre: ["休闲娱乐","搞笑"] },
  { cat: "搞笑娱乐类", name: "Funny Entertainment 4", file: "Funny and Entertaining Category/4(32s).wav", genre: ["休闲娱乐","搞笑"] },
  // Chinese Fantasy
  { cat: "国风仙侠武侠", name: "Fantasy World of Heroes and Magic", file: "Chinese-style fantasy and martial arts genre/Fantasy World of Heroes and Magic(32s).wav", genre: ["国风","武侠","RPG"] },
  // Action (ACT)
  { cat: "动作类 (ACT)", name: "Science Fiction Action 2", file: "Action category/Science fiction action_2(32s).wav", genre: ["动作","科幻"] },
  { cat: "动作类 (ACT)", name: "Hardcore Action 1", file: "Action category/Hardcore action_1(32s).wav", genre: ["动作","硬核"] },
  { cat: "动作类 (ACT)", name: "Martial Arts Action 1", file: "Action category/Martial arts action_1(32s).wav", genre: ["动作","武侠"] },
  { cat: "动作类 (ACT)", name: "Hardcore Action 2", file: "Action category/Hardcore action_2(32s).wav", genre: ["动作","硬核"] },
  { cat: "动作类 (ACT)", name: "Hardcore Action 3", file: "Action category/Hardcore action_3(32s).wav", genre: ["动作","硬核"] },
  { cat: "动作类 (ACT)", name: "Science Fiction Action 1", file: "Action category/Science fiction action_1(32s).wav", genre: ["动作","科幻"] },
  // RPG
  { cat: "角色扮演 (RPG)", name: "Dark Theme RPG 1", file: "Role-playing category/Dark theme RPG_1(32s).wav", genre: ["RPG","暗黑"] },
  { cat: "角色扮演 (RPG)", name: "Open World RPG 1", file: "Role-playing category/Open world RPG_1(32s).wav", genre: ["RPG","开放世界"] },
  { cat: "角色扮演 (RPG)", name: "Western-style Fantasy RPG", file: "Role-playing category/Western-style fantasy RPG(32s).wav", genre: ["RPG","西幻"] },
  { cat: "角色扮演 (RPG)", name: "Traditional Japanese RPG 2", file: "Role-playing category/Traditional Japanese style RPG_2(32s).wav", genre: ["RPG","日式"] },
  { cat: "角色扮演 (RPG)", name: "Traditional Japanese RPG 3", file: "Role-playing category/Traditional Japanese style RPG_3(32s).wav", genre: ["RPG","日式"] },
  { cat: "角色扮演 (RPG)", name: "Dark Theme RPG 2", file: "Role-playing category/Dark theme RPG_2(32s).wav", genre: ["RPG","暗黑"] },
  { cat: "角色扮演 (RPG)", name: "Open World RPG 2", file: "Role-playing category/Open world RPG_2(32s).wav", genre: ["RPG","开放世界"] },
  { cat: "角色扮演 (RPG)", name: "Traditional Japanese RPG 1", file: "Role-playing category/Traditional Japanese style RPG_1(32s).wav", genre: ["RPG","日式"] },
  // Placement/Idle
  { cat: "放置类", name: "Leisurely Placement", file: "Placement category/Leisurely placement(32s).wav", genre: ["放置","休闲"] },
  { cat: "放置类", name: "Placement Combat Mode", file: "Placement category/Set up stand-by combat mode(32s).wav", genre: ["放置","战斗"] },
  { cat: "放置类", name: "Traditional Chinese Placement", file: "Placement category/Traditional Chinese Placement(32s).wav", genre: ["放置","国风"] },
  // Puzzle Adventure
  { cat: "解谜冒险类", name: "Escape Room", file: "Puzzle adventure type/Escape Room(32s).wav", genre: ["解谜","冒险"] },
  // Sandbox
  { cat: "沙盒类", name: "Survival Sandbox", file: "Sandbox type/Survival Sandbox(32s).wav", genre: ["沙盒","生存"] },
  { cat: "沙盒类", name: "Create a Sandbox", file: "Sandbox type/Create a sandbox(32s).wav", genre: ["沙盒","创造"] },
  { cat: "沙盒类", name: "Free Sandbox", file: "Sandbox type/Free Sandbox(32s).wav", genre: ["沙盒","自由"] },
  // Entertainment Competition
  { cat: "娱乐竞技类", name: "Entertainment Competition 1", file: "Entertainment Competition Category/1(32s).wav", genre: ["竞技","休闲娱乐"] },
  { cat: "娱乐竞技类", name: "Entertainment Competition 2", file: "Entertainment Competition Category/2(32s).wav", genre: ["竞技","休闲娱乐"] },
  // Metaverse
  { cat: "元宇宙虚拟世界", name: "Metaverse Adventure", file: "Metaverse virtual world category/Metaverse Adventure(32s).wav", genre: ["元宇宙","探索"] },
  // Strategy (SLG)
  { cat: "策略类 (SLG)", name: "Battle Strategy", file: "Strategy category（SLG)/Battle strategy(32s).wav", genre: ["策略","战斗"] },
  { cat: "策略类 (SLG)", name: "Tower Defense Strategy", file: "Strategy category（SLG)/Tower Defense Strategy(32s).wav", genre: ["策略","塔防"] },
  { cat: "策略类 (SLG)", name: "Turn-based Strategy", file: "Strategy category（SLG)/Turn-based strategy(32s).wav", genre: ["策略","回合制"] },
  { cat: "策略类 (SLG)", name: "Business Strategy", file: "Strategy category（SLG)/Business strategy(32s).wav", genre: ["策略","经营"] },
  // Recreational Puzzle
  { cat: "休闲益智类", name: "Elimination / Three-in-One", file: "Recreational Puzzle Games/Elimination, Three-in-One Elimination(32s).wav", genre: ["休闲","消除"] },
  { cat: "休闲益智类", name: "Connect in a Row / Spot Mistakes", file: "Recreational Puzzle Games/Connect in a row, spot the mistakes(32s).wav", genre: ["休闲","益智"] },
  { cat: "休闲益智类", name: "Solving Puzzles / Secret Room", file: "Recreational Puzzle Games/Solving puzzles, a secret room(32s).wav", genre: ["解谜","冒险"] },
  // Combat Sports (FTG)
  { cat: "格斗类 (FTG)", name: "Cartoon Fighting", file: "Combat sports/Cartoon fighting(32s).wav", genre: ["格斗","卡通"] },
  { cat: "格斗类 (FTG)", name: "National Style Wrestling", file: "Combat sports/National style wrestling(32s).wav", genre: ["格斗","国风"] },
  { cat: "格斗类 (FTG)", name: "Hardcore Fighting", file: "Combat sports/Hardcore fighting(32s).wav", genre: ["格斗","硬核"] },
  // ARPG
  { cat: "动作角色扮演 (ARPG)", name: "Dark Theme ARPG", file: "Action Role-Playing Games（ARPG)/Dark theme  ARPG1(32s).wav", genre: ["ARPG","暗黑"] },
  // MMORPG
  { cat: "多人在线RPG", name: "Copy Battle Group", file: "Multi-player online role-playing games/Copy battle group(32s).wav", genre: ["MMORPG","副本"] },
  { cat: "多人在线RPG", name: "Field Exploration", file: "Multi-player online role-playing games/Field exploration(32s).wav", genre: ["MMORPG","探索"] },
  { cat: "多人在线RPG", name: "Main City / Safe Zone", file: "Multi-player online role-playing games/Main City, Safe Zone(32s).wav", genre: ["MMORPG","主城"] },
  // Sports (SPG)
  { cat: "体育类 (SPG)", name: "Soccer Sports", file: "Sports category（SPG)/Soccer sports(32s).wav", genre: ["体育","足球"] },
  { cat: "体育类 (SPG)", name: "Leisure Sports", file: "Sports category（SPG)/Leisure Sports(32s).wav", genre: ["体育","休闲"] },
  { cat: "体育类 (SPG)", name: "Extreme Sports", file: "Sports category（SPG)/Extreme Sports(32s).wav", genre: ["体育","极限"] },
  // Horror
  { cat: "恐怖惊悚类", name: "Psychological Terror", file: "Horror and Thriller genres/Psychological terror(32s).wav", genre: ["恐怖","心理"] },
  { cat: "恐怖惊悚类", name: "Survival Horror", file: "Horror and Thriller genres/Survival Horror(32s).wav", genre: ["恐怖","生存"] },
  // Shooting (FPS/TPS) under Simulation Management
  { cat: "射击类 (FPS/TPS)", name: "Tactical Shooting", file: "Simulation Management Type/Shooting category/Tactical shooting(32s).wav", genre: ["射击","战术"] },
  { cat: "射击类 (FPS/TPS)", name: "Leisure Shooting", file: "Simulation Management Type/Shooting category/Leisure shooting(32s).wav", genre: ["射击","休闲"] },
  { cat: "射击类 (FPS/TPS)", name: "Science Fiction Shooting", file: "Simulation Management Type/Shooting category/Science fiction shooting(32s).wav", genre: ["射击","科幻"] },
  { cat: "射击类 (FPS/TPS)", name: "Hardcore Competition", file: "Simulation Management Type/Shooting category/Hardcore competition(32s).wav", genre: ["射击","硬核"] }
];

// Game type to SFX category mapping
const GAME_TYPE_MAP = [
  { type: "平台跳跃", icon: "🦘", sfx: ["24_platform","2_foley","11_stinger","1_ui"], bgmCats: ["通用/跨类型"] },
  { type: "动作游戏", icon: "⚔️", sfx: ["3_combat","2_foley","5_magic","8_disaster","11_stinger"], bgmCats: ["动作类 (ACT)"] },
  { type: "角色扮演", icon: "🎮", sfx: ["20_rpg","3_combat","5_magic","6_item","13_creature","2_foley"], bgmCats: ["角色扮演 (RPG)","动作角色扮演 (ARPG)"] },
  { type: "射击游戏", icon: "🔫", sfx: ["3_combat","19_stg","7_vehicle","10_cyber"], bgmCats: ["射击类 (FPS/TPS)"] },
  { type: "竞速游戏", icon: "🏎️", sfx: ["7_vehicle","12_sports","11_stinger"], bgmCats: ["竞速类 (RAC)"] },
  { type: "格斗游戏", icon: "🥊", sfx: ["3_combat","2_foley","11_stinger"], bgmCats: ["格斗类 (FTG)"] },
  { type: "策略塔防", icon: "🏰", sfx: ["22_tower","3_combat","5_magic"], bgmCats: ["策略类 (SLG)"] },
  { type: "模拟经营", icon: "🏪", sfx: ["25_sim","16_farm","9_building","1_ui"], bgmCats: ["模拟经营类"] },
  { type: "休闲益智", icon: "🧩", sfx: ["14_casual","1_ui","11_stinger"], bgmCats: ["休闲益智类","搞笑娱乐类"] },
  { type: "音游节奏", icon: "🥁", sfx: ["21_rhythm","11_stinger","1_ui"], bgmCats: ["洗脑节奏类"] },
  { type: "棋牌桌游", icon: "♟️", sfx: ["18_board","1_ui","11_stinger"], bgmCats: ["卡牌类 (CCG/TCG)"] },
  { type: "体育竞技", icon: "⚽", sfx: ["12_sports","2_foley","11_stinger"], bgmCats: ["体育类 (SPG)"] },
  { type: "Roguelike", icon: "💀", sfx: ["23_rogue","3_combat","5_magic","6_item"], bgmCats: [] },
  { type: "AVG视觉小说", icon: "📖", sfx: ["26_avg","15_narrative","1_ui"], bgmCats: [] },
  { type: "沙盒生存", icon: "⛏️", sfx: ["16_farm","9_building","4_ambient","6_item","8_disaster"], bgmCats: ["沙盒类"] },
  { type: "恐怖惊悚", icon: "👻", sfx: ["4_ambient","9_building","15_narrative"], bgmCats: ["恐怖惊悚类"] },
  { type: "科幻赛博", icon: "🤖", sfx: ["10_cyber","7_vehicle","19_stg"], bgmCats: [] },
  { type: "古风武侠", icon: "🏯", sfx: ["17_era","3_combat","5_magic","13_creature"], bgmCats: ["国风仙侠武侠"] },
  { type: "多人在线", icon: "🌐", sfx: ["3_combat","2_foley","5_magic","4_ambient"], bgmCats: ["多人在线RPG","娱乐竞技类"] },
  { type: "放置挂机", icon: "⏳", sfx: ["1_ui","11_stinger","14_casual"], bgmCats: ["放置类"] }
];
