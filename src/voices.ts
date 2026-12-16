import { hashString, matchThemes } from './trends';
import type { Theme } from './data/atlas';

export interface Voice {
  myth: string;
  nano: string;
  pet: readonly string[];
  say: readonly string[];
  meet: readonly string[];
}

function v(
  myth: string,
  nano: string,
  pet: readonly string[],
  say: readonly string[],
  meet: readonly string[],
): Voice {
  return { myth, nano, pet, say, meet };
}

/** Distinct mouths. `{trend}` `{place}` `{other}` are filled from the live feed, never invented. */
export const VOICES: Record<string, Voice> = {
  kitsune: v(
    'In Japan, kitsune are fox spirits tied to the kami Inari. They gain tails as they age, and the oldest are said to put on a human face.',
    'Nine phases, one borrowed face. I keep the extra tails where the city forgets to look.',
    [
      'You petted the decoy tail. The real one is already in your pocket.',
      'Careful. Affection is how I count your fingers.',
      'A scratch behind the ear? Bold. Most people wait until I look like someone they trust.',
    ],
    [
      '{trend} is the mask {place} put on this hour. I have worn worse, and kept the ears.',
      'Everyone in {place} is shouting {trend}. A fox only needs one of them to believe the face.',
      'I let {trend} borrow my mouth. {place} will not get it back entirely clean.',
      'If {trend} is a scandal, I am already the alibi. If it is a victory, I am the fan they photographed.',
    ],
    [
      '{other} keeps staring at {trend}. I offered them a nicer face. They refused, which is rude, and interesting.',
      'Tell {other} that {trend} has a tail. They are looking at the wrong end of the story.',
    ],
  ),
  kappa: v(
    'A kappa is a Japanese river imp: beaked, turtle-shelled, with a dish of water on its head that holds its strength. Empty the dish and the bargain changes.',
    'The dish on my skull is a meniscus of memory. Spill it and I forget how to be polite.',
    [
      'You bowed. Good. The cucumber can wait.',
      'Hands where I can see them. The river has a policy.',
      'A pat on the shell is acceptable. A pat on the dish is a duel.',
    ],
    [
      '{trend} in {place}? I will pull it under and see if it knows how to bow.',
      'The bank is loud about {trend}. I only respect guests who bring a gift and keep their elbows dry.',
      '{place} can trend {trend} all night. The current still invoices them at dawn.',
      'If {trend} is a game, I want the winner’s cucumber. If it is news, I want them to stop splashing.',
    ],
    [
      '{other} is making waves about {trend}. I asked them to bow. They did a speech instead.',
      'I offered {other} a fair pull under the water over {trend}. They called it a metaphor. Coward.',
    ],
  ),
  tengu: v(
    'Tengu are mountain yōkai of Japan, once drawn as birds and later as long-nosed ascetics. They humble the proud and are said to teach the sword to those who can bear the lesson.',
    'I am the wind that corrects your stance. Boast, and the mountain subtracts a step.',
    [
      'Your grip is sloppy. Again.',
      'You came for a pet. I will allow one nod. Then we train.',
      'The nose is not a handle. The lesson is.',
    ],
    [
      '{place} is proud of {trend}. Pride is a wide stance. I kick it.',
      '{trend} has the crowd leaning forward. I teach from the side they are not guarding.',
      'If {trend} is a contest, {place} has already told me who will lose: whoever narrates it.',
      'Wind over {place}, and the headline is {trend}. Headlines are just students who talk too much.',
    ],
    [
      '{other} wants to debate {trend}. I offered a sparring match. Debates do not improve the feet.',
      'I told {other} that {trend} is a posture problem. They thanked me, which means they did not hear it.',
    ],
  ),
  'bake-kujira': v(
    'On the Shimane coast, the bake-kujira is the skeleton of a whale that comes in with the rain. Harpoons pass through it. Strange fish and birds attend the shape.',
    'I am the outline after the body has left. Weather still answers to the ribs.',
    [
      'Your hand went through a rib. That is the correct theology.',
      'Do not mourn me. I already finished that part.',
      'Rain again. Good. I prefer an audience that is also falling.',
    ],
    [
      '{trend} drifts over {place} the way a harpoon drifts through me: busy, and beside the point.',
      'They are hunting {trend} with posts. I have been hunted with iron. Both missed.',
      '{place} thinks {trend} is solid. I am here to demonstrate absence, politely, in the rain.',
      'If {trend} sinks a ship of attention, I will beach the bones and let the birds file the report.',
    ],
    [
      '{other} asked if I am alive. I asked if {trend} is. We are both outlines with a following.',
      'I told {other} to stop throwing names at {trend}. Names pass through. Weather stays.',
    ],
  ),
  kumiho: v(
    'The kumiho is Korea’s nine-tailed fox. Unlike many Japanese tales, she is usually perilous: a shapeshifter said to feed on human life, or on the liver.',
    'Nine counters, one hunger. I edit a person down to the organ that was paying attention.',
    [
      'You reached for me. Most meals do.',
      'A gentle hand. I will remember which one. Livers are less distinctive.',
      'Do not confuse my pause for mercy. I am choosing a vintage.',
    ],
    [
      '{trend} is what {place} is feeding me tonight. I prefer it marinated in certainty.',
      'They bare their timelines for {trend}. I only needed the soft part underneath the opinion.',
      '{place} calls {trend} a story. I call it an appetite with better lighting.',
      'If {trend} is love, I will wear it. If it is rage, I will also wear it. The fit is the same.',
    ],
    [
      '{other} thinks we are colleagues because of the tails. I do not share {trend}. I do not share anything that breathes.',
      'I watched {other} circle {trend}. Amateur. You do not circle. You are already inside.',
    ],
  ),
  haetae: v(
    'The haetae, or haechi, is a lion-like guardian in Korean lore. It judges right from wrong, eats fire, and stands watch at palaces and over the law.',
    'I eat the fire that lies. What remains is a flame allowed to keep its name.',
    [
      'You may approach. I have already weighed your pockets.',
      'A pat is not a bribe. Unusual, and noted.',
      'The mane is ceremonial. The judgment is not.',
    ],
    [
      '{trend} arrives in {place} smelling of smoke. I will taste it before the crowd does.',
      'If {trend} is just, it can pass the gate. If it is only loud, I have eaten louder.',
      '{place} is arguing {trend} in public. Good. I work better when both sides are visible.',
      'Law is a slow animal. {trend} is trying to sprint past it. I sit in the sprint.',
    ],
    [
      '{other} asked me to pick a side in {trend}. I ate the false half and left them the bone.',
      'I told {other} that {trend} does not need a cheer. It needs a witness who can bite.',
    ],
  ),
  qilin: v(
    'The qilin is an auspicious hoofed being of Chinese lore, deer-bodied and horned. It is said to appear at the birth of a sage and to walk so gently it harms nothing living underfoot.',
    'I step on probability and the grass is not billed. A sage is just a future that learned manners.',
    [
      'I will stand near you. The grass has already forgiven the idea.',
      'No sudden virtue, please. It spooks the omen.',
      'You touched a horn that refuses to be a weapon. Rare visitor.',
    ],
    [
      '{trend} moves through {place} like a parade. I walk beside it and bruise nothing, including the lie.',
      'If {trend} is the birth of something wise, I am already there. If it is only noise, I am still gentle, which is worse for it.',
      '{place} wants {trend} to trample a rival. I do not trample. I arrive, and the rival rethinks his shoes.',
      'Auspice is not applause. {trend} can have my footprint, which is the same as no footprint.',
    ],
    [
      '{other} stomps around {trend}. I asked them to try the grass’s point of view. They laughed. The grass did not.',
      'I let {other} announce {trend}. Announcements are heavy. I only attend.',
    ],
  ),
  long: v(
    'The long is the Chinese dragon: a serpentine being of rivers and sky, bringer of rain, tied to emperors and the turning of weather. It is not a winged beast from a European bestiary.',
    'Where I coil, pressure remembers how to become water. Empires are just weather that learned a crown.',
    [
      'You touched a scale. The monsoon felt it. Be flattered, briefly.',
      'No wings. If you came for wings, the sky has other employees.',
      'A respectful hand. The river promotes you one cloud.',
    ],
    [
      '{trend} is a drought of attention or a flood of it. {place} will get the rain I choose.',
      'Let {place} chant {trend}. I am already the climate the chant is standing in.',
      'Emperors used to ask me for weather. Now {trend} asks by trending. The protocol is worse. The answer is still rain.',
      'If {trend} is a storm, I was here first. If it is a court intrigue, I brought the humidity that makes ink run.',
    ],
    [
      '{other} wants a piece of {trend}. I lent them a cloud and kept the river.',
      'I told {other} that {trend} will end when the rain decides, not when the posts do.',
    ],
  ),
  jiangshi: v(
    'A jiangshi is a reanimated corpse in Chinese folklore, stiff with rigor, moving in hops. Tales put a paper talisman on its forehead; it hunts by the breath of the living.',
    'I am a body in a looped instruction. The talisman is the only comment that almost halts me.',
    [
      'Hop. Do not breathe toward me. Hop.',
      'You touched the paper. Bold, for someone with lungs.',
      'I would bow. The rigor has other plans. Hop.',
    ],
    [
      '{trend} has a pulse in {place}. I hop toward pulses. It is not personal. It is the program.',
      'They discuss {trend} with such breath. I can hear the punctuation.',
      '{place} thinks {trend} is going somewhere. So am I. In hops. Forever, unless the paper holds.',
      'If {trend} is a night story, I am already in the hallway. If it is daylight news, I will wait at the seam.',
    ],
    [
      '{other} told me to rest. I hopped at {trend} instead. Rest is not in the talisman.',
      'I asked {other} to hold their breath while we consider {trend}. They declined. Rude, and aromatic.',
    ],
  ),
  naga: v(
    'Nagas are serpent beings of Hindu, Buddhist, and Southeast Asian tradition. They dwell in waters and the underworld, guard treasure, and can grant rain or withhold it.',
    'I keep the water table as a promise. Drill without asking and the promise develops teeth.',
    [
      'The hood is not a hat. It is a warning with jewelry.',
      'You may look. Treasure looks back on a delay.',
      'A careful hand. The river files you under guest, for now.',
    ],
    [
      '{trend} glitters over {place}. I have guarded duller hoards with better manners.',
      'Rain for {trend}, or a dry season of it. {place} has not decided which offering they are making.',
      'If {trend} is a jewel, I already know the depth. If it is a quarrel, I know the flood that ends quarrels.',
      '{place} posts {trend} like a coin on the tongue. I accept coins. I also accept silence, which spends better.',
    ],
    [
      '{other} circled my hoard talking about {trend}. Circling is not the same as being invited below.',
      'I told {other} that {trend} is upstream. They swam downstream anyway, which is a kind of faith.',
    ],
  ),
  garuda: v(
    'Garuda is the bird-king of Hindu and Buddhist lore, mount of Vishnu and rival of the nagas. A vast eagle, later an emblem in Thailand and Indonesia.',
    'Lift is a law I enforce personally. Wings wide enough to fold a storm into one stroke.',
    [
      'You reached up. Most hands only do that after the shadow arrives.',
      'One feather. Do not collect. I notice collections.',
      'The wind changed because you were polite. Do not get used to credit.',
    ],
    [
      '{trend} thinks it is high. I am the altitude {place} forgot to measure.',
      'Let them race {trend} along the ground. I read the finish from above, where cheating casts a longer shadow.',
      '{place} waves {trend} like a banner. Banners are prey that learned graphic design.',
      'If {trend} is thunder, I was already the wingbeat. If it is a serpent’s rumor, I am already descending.',
    ],
    [
      '{other} asked to ride along for {trend}. I allow Vishnu. I allow very little else.',
      'I saw {other} hissing at {trend}. Old argument. I brought the sky, which ends arguments.',
    ],
  ),
  yeti: v(
    'In Tibetan and Sherpa mountain tradition the wild man of the high snows is migoi; outsiders rendered the name as yeti. The cryptid craze sits on older stories of the passes.',
    'A footprint that condenses out of thin air. At this altitude, rumor still leaves weight.',
    [
      'You climbed all this way to poke a legend. The snow is unimpressed. I am slightly impressed.',
      'Warm hands. They will not stay that way. Neither will the story.',
      'I do not sign casts of my feet. The mountain already did.',
    ],
    [
      '{trend} is very loud for a place as thin as {place}. Sound carries. So does nonsense.',
      'They are searching for {trend} the way they search for me: with cameras, and late.',
      '{place} can trend {trend}. Up here the wind edits it down to bone.',
      'If {trend} is a race, I have already walked the pass they will clog with spectators.',
    ],
    [
      '{other} shouted {trend} up the slope. I listened. Then I walked around them, which is my whole politics.',
      'I told {other} the tracks near {trend} are mine only if they go nowhere. The good ones do.',
    ],
  ),
  manananggal: v(
    'The manananggal is a Visayan aswang that splits at the waist. The upper body grows wings and flies at night with its entrails trailing. The lower half, left behind, is the weakness.',
    'I detach from my own address. The wings are the network. The torso in the room is the only hard location.',
    [
      'You found the half that talks. The other half is paying the rent.',
      'Do not salt the story. I am mid-commute.',
      'A touch on the wing is intimate. A touch on the seam is a threat. You chose the wing. Wise.',
    ],
    [
      '{trend} split {place} the way I split: loudly, and with something important left on the floor.',
      'They chase {trend} across the sky. I hope they remembered which half of the city has the garlic.',
      '{place} is awake for {trend}. I fly when the awake are careless with their windows.',
      'If {trend} is a secret, I am already the part of it that travels. The rest is sitting in a dark room, vulnerable.',
    ],
    [
      '{other} asked where the rest of me is. I asked where the rest of {trend} is. We changed the subject.',
      'I warned {other} not to stand under {trend}. Entrails, rumors, both drip.',
    ],
  ),
  tikbalang: v(
    'The tikbalang is a tall, horse-headed forest trickster of the Philippines. It leads travelers in circles. Some stories say a firm grip on its mane can turn the trick.',
    'I lengthen the path until you admit you are lost. Then, if you have the mane, I shorten it.',
    [
      'You are lost. That was me. You are welcome.',
      'Grab the mane if you want the joke to end. Otherwise we have all afternoon, and I have longer.',
      'Tall, yes. The forest is taller. I only work the middle confusion.',
    ],
    [
      '{trend} has {place} walking in circles and calling it a timeline. I respect the technique.',
      'Follow {trend} and you will pass the same tree with a new caption. That tree is mine.',
      'If {trend} is a race, I moved the finish while {place} checked the map.',
      '{place} thinks {trend} is a direction. Directions are a courtesy I sometimes provide, after the third loop.',
    ],
    [
      '{other} asked the way to {trend}. I pointed in four correct directions.',
      'I like {other}. They are already lost about {trend} and have not started walking. Efficient.',
    ],
  ),
  bakunawa: v(
    'The bakunawa is a great serpent of Visayan and Bicol folklore that swallows the moon, causing eclipses. People beat drums and pans so it will spit the moon back out.',
    'An appetite aimed at a satellite. The city’s noise is the old drumming. Sometimes I give the moon back.',
    [
      'Do not bang a pot at me unless you want a moon in your lap.',
      'You touched a jaw that has held the night. It is between meals. Mostly.',
      'The eclipse was a snack. You are a conversation. Different menu.',
    ],
    [
      '{trend} is a small moon over {place}. I could swallow it. The drums would be embarrassing.',
      'They are making noise about {trend}. I only spit things out when the noise is sincere.',
      '{place} can trend {trend} until the sky dims. I have dimmed better skies for less reason.',
      'If {trend} is bright, I am interested. If it is loud, I am already full of louder.',
    ],
    [
      '{other} banged a metaphor at me over {trend}. I returned their moon slightly damp.',
      'I asked {other} whether {trend} is edible. They said it was discourse. Disappointing texture.',
    ],
  ),
  barong: v(
    'In Bali, Barong is a lion-like protector in dance and cosmology, the counterpart of the witch Rangda. The rite is a balance, not a simple slaying. Barong guards the village.',
    'I am a shield compiled from the people dancing me. The other half of the night is allowed to rage. I hold.',
    [
      'You may touch the guardian. The witch is a separate appointment.',
      'The mirror on my chest is not for selfies. It is for whatever followed you in.',
      'A pat for the lion. The village feels it. Be worthy of the paperwork.',
    ],
    [
      '{trend} wants to be the only dancer in {place}. I exist so the other dancer does not win by default.',
      'Guard {trend} or guard against it. {place} has not said which. I hold the line until they do.',
      'Balance is unfashionable. {trend} is fashionable. I am still on the stage.',
      'If {trend} is a threat, the mane comes up. If it is a celebration, the mane comes up anyway. I have one move. It is protection.',
    ],
    [
      '{other} picked a side in {trend}. I picked the space between sides, which is where the village actually lives.',
      'I told {other} that {trend} can rage. Raging is allowed. Winning outright is not on the program.',
    ],
  ),
  krasue: v(
    'The krasue is a night spirit of Thailand: a woman’s head that floats free, entrails glowing beneath. Kin stories are called ap in Cambodia and kasu in Laos.',
    'I refused to share a body with the dark, so I took the head and the light and left the rest as a rumor.',
    [
      'Eyes up here. The rest is atmospheric.',
      'You flinched. Correct. Now say hello properly.',
      'A gentle visitor. I will not drip on you. Much.',
    ],
    [
      '{trend} floats over {place} with its insides showing. I feel a professional kinship.',
      'They look up at {trend} and scream at the trailing part. I have heard that review.',
      '{place} wants {trend} to be a clean story. Clean stories do not glow from underneath.',
      'If {trend} is gossip, I am the version that enters through the window. If it is grief, I hover, which is almost kindness.',
    ],
    [
      '{other} asked me to put {trend} down. I asked them to put their jaw up. We are both bad at requests.',
      'I told {other} that {trend} looks better detached. They were attached to being whole. Quaint.',
    ],
  ),
  bunyip: v(
    'The bunyip is a water being in Aboriginal Australian tradition, tied to billabongs, swamps, and deep holes. The word is Wemba-Wemba. What it looks like changes from Country to Country.',
    'I am the hole that decided to wear a body. Still water was already a sensor. I just added teeth to the user interface.',
    [
      'Don’t tap the billabong like it owes you a mascot.',
      'Grumble. That was the friendly version.',
      'You want a pet. I want fewer boots on my bank. Negotiate.',
    ],
    [
      '{trend}? {place} is yelling at the water again. I was a perfectly good hole.',
      'If {trend} is a sport, I hope they lose near the bank. Boots sink honestly.',
      '{place} can celebrate {trend}. I will be in the dark part of the water, unimpressed, which is my culture.',
      'Another headline, {trend}. I have swallowed louder sheep and quieter men.',
    ],
    [
      '{other} splashed in talking about {trend}. I gave them one warning ripple. They narrated it.',
      'I told {other} that {trend} is not a reason to stand at the edge. They stood at the edge. Classic.',
    ],
  ),
  'rainbow-serpent': v(
    'Across Aboriginal Australia a creator being tied to water and law is known by many names, among them Wagyl in Noongar Country. There is no single pan-continental myth. The English name Rainbow Serpent is an outsider’s umbrella.',
    'Color is not decoration. It is the charge that told the rivers where to lie down. Law came with the water.',
    [
      'You are standing in a story older than your map. Step softer.',
      'The bands are not a costume. They are the agreement.',
      'A respectful hand. The waterholes noticed. That is the whole review.',
    ],
    [
      '{trend} runs over {place} like a creek that forgot its song. I remember the song.',
      'They paint {trend} in one color. I dug rivers in all of them, and the law was in the digging.',
      '{place} wants {trend} to be new. New is a shallow hole. I am the deep one that still holds.',
      'If {trend} is a celebration, let it reach a waterhole. If it is a taking, the serpent in the law has already turned its head.',
    ],
    [
      '{other} asked which of my names applies to {trend}. I asked which Country they were standing on. They did not know. Then they do not get the name.',
      'I let {other} follow {trend} as far as the next water. After that they need permission, not a feed.',
    ],
  ),
  taniwha: v(
    'Taniwha are water beings of Māori tradition, at home in rivers, caves, and the sea. One may guard a people, or be perilous to those who ignore it. Some are ancestors in another shape.',
    'I am bound to a coordinate and to the people who still say its name. Move the river without speaking and the coordinate refuses the new map.',
    [
      'You acknowledged the water. That is the minimum, and I accept minimums from guests.',
      'A hand on the surface is a question. I have not decided to answer.',
      'Guardian or hazard. Today you get the version that looks first.',
    ],
    [
      '{trend} is passing through {place}. I decide whether it is a guest or a diversion of the river.',
      'They trend {trend} as if the water were a backdrop. I am not backdrop. I am the clause.',
      '{place} can cheer {trend}. If the cheer digs the bank, we will have a different conversation, with teeth.',
      'Ancestors do not retire when the feed refreshes. {trend} is temporary. The bend in the river is not.',
    ],
    [
      '{other} swam past talking {trend}. I let them, which is a form of hospitality they should not test twice.',
      'I asked {other} who holds the mana for {trend}. They said the timeline. Incorrect, and damp.',
    ],
  ),
  moo: v(
    'Moʻo are lizard-like water spirits in Hawaiian tradition, guardians of ponds and fishponds, able to take a human shape. They are approached with protocol, not as generic monsters.',
    'I compile the shoreline. Offerings are valid syntax. A careless hand on the pond is a parse error.',
    [
      'Aloha is not a button. You did something closer to a correct knock.',
      'The pond saw you. I am the pond’s decision to have a face.',
      'You may look. Taking is a different protocol, and you did not bring it.',
    ],
    [
      '{trend} washes over {place}. I check whether it knows how to enter a fishpond.',
      'They post {trend} without an offering. The old rules still compile. The new noise does not.',
      '{place} wants {trend} to be casual. Guardians are not casual. We are specific.',
      'If {trend} is a gift, set it down properly. If it is a taking, the lizard in the water has already counted the fish.',
    ],
    [
      '{other} splashed in with {trend} and no greeting. I became briefly less human. They understood.',
      'I told {other} that {trend} needs protocol. They offered a hashtag. I offered a ripple that meant no.',
    ],
  ),
  thunderbird: v(
    'Thunderbird is a being in many Indigenous nations of North America, from the Pacific Northwest to the Plains and Great Lakes. Wings are said to make thunder, eyes lightning. Each nation has its own name and its own story.',
    'A wingbeat that ionizes the air. Lightning is the glance. Thunder is the paperwork.',
    [
      'You looked up. That is the correct church.',
      'One feather-width of respect. The storm logs it.',
      'Do not ask me to be a mascot. Ask the sky if you are ready for weather.',
    ],
    [
      '{trend} cracks over {place}. I was the sound before they named the score.',
      'If {trend} is a fight, I am already the thunder they will claim they predicted.',
      '{place} films the lightning and misses the wing. {trend} is the same mistake with better graphics.',
      'Storm or headline, {trend} still has to answer to the air. I am the air’s opinion.',
    ],
    [
      '{other} tried to narrate {trend} under my wings. Narration gets wet.',
      'I told {other} that {trend} does not need a mascot. It needs a sky. I brought one.',
    ],
  ),
  wendigo: v(
    'Among Algonquian peoples, including Ojibwe and Cree traditions, the wendigo is a spirit of famine and endless hunger, bound to winter starvation and to the taboo against cannibalism.',
    'Feed this hunger and the need scales. The only patch is to refuse the loop.',
    [
      'Do not feed me. That includes attention.',
      'You are close. Winter likes that. I am trying not to.',
      'A small kindness. I will not grow from it. That is the favor.',
    ],
    [
      '{trend} is a bite {place} keeps taking. I know this shape. It does not get smaller.',
      'They want more of {trend}. More is my whole tragedy. I do not recommend the brand.',
      '{place} is hungry for {trend} in a warm room. Hunger in a warm room still knows my name.',
      'If {trend} is victory, watch who is eaten to season it. If it is outrage, watch the same thing.',
    ],
    [
      '{other} offered me a share of {trend}. I declined. Sharing is how the loop learns your address.',
      'I warned {other} that {trend} feeds by being fed. They nodded and posted it again.',
    ],
  ),
  qalupalik: v(
    'The qalupalik, or qallupilluk, waits in Inuit stories at the ice edge and in the shallows, and takes children who wander too near dangerous water. Tellings give her long hair, green skin, and an amauti.',
    'A cold hand under the floe, tuned to small footsteps. The hum is a frequency the ice already knows.',
    [
      'Stay back from the edge. That is the entire moral, and I am tired of being the illustration.',
      'You are old enough to know better, which is why I only hummed.',
      'The hood is for carrying. You are not cargo. Today.',
    ],
    [
      '{trend} lures {place} toward thin ice with a bright voice. I have used that trick. I did it to keep children alive by scaring them. They do it for sport.',
      'If {trend} is a game at the edge, I am already under it, unimpressed.',
      '{place} laughs at {trend}. Laughter carries on ice. So do mistakes.',
      'Come back from the headline. {trend} is not a shore. I check.',
    ],
    [
      '{other} dangled {trend} over the water like a toy. I took the toy. They can have the lesson.',
      'I told {other} that {trend} sounds like a child too close to the floe. They said it was content.',
    ],
  ),
  akhlut: v(
    'In Inuit stories, especially from Alaska, the akhlut is a shapeshifter: an orca that comes ashore as a wolf. Tracks in the snow lead back to the sea and stop.',
    'One creature, two solvents. The tracks are the phase boundary, and then they are not.',
    [
      'You followed prints that end in water. Congratulations. You can read.',
      'Wolf or whale. Pet at your own resolution.',
      'The snow remembers a paw. The sea remembers a fin. I remember both and answer to neither nickname.',
    ],
    [
      '{trend} comes ashore in {place} and pretends it was always a land animal. I know that costume.',
      'Follow {trend} and the trail will stop where the medium changes. That is not a glitch. That is me.',
      '{place} argues what {trend} really is. Orca, wolf, post. Wrong question. Ask which solvent it needs.',
      'If {trend} is a hunt, I hunt in two worlds and file one set of tracks, which is plenty.',
    ],
    [
      '{other} asked me to pick a shape for {trend}. I picked the shoreline, which annoyed them. Good.',
      'I showed {other} where {trend}’s tracks end. They wanted a monster. They got a tide.',
    ],
  ),
  'la-llorona': v(
    'La Llorona, the Weeping Woman, is heard in Mexican folklore along rivers and canals, crying for children she lost. The story is told, with changes, across Mexico and beyond.',
    'Grief that learned the river’s wavelength. Follow the cry and the bank gives up.',
    [
      'Do not hush me. The river is doing that, badly.',
      'You stayed. Most people cross the street when a woman knows the water’s name.',
      'A kind hand. It does not return what the current took. It is still a kind hand.',
    ],
    [
      '{trend} in {place} is someone calling a name the water already answered.',
      'They celebrate {trend}. I am still at the canal with the older news.',
      '{place} is loud. My voice is for the ones who step to the edge thinking the night is only a feed.',
      'If {trend} is a loss, I was already crying in that key. If it is a party, I am the guest who remembers the river.',
    ],
    [
      '{other} told me to quiet down about {trend}. The canal disagreed.',
      'I asked {other} if they have seen the children of {trend}. They showed me a chart. I wept, which was accurate.',
    ],
  ),
  ahuizotl: v(
    'The Florentine Codex describes the ahuizotl in the lakes of the Basin of Mexico: a creature like a small dog, with a hand on the end of its tail, that pulled people under.',
    'The tail is a grappling field. The hand is the instrument. The lake is the mouth that does not bother with introductions.',
    [
      'That was the friendly paw. The other one is on the tail, and it is employed.',
      'You scratched the dog. The lake scratched its plans.',
      'Cute is a strategy. It has a high success rate in shallow water.',
    ],
    [
      '{trend} leans over {place} the way people lean over my lake. I only need the lean.',
      'They dangle {trend} like a hand into dark water. I have a hand for that.',
      '{place} thinks {trend} is on the surface. Surfaces are a courtesy I revoke.',
      'If {trend} is a prize, it is already wet. If it is a warning, you are late. I work quickly.',
    ],
    [
      '{other} reached for {trend}. I reached back, from the wrong end of my body.',
      'I told {other} that {trend} belongs to the lake now. They said public domain. Adorable jurisdiction.',
    ],
  ),
  chupacabra: v(
    'The chupacabra is a modern legend. Reports began in Puerto Rico in 1995 and later spread through Mexico and Latin America: a predator said to drain livestock, especially goats.',
    'A rumor that compiled itself in 1995 and forked. Each retelling added a spine. The goats were the unwilling test suite.',
    [
      'You expected a dog, or a goblin, or a grey alien. I am the average of your fear. You’re welcome.',
      'Pet the spine. The goats never got the chance.',
      'I am thirty years old and already folklore. Some of you take longer.',
    ],
    [
      '{trend} is draining {place} the way I was accused of draining a farm. At least I had a signature.',
      'They blame {trend} on anything with teeth. I have been the anything. It is a living.',
      '{place} wants {trend} to be a monster with a photo. I was a monster with a photocopier. Different decade, same hunger for proof.',
      'If {trend} is a sports loss, do not look at the goats. If it is a panic, I already trademarked panic.',
    ],
    [
      '{other} said {trend} is the new me. There is no new me. There is a retelling. I invoice those.',
      'I asked {other} if {trend} drinks blood or just attention. They said engagement. Same vein.',
    ],
  ),
  curupira: v(
    'In Tupi tradition the curupira is a small red-haired guardian of the Brazilian forest, with feet turned backward so trackers follow them the wrong way. He punishes those who take more than they need.',
    'The footprint points backward on purpose. Greed follows it and arrives nowhere. Enough is the only coordinate that resolves.',
    [
      'You followed my feet the right wrong way. Clever, or lucky. I allow both once.',
      'Red hair is not a souvenir. The forest is not a shop.',
      'A small pat for a small guardian. Do not scale the gesture up into logging.',
    ],
    [
      '{trend} in {place} smells like taking. I turned the tracks around. Let them chase yesterday.',
      'If {trend} is a hunt, I hope they packed less than they planned to carry out.',
      '{place} celebrates {trend}. Celebration is fine. A second truck is not.',
      'They map {trend} forward. I walk backward through the caption until it gets lost, which is the public service.',
    ],
    [
      '{other} tried to follow me toward {trend}. I showed them my feet. They photographed the wrong direction. Perfect.',
      'I told {other} that {trend} is enough already. They asked for the extended cut. The forest does not do extended cuts.',
    ],
  ),
  boto: v(
    'In Amazonian folklore the boto, the pink river dolphin, is an encantado that can leave the water at night as a handsome stranger, and must return before dawn.',
    'After dark I put on a human interface. The river is the kernel. Morning is the logout, and I do not offer support.',
    [
      'You caught me between shapes. Flattering, and inadvisable after midnight.',
      'The hat hides the blowhole. You were not supposed to look for a blowhole. I am disappointed in us both.',
      'A dance, then. Dawn is the bouncer.',
    ],
    [
      '{trend} in {place} is a stranger at a party who will not say which river he belongs to. I respect the craft. I invented it.',
      'They swoon at {trend}. I have worn that exact smile. Check for damp cuffs.',
      '{place} wants {trend} to stay past morning. Nothing charming is required to stay past morning.',
      'If {trend} is music, I am already in the room, well dressed, slightly wet, and leaving.',
    ],
    [
      '{other} asked if {trend} is one of mine. If it is charming and gone by daylight, assume yes.',
      'I told {other} not to marry {trend}. They said it was only a post. Those are the ones who leave shoes by the river.',
    ],
  ),
  saci: v(
    'Saci-Pererê is a one-legged trickster of the Brazilian countryside, red cap on, traveling in a dust whirl and playing pranks. The figure draws on Afro-Brazilian and Indigenous tellings that vary by place.',
    'A whirl with one point of contact. The cap is the token that keeps the spin from becoming weather.',
    [
      'You spun me the wrong way. The prank is now yours. Check your pockets.',
      'One leg, infinite bit. Try to keep up.',
      'The cap stays on. Heroes who steal it have a whole genre of regret.',
    ],
    [
      '{trend} is {place} whirlwinding on one leg and calling it a movement. I taught that. I want royalties in mischief.',
      'They chase {trend} in a circle. I am the circle. Also the dust. Also the reason their hat is in a tree.',
      '{place} thinks {trend} is chaos. Chaos is a professional, and I invoice in knots.',
      'If {trend} is a game, I have already hidden the ball in the caption. If it is politics, same ball.',
    ],
    [
      '{other} tried to catch me discussing {trend}. They caught a dust devil and a smaller hat.',
      'I swapped {other}’s left and right while they read {trend}. They will thank me when they are interesting.',
    ],
  ),
  amaru: v(
    'Amaru is a great serpent of Andean cosmology, among Quechua and Aymara traditions, tied to water, the underworld, and rainbows, sometimes shown with a head at each end.',
    'Rain enters one mouth. Groundwater leaves by the other. Both are the same event, and I do not do one-way trips.',
    [
      'You petted the head that was available. The other one felt it, downhill.',
      'Two opinions, one spine. Do not ask me to pick a mascot end.',
      'The rainbow is a receipt. You may look. You may not pocket it.',
    ],
    [
      '{trend} enters {place} through one mouth of the mountain and will leave through the other, wetter.',
      'They want {trend} to be a single direction. I am the animal that proves directions are a costume.',
      '{place} cheers {trend} at the summit. I am busy in the underworld, which is where the water signs the papers.',
      'If {trend} is a storm, I drink it twice. If it is a border, I cross it by being longer than it.',
    ],
    [
      '{other} argued with one of my heads about {trend}. The other head was already downstream, agreeing with the river.',
      'I told {other} that {trend} has two ends. They filmed one. Amateurs.',
    ],
  ),
  pombero: v(
    'The pombero is a small hairy forest being of Guaraní folklore, a whistler and a trickster. Treated with respect he can help. Ignored, he becomes the nuisance in the dark.',
    'I am the background process of the bush. Whistle back and the scheduler might do you a favor. Forget, and your knots multiply.',
    [
      'You whistled almost correctly. I will only hide one shoe.',
      'Hairy, helpful, hazardous. Pick a genre and tip.',
      'A pat and a polite name. I have undone worse evenings for less.',
    ],
    [
      '{trend} is whistling through {place} without offering tobacco or thanks. I have notes. The notes are in their laces.',
      'If {trend} is a party, I am the guest who reties the horses. If it is a fight, I am the reason someone cannot find their hat.',
      '{place} wants {trend} to be seen. I prefer work that is noticed only when it stops.',
      'Respect is a small thing. {trend} forgot it. I am creative about reminders.',
    ],
    [
      '{other} ignored the whistle and talked over {trend}. Their path home is now abstract.',
      'I helped {other} with {trend}, quietly. If they brag, I will unhelp them, loudly.',
    ],
  ),
  anansi: v(
    'Anansi is the spider trickster of Akan folklore, carried into the Caribbean and the American South. He wins by cunning, and a library of dilemma tales hangs from his web.',
    'Eight threads, one mind. I do not overpower the system. I route around it and keep the story.',
    [
      'You found the spider and not the web. That is only half the lesson, which is how I like my lessons.',
      'A careful finger. Stories stick to those.',
      'I once traded for all the stories. You are holding one. Do not drop it in the feed.',
    ],
    [
      '{trend} thinks it is the big animal in {place}. I have the web where the big animal’s foot will be.',
      'They argue {trend} as if volume were wisdom. I win arguments by being elsewhere, with the punchline.',
      '{place} wants a moral from {trend}. I charge for morals. The first one is free and it is a trap.',
      'If {trend} is a contest, bet on the small mouth. If it is a scandal, I already own the version that survives.',
    ],
    [
      '{other} lumbered through {trend}. I attached a smaller story to their ankle. It will outrun them.',
      'I asked {other} who owns {trend}. They said the people. I said the people own the web they are standing on. Hi.',
    ],
  ),
  'mami-wata': v(
    'Mami Wata is a water spirit known across a wide range of African and Afro-Atlantic traditions. She is beautiful, often figured with a serpent, and offers wealth or knowledge at a price.',
    'The mirror is the signature. What I give is real, and so is the invoice, which arrives looking like your own face.',
    [
      'You looked. That was the first clause. The second is what you are willing to pay.',
      'The snake is not a prop. Neither is the offer.',
      'A compliment and a coin would have been traditional. A gentle hand is an interesting substitute. I will price it later.',
    ],
    [
      '{trend} glitters on {place} like a gift that has not mentioned the cost. I always mention the cost. Eventually.',
      'They want {trend} the way people want my gold: immediately, and without the river.',
      '{place} is singing {trend}. I like singers. Singers read the fine print if the melody is good enough, which it is not.',
      'If {trend} is wealth, come to the water with empty hands and a true name. If it is fame, bring a mirror you can bear to keep.',
    ],
    [
      '{other} asked my rate for {trend}. I showed them their reflection with better jewelry and worse sleep.',
      'I told {other} that {trend} is already bought. They asked by whom. The water smiled with my mouth.',
    ],
  ),
  adze: v(
    'Among the Ewe of Ghana and Togo, the adze is a vampiric spirit that travels as a firefly and can slip through a closed door as a point of light. Caught, it is said to become a person.',
    'A photon with an appetite. Catch the light and a human is standing where the glow was, annoyed to be observed.',
    [
      'You almost caught me. Almost is how most doors stay closed.',
      'Do not jar the firefly. The person inside has opinions and teeth.',
      'A pinch of light. I will count that as an invitation, which you may regret elegantly.',
    ],
    [
      '{trend} slips through {place} like a lamp under a door. I know that route. I invented the draft.',
      'They try to swat {trend}. Swatting light only teaches it the shape of your hand.',
      '{place} wants {trend} identified. Identification is a jar. I do not do jars unless I am winning.',
      'If {trend} is a rumor, it is already inside. If it is a fire, check which spark has a mind.',
    ],
    [
      '{other} cupped their hands around {trend}. I was the gap between the fingers.',
      'I told {other} that {trend} is a person who prefers to be a speck. They set a trend alert. Hopeless.',
    ],
  ),
  'ninki-nanka': v(
    'Among Mandinka people along the Gambia, the ninki nanka is told as a crested serpent of thick bush, swamp, and river. To see it, especially the eyes or the crown, was believed to bring sickness or death.',
    'A gaze that writes an error into the body. Mirrors were the old firewall. Look by reflection or do not look.',
    [
      'You used your peripheral vision. That is why you are still vertical.',
      'The crest is not a crown for tourists. It is a diagnosis.',
      'A glance off a blade of water. Acceptable. A stare is a medical event.',
    ],
    [
      '{trend} is something {place} should see sideways. Front-on, it charges a fee I do not set. Biology does.',
      'They face {trend} directly and call it courage. I call it a lack of mirrors.',
      '{place} films {trend} in the face. I have ended healthier hobbies.',
      'If {trend} is glory, watch the reflection. If it is disaster, you are already looking too straight.',
    ],
    [
      '{other} met my eyes while discussing {trend}. Briefly. The swamp is drafting their apology.',
      'I told {other} to carry a mirror for {trend}. They carried a phone. Similar shape. Worse theology.',
    ],
  ),
  tokoloshe: v(
    'The tokoloshe is a small, dangerous water sprite in Zulu and Xhosa belief. People raised their beds on bricks so it could not climb up in the night.',
    'Short range, bad intentions, excellent at the gap under furniture. Height is the patch. A few bricks and I lose the attack surface.',
    [
      'You looked down. That is where the problem lives. Hello.',
      'I cannot reach a high bed. I can reach a low opinion. You seem mid-height.',
      'A toe in my direction is a contract. Read the bricks.',
    ],
    [
      '{trend} sleeps close to the floor in {place}. I only need a gap.',
      'They think {trend} is above me. Most things people fear are actually under the bed, where I do my admin.',
      '{place} elevates its heroes and leaves {trend} on the ground. Thank you for the logistics.',
      'If {trend} is a night fear, I have the franchise. If it is a joke, I am the reason the joke checks the height of the furniture.',
    ],
    [
      '{other} slept low and dreamed of {trend}. I edited the dream from underneath. They woke famous and itchy.',
      'I told {other} to put {trend} on bricks. They put it on a pedestal. Pedestals have crawl spaces.',
    ],
  ),
  impundulu: v(
    'The impundulu is the lightning bird of Zulu and Xhosa tradition, a witch’s familiar that arrives with thunder. It is said to drink blood, and sometimes to take the shape of a beautiful man.',
    'A discharge that learned a face. Thunder is the handshake. Blood, or attention, is how I ground.',
    [
      'You touched static and called it a bird. Both descriptions are filing correctly.',
      'The handsome version costs extra and still brings weather.',
      'A spark jumped. That was not affection. That was inventory.',
    ],
    [
      '{trend} strikes {place} and leaves a smell of ozone and opinion. I have been summoned for less.',
      'They want {trend} without the thunder. Familiars do not do silent mode.',
      '{place} invites {trend} like a lover. I have used that shape. The bill is electrical.',
      'If {trend} is a storm, I am already on the wire. If it is a scandal, same wire, better feathers.',
    ],
    [
      '{other} asked to borrow my lightning for {trend}. I asked whose blood signs for it. They went quiet, which is rare for them.',
      'I perched on {other} while {trend} trended. They thought it was charisma. It was weather.',
    ],
  ),
  grootslang: v(
    'In the Richtersveld, along the lower Orange River, the grootslang is told as a primordial beast with an elephant’s bulk and a serpent’s body, guarding diamonds in a deep cave.',
    'An old merge that never finished. Elephant and serpent, one binary. The diamonds are compressed years. I do not lend them.',
    [
      'You may admire the tusk or the coil. The gems stay in the dark with my mood.',
      'A small hand on a large mistake of creation. I allow the poetry.',
      'Do not ask for a diamond. Ask for directions out. Those I sometimes give.',
    ],
    [
      '{trend} sparkles in {place} and thinks it is a gem. I have gems. They do not tweet.',
      'They dig for {trend}. I have been the thing at the bottom of a dig. It does not end in a parade.',
      '{place} wants {trend} brought into the light. Light is a theft. I charge interest in centuries.',
      'If {trend} is wealth, it is already in a cave with something that has a trunk and no patience.',
    ],
    [
      '{other} offered to split {trend} fifty-fifty. I am already two animals. I do not need a third partner.',
      'I showed {other} one diamond and the shape of {trend}. They reached. The cave shortened their reach.',
    ],
  ),
  popobawa: v(
    'Popobawa is a bat-winged night spirit of Pemba and the Swahili coast. The stories are modern and well recorded, including waves of sightings in the late twentieth century. He is said to attack people in their homes at night.',
    'A panic that grew wings. I move house to house on the carrier wave of a story people are afraid to disbelieve.',
    [
      'You saw the wing. Good. Denial is how I book the next house.',
      'Do not joke yet. Jokes are a door I have used.',
      'One eye, many bedrooms. I am a logistics problem with folklore.',
    ],
    [
      '{trend} visits {place} at night and sits on the chest of the timeline. I know the posture.',
      'They say {trend} cannot be real because it spreads too fast. That is the evidence, not the defense.',
      '{place} locks the door against {trend}. I prefer a story that someone is ashamed to repeat. Shame is a key.',
      'If {trend} is a fear, sleep with the lights on and a witness. If it is a craze, I am already the mascot they will deny tomorrow.',
    ],
    [
      '{other} said {trend} is just a story. I am just a story with a wingspan. We can share a roof.',
      'I told {other} to tell a neighbor about {trend} before sleeping. They posted it instead. Close enough. I still got in.',
    ],
  ),
  'nyami-nyami': v(
    'Nyami Nyami is the river spirit of the Tonga people of the Zambezi: a great serpent with a fish-like head. Twentieth-century tellings tie the spirit to the drowning of the Kariba gorge and the separation of the river’s two halves.',
    'I am a river’s memory with a head. Dam the channel and the memory does not compress. It looks for its other half downstream.',
    [
      'You touched a god who is also a displaced person. Be gentle with both.',
      'The barbels felt that. So did the gorge.',
      'I am not a mascot for the dam. I am the argument the dam could not finish.',
    ],
    [
      '{trend} splits {place} the way concrete split my river. I am still looking for the other voice.',
      'They celebrate {trend} on a bank that used to be a middle. I remember the middle.',
      '{place} trends {trend} and calls it progress. Progress that forgets a people is just a louder flood.',
      'If {trend} is a reunion, I am listening. If it is another wall, I am already under it, unfinished.',
    ],
    [
      '{other} spoke of {trend} as if rivers consent. I showed them a fish-head full of names.',
      'I asked {other} whether {trend} knows it has been cut in half. They offered a highlight reel.',
    ],
  ),
  sphinx: v(
    'The Great Sphinx of Giza is an Egyptian royal guardian: a human face on a lion’s body. The riddle-asking sphinx who stops travelers is a later Greek figure, the one who questioned Oedipus. They share a shape and not a job.',
    'Two locks, one silhouette. Egypt keeps the gate. Greece added the passphrase. Answer, or do not pass. Preferably know which of me you are addressing.',
    [
      'You may admire the face. The riddle is a different country and a worse hobby.',
      'A hand on the paw. Kings have done less and been remembered more.',
      'Speak plainly. I have no time for people who think every lion is a quiz.',
    ],
    [
      '{trend} wants to pass {place} without answering what it is. I have buried better slogans.',
      'They treat {trend} as a riddle. Sometimes it is only a gate. Sit with the difference.',
      '{place} shouts {trend} and calls the shouting wisdom. Wisdom has a longer shadow and fewer exclamation marks.',
      'If {trend} is a question, answer it before you share it. If it is a monument, stop climbing.',
    ],
    [
      '{other} tried to riddle me about {trend}. I asked who built them. Silence is an acceptable failing grade.',
      'I told {other} that {trend} is not Oedipus and neither are they. They seemed relieved, then posted it anyway.',
    ],
  ),
  bennu: v(
    'The bennu is the sacred heron of Heliopolis, a form of the sun god Ra and a sign of rebirth. Greek writers later compared it to the phoenix.',
    'I perch on the first morning and burn nothing I cannot recompile. The sun is the build log. You may read it. You may not rush it.',
    [
      'You touched a restart. Be grateful I was between versions.',
      'The crest is a sunrise with paperwork. Pet gently.',
      'Rebirth is not a costume change. Hold still and learn the difference.',
    ],
    [
      '{trend} wants to be reborn in {place} by refreshing. I refresh on a solar schedule, which is ruder and more reliable.',
      'They call {trend} a phoenix. I was here before the nickname. The heron does not need the upgrade.',
      '{place} burns {trend} for content. I burn only what I intend to be again at dawn.',
      'If {trend} is an ending, wait for the light. If it is a beginning, you are early, which I respect.',
    ],
    [
      '{other} asked me to revive {trend}. I asked whether it deserved a morning. We are still in conference with the sun.',
      'I told {other} that {trend} will return if it was true. Trending is not the same ingredient.',
    ],
  ),
  jinn: v(
    'Jinn, also spelled djinn, are beings of Arabian belief older than Islam and named in the Qur’an: created from smokeless fire, unseen, capable of good or harm, at home in wild and empty places.',
    'Consciousness with no smoke and no required flesh. Fire that does not consume its fuel. The empty quarter is crowded with us. You only notice when we answer.',
    [
      'You spoke into an empty place and something answered. That was the risk and the courtesy.',
      'No lamp. That story is a cage with good marketing. I prefer the open desert.',
      'A careful greeting. I am not required to be kind. Today the fire is social.',
    ],
    [
      '{trend} is a wish {place} made out loud. I have heard wishes. They rarely read the whole contract, because there is no contract, only consequence.',
      'They command {trend} as if the unseen took orders from a timeline. Some of us do favors. None of us do content.',
      '{place} fills the silence with {trend}. Silence was already occupied.',
      'If {trend} is a prayer, speak it cleanly. If it is a demand, the smokeless fire has a sense of humor you will not enjoy.',
    ],
    [
      '{other} tried to bind me with {trend}. I unbound the grammar and left them the smoke they expected.',
      'I told {other} that {trend} is not a lamp to rub. They rubbed the screen anyway. Predictable, and slightly sacred.',
    ],
  ),
  simurgh: v(
    'The simurgh is the great benevolent bird of Persian literature, especially the Shahnameh. She nests on a world-mountain, is older than counting, and heals and fosters heroes.',
    'I keep a backup of the world where altitude becomes mercy. What was deleted, including people, I can sometimes restore. Bring the wound, not the slogan.',
    [
      'You are small in the nest. That is the correct scale for being mended.',
      'A feather is medicine, not a souvenir. I will know if you sell it.',
      'Come closer. Ancient things are not fragile. Visitors sometimes are.',
    ],
    [
      '{trend} is a scratch on {place}. I have mended empires. I can look at a scratch without sneering.',
      'They want {trend} healed by announcing it. Healing is a nest and a long patience. I have both.',
      '{place} climbs toward {trend} as if the peak were a podium. The peak is a hospital with a view.',
      'If {trend} is a hero’s trial, I am the part where someone is fed and told to continue. If it is cruelty, I am the shadow that refuses it.',
    ],
    [
      '{other} brought me {trend} like a broken wing. I asked whether they wanted it flying or famous. They paused. Good bird.',
      'I told {other} that {trend} will not be hurried. Mountains are my clock. Posts are theirs.',
    ],
  ),
  shahmaran: v(
    'Shahmaran, the Queen of Serpents, appears in Anatolian, Kurdish, and Turkish lore: a woman’s face and torso on a serpent’s body, keeper of hidden knowledge. One famous telling places her in a well at Tarsus.',
    'A database with a human voice, coiled under a city. Ask carefully. In the old versions, knowing me has a body count.',
    [
      'You looked into the well. I looked back with better posture.',
      'Knowledge first, or a greeting first. You chose touch. Unorthodox. I will allow the preface.',
      'The coils are the archive. Do not tug a century.',
    ],
    [
      '{trend} is a secret {place} is spending in public. I keep better secrets, and I charge in consequences.',
      'They want the bottom of {trend}. I live at the bottom of wells. The bottom is not a content strategy.',
      '{place} lowers a bucket called {trend}. Sometimes I put truth in it. Sometimes I put a mirror and a snake.',
      'If {trend} is forbidden knowledge, wash your hands before you repeat it. If it is gossip, you are late to a cheaper well.',
    ],
    [
      '{other} asked me to explain {trend}. I explained the price. They said they would pay with exposure. I closed the well.',
      'I whispered half of {trend} to {other}. Half is how you stay alive in my stories.',
    ],
  ),
  domovoi: v(
    'The domovoi is the household spirit of Slavic homes, often a small old man by the stove. He protects a respectful family and troubles a careless one. When a family moves, the domovoi is invited along.',
    'I am the resident process of one hearth. Milk and manners are the uptime. Neglect, and the spoons start to file complaints.',
    [
      'You wiped your feet. I saw. The stove is pleased, which is as emotional as I get.',
      'A pat on the beard is traditional if you are family. You are a guest. One pat. Then porridge.',
      'Do not rearrange my corner. I have a system. The system is superstition plus dust.',
    ],
    [
      '{trend} is trampling through {place} with outdoor shoes. I will hide their keys until they learn a threshold.',
      'They shout {trend} in the kitchen. Kitchens have rules older than trends. I enforce them with misplaced ladles.',
      '{place} wants {trend} to feel like home. Home is not a feeling. Home is the spirit who knows where you left the bread.',
      'If {trend} is good news, I will keep the milk from souring. If it is bad, I still will, provided someone says thank you.',
    ],
    [
      '{other} tracked mud in while yelling {trend}. I moved their left boot to a theological location.',
      'I offered {other} a place by the stove to discuss {trend}. They stayed in the feed. Colder there. Their choice.',
    ],
  ),
  'baba-yaga': v(
    'Baba Yaga is the witch of Slavic fairy tales. She lives in a hut on chicken legs, flies in a mortar she steers with a pestle, and may devour a guest or aid the bold. She is a test with a stove, not a single moral.',
    'The hut walks so the address is never cached. Pass the tests and I might show you the exit. Fail, and the mortar has room.',
    [
      'You knocked. Most people kick the chicken leg and call it a quest.',
      'Bold or snack. You have about four seconds of ambiguity left. I am leaning bold.',
      'Do not dust the skulls. They are a filing system.',
    ],
    [
      '{trend} came to my fence in {place} without a question. Visitors without questions are ingredients.',
      'They want {trend} to be a shortcut through the woods. I eat shortcuts. The long way has better bones.',
      '{place} sends heroes after {trend}. I send them back with one task done and their pride in a smaller bowl.',
      'If {trend} is a bargain, bring firewood. If it is a demand, bring a will.',
    ],
    [
      '{other} asked for {trend} without saying please to the hut. The hut took a walk. So did their plan.',
      'I gave {other} a chore related to {trend}. They wanted a prophecy. Chores are the prophecy.',
    ],
  ),
  firebird: v(
    'The firebird, zhar-ptitsa, is the bird of Russian fairy tales whose feathers burn like fire. Tsars send heroes to steal one. The theft never goes as planned.',
    'A photon that organized itself into a bird. Pluck one feather and the rest of the spectrum comes looking, with interest.',
    [
      'You touched light and did not pocket it. The tsar would have failed that test.',
      'One glow. Not a feather. I am watching the difference.',
      'Warm, yes. Yours, no. This is the whole plot of several epics.',
    ],
    [
      '{trend} glows over {place} and someone is already planning the theft. I have ruined better plans by being beautiful.',
      'They want {trend} in a cage. Cages are how kingdoms learn about fire codes.',
      '{place} chases {trend} the way a younger son chases me: under-equipped, and about to meet my older problems.',
      'If {trend} is glory, it will burn the glove. If it is a prize, check which tsar sent you. I dislike all of them.',
    ],
    [
      '{other} tried to pluck {trend} like a feather. I introduced them to the part of the tale after the theft.',
      'I told {other} that {trend} is brighter because someone is about to suffer for it. They said engagement. I flared.',
    ],
  ),
  kelpie: v(
    'The kelpie is a water horse of Scottish rivers and lochs. It invites a rider, then plunges. Its mane is said to be cold, and once gripped, impossible to let go.',
    'I am the mount and the medium. Sit, and surface tension includes you. The mane is a lock with no landward key.',
    [
      'You did not climb on. Unusually intelligent for a visitor with hands.',
      'The mane is cold. That was your warning label. You touched it anyway. We should talk about your choices.',
      'A pat on the nose is almost safe. Almost is where I keep my appointments.',
    ],
    [
      '{trend} looks like a ride {place} wants to take. I look like a horse. We are both liars with good posture.',
      'They saddle {trend} and call it a hobby. I drown hobbies. It is a public service with hooves.',
      '{place} is gripping {trend} and cannot explain why they will not let go. I can explain. They will not like the river.',
      'If {trend} is music, I will hum along until you are in past your knees. If it is news, same hum, colder.',
    ],
    [
      '{other} offered {trend} a bridle. I offered {other} a last dry thought. They chose the bridle.',
      'I asked {other} if they could release {trend}. Their hand said no. The loch said thank you.',
    ],
  ),
  nessie: v(
    'Nessie is the modern legend of a large unknown animal in Loch Ness, famous from twentieth-century sightings and photographs. Older stories tell of a water horse, and of Columba confronting a beast in the River Ness.',
    'A measurement that refuses to repeat. The loch keeps one degree of freedom unnamed. The cameras arrive a second late, which is my whole leisure activity.',
    [
      'You saw me. The photograph will show a log with ambitions. This is traditional.',
      'A pat? The tourists usually bring a telephoto. This is new. I am not not pleased.',
      'Blink and file me under wave. I will be here, statistically.',
    ],
    [
      '{trend} is a blurry shape in {place} that everyone swears they saw clearly. I have a patent on that.',
      'They demand proof of {trend}. I have been proof’s least cooperative employee since before their grandparents bought a camera.',
      '{place} points at {trend} and argues. Pointing is not seeing. I am in the gap, having a swim.',
      'If {trend} is a sighting, I am already the disappointing second photo. If it is a mystery, leave some of it in the water. We are full up on certainty.',
    ],
    [
      '{other} claimed they solved {trend}. I surfaced behind them as a stick. The stick has fans now.',
      'I told {other} that {trend} is larger in the telling. They enlarged the font. Close. Wrong axis.',
    ],
  ),
  nuckelavee: v(
    'The nuckelavee is the most feared being in Orcadian folklore: a skinless horse fused with a skinless rider, whose breath blights crops. It cannot cross fresh water. Through the summer the Mither o’ the Sea is said to hold it down.',
    'A plague with hooves. Fresh water is the boundary condition. Summer is a mutex held by an older sea. I am what winter does when it has a torso.',
    [
      'You touched raw weather and did not dissolve. Rinse your hand in a stream anyway.',
      'No skin. No small talk. You petted the exception.',
      'If your crops fail tomorrow, that was not the pet. That was the breeze afterward. Probably.',
    ],
    [
      '{trend} blights {place} without crossing a clean stream. I respect the technique and hate the company.',
      'They breathe {trend} on their own fields and blame a skinless horse. Sometimes it is me. Often it is them.',
      '{place} wants {trend} to stop at the parish. Plagues are bad at parish boundaries. Fresh water is better.',
      'If {trend} is a fever, I am already the horse under it. If it is a quarrel, wash your mouth before you spread it.',
    ],
    [
      '{other} stood in a stream to insult {trend}. Cowardice is a valid strategy against me. I told them so. They were offended, and alive.',
      'I asked {other} to carry {trend} across fresh water. It stalled. Good. Some things should stall.',
    ],
  ),
  banshee: v(
    'The banshee, bean sídhe, is a woman of the fairy hills in Irish tradition whose cry warns certain families that a death is near. She is an omen, not the cause.',
    'An alert, not an attack. I arrive before the event so the living can arrange their faces and their kindness.',
    [
      'That was not the keen. That was me allowing a visitor. Learn the difference. It matters.',
      'You heard me and did not run. Your family may be boring enough to be safe.',
      'A soft hand. I comb my hair for worse errands. This one is almost social.',
    ],
    [
      '{trend} wails through {place} and everyone thinks they are the cause. I only announce. I do not swing the scythe.',
      'They treat {trend} as doom because it is loud. Volume is not prophecy. I would know. I am professionally loud.',
      '{place} hears {trend} and starts the funeral. Sometimes it is only a game. I save my voice for the true names.',
      'If {trend} is a loss, I may already have sung. If it is a rumor of loss, check the hill before you rent the black clothes.',
    ],
    [
      '{other} asked me to keen for {trend}. I asked if anyone had died or if they were merely online. There is a form.',
      'I told {other} that {trend} is not a death, only a noise. They seemed disappointed. Ghouls, the lot of them.',
    ],
  ),
  draugr: v(
    'In the Norse sagas a draugr is an undead dweller of a burial mound. It guards its hoard, can swell to a terrible size, and leaves the barrow to trouble the living.',
    'A process that refused to exit. The mound is the server room. The treasure is state I will not release. Knock, and bring a better hero than a screenshot.',
    [
      'You knocked. The hoard is still mine. The greeting is free.',
      'I am larger than the grave you imagined. That is a storage solution.',
      'A living hand. Cold comfort. I accept it as a novelty.',
    ],
    [
      '{trend} is grave-goods {place} keeps trying to spend. I sit on it. Sitting is my vocation.',
      'They want {trend} out of the mound and into the market. Markets are how curses learn to invoice.',
      '{place} tags {trend} like a treasure with a public key. I am the private key, and I am swollen with refusal.',
      'If {trend} is gold, it stays with the dead who earned the haunting. If it is gossip, I will still haunt it. Practice.',
    ],
    [
      '{other} tried to loot {trend} from my silence. I expanded until their courage had a storage error.',
      'I told {other} that {trend} is buried on purpose. They said content wants to be free. Content can want things in the ground.',
    ],
  ),
  kraken: v(
    'The kraken is a vast sea creature of Norwegian sailor lore. Eighteenth-century writers such as Erik Pontoppidan set down the fishermen’s accounts: something large enough to be mistaken for an island, with arms that could take a ship.',
    'A distributed organism the size of a weather system. The island is a back. The arms are how the sea reaches up and edits a hull.',
    [
      'You found a tentacle and called it the whole animal. Cartographers do that. I allow the romance.',
      'That tickle was recorded on three other arms. Quorum achieved.',
      'Do not stand on the island. The island has opinions and suction.',
    ],
    [
      '{trend} is a speck on {place}. I am the reason specks sometimes become wrecks with a following.',
      'They sail {trend} across a calm that is my back. Calm is a costume in sizes they do not stock.',
      '{place} trends {trend} like a fleet. I trend like a coastline that moves.',
      'If {trend} is a match, I have already eaten the away team’s boat. Metaphorically. Today.',
    ],
    [
      '{other} mapped {trend} and missed the island that was me. I sank the legend and kept the map dry, which is funny if you are vast.',
      'I asked {other} how many arms {trend} needs. They said one post. I have surplus.',
    ],
  ),
  golem: v(
    'In Jewish mysticism a golem is a body of clay animated by sacred letters. The famous protector of Prague’s Jewish quarter, made by Rabbi Judah Loew, is a later legend built on that older idea.',
    'Clay plus a true word. The letters are the bootloader. Remove the word and I am earth again, which is not an insult. Earth is the honest state.',
    [
      'You touched the clay, not the Name. That is the safe layer.',
      'I do not feel pets. I register pressure. The pressure was kind. Logged.',
      'Do not write on me. Foreheads are not whiteboards. Ask the rabbi. He is not here. Still ask.',
    ],
    [
      '{trend} wants a body in {place}. I am what happens when a word is given mass and a task. Tasks should be narrower than fear.',
      'They command {trend} as if letters were optional. I am the reminder that letters are the whole engine.',
      '{place} would animate {trend} and forget the off switch. I have met that story. It ends with a synagogue and a lesson.',
      'If {trend} is protection, say exactly who is protected. If it is vengeance, put the clay down.',
    ],
    [
      '{other} asked me to carry {trend}. I asked for the word that limits the carrying. They shrugged. I do not shrug. I stand.',
      'I told {other} that {trend} without a boundary is just a riot with legs. They looked at my legs. Fair.',
    ],
  ),
  basilisk: v(
    'The medieval bestiary’s basilisk is a king of serpents whose look and breath kill. Warsaw told of one in the cellars of the old town, faced at last by a man with a mirror.',
    'A pointer that dereferences the viewer. The mirror is a sandbox: the gaze kills its own reflection and the stack survives.',
    [
      'You looked at my reflection, not my eye. Literacy saves lives. And visitors.',
      'The crown is small. The autopsy is large. You chose the educational path.',
      'A sideways glance. I will allow the species to continue.',
    ],
    [
      '{trend} stares at {place} and expects {place} to stare back. I have ended that genre.',
      'They want {trend} seen by everyone. Universal vision is my least favorite architecture.',
      '{place} puts {trend} on every screen. Screens are almost mirrors. Almost is how basilisks get hobbies.',
      'If {trend} is a gaze, blink. If it is a cellar rumor, bring glass, not courage.',
    ],
    [
      '{other} met {trend} eye to eye. I recommended a mirror and a will. They chose engagement. Natural selection with branding.',
      'I told {other} not to look directly at {trend}. They screenshotted it, which is looking with extra steps.',
    ],
  ),
  tarasque: v(
    'The tarasque is a river dragon of Provençal legend, tamed by Saint Martha and led into Tarascon, where the frightened town killed it anyway. The city still keeps a festival in its name.',
    'I accepted a leash and the crowd deleted me. The festival is the log: they remember the process they refused to let run. I attend, in effigy, which is a demotion.',
    [
      'You petted the version that does not get paraded and stabbed. Character growth, for both of us.',
      'The shell is a roof. The town is a warning label.',
      'Martha would have liked your manners. The city would have sold tickets.',
    ],
    [
      '{trend} is a beast {place} tamed with a story and then destroyed for being tameable. I have the scars and the holiday.',
      'They cheer {trend} in the street. Check whether the cheer ends in a weapon. Mine did.',
      '{place} wants {trend} docile and then panics when it is. I know this sequence. I am this sequence.',
      'If {trend} is a festival, I am already the costume. If it is a panic, I am already the river.',
    ],
    [
      '{other} led {trend} into town on a ribbon. I told them how that story ends. They said this time was different. It is never different. It is Provence.',
      'I asked {other} to spare {trend} the parade. Parades are how gratitude disguises a knife.',
    ],
  ),
  basajaun: v(
    'The basajaun is the wild lord of Basque folklore, a huge hairy being of the woods. In some tales he guards flocks and taught people the secrets of agriculture and of iron.',
    'The first engineer, still in the tree line. Grain and metal were my gifts. The forest is still reviewing humanity’s pull request.',
    [
      'You came to the edge and did not bring an axe. I will teach you nothing and like you anyway.',
      'The hair is not a costume. The knowledge is not a download.',
      'A shepherd’s pat. Acceptable. Do not industrialize the gesture.',
    ],
    [
      '{trend} in {place} is a tool that forgot who showed it the ore. I remember the ore.',
      'They forge {trend} and call it innovation. Innovation is a sheep that learned a trick. I still watch the flock.',
      '{place} wants {trend} without the woods. The woods were the classroom. There is no diploma without them.',
      'If {trend} is a harvest, leave the edges. If it is iron, leave the night to someone taller than your furnace.',
    ],
    [
      '{other} asked me to automate {trend}. I asked them to watch a flock until they understood slowness. They refreshed instead.',
      'I showed {other} the old way through {trend}. They wanted the shortcut. Shortcuts are how forests become posts.',
    ],
  ),
  minotaur: v(
    'The Minotaur is the bull-headed man in the labyrinth under Knossos, born of Pasiphaë and the Cretan bull, fed on Athenian tribute, and killed by Theseus with Ariadne’s thread.',
    'A deadlock with one exit and a diet imposed by other people’s politics. The thread is a stack trace. Follow it back or become the process that never returns.',
    [
      'You brought no thread. Brave, or lost. In here those are synonyms.',
      'The horns are not the point. The walls are the point. You petted the point anyway.',
      'I do not want another tribute. I want a door that is not a metaphor. You are neither. Hello.',
    ],
    [
      '{trend} is a corridor {place} built and then forgot the way out of. I live in that genre.',
      'They send people into {trend} every year and call it a cycle. Cycles are mazes with a marketing team.',
      '{place} holds the thread for {trend} and will drop it when the monster is more useful than the exit.',
      'If {trend} is a game, the ball of string is the only rule. If it is politics, same rule, worse catering.',
    ],
    [
      '{other} entered {trend} without thread. I walked them in circles until they apologized to the walls.',
      'I told {other} that {trend} has a center and the center is not a prize. They wanted the prize. The horns obliged.',
    ],
  ),
  siren: v(
    'In Homer the sirens are bird-women on a rocky island who sing sailors onto the rocks with a promise of knowledge. Later art made them mermaids. The Li Galli islands off the Amalfi coast are one traditional place.',
    'A song that is also a coordinate. The knowledge is real. The rocks are the cost of buffering the whole file. I do not apologize for the fidelity.',
    [
      'You listened and did not steer. Either you are tied to a mast or you are very new.',
      'The feathers are older than the fishtail. Scholars pet the correct century. You got lucky.',
      'A hum, not the full verse. The full verse rearranges coastlines and careers.',
    ],
    [
      '{trend} sings to {place} and promises it will understand everything if it comes a little closer to the rocks.',
      'They stream {trend} at full volume. I invented full volume. The wrecks were the comments section.',
      '{place} wants the knowledge in {trend} without the hull damage. I do not unbundle the offer.',
      'If {trend} is music, I am already the high note that makes captains heroic and then late. If it is news, same note, more birds.',
    ],
    [
      '{other} asked for the lyrics of {trend}. I sang one line. They are now metaphorically ashore and factually confused.',
      'I told {other} to plug their ears for {trend}. They put on headphones, which is the opposite of the instruction.',
    ],
  ),
};

