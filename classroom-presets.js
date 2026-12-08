/* Original classroom recommendations; not official game rules or integrations. */
window.ForgeClassroomPresets = Object.freeze([
 ['fortnite-regular','Fortnite – Regular','Battle royale','placement','high',1,'Placement after each match','Use the same playlist and agreed rules. Enter finishing order; track eliminations separately.'],
 ['fortnite-creative','Fortnite – Creative','Battle royale','single','series',1,'Game wins','Choose a creative map, then agree on a win condition. Teams are optional.'],
 ['fortnite-festival','Fortnite – Festival','Skill challenges','placement','high',1,'Song score','Use the same song, instrument, difficulty and attempts. Rank each heat by score.'],
 ['skate','Skate','Skill challenges','placement','high',1,'Trick score','Use the same challenge and time limit. Rank results by trick score.'],
 ['rocket-league-competitive','Rocket League – Competitive','Team & versus','double','series',3,'Game wins','Use private matches and agree on team size. Competitive is a classroom preset, not ranked matchmaking.'],
 ['pinball-fx','Pinball FX','Skill challenges','placement','high',1,'Table score','Use the same table and settings. Rank players by their score for each heat.'],
 ['fishing-planet','Fishing Planet','Skill challenges','placement','high',1,'Total weight or fish count','Choose a location, time limit and one measurement before starting. Rank each heat.'],
 ['rocket-league-regular','Rocket League – Regular','Team & versus','round','high',2,'Goals','Use private games, with agreed team size and match duration. Higher goals wins.'],
 ['marvel-rivals','Marvel Rivals','Team & versus','single','series',6,'Game wins','Use a supported custom match and agree on map and team size.'],
 ['super-smash-bros','Super Smash Bros.','Team & versus','double','series',1,'Game wins','Agree on stock count, stage rules, items and series length.'],
 ['apex-legends','Apex Legends','Battle royale','placement','high',3,'Placement after each match','Use a supported lobby or agreed challenge; rank squads by finishing order.'],
 ['valorant','Valorant','Team & versus','single','series',5,'Game wins','Agree on mode, map, teams and match length. Use supported private play.'],
 ['mario-kart','Mario Kart Racing','Racing & party','placement','high',1,'Race placement','Use the same track set, rules and number of races. Enter finishing order after each heat.'],
 ['fall-guys','Fall Guys','Racing & party','placement','high',1,'Finishing placement','Use comparable rounds. Agree on a tiebreak before starting.'],
 ['pubg','PUBG: Battlegrounds','Battle royale','placement','high',1,'Placement after each match','Agree on solo, duo or squad and available lobby rules. Rank results by placement.'],
 ['hogwarts-legacy','Hogwarts Legacy','Skill challenges','placement','low',1,'Completion time','A solo challenge, not multiplayer: use the same task and measure time in seconds.'],
 ['orcs-must-die-3','Orcs Must Die! 3','Skill challenges','placement','high',1,'Score or waves completed','Use the same map and difficulty. Agree on one measurement and comparable attempts.'],
 ['bloons-td6','Bloons TD 6','Skill challenges','placement','high',1,'Rounds survived','Use the same map, mode, difficulty and restrictions. Rank by rounds or agreed score.'],
 ['pixel-gun-3d','Pixel Gun 3D','Team & versus','round','high',1,'Eliminations or points','Agree on private game mode, team size and one score metric.'],
 ['pokemon-unite','Pokémon Unite','Team & versus','single','series',5,'Game wins','Use agreed custom match rules and available team size.']
].map(([id,name,category,format,mode,teamSize,metric,help])=>Object.freeze({id,name,category,format,mode,teamSize,metric,help,image:`${typeof window!=='undefined'&&window.google?.script?.run?'https://jkramer-cloud.github.io/bracket-forge/':''}assets/classroom-games/${id}.webp`})));