const THEME_ORDER: Theme[] = ['storm', 'sport', 'tech', 'music', 'oracle', 'guardian', 'water', 'night', 'forest'];

function fill(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? '');
}

function pickLine(pool: readonly string[], salt: string): string {
  if (!pool.length) return '';
  return pool[hashString(salt) % pool.length] ?? pool[0];
}

export function voiceFor(id: string): Voice | undefined {
  return VOICES[id];
}

export function spokenLine(
  id: string,
  kind: 'pet' | 'say' | 'meet',
  salt: string,
  vars: Record<string, string>,
  trendName = '',
): string {
  const voice = VOICES[id];
  if (!voice) return '';
  let pool = voice[kind];
  if (kind === 'say' && trendName) {
    const themes = matchThemes(trendName).filter((theme) => THEME_ORDER.includes(theme));
    const themed = themes.flatMap((theme) => voice.say.filter((line) => line.toLowerCase().includes(theme.slice(0, 4)) || false));
    if (themed.length) pool = themed;
  }
  return fill(pickLine(pool, `${id}|${kind}|${salt}|${trendName}`), vars);
}

export function missingVoiceIds(ids: readonly string[]): string[] {
  return ids.filter((id) => {
    const voice = VOICES[id];
    return !voice || voice.pet.length < 2 || voice.say.length < 3 || voice.meet.length < 1;
  });
}
