// ─────────────────────────────────────────────────────────────
// Site data. The observations below are generated from the class
// Google Form export (Play_Time_Observations_Responses.xlsx).
// Edit text here directly, or re-export the form and ask Claude to rebuild.
//
// Each observation:
//   category  – emotion key from CATEGORIES
//   where     – the exact spot; place – the map location it is grouped under
//   insight   – the observer's reflection, shown as the quote
//   reports   – links to Harini's weekly reports (1–4) with a one-line reason
// Location notes: "my apartment" entries are placed around Symphony Road;
// dorm rooms in West Village; the "backyard" entry is left out.
// ─────────────────────────────────────────────────────────────

// `meaning` is the short explanation shown in the map legend. REWRITE IN YOUR OWN WORDS.
window.CATEGORIES = {
  joy:   { label: "Joy or Delight",     color: "#F5D57A", meaning: "Happy, lit up, smiling" },
  humor: { label: "Humor or Silliness", color: "#E29BE0", meaning: "Laughing, goofing around" },
  focus: { label: "Focus or Presence",  color: "#CBE29E", meaning: "Absorbed, fully in the moment" },
  calm:  { label: "Calm or Content",    color: "#A9C6EE", meaning: "Relaxed, at ease" },
  awe:   { label: "Awe or Wonder",      color: "#99E0D5", meaning: "Amazed, struck by something" },
};

// The area of Boston the dashed grid is based on.
window.MAP_BOUNDS = { north: 42.392, south: 42.316, west: -71.170, east: -71.020 };

// Where the map opens. It frames every point within radiusKm of this spot,
// never zooming closer than `zoom` (bigger = closer; 13 ≈ all of Boston, 16 ≈ a few blocks).
window.FOCUS_AREA = { label: "Northeastern", lat: 42.3395, lng: -71.0895, radiusKm: 1.2, zoom: 15.4 };

// How close the map zooms when a point is selected.
window.SELECT_ZOOM = 16.6;

window.OBSERVATIONS = [
  {
    "id": "fantasy-draft-prep",
    "title": "Fantasy draft prep",
    "category": "focus",
    "description": "Friends and I were building a physical fantasy draft board for our league. The process was a little tedious, so we turned the building into a race to pass time and make a game out of it",
    "when": "Sun, Sep 6, 3:21 pm",
    "where": "Symphony Road",
    "area": "Symphony Rd",
    "place": "Student apartments",
    "lat": 42.34382,
    "lng": -71.0887,
    "insight": "Everyone was focused to win the race and finish their task",
    "group": "Communal",
    "players": "Myself, Friend 1, Friend 2.",
    "selfObserved": true,
    "domain": "Creative",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "People",
      "why": "These people have been good friends of mine since the beginning of freshman year"
    },
    "tool": "Pieces of paper and velcro adhesives",
    "playful": {
      "quality": "They were components for the spontaneous game",
      "why": "The draft board required velcro adhesives so every drafted player could physically get placed/stuck onto the board. This task of putting velcro on the board/paper slips turned into a race."
    },
    "pull": {
      "reason": "Challenge (Can I?)",
      "why": "The play started as a challenge to help pass time and be more efficient"
    },
    "signs": {
      "kind": "Body (posture, exaggerated movement)",
      "why": "During the play, everyone was moving faster than usual"
    },
    "extra": "",
    "reports": []
  },
  {
    "id": "vert-jump",
    "title": "Vert Jump",
    "category": "focus",
    "description": "I was challenged to test my vertical",
    "when": "Mon, Sep 7, 1:12 pm",
    "where": "Outside Marino Center",
    "area": "Marino Center",
    "place": "Marino Center",
    "lat": 42.3399,
    "lng": -71.0909,
    "insight": "Focus to get the best vert",
    "group": "Individual",
    "players": "Myself, people that went before and after me",
    "selfObserved": true,
    "domain": "Sports",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "People",
      "why": "I saw other people doing the activity while I was walking, and the people organizing the activity seemed friendly"
    },
    "tool": "Vertical jump tester stick",
    "playful": {
      "quality": "Motion",
      "why": "I had three tries to jump as high as I could. It sparked curiosity and enjoyment for me."
    },
    "pull": {
      "reason": "Challenge (Can I?)",
      "why": "In my head I was thinking: could I get the highest vert on the leaderboard? (I got 3rd)"
    },
    "signs": {
      "kind": "Face (smile, wide eyes)",
      "why": "I was smiling throughout the activity, as well as those who ran it and were watching. There was definitely a lot of excitement within the setting."
    },
    "extra": "",
    "reports": []
  },
  {
    "id": "feeling-the-wind",
    "title": "Feeling the Wind",
    "category": "joy",
    "description": "My friend was driving and my other friend decided to sit up and stick her upper body out of the window and feel the wind.",
    "when": "Fri, Sep 11, 11:15 pm",
    "where": "Needham, MA",
    "area": "Needham",
    "place": "Needham",
    "lat": 42.2809,
    "lng": -71.2373,
    "insight": "My friend was incredibly joyous as she felt the wind hit her body.",
    "group": "Communal",
    "players": "Player 1: car driver, Player 2: friend sticking head out of window",
    "selfObserved": true,
    "domain": "Entertainment",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "Time",
      "why": "Because it was so late at night, my friend felt comfortable sticking her upper body out of the window."
    },
    "tool": "The car",
    "playful": {
      "quality": "Motion",
      "why": "The motion of the car driving forward allowed for my friend to enjoy the wind while sticking her body out"
    },
    "pull": {
      "reason": "Instant Gratification (Feels good)",
      "why": "My friend wanted to feel the wind and adrenaline of sticking her body out of a moving car, something that would instantly satisfy her"
    },
    "signs": {
      "kind": "Body (posture, exaggerated movement)",
      "why": "My friend's body outside of the window was a shocking movement but also showed her excitement and enjoyment"
    },
    "extra": "N/A",
    "reports": []
  },
  {
    "id": "pumpkin-cheesecake",
    "title": "Pumpkin Cheesecake",
    "category": "humor",
    "description": "Three roommates split the last of a pumpkin cheesecake to see who would end up with the final bite.",
    "when": "Fri, Sep 11, 3:26 pm",
    "where": "Dorm room, West Village H",
    "area": "West Village H",
    "place": "West Village",
    "lat": 42.3386,
    "lng": -71.0922,
    "insight": "Play is not very common among my age group, unless it’s planned, like a board game, card game, video game, etc.",
    "group": "Communal",
    "players": "Three of my friends who are also my roommates (ages 20). Player 1 and 2 suggested to share the remainder of a cheesecake we had in the fridge, then Person 1 abruptly suggested the example of play stated previously.",
    "selfObserved": false,
    "domain": "Food",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "People",
      "why": "This interaction only happened because we are all friends and comfortable in each other’s presence, which led to sharing cheesecake. Being familiar and lighthearted with each other led into an organic playful encounter with one another. I feel that the people I’m with play greatly in the role of an establishment of trust and safety for play to occur."
    },
    "tool": "pumpkin cheesecake",
    "playful": {
      "quality": "",
      "why": "The object was food, which was the contribution to this example of play."
    },
    "pull": {
      "reason": "Curiosity (What if?)",
      "why": "We were curious to see who would get to have the last bite"
    },
    "signs": {
      "kind": "Body (posture, exaggerated movement)",
      "why": "At first we were all taking random spoonfuls, after the suggestion of the play, each spoonful was planned and ordered, Person A took a bite, then Person B, then Person C."
    },
    "extra": "Play is not very common among my age group, unless it’s planned, like a board game, card game, video game, etc. This example is spontaneous and not a traditional definition of play, almost childish as it encourages imagination and curiosity.",
    "reports": [
      {
        "week": 4,
        "why": "Play that needs a reason or a plan to start, and how much our surroundings decide that."
      }
    ]
  },
  {
    "id": "the-impulsive-id-game",
    "title": "The Impulsive ID game",
    "category": "humor",
    "description": "At 11 PM on Saturday, my friends and I decided to play the ID game. | How to Play Everyone puts their IDs on the table One person is selected to pick a question out of any of the rounds, and is tasked with ordering the IDs from most to least likely They reveal the round of questions they selected from, and the group is tasked with guessing which question that person chose. After they guess, the orderer explains why they ordered it the way they did, allowing for funny memories.",
    "when": "Sat, Sep 12, 11:00 pm",
    "where": "Symphony Road",
    "area": "Symphony Rd",
    "place": "Student apartments",
    "lat": 42.34341,
    "lng": -71.08847,
    "insight": "Instead of trying to play the game to win as the orderer, we all started picking questions that were the funniest to make everyone laugh once they figured it out and the orderer explained their choices.",
    "group": "Individual",
    "players": "10 of my closest friends at school. We all met freshman year and have made many memories along our college careers that shape our perceptions of one another. \n\nThere was a player 1 who was chosen at random. This person is the ID orderer\n\nThe other players served as multiple Player 2s, they were in charge of guessing the question that the orderer ranked the IDs by.",
    "selfObserved": true,
    "domain": "Entertainment",
    "mode": "Physical",
    "medium": "Digital - the rules were loaded on all of our phones. Analog - Used physical IDs",
    "trust": {
      "factor": "People",
      "why": "We were comfortable sharing our opinions of others with them because we have been friends for a long time and did not feel like we were offending them in any way."
    },
    "tool": "",
    "playful": {
      "quality": "Shape",
      "why": "The shape of the IDs was helpful because it allowed us to properly distinguish each other when making the order. It became playful when someone decided to use a non-ID that allowed their true identity to still be distinguishable."
    },
    "pull": {
      "reason": "Urgency (If not now, when?)",
      "why": "Time was a constraint since we started so late, creating urgency to play sooner and gather everyone together. The urgency did not allow for many questions to be asked while playing, which allowed the game to flow smoother."
    },
    "signs": {
      "kind": "Face (smile, wide eyes)",
      "why": "Everyone was constantly smiling while playing because they were enjoying the moment of the game. The face also served a purpose to the game as an important skill to have as the orderer was to remain stoic until everyone made their guesses, while the other players were smiling while trying to read the orderer’s face."
    },
    "extra": "The game perfectly represented the aspect of play because of how spontaneous yet fulfilng the experience was. The most important emotion that was felt was unity. Despite spending all day with each other and having a long dinner where memories were already shared, we decided to keep making more by playing a new game. Not only did we all leave the experience laughing and smiling, but we learned something new about everyone and found a new way to strengthen our bond: the ID game.",
    "reports": []
  },
  {
    "id": "scaring",
    "title": "Scaring",
    "category": "humor",
    "description": "My friend hid behind a wall in hopes of jumping out and scaring me. She failed to scare me.",
    "when": "Sat, Sep 12, 2:00 pm",
    "where": "Wegmans, Fenway",
    "area": "Fenway",
    "place": "Wegmans, Fenway",
    "lat": 42.3445,
    "lng": -71.101,
    "insight": "My friend thought it would be humorous to scare me and seek out a reaction.",
    "group": "Communal",
    "players": "Player 1: my friend who attempted to scare me",
    "selfObserved": true,
    "domain": "Entertainment",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "People",
      "why": "My friend felt close enough to me in order to feel comfortable scaring me."
    },
    "tool": "The wall",
    "playful": {
      "quality": "Shape",
      "why": "The shape of the wall allowed my friend to fit behind it completely, giving her the confidence to scare me."
    },
    "pull": {
      "reason": "Challenge (Can I?)",
      "why": "My friend knew I was coming, which gave her the challenge of scaring me."
    },
    "signs": {
      "kind": "Behavior (linger, come back, repeat, invite a friend)",
      "why": "My friend stood in place, getting ready to jump out at me."
    },
    "extra": "A good example of playing for humor and entertainment",
    "reports": []
  },
  {
    "id": "thrift-treasure-hunt",
    "title": "Thrift Treasure Hunt",
    "category": "joy",
    "description": "I saw students sifting through second-hand items until something caught their eyes. If a item did catch their attention they would pulled it off the rack and hold on to it and continue looking again. It was almost if they were trying to find treasure.",
    "when": "Sat, Sep 12, 4:00 pm",
    "where": "West Village quad",
    "area": "West Village",
    "place": "West Village",
    "lat": 42.3378,
    "lng": -71.0925,
    "insight": "The excitement of finding something amazing or valuable.",
    "group": "Mixed",
    "players": "They were multiple players about 10 at any given moment, but they can all be group in two. The buyers, the people looking for treasure and will purchase something, and the browser, the people with just looking and holding on stuff but don't end up purchasing anything.",
    "selfObserved": false,
    "domain": "Creative",
    "mode": "Intellectual",
    "medium": "Analog",
    "trust": {
      "factor": "Space",
      "why": "School create a sense of safety especially in the university setting because action here have a much higher consequence. So people are more likely to monitor their behavior."
    },
    "tool": "No interface",
    "playful": {
      "quality": "",
      "why": ""
    },
    "pull": {
      "reason": "Curiosity (What if?)",
      "why": "What if they find a piece of clothing or items that they like, I think that what pull people in."
    },
    "signs": {
      "kind": "Behavior (linger, come back, repeat, invite a friend)",
      "why": "Players through rack until they found something they like want or is of higher value and then repeat the process again."
    },
    "extra": "",
    "reports": []
  },
  {
    "id": "wrestling-e-board-dinner",
    "title": "Wrestling e-board dinner",
    "category": "joy",
    "description": "Eboard members and I of the club wrestling team met up for a group dinner. We cooked, conversed, cleaned the dishes, and planned the wrestling season together.",
    "when": "Sat, Sep 12, 6:43 pm",
    "where": "Apartment on Gainsborough St",
    "area": "Gainsborough St",
    "place": "Gainsborough Street",
    "lat": 42.342,
    "lng": -71.0878,
    "insight": "Joy of catching up with everyone and eating good food",
    "group": "Communal",
    "players": "7 people. All wrestling teammates and members of the eboard for the NEU club team.",
    "selfObserved": true,
    "domain": "Cooking/conversing",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "People",
      "why": "We've all been teammates for a minimum of 1 year, and none of us had a formal time to catchup since last year."
    },
    "tool": "Food",
    "playful": {
      "quality": "Taste",
      "why": "Many of us were helping to cook dinner, or bringing ingredients. It was fun to see and eat the finished product"
    },
    "pull": {
      "reason": "Visibility (Who else?)",
      "why": "The environment of everyone contributing pushed others to help out."
    },
    "signs": {
      "kind": "Face (smile, wide eyes)",
      "why": "Everyone was having a good time cooking, eating food, making jokes, etc."
    },
    "extra": "",
    "reports": []
  },
  {
    "id": "spontaneous-logo-guessing-game",
    "title": "Spontaneous Logo guessing game",
    "category": "joy",
    "description": "At dinner, my friend and I got isolated into a separate conversation. She noticed a logo on my shirt and thought it looked like another logo. I was quite rattled she did not know the logo, and out of sympathy I asked her to show me a logo I would not know. Eventually, we kept going back and forth and the rest of the table joined in on our game.",
    "when": "Sat, Sep 12, 8:00 pm",
    "where": "Somenya, Chinatown",
    "area": "Chinatown",
    "place": "Chinatown",
    "lat": 42.35,
    "lng": -71.0607,
    "insight": "We both enjoyed learning new logos while understanding more about each other. Instead of taking a comment to heart, we both gained immense joy while patiently waiting for our food to arrive.",
    "group": "Communal",
    "players": "Player 1, my friend who started the game by asking me the question\n\nPlayer 2, myself who decided to ask a follow-up question that led to a mini game between us",
    "selfObserved": true,
    "domain": "Entertainment",
    "mode": "Physical",
    "medium": "Digital",
    "trust": {
      "factor": "People",
      "why": "I felt comfortable pointing out how funny it was she did not know the initial logo. Since she felt comfortable with the joke I made, we were able to make a game out of a situation that normally could end in someone taking offense to the initial remark."
    },
    "tool": "Logos on the google images we searched on our phones",
    "playful": {
      "quality": "Color",
      "why": "The colors of the logo helped the players imagine where they have seen it before. It became playful once we started finding logos that were obscure and not easy to guess."
    },
    "pull": {
      "reason": "Curiosity (What if?)",
      "why": "Since I was curious to my friend if she knew any logos that I did not know, we began testing out for fun which logos we were and were not aware of. I learned that she is more well-versed with coffee brands and I was more knowledgeable with sport logos."
    },
    "signs": {
      "kind": "Behavior (linger, come back, repeat, invite a friend)",
      "why": "We would take turns looking up a logo on our phones and hiding the name of it while showing the other person, forcing them to guess based off the image. It took time finding what logos didnt have text in it, what logos were more known than others, and thinking of what logos they might not know to come up with during this process."
    },
    "extra": "If you are ever bored and need a game to play, whip out your phone and make a bet with your friend(s) to see if they can guess the logo!",
    "reports": []
  },
  {
    "id": "adding-random-shelves-to-my-room",
    "title": "Adding random shelves to my room",
    "category": "calm",
    "description": "I woke up on Sunday, found out my new shelves were delivered early, and decided to instantly start hammering them in at 11am",
    "when": "Sun, Sep 13, 11:00 am",
    "where": "Symphony Road",
    "area": "Symphony Rd",
    "place": "Student apartments",
    "lat": 42.34363,
    "lng": -71.08909,
    "insight": "The initial feeling of calmness occurred during the play, as I decided to take a deep breath when a shelf would fall after I hammered it in rather than getting mad. I achieved a state of contentness once I took that final step back to enjoy the finished product. I realized what a good deed I did for myself while allowing visitors to be impressed when they step into my room.",
    "group": "Individual",
    "players": "Player 1 - myself, I just woke up and went on my phone. I saw the notification that my shelves I ordered from Amazon came early and decided to open them up.",
    "selfObserved": true,
    "domain": "Creative",
    "mode": "Physical",
    "medium": "Physical labor",
    "trust": {
      "factor": "Space",
      "why": "I had a lot of space to work with, but not a lot of tools. Thankfully the amount of space allowed me to get creative in how I leveraged myself in the best positions to hammer in the shelves and not fall."
    },
    "tool": "Hammer",
    "playful": {
      "quality": "Sound",
      "why": "The hammer was initially chosen over the drill because it made a slightly quieter noise that wouldnt wake up my roommates. The sound became playful once I started making beats with the hit patterns I made."
    },
    "pull": {
      "reason": "Earned gratification",
      "why": "The emotion that I first had when seeing the shelves at my door were exciting. That excitement turned into a motivation because I knew how joyful I would be once I installed the shelves into the wall and decorated it."
    },
    "signs": {
      "kind": "Behavior (linger, come back, repeat, invite a friend)",
      "why": "When I decided to install the shelves, I needed to think of how to arange them. It took careful steps with placeholding the shelves, getting the bubble level to measure the straightnees before hammering away. Once I assembled the shelves, I began layfully decorating them with items that originally took up unnecessary nightstand space and envisioning what items to place and how to place them."
    },
    "extra": "I learned in this task that remaining calm is an interesting way to play with your own emotions. I unintentionally tested how calm I could be when something did not go my way, and I did so by taking extra time to complete the task and play around with different methodologies instead of giving up. If I could apply that in other homework problems or even work related issues, I can become much more patient and achieve the successful outcome more often than not.",
    "reports": []
  },
  {
    "id": "video-game-with-friends",
    "title": "Video Game with Friends",
    "category": "humor",
    "description": "Friend plays video game blind while other friends watch, chat, and voice the characters",
    "when": "Sun, Sep 13, 9:00 pm",
    "where": "Symphony Road",
    "area": "Symphony Rd",
    "place": "Student apartments",
    "lat": 42.34379,
    "lng": -71.08835,
    "insight": "Our voices were loud, sometimes yelling (we quieted down to be kind to the neighbors) as we voiced the characters and cheered on Player 1. Other times our voices were quieter, as we whispered to each other about spoilers, or Player 1 was narrating less important dialogue. We would gasp and laugh at our favorite parts of the game, or when Player 1 would surprise/impress us with their gameplay.",
    "group": "Communal",
    "players": "Player 1 - played the game for the first time, voice acted narration\nPlayers 2-4 - mega-fans of the game, watched and cheered Player 1 on, whispered about spoilers/theories amongst ourselves, voice acted characters, light backseat gaming/hint giving",
    "selfObserved": true,
    "domain": "Entertainment",
    "mode": "",
    "medium": "Digital",
    "trust": {
      "factor": "People",
      "why": "We were very silly, voice acting boistrously, and Player 1 was the only one who had never played the game before, so there was a level of vulnerability we all agreed to, because we were amongst friends who wouldn't reject each other for it."
    },
    "tool": "Bluetooth keyboard",
    "playful": {
      "quality": "Shape",
      "why": "Player 1 has big hands, and the original laptop keyboard had small keys that made playing the game frustrating and difficult. When we switched it out to a big bluetooth keyboard, they not only could play the game better (and have more fun)- they could ease onto the floor and get comfy as they pleased."
    },
    "pull": {
      "reason": "Challenge (Can I?)",
      "why": "The video game we played has a lot of challenges, and Player 1 had most fun trying to figure out the puzzling aspects of it. Meanwhile, Players 2-4 had fun coming up with unique, boisterous voices for each wacky character."
    },
    "signs": {
      "kind": "Voice (squeal, yell, gasp)",
      "why": "Our voices were loud, sometimes yelling (we quieted down to be kind to the neighbors) as we voiced the characters and cheered on Player 1. Other times our voices were quieter, as we whispered to each other about spoilers, or Player 1 was narrating less important dialogue. We would gasp and laugh at our favorite parts of the game, or when Player 1 would surprise/impress us with their gameplay."
    },
    "extra": "We were also eating homemade brownies :) very important detail",
    "reports": []
  },
  {
    "id": "juggling",
    "title": "Juggling",
    "category": "focus",
    "description": "A student practices juggling tricks on a campus quad while people walk by or stop to watch.",
    "when": "Mon, Sep 14, 2:30 pm",
    "where": "Krentzman Quad",
    "area": "Krentzman Quad",
    "place": "Krentzman Quad",
    "lat": 42.3398,
    "lng": -71.0886,
    "insight": "Seeing how concentrated Player 1 was in his craft despite the bustling students walking around him, it seemed like he was grounded and focused.",
    "group": "Individual",
    "players": "Player 1 (the juggler) was doing the activity and he was the only one engaging in it.",
    "selfObserved": false,
    "domain": "Entertainment",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "Space",
      "why": "I would say space because the environment allows him to juggle safely and freely for his play."
    },
    "tool": "The juggling balls he was using would be the most important as it what he needs to engage in the activity at all.",
    "playful": {
      "quality": "Motion",
      "why": "he playfulness comes mainly from the continuous movement of throwing, catching, and controlling the juggling objects in different patterns and tricks"
    },
    "pull": {
      "reason": "Challenge (Can I?)",
      "why": "I believe juggling involves continuously testing coordination/control and timing so Player 1 is pushed by the challenge of successfully completing tricks and improving their skill (overall just honing his craft)."
    },
    "signs": {
      "kind": "",
      "why": "juggling requires large arm movements, hand-eye coordination, and physical adjustment as Player 1 throws and catches the objects"
    },
    "extra": "",
    "reports": [
      {
        "week": 1,
        "why": "This is the Krentzman Quad juggler from Week 1, adding a fourth ball for no reason but curiosity."
      }
    ]
  },
  {
    "id": "track-stand",
    "title": "Track Stand",
    "category": "focus",
    "description": "A trick on a bike where the user pedals forward and backward with the front wheel rotated to balance the bike upright and stationary.",
    "when": "Mon, Sep 14, 4:00 pm",
    "where": "Centennial Common",
    "area": "Centennial Common",
    "place": "Centennial Common",
    "lat": 42.3375,
    "lng": -71.0899,
    "insight": "While he most was hoping to instill awe or wonder in others, I think his feeling while engaging in the activity primarily would be of deep focus, as it required constant bodily adjustments to maintain a steady balance.",
    "group": "Individual",
    "players": "There was really only one player: the boy on his bike, but he had 2-3 friends nearby observing.",
    "selfObserved": false,
    "domain": "Entertainment",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "Time",
      "why": "I see time as the most important factor, because something like this takes considerable practice. For it to feel safe, he needed to have spent that time getting comfortable with the trick."
    },
    "tool": "The bike",
    "playful": {
      "quality": "Motion",
      "why": "It might be more appropriate to say that it was playful due to the lack of motion. An upright and balanced bike is expected to be in motion, so the playfulness comes from the diversion of that."
    },
    "pull": {
      "reason": "Visibility (Who else?)",
      "why": "I think \"challenge\" might be a more obvious answer initially, but I think the boy probably engaged in the activity more so for the attention or respect that it would draw to him. He was most likely already confident in his ability to perform it, so I don't think he was truly wondering to himself \"can I?\""
    },
    "signs": {
      "kind": "Body (posture, exaggerated movement)",
      "why": "The visible act of performing the trick on the bike through his posture and movement showed a clear effort and intent to perform something unconventional with no clear or tangible motive, which implied play."
    },
    "extra": "",
    "reports": []
  },
  {
    "id": "seesawing",
    "title": "Seesawing",
    "category": "calm",
    "description": "The two people I watched on the seesaw mainly talked while swinging/seesawing, smiling a little bit but mainly appearing calm and content chatting with each other. There was a point where one of the two pressed his weight into the ground to keep the other suspended in the air. The seesaw was mainly an activity in the background of their conversation, and I chatted with them a bit after walking over to take their picture.",
    "when": "Mon, Sep 14, 6:00 pm",
    "where": "Centennial Common, by Behrakis",
    "area": "Centennial Common",
    "place": "Centennial Common",
    "lat": 42.3371,
    "lng": -71.0906,
    "insight": "I think that using a seesaw could result in a number of the options above, but specifically the two people I observed seemed to just be more happy and content while on the seesaw. They were calm but clearly enjoying themselves, given their relaxed demeanor and smiles, and their general excitement when I asked to take a picture of them for this form.",
    "group": "Communal",
    "players": "Player 1 and 2: Both freshman engineering major boys.",
    "selfObserved": false,
    "domain": "Entertainment",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "People",
      "why": "Since using a seesaw requires two people, I think the biggest contributor in this case is the people. Both of boys were already walking, saw the seesaw, and in a moment of spontaneity, decided to continue their conversation there. If either had passed the seesaw while walking by themselves, they wouldn't have used it. Therefore, i think the people was the biggest factor in allowing the play to happen."
    },
    "tool": "Seesaw",
    "playful": {
      "quality": "Motion",
      "why": "The motion of the seesaw is interactive and playful, with the two \"players\" working together to boost each other into the air. That movement is the play that the seesaw provides."
    },
    "pull": {
      "reason": "Curiosity (What if?)",
      "why": "I think what pulled them in was purely the whim of \"Why not?\" There isn't an urgency to using a seesaw, but there is curiousity there, and indulging in an activity that they may not have had the chance to in a while. Having the seesaw on campus is an invitation, so why not?"
    },
    "signs": {
      "kind": "Body (posture, exaggerated movement)",
      "why": "While I did see them smiling while talking, the most obvious indicator of play was them actually playing on the seesaw and pushing each other into the air. It wasn't exxagerated, but they were engaging with the object, having fun being propelled in the air or keeping the other suspended in the air."
    },
    "extra": "",
    "reports": []
  },
  {
    "id": "music-game",
    "title": "Music Game",
    "category": "focus",
    "description": "Playing a music game on an iPad that involves pressing the corresponding keys in rhythm with the music.",
    "when": "Thu, Sep 24, 2:03 am",
    "where": "ME capstone lab, Northeastern",
    "area": "Capstone lab",
    "place": "ME Capstone Lab",
    "lat": 42.3383,
    "lng": -71.0889,
    "insight": "The player seemed fully focused on the rhythm and timing of the game",
    "group": "Individual",
    "players": "Player 1: A college student playing a rhythm game alone.",
    "selfObserved": false,
    "domain": "Entertainment",
    "mode": "both",
    "medium": "Digital",
    "trust": {
      "factor": "Space",
      "why": "Quiet and comfortable space reduced distractions and helped the player focus on the rhythm game"
    },
    "tool": "",
    "playful": {
      "quality": "Sound",
      "why": "Music and sound cues guide the player’s timing and make the rhythm game engaging"
    },
    "pull": {
      "reason": "",
      "why": "The player was motivated by the challenge of keeping up with the rhythm and getting a higher score"
    },
    "signs": {
      "kind": "Behavior (linger, come back, repeat, invite a friend)",
      "why": "The player repeatedly tapped to the rhythm and continued playing through the song"
    },
    "extra": "",
    "reports": []
  },
  {
    "id": "red-flag-pictionary",
    "title": "Red Flag Pictionary",
    "category": "joy",
    "description": "Each of us took turns lifting a card above our heads (1-10), and the others say, \"They're a 10 but...\". Based on the severity of the red flag, the player must guess what the true number is.",
    "when": "Sun, Sep 27, 2:00 pm",
    "where": "Symphony Road",
    "area": "Symphony Rd",
    "place": "Student apartments",
    "lat": 42.34325,
    "lng": -71.08878,
    "insight": "Laughter, raised voices",
    "group": "Communal",
    "players": "Player 1 - has card (1-10) above head\nPlayers 2-4 - can see card and are coming up with red flags to give Player 1 a hint as to what the number is, based on common sense / personal preferences",
    "selfObserved": true,
    "domain": "Entertainment",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "People",
      "why": "The people are what make the game fun- each round is personalized to the Player 1's preferences, and Player 2-4's wit/understanding."
    },
    "tool": "Card deck",
    "playful": {
      "quality": "Color",
      "why": "The cards were bright and colorful."
    },
    "pull": {
      "reason": "Visibility (Who else?)",
      "why": "The game is personalized to the Player 1"
    },
    "signs": {
      "kind": "Voice (squeal, yell, gasp)",
      "why": "Laughter, raised voices"
    },
    "extra": "",
    "reports": []
  },
  {
    "id": "mobile-gaming",
    "title": "Mobile gaming",
    "category": "focus",
    "description": "Three people at one table, likely playing Brawl Stars",
    "when": "Tue, Sep 29",
    "where": "Snell Library",
    "area": "Snell Library",
    "place": "Snell Library",
    "lat": 42.3384,
    "lng": -71.0881,
    "insight": "Eyes on the game screens",
    "group": "Communal",
    "players": "Player 1: dark gray sweatshirt\nPlayer 2: black hoodie\nPlayer 3: dark shirt",
    "selfObserved": false,
    "domain": "Entertainment",
    "mode": "Intellectual",
    "medium": "Digital",
    "trust": {
      "factor": "Space",
      "why": "Shared seating making it easy to play together"
    },
    "tool": "Smartphone touchscreens",
    "playful": {
      "quality": "Color",
      "why": "Bright game graphics drawing attention"
    },
    "pull": {
      "reason": "Challenge (Can I?)",
      "why": "Possibly the challenge of winning"
    },
    "signs": {
      "kind": "Body (posture, exaggerated movement)",
      "why": "Leaning forward, holding phones sideways"
    },
    "extra": "",
    "reports": []
  },
  {
    "id": "teampong",
    "title": "TEAMPONG",
    "category": "joy",
    "description": "The project teams in my club were competing against each other. The goal was to throw a ping-pong ball into the other team’s cup. There were four rounds, and the team that won the most rounds advanced to the next stage.",
    "when": "Sun, Oct 4, 1:45 pm",
    "where": "East Village 024",
    "area": "East Village",
    "place": "East Village",
    "lat": 42.3404,
    "lng": -71.0866,
    "insight": "Trowing the ball and having people cheer for you was delightful.",
    "group": "Communal",
    "players": "Every member of a project team",
    "selfObserved": true,
    "domain": "Entertainment",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "People",
      "why": "We knew all the people playing is we are all in same club focusing on giving back to the community."
    },
    "tool": "pingpong ball and cup",
    "playful": {
      "quality": "Motion",
      "why": "Throwing the ball and seeing if it land in the cup was the playful part."
    },
    "pull": {
      "reason": "Instant Gratification (Feels good)",
      "why": "When the pingpong ball landed in cup, it was a satisfying feeling as everyone cheer for you."
    },
    "signs": {
      "kind": "Voice (squeal, yell, gasp)",
      "why": "The cheer and yelling people did after a ball was threw."
    },
    "extra": "",
    "reports": []
  },
  {
    "id": "carrying-furniture",
    "title": "Carrying Furniture",
    "category": "humor",
    "description": "Roommates find a couch on the curb and recruit two passing students to help carry it home.",
    "when": "Sun, Oct 4, 2:30 am",
    "where": "Huntington Avenue",
    "area": "Huntington Ave",
    "place": "Huntington Avenue",
    "lat": 42.3415,
    "lng": -71.0866,
    "insight": "They were talking to each other, comparing it to a “side quest” in a video game.",
    "group": "Communal",
    "players": "Me, Roommate #1, Rommate #2, Stranger #1, Stranger #2",
    "selfObserved": true,
    "domain": "Work / Labor",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "People",
      "why": "This experience only occurred because the five of us immediately clicked with each other"
    },
    "tool": "Couch pieces",
    "playful": {
      "quality": "Motion",
      "why": "I would say it was playful in all ways except for sound. Motion is the most obvious, because the task required moving the couch from one place to another. However, shape was arguableyjust as important, because each couch piece was shaped differently, and some connected to others. This turned it into a puzzle, not only finding out how to connect the pieces to each other, but how to sling them around or on top of our bodies to get the best grip and balance. The color and texture also contributed, because the only reason the couch intrigued us and the main reason it caused such a scene was because it was bright orange and fuzzy."
    },
    "pull": {
      "reason": "Curiosity (What if?)",
      "why": "The biggest factor that led to the strangers joining was most likely just curiosity, with a hunt of physical challenge --  they were wandering out in the middle of the night and were approached with a random task of physical strength. They were talking to each other, comparing it to a \"side quest\" in a video game, where you take a deviation from your main objective for the sake of embarking on a quick, random experience with a possible reward."
    },
    "signs": {
      "kind": "Body (posture, exaggerated movement)",
      "why": "The puzzle-like aspect of finding the best ways to distribute and carry the pieces on our body contributed substantially to its playfulness."
    },
    "extra": "",
    "reports": [
      {
        "week": 2,
        "why": "Strangers joined in and turned a chore into a shared “side quest”: play built between people."
      }
    ]
  },
  {
    "id": "dance-break",
    "title": "Dance break",
    "category": "joy",
    "description": "In between panels, a Black gospel choir came on stage and orchaestrated a 20-minute dance break",
    "when": "Sun, Oct 4, 4:00 pm",
    "where": "CultureCon, Brooklyn Navy Yard, NYC",
    "area": "New York City",
    "place": "New York City",
    "lat": 40.7003,
    "lng": -73.9725,
    "insight": "The joy of being, singing, and dancing together",
    "group": "Communal",
    "players": "Gospel choir - leading the music\nAudience - singing, dancing, chanting along",
    "selfObserved": false,
    "domain": "Entertainment",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "People",
      "why": "Being in community with fellow Black folks (particularly Black christians) gave the space the energy of a Black church"
    },
    "tool": "",
    "playful": {
      "quality": "Sound",
      "why": "The gospel music was catchy, full of energy, and easy to sing/dance along to, which encouraged people to get out of their seats and join in"
    },
    "pull": {
      "reason": "Community (To be part of something)",
      "why": "Swept up by the energy of everyone else, the activity got more gratifying the more people participated"
    },
    "signs": {
      "kind": "Body (posture, exaggerated movement)",
      "why": "Dancing, moving, smiling, laughing"
    },
    "extra": "I am not religious, and felt mildly uncomfortable by the random display of christian hegemony. But from a cultural standpoint, its very endearing to connect with others and let loose in this way, especially as a break from the polish and professionalism of the conference.",
    "reports": []
  },
  {
    "id": "triple-decker-rice-cake",
    "title": "Triple-Decker Rice Cake",
    "category": "humor",
    "description": "I walked out to the kitchen to hear them laughing, and I immediately saw that they made a triple decker ricecake sandwich with peanut butter and greek yogurt inside. I was in shock with what I saw, and they were laughing about how tilted it was.  They said that they originally wanted to make a snack, and that all they had were those 3 ingredients. One of the roommates tried cracking the ricecake into two even slices, but accidentally made perfect thirds. That made them laugh, and eventually decided to roll with the new creation: the triple layer ricecake.",
    "when": "Sun, Oct 4, 6:06 pm",
    "where": "Symphony Road",
    "area": "Symphony Rd",
    "place": "Student apartments",
    "lat": 42.34392,
    "lng": -71.08898,
    "insight": "This observation showed me that play can come from a mistake. My roommates turned an initially failed trial of their vision into a funny and memorable recipe that we will definitely replicate in the future. Compared to my first observation, there were no rules or game at all. The play came entirely from an impulsive moment.",
    "group": "Communal",
    "players": "2 of my roommates, one loves to cook while the other prefers to freeze and air fry everything",
    "selfObserved": false,
    "domain": "Creative",
    "mode": "Mixed",
    "medium": "Analog",
    "trust": {
      "factor": "Space",
      "why": "They were in our home kitchen with no one from the outside to judge the snack's outcome. They had the freedom to laugh at their creation rather than worry about a stranger's opinion."
    },
    "tool": "The rice cake",
    "playful": {
      "quality": "Texture",
      "why": "The crumbly texture of the rice cake made it hard to split cleanly in half. As a result, my roommate created three separate pieces, which was crucial in the final outcome. That sort of unpredictability is what turned a normal snack into an experiment."
    },
    "pull": {
      "reason": "Curiosity (What if?)",
      "why": "Instead of trying again, they wanted to see what they can make with what they had. They also had no expectation since they came across the discovery of only having the 3 ingredients at the time of making it."
    },
    "signs": {
      "kind": "Voice (squeal, yell, gasp)",
      "why": "The yell was loud enough that I could hear it from my room. Lucky enough, I was already heading to the kitchen and got to see exactly what they were laughing at without having to actually ask them. That part made the experience more naturally playful because we all had no idea what to expect."
    },
    "extra": "When eating it, they also had so much trouble preventing a spill since they put too much yogurt inside. It was an effect from their initial thought to add more yogurt than they wanted because they wanted to see how much they could add. It made for a very funny moment.",
    "reports": []
  },
  {
    "id": "improv-acting",
    "title": "Improv/Acting",
    "category": "humor",
    "description": "A group of students were engaging in acting exercises and going around in a circle tying different exercises.",
    "when": "Mon, Oct 5, 11:50 am",
    "where": "Centennial Common",
    "area": "Centennial Common",
    "place": "Centennial Common",
    "lat": 42.3375,
    "lng": -71.0899,
    "insight": "The acting exercises encouraged the players to be creative, exaggerated, spontaneous, and even silly. The unusual prompts and everyone’s reactions to each other created humor and made the activity feel playful rather than serious. I think one of the prompts was act like you are a monster and scream as each person kind of leapt forward and scream/roared.",
    "group": "Communal",
    "players": "Around 6 players, Player 1 who was coming up with the prompts and Player 2-6 acting them out (Player 1 was also acting)",
    "selfObserved": false,
    "domain": "Entertainment",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "People",
      "why": "The group created a sense of trust by participating together and responding openly to each person’s prompt. Since everyone was willing to act and be expressive and potentially look silly. It made the space feel supportive and comfortable enough for everyone to fully participate."
    },
    "tool": "The verbal prompts and the circle formation",
    "playful": {
      "quality": "Motion",
      "why": "The activity depended on physical movement and acting out each prompt. The players used gestures, facial expressions, and body movement to respond creatively which made the exercise feel playful and expressive."
    },
    "pull": {
      "reason": "Curiosity (What if?)",
      "why": "Each new acting prompt created an unknown situation so the players had to see what would happen and respond in the moment. The lack of predictability of each exercise kept the activity interesting and encouraged everyone to keep participating."
    },
    "signs": {
      "kind": "Body (posture, exaggerated movement)",
      "why": "The players used exaggerated gestures and movement while acting out the prompts. Their physical commitment to the exercises made the play visible and showed that they were fully participating in the activity."
    },
    "extra": "",
    "reports": [
      {
        "week": 2,
        "why": "This is the acting circle from Week 2: trust made it possible to be silly together."
      }
    ]
  },
  {
    "id": "slime-making",
    "title": "Slime Making",
    "category": "joy",
    "description": "My sorority hosted a recruitment event where everyone made their own slime.",
    "when": "Mon, Oct 5, 8:30 pm",
    "where": "West Village G",
    "area": "West Village",
    "place": "West Village",
    "lat": 42.3369,
    "lng": -71.0931,
    "insight": "Making and playing with the slime brought instant joy to all of the girls.",
    "group": "Communal",
    "players": "Player 1) entire sorority; Player 2) potential new members",
    "selfObserved": true,
    "domain": "Creative",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "People",
      "why": "The sorority girls and potential new members all created a fun, safe environment that encouraged everyone to make slime together."
    },
    "tool": "Slime materials",
    "playful": {
      "quality": "Texture",
      "why": "The texture of mixing the glue, borax, and shaving cream made this a fun activity."
    },
    "pull": {
      "reason": "Instant Gratification (Feels good)",
      "why": "Combining all the ingredients to create a slime gave instant gratification."
    },
    "signs": {
      "kind": "Body (posture, exaggerated movement)",
      "why": "Everyone playing with their slime aggressively and moving it in different ways indicated the playfulness of the activity."
    },
    "extra": "",
    "reports": []
  },
  {
    "id": "dog",
    "title": "Playing with Dog",
    "category": "humor",
    "description": "Tug-of-war with a stuffed toy: one person, one dog.",
    "when": "Tue, Oct 6, 3:50 am",
    "where": "Home, Brighton",
    "area": "Brighton",
    "place": "Brighton",
    "lat": 42.347,
    "lng": -71.1545,
    "insight": "The dog was familiar with me and trusted me, which made the play feel safe and comfortable.",
    "group": "Communal",
    "players": "Player 1: Me, the human participant.\nPlayer 2: My pet dog.",
    "selfObserved": true,
    "domain": "Entertainment",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "People",
      "why": "The dog was familiar with me and trusted me, which made the play feel safe and comfortable"
    },
    "tool": "dog toy",
    "playful": {
      "quality": "Motion",
      "why": "The back-and-forth pulling and movement of the toy made the activity playful and engaging"
    },
    "pull": {
      "reason": "Instant Gratification (Feels good)",
      "why": "The dog immediately enjoyed pulling the toy and interacting with me, which encouraged it to keep playing"
    },
    "signs": {
      "kind": "Body (posture, exaggerated movement)",
      "why": ""
    },
    "extra": "",
    "reports": [
      {
        "week": 2,
        "why": "Trust and comfort made the play feel safe, the same conditions the acting circle needed."
      }
    ]
  },
  {
    "id": "team-morale-at-activate",
    "title": "Team Morale at Activate",
    "category": "joy",
    "description": "My product team and I went to Activate Games where we broke off into groups of 3 to move through multiple gaming rooms that require physical movement, teamwork, and quick problem solving to complete play tasks. In the photo I uploaded, we all came together at the end, and about 6-7 of us got together and played this game where the tiles on the floor lit up multple colors, and the game narrator instructed us to run to a specific color in a brief allotted time. We had two groups go in, and we beat the system.",
    "when": "Wed, Oct 7, 7:21 pm",
    "where": "Activate, South Bay",
    "area": "South Bay",
    "place": "Activate, South Bay",
    "lat": 42.3285,
    "lng": -71.064,
    "insight": "Our hearts were racing, we were laughing, yelling, shrieking and these emotions all contribute to joy and delight",
    "group": "Communal",
    "players": "6-7 of us players. Each one of us ran to a colored tile, and those of us who were able to find a tile yelled out open tiles for our teammates to get to.",
    "selfObserved": true,
    "domain": "Entertainment",
    "mode": "Both",
    "medium": "Digital",
    "trust": {
      "factor": "Space",
      "why": "My team met each other when we were grouped into working on a semester-length project together, we didn't really know or met each other before going into this project, but by October, we were familiar enough with one another, and the reason we went to Activate Games was for our team morale, a paid experience for team bonding. The fun space with its private game rooms is what brought us closer together through this act of play."
    },
    "tool": "Activate Games Venue",
    "playful": {
      "quality": "Color",
      "why": "Everything is color-coordinated; incorporates a lot of color in each activity which makes it fun--makes you feel like a kid again in one of those dark, glow in the dark birthday party venues"
    },
    "pull": {
      "reason": "Challenge (Can I?)",
      "why": "The activity in the photo I uploaded was a challenge that I was most looking forward to because it was advertised on social media platforms as activities to do with friends. The activity itself is a fun challenge that requires quick thinking and physical skill, and that's something I always wanted to try out myself to see if I can beat the game too."
    },
    "signs": {
      "kind": "Voice (squeal, yell, gasp)",
      "why": "We were constantly yelling and shrieking from the fun and urgency of the game, as well as helping each other get to a colored tile on time. A lot of waving hands, running skittishly everywhere across the room"
    },
    "extra": "",
    "reports": []
  },
  {
    "id": "painting",
    "title": "Painting",
    "category": "focus",
    "description": "Painting with my roommate while we watched a movie in the background.",
    "when": "Fri, Oct 9, 10:30 pm",
    "where": "Dorm room, West Village B",
    "area": "West Village",
    "place": "West Village",
    "lat": 42.3383,
    "lng": -71.0936,
    "insight": "Like I mentioned previously, while there was joy, humor, and contentedness in our play, the main emotion I recall observing in myself and my roommate was focus on our paintings, which does connect to a feeling of calm and contendedness. But the main emotion was focus because of our attention to transferring idea onto canvas, focusing more on the painting than the movie at times.",
    "group": "Communal",
    "players": "Player 1 (Me) and Player 2 (My roommate): both 3rd year students, Computer Science & Design and Computer Science & Math majors respectively.",
    "selfObserved": true,
    "domain": "Creative",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "Time",
      "why": "My roommate and I normally have movie nights whenever possible. Painting is an activity I enjoy but don't often have the time to do, while my roommate has begun painting for fun again now that she has more free time during her co-op. Since we had this time set aside already, the timing of the play is what enabled us to paint and watch a movie together."
    },
    "tool": "Acrylic Paints",
    "playful": {
      "quality": "Color",
      "why": "Without the paints, we would have no way of painting, so this tool was pretty essential to our play. And while there are many different elements that are playful about paints, when it comes to these specifically, I think it was the different colors that we had at our disposal. The texture of acrylics isn't as fun as some other paint mediums, but the colors were fun to mix and paint with."
    },
    "pull": {
      "reason": "Urgency (If not now, when?)",
      "why": "The idea to paint while we watched a movie came the day before our usual movie night, and I think given the upcoming midterms and project deadlines, there was a sense of urgency fueling us to sit down and paint together at that time, since it was unclear when the next time we would both be free and able to paint would be."
    },
    "signs": {
      "kind": "Behavior (linger, come back, repeat, invite a friend)",
      "why": "There actually wasn't as many signs of play while we were painting, but I think that is because we were both focused on our painting. I definitely observed us smiling and laughing at the movie and while we chatted with one another, but the main playful activity, painting, was more soothing and focused than other forms of play."
    },
    "extra": "",
    "reports": []
  },
  {
    "id": "plant-configuration",
    "title": "Plant Configuration",
    "category": "joy",
    "description": "My roommate was experimenting with where to place our plants in the living room.",
    "when": "Sat, Oct 10, 4:00 pm",
    "where": "Symphony Road",
    "area": "Symphony Rd",
    "place": "Student apartments",
    "lat": 42.34349,
    "lng": -71.08815,
    "insight": "It was joyous for her to test out the different layouts with the plants.",
    "group": "Individual",
    "players": "Player 1) My roommate",
    "selfObserved": false,
    "domain": "Creative",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "Space",
      "why": "The living room with lots of open space made this a perfect spot for my roommate to play around with the plant placement."
    },
    "tool": "Plants",
    "playful": {
      "quality": "Shape",
      "why": "The different shapes of the plants was a huge factor when my roommate was testing different configurations."
    },
    "pull": {
      "reason": "Curiosity (What if?)",
      "why": "My roommate was curious what the living room would look like with the plants in different spots."
    },
    "signs": {
      "kind": "Behavior (linger, come back, repeat, invite a friend)",
      "why": "My roommate kept moving around the room and also invited me to participate."
    },
    "extra": "",
    "reports": []
  },
  {
    "id": "cambia",
    "title": "Cambia on the Mountain",
    "category": "focus",
    "description": "Five friends play a card game at the summit after a tiring hike.",
    "when": "Sat, Oct 10, 4:06 pm",
    "where": "Mt. Pemigewasset, NH",
    "area": "New Hampshire",
    "place": "Mt. Pemigewasset, NH",
    "lat": 44.0978,
    "lng": -71.6989,
    "insight": "The game started off as a learning lesson that quickly became an exciting competition between us, and the experience was one that I won’t ever forget.",
    "group": "Communal",
    "players": "Me and my 4 closest friends from college. Since I had a tough schedule over the years, I did not have much time to hang out with them. They started playing this card game over summer when I was away, and when I came back they wanted to teach me it. Once we got to the top, we decided that I was going to learn how to play. The game started off as a learning lesson that quickly became an exciting competition between us, and the experience was one that I won't ever forget.",
    "selfObserved": true,
    "domain": "Creative",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "Space",
      "why": "The space was a odd place to play a card game. It was a cliffside where movements must be calculated. However, some of the space had a nice flat area where sitting down was safe. Once we found a good place to sit down, we quickly grew to trust the space and began playing the game."
    },
    "tool": "Deck of cards",
    "playful": {
      "quality": "Orientation",
      "why": "The orientation of the cards was important for this game, as we only had 4 cards each and had to remember the number of each card without looking. The game required pattern recognition and retention skills which created the competitiveness later in the game."
    },
    "pull": {
      "reason": "Challenge (Can I?)",
      "why": "For me, I wanted to see if I could learn how to play properly as quickly as possible. For my friends, the challenge was trying to teach me within a proper period of time to play and leave before the sun started to set. The ultimate challenge was finding a proper place to sit and not move around too much, which quickly became a sort of play."
    },
    "signs": {
      "kind": "Behavior (linger, come back, repeat, invite a friend)",
      "why": "The action of picking up your card only once to see the numbers challenged our retention and recall, which made the game fun. The behavior of observing what other cards my friends would put down and shaping a pattern in my head was repeated and almost perfected by the end of the game. The repetitions also gave a sense of excitement and shock to expect when someone would call \"Cambia\" in the end. The face expressions of pure joy for the winner (not me unfortunately) was felt across all players, which allowed us all to be happy regardless of the outcome."
    },
    "extra": "All of the leading events allowed that specific game to be played. The fact that we were on a time constraint and that my friend randomly remembered his cards The fact that I never played before. The fact that we decided to make time to drive to this specific trail and walk all the way up. When I put it all together, it makes me realize how immersed we were in the moment and how small decisions and eventually lead up to a beautiful moment in time.",
    "reports": [
      {
        "week": 3,
        "why": "A tiring climb that still felt like play, the same idea as the Great Blue Hill hike."
      }
    ]
  },
  {
    "id": "hiking-great-blue-hill",
    "title": "Hiking Great Blue Hill",
    "category": "joy",
    "description": "Hiking the Skyline Trail at Great Blue Hill in Massachusetts. The activity involved navigating rocky terrain, climbing steep sections of the trail, enjoying the surrounding nature and scenic views, and eventually reaching the summit.",
    "when": "Mon, Oct 12, 2:00 pm",
    "where": "Great Blue Hill, Skyline Trail",
    "area": "Great Blue Hill",
    "place": "Great Blue Hill",
    "lat": 42.212,
    "lng": -71.1146,
    "insight": "The hike gave me a sense of enjoyment and accomplishment. I really appreciated the beautiful scenery and nature throughout the trail, and overcoming the difficult sections gave me little moments of satisfaction along the way. By the time I reached the summit I felt proud of myself, and despite how physically challenging the hike was, I only really have positive memories of the experience.",
    "group": "Communal",
    "players": "Player 1 : myself participating in the hike",
    "selfObserved": true,
    "domain": "Entertainment",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "Space",
      "why": "The natural environment played a large role in making the hike feel enjoyable and encouraging me to continue. Although some parts of the trail were physically challenging, the beautiful scenery and easier stretches along the way made the experience feel less overwhelming. Being able to enjoy my surroundings helped me feel comfortable engaging with the challenges rather than focusing on how difficult they were."
    },
    "tool": "The Skyline Trail itself, particularly its rocky terrain, changes in elevation, and natural surroundings.",
    "playful": {
      "quality": "Texture",
      "why": "The different textures and surfaces of the trail made hiking more engaging. Rather than just walking on a flat path, I had to navigate uneven rocks and steep sections, which made me more aware of my movements and how I interacted with the environment. The varying terrain created little challenges throughout the hike."
    },
    "pull": {
      "reason": "Challenge (Can I?)",
      "why": "I was motivated by the challenge of completing the hike and reaching the summit. As I made my way through the more difficult sections, I found myself enjoying the little accomplishments along the way. Each challenging section that I overcame made me feel more motivated to continue, and I wanted to see if I could make it to the top."
    },
    "signs": {
      "kind": "Behavior (linger, come back, repeat, invite a friend)",
      "why": "I found myself enjoying the hike despite how physically challenging it was. Rather than focusing on how tired I was or how much further I had to go, I was appreciating the surrounding nature and views along the way. I wanted to continue and reach the summit, and looking back I remember the experience positively even though parts of it were difficult."
    },
    "extra": "",
    "reports": [
      {
        "week": 3,
        "why": "The hike from Week 3: hard work that still felt like play."
      }
    ]
  },
  {
    "id": "rain-stick",
    "title": "Rain Stick",
    "category": "awe",
    "description": "One person flips the class rain stick installation in the library to hear it.",
    "when": "Tue, Oct 13, 3:00 pm",
    "where": "Snell Library",
    "area": "Snell Library",
    "place": "Snell Library",
    "lat": 42.3384,
    "lng": -71.0881,
    "insight": "The sound of the rain stick was a surprise, which I think instilled some sort of awe or curious feeling.",
    "group": "Individual",
    "players": "There was one person involved, who was flipping the object around.",
    "selfObserved": false,
    "domain": "Entertainment",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "Space",
      "why": "There were multiple set up in the space, which I think made it feel safer to interact with."
    },
    "tool": "The rain stick object.",
    "playful": {
      "quality": "Sound",
      "why": "The sound of the rice inside the rain stick is the most playful aspect, but the color and shape are also playful"
    },
    "pull": {
      "reason": "Curiosity (What if?)",
      "why": "While some people interacted with it for visibility, to make their preferences seen to others, I think this individual was playing with it out of curiosity to see what would happen if they turned it."
    },
    "signs": {
      "kind": "Behavior (linger, come back, repeat, invite a friend)",
      "why": "The individual repeatedly turned it multiple times"
    },
    "extra": "",
    "reports": [
      {
        "week": 1,
        "why": "Like the rain chains case study: an object whose sound gives people more to notice."
      }
    ]
  },
  {
    "id": "painting-2",
    "title": "Painting",
    "category": "calm",
    "description": "Some of my group mates and I gathered to paint our playful intervention prototype, and we made it fun by connecting my computer to the TV in the room and playing music. We also enjoyed and noted that we missed the joy of pouring paint and mixing and making all kinds of colors and brushing it onto the prototype.",
    "when": "Tue, Oct 13, 3:47 pm",
    "where": "Ryder Hall",
    "area": "Ryder Hall",
    "place": "Ryder Hall",
    "lat": 42.3366,
    "lng": -71.0907,
    "insight": "Blending the colors and painting them was a great form of stress relief and just being in the moment, especially with some music in the background. It was super relieving for me because I didn’t realize how much I missed acrylic painting, and it satisfied this unknown craving my body had.",
    "group": "Communal",
    "players": "Annika, Michelle, and myself",
    "selfObserved": true,
    "domain": "Creative",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "People",
      "why": "If I could, I would rank people and space the same because in this experience which contributed to fun, they went hand in hand. I would choose people if it weren’t for the space because we were able to find an empty classroom and plug in my laptop to set an a cozy and fun ambience with the people I enjoy spending time with."
    },
    "tool": "Paint",
    "playful": {
      "quality": "Color",
      "why": "We incorporated multiple colors of paint in the process, it was satisfying and enjoyable to see all the colors."
    },
    "pull": {
      "reason": "Instant Gratification (Feels good)",
      "why": "Squeezing out some paint and blending them into one color was super satisfying."
    },
    "signs": {
      "kind": "Face (smile, wide eyes)",
      "why": "Seeing the colors blend together was satisfying and we were all smiling and in awe."
    },
    "extra": "",
    "reports": []
  },
  {
    "id": "zumba",
    "title": "Zumba",
    "category": "focus",
    "description": "A Zumba class dancing together at the gym.",
    "when": "Tue, Oct 13, 7:00 pm",
    "where": "Marino Center",
    "area": "Marino Center",
    "place": "Marino Center",
    "lat": 42.3402,
    "lng": -71.0905,
    "insight": "…you don’t worry about how you look and can just have fun.",
    "group": "Communal",
    "players": "8 people",
    "selfObserved": true,
    "domain": "Entertainment",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "People",
      "why": "Everyone is there to have and don't care about how good you dancing is, so you don't worry about how you look and can just have fun."
    },
    "tool": "",
    "playful": {
      "quality": "Motion",
      "why": "Jumping up and down, and repeating on the bead was playful"
    },
    "pull": {
      "reason": "Challenge (Can I?)",
      "why": "It very changing to see if you able to make through an hour of dance and how quick you can learn the dance."
    },
    "signs": {
      "kind": "Body (posture, exaggerated movement)",
      "why": "Our body movement was playful and silly, and you didn't to follow the dance exactly, you add your own flare to it."
    },
    "extra": "I upload the wrong pic, won't let me edit it",
    "reports": [
      {
        "week": 2,
        "why": "Being silly in front of others feels safe when everyone is doing it."
      },
      {
        "week": 4,
        "why": "The room’s shared energy pulls people in, like the BC tailgate."
      }
    ]
  },
  {
    "id": "playing-a-vr-game",
    "title": "Playing a VR game",
    "category": "focus",
    "description": "Explored a virtual lab space in VR",
    "when": "Fri, Oct 16, 11:00 pm",
    "where": "Symphony Road",
    "area": "Symphony Rd",
    "place": "Student apartments",
    "lat": 42.34339,
    "lng": -71.08925,
    "insight": "Trying to achieve self-directed objectives (i.e drawing on the whiteboard, exploring a new area)",
    "group": "Communal",
    "players": "Player 1 - VR headset on, exploring virtual space\nPlayers 2-4 - Watching Player 1's pov on a tv",
    "selfObserved": true,
    "domain": "Entertainment",
    "mode": "Physical",
    "medium": "Digital",
    "trust": {
      "factor": "Space",
      "why": "Suspending one's disbelief in order to explore and interact with a virtual space"
    },
    "tool": "VR headset + controllers",
    "playful": {
      "quality": "Shape",
      "why": "Sat comfortably on one's head and hands, easy to intuitively maneuver without looking"
    },
    "pull": {
      "reason": "Curiosity (What if?)",
      "why": "There were a set number of things one could do in the virtual lab, and the fun came in exploring, pushing boundaries, and seeing what was possible in what appeared to be a fairly stale setting"
    },
    "signs": {
      "kind": "Body (posture, exaggerated movement)",
      "why": "Player 1 moved around, bending to pick virtual objects up, reaching out to poke things, and swivelling at different sounds."
    },
    "extra": "There was a virtual dog, they bent down to pet it and play fetch 🐶",
    "reports": []
  },
  {
    "id": "running-in-the-pouring-rain",
    "title": "Running In The Pouring Rain",
    "category": "humor",
    "description": "I walked with my friend to Cambridge to our favorite boba spot. We didn't bring any umbrellas and did not expect it to rain. When we got out of the boba place, it was pouring. We hid under a canopy for a bit, waiting for the rain to die down a bit, and considered ordering an uber back to campus or booking it to the Kendall/MIT T stop (15 min walk). We decided to just book it and make a run for it in the rain. The rain got worse so we gave up and let the rain soak us completely, splashing in puddles where the water soaked all the way up to our knees and the rain completely soaked our hair/faces.",
    "when": "Fri, Oct 16, 7:53 pm",
    "where": "Cambridge, MA",
    "area": "Cambridge",
    "place": "Cambridge",
    "lat": 42.367,
    "lng": -71.1053,
    "insight": "It was silly to run in the rain to get to the T when we could hve ordered an uber to get back to campus in a much shorter time and without getting dirty/wet.",
    "group": "Communal",
    "players": "Player 1 and Player 2.",
    "selfObserved": true,
    "domain": "Errand",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "Space",
      "why": "The rain is what contributed to the play, otherwise we wouldn't have impulsively decided to run to the T, we would have resumed our night walk back to campus leisurely."
    },
    "tool": "Environment",
    "playful": {
      "quality": "Motion",
      "why": "The activity of running is a contributor to play, we decided to run in the rain on a whim without much reason, more so of \"can we save money and make it to the T despite the pouring rain?\""
    },
    "pull": {
      "reason": "Chance/Luck (\"Will I?\")",
      "why": "The question that flashed across our minds was whether we would make it to the T stop in the rain, and also another pull was urgency in the form of impulse--if not now, when? even though it's an awful and uncomfortable feeling being drenched in rainwater and dirty puddles, I was surprised to see that I felt joy and laughter throughout the activity, it was a form of stress relief and gratification from the silliness and impulse of the activity, and it made me feel like a kid again"
    },
    "signs": {
      "kind": "Voice (squeal, yell, gasp)",
      "why": "The rain hitting us and soaking us earned shrieks from us. The feeling of just being wet and cold and uncomfortable but also like almost disbelief that we were doing this"
    },
    "extra": "",
    "reports": []
  },
  {
    "id": "fashion-show",
    "title": "Fashion show",
    "category": "humor",
    "description": "My friend and I tried on this bathing suit made out of candy",
    "when": "Sat, Oct 17, 10:06 pm",
    "where": "LightView apartments",
    "area": "LightView",
    "place": "LightView",
    "lat": 42.3373,
    "lng": -71.0862,
    "insight": "It was a very spontaneous form of a play that was purely for jokes",
    "group": "Communal",
    "players": "Myself, Friend 1, Friend 2, Girlfriend",
    "selfObserved": true,
    "domain": "Entertainment",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "Time",
      "why": "Everyone was rushing around getting ready for different plans, and this playful occurrence sort of happened out of nowhere"
    },
    "tool": "The bikini made out of candy",
    "playful": {
      "quality": "The material",
      "why": "My friend and I had never seen a candy bikini before. The unique material was enticing"
    },
    "pull": {
      "reason": "Urgency (If not now, when?)",
      "why": "My friend wanted to try on the bikini as a joke. When else would you have the opportunity to wear candy?"
    },
    "signs": {
      "kind": "Face (smile, wide eyes)",
      "why": "Smiles/laughter; showed joy and engagement."
    },
    "extra": "",
    "reports": []
  },
  {
    "id": "tailgating-at-boston-college",
    "title": "Tailgating at Boston College",
    "category": "joy",
    "description": "Attending a Boston College football game and participating in tailgating activities beforehand. The experience involved socializing, eating, drinking, cheering, and celebrating alongside students, alumni, and other fans. The school spirit and energy of the crowd encouraged people to participate and engage with one another.",
    "when": "Sat, Oct 17, 12:35 pm",
    "where": "Boston College",
    "area": "Boston College",
    "place": "Boston College",
    "lat": 42.3352,
    "lng": -71.1665,
    "insight": "The experience created a sense of happiness, excitement, and belonging. Cheering alongside other students and fans made me feel connected to the people around me, even though we didn't necessarily know one another. I enjoyed the tailgating festivities and the energy of the game, and it made me realize how much a shared environment can influence someone's enjoyment of an activity.",
    "group": "Communal",
    "players": "Player 1: Myself, attending the game and participating in the tailgating festivities. Players 2+: Other students, alumni, and fans participating in the tailgating activities and cheering during the football game.",
    "selfObserved": true,
    "domain": "Entertainment",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "People",
      "why": "The people around me contributed to making the environment feel welcoming and encouraging participation. Seeing students and alumni celebrating together made it easier to join in without feeling out of place. Since everyone was participating in the excitement, there was less pressure to act a certain way, and the shared enthusiasm made the experience feel more comfortable."
    },
    "tool": "The football stadium and tailgating environment, particularly the crowds, school colors, music, and shared celebrations.",
    "playful": {
      "quality": "Color",
      "why": "The bright school colors and decorations contributed to the excitement and energy of the environment. Seeing so many people dressed in the same colors created a sense of unity and made it feel like everyone was participating in the same experience. The visual atmosphere encouraged school spirit and made the event feel more celebratory."
    },
    "pull": {
      "reason": "Visibility (Who else?)",
      "why": "Seeing everyone around me participating in the festivities encouraged me to join in as well. The excitement of the students and alumni was contagious, and I found myself getting more invested in the experience because of the people around me. Even during the game, whenever BC scored, the collective cheering made me want to participate regardless of how invested I originally was in the game itself."
    },
    "signs": {
      "kind": "Body (posture, exaggerated movement)",
      "why": "Throughout the game, I observed people jumping up, raising their arms, clapping, and cheering whenever BC scored. I found myself joining in with these reactions as well. The excitement spread throughout the crowd, and the shared physical expressions made it clear how engaged everyone was in the experience."
    },
    "extra": "",
    "reports": [
      {
        "week": 4,
        "why": "The tailgate from Week 4: a place full of energy that pulled me in."
      }
    ]
  },
  {
    "id": "bike-race",
    "title": "Bike Race",
    "category": "humor",
    "description": "Two students were racing each other on their bikes",
    "when": "Mon, Oct 19, 11:00 am",
    "where": "Ruggles Circle",
    "area": "Ruggles",
    "place": "Ruggles",
    "lat": 42.3367,
    "lng": -71.089,
    "insight": "I think this competition was not entirely serious, and was more out of humor and fun.",
    "group": "Communal",
    "players": "Player 1 and Player 2, who were both young men on bicycles.",
    "selfObserved": false,
    "domain": "Entertainment",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "People",
      "why": "The two men must have felt comfortable enough with each other to spark up a friendly competition"
    },
    "tool": "",
    "playful": {
      "quality": "Motion",
      "why": "They were racing to see who could be the fastest"
    },
    "pull": {
      "reason": "Challenge (Can I?)",
      "why": "They were challenging each other."
    },
    "signs": {
      "kind": "Body (posture, exaggerated movement)",
      "why": "They were standing on their pedals and pushing their legs especially hard, and overall showed exaggerated movement."
    },
    "extra": "",
    "reports": []
  },
  {
    "id": "random-flappy-bird-playtime",
    "title": "Random Flappy Bird playtime",
    "category": "joy",
    "description": "Had a long Monday, and had roughly 30 minutes to relax at home. I decided to watch a TV show, but  randomly stumbled upon the game Flappy Bird on the homepage. What started as a short play time ended up becoming an hour of forgetting the present. It made my day and allowed me to stay motivated with the rest of my tasks.",
    "when": "Mon, Oct 19, 1:49 pm",
    "where": "Symphony Road",
    "area": "Symphony Rd",
    "place": "Student apartments",
    "lat": 42.34405,
    "lng": -71.08847,
    "insight": "Instead of picking Awe or Wonder, which would align with curiosity slightly more, I believe that Joy and Delight came from the nostalgia I felt while playing. I felt 10 years old again and it was awesome, more so than I was in awe of how this game was available on the TV.",
    "group": "Individual",
    "players": "Just me. My roommates were gone and I did not think there was any additional time to waste that day.",
    "selfObserved": true,
    "domain": "Entertainment",
    "mode": "Mix between physical and digital",
    "medium": "mix between physical and digital",
    "trust": {
      "factor": "Time",
      "why": "lthough I did not have as much time to work with, I felt that the amount of time I initially gave myself, 30 minutes, was a safe amount that allowed me to forget about life for a little bit. It was as if the scarcity of time was what made the essence of play in this instance come to life."
    },
    "tool": "TV Remote",
    "playful": {
      "quality": "Texture",
      "why": "The button on the remote was a very smooth circle surrounded by a protruding circle that serves as the \"D-pad\". The smooth circle in the center is quite satisfying to press, and given that Flappy Bird is a one-button control game, it allowed for a smooth play experience. If the button had been too hard to press, it could have made me rage and ruined my relaxation time."
    },
    "pull": {
      "reason": "Curiosity (What if?)",
      "why": "I felt more inclined to say curiosity here because I genuinely did not realize that this concept was possible on the TV. The curiosity is what persuaded me to extend my playtime instead of going back to work, essentially invigorating those feelings of pure excitement. Urgency would have been a valid answer if I had known beforehand that Flappy Bird existed on the TV and that I could only play for 30 minutes."
    },
    "signs": {
      "kind": "Body (posture, exaggerated movement)",
      "why": "I found it extremely hard to play laying back on the couch, and performed better when I sat up and moved closer to the TV. My body posture allowed me to direct my attention towards the TV, and give my senses the best chance of reacting in time to surpass each obstacle in the game."
    },
    "extra": "Sometimes the feeling of playing is known right away or in the moment, and this moment was one of those. I usually do not realize I am playing until after the fact, but I learned almost immediately that this moment was perfect to document because I felt a sense of joy and delight in a time of stress and frustration. I learned to forget about life by giving in to strange stimulus (like a TV game?), and remembered how to play.",
    "reports": []
  },
  {
    "id": "pie-throwing",
    "title": "Pie Throwing",
    "category": "humor",
    "description": "My sorority gathered to throw pie at another sister's face to help her club raise money.",
    "when": "Mon, Oct 19, 3:30 pm",
    "where": "Snell Library quad",
    "area": "Snell quad",
    "place": "Snell Library",
    "lat": 42.3389,
    "lng": -71.0886,
    "insight": "It was very funny to hit a friend with a pie.",
    "group": "Communal",
    "players": "Player 1) Friend getting pied Player, 2) Friend throwing the pie",
    "selfObserved": false,
    "domain": "Entertainment",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "People",
      "why": "Surrounding by girls from our sorority and club members, it made everyone comfortable to pie each other."
    },
    "tool": "The pie",
    "playful": {
      "quality": "Texture",
      "why": "The texture of the pie was incredibly fluffy and fun to throw at our friend's face."
    },
    "pull": {
      "reason": "Instant Gratification (Feels good)",
      "why": "My friends instantly felt good when throwing the pie."
    },
    "signs": {
      "kind": "Face (smile, wide eyes)",
      "why": "Instantly before even throwing the pie my friends were smiling big with wide eyes."
    },
    "extra": "",
    "reports": []
  },
  {
    "id": "painting-2-2",
    "title": "Painting",
    "category": "calm",
    "description": "We painting on wooden Halloween theme figures",
    "when": "Mon, Oct 19, 6:00 pm",
    "where": "Curry Student Center",
    "area": "Curry Center",
    "place": "Curry Student Center",
    "lat": 42.3393,
    "lng": -71.0874,
    "insight": "Painting is a very relaxing thing, I guess focus can also applied as you have to be very focus.",
    "group": "Communal",
    "players": "Me and teammate",
    "selfObserved": true,
    "domain": "Creative",
    "mode": "Intellectual",
    "medium": "Analog",
    "trust": {
      "factor": "People",
      "why": "My teammate are people who I work with weekly, so we have all come to trust eachother."
    },
    "tool": "",
    "playful": {
      "quality": "Color",
      "why": "The different color we can pick to paint our pumpkin or ghosted was playful since we weren't using color associate with Halloween"
    },
    "pull": {
      "reason": "Instant Gratification (Feels good)",
      "why": "Instant feel relax and calm."
    },
    "signs": {
      "kind": "Face (smile, wide eyes)",
      "why": "We were very happy about what we painted."
    },
    "extra": "",
    "reports": []
  },
  {
    "id": "poker",
    "title": "Poker",
    "category": "joy",
    "description": "Weekly group stand-up meeting for a club. This club has a semester bingo competition between teams about team bonding. During this meeting, we decided to complete one of the bingo activities, \"Try a team member's hobby\". One of my teammates brought a deck of cards and tokens, so he taught us how to play poker, and then we spent the rest of the meeting playing poker.",
    "when": "Tue, Oct 20, 7:30 pm",
    "where": "Curry Student Center",
    "area": "Curry Center",
    "place": "Curry Student Center",
    "lat": 42.3393,
    "lng": -71.0874,
    "insight": "I think the larger group activity, learning and practice a new game, made for a very joyful experience, on ethat shows the happiness (and other emotions of the brain). We were delighted to learn a new game, and to play it together.",
    "group": "Communal",
    "players": "There were about 6 players involved in this game, a mix of second to fourth years, all members of Northeastern's Code4Community club. Player 1 taught the rest of the players how to play the game, as only half of the group had prior knowledge of how to play poker.",
    "selfObserved": true,
    "domain": "Entertainment",
    "mode": "Physical",
    "medium": "Analog",
    "trust": {
      "factor": "Time",
      "why": "I think that the fact that this play occured during a time already set aside for a club meeting meant people felt more inclined to participate in the play/activity then they would if it had been proposed for a different time. Something I noticed is that play that students would do is easiest to participate in if it is built into their schedule in some way, due to how busy all of Northeastern's students are."
    },
    "tool": "Card Deck",
    "playful": {
      "quality": "Motion",
      "why": "While the cards are colorful and feature fun shapes, I think the motion of drawing cards, hiding your hand, and the general movement of the cards was what lended the most playful aspect to the game."
    },
    "pull": {
      "reason": "Challenge (Can I?)",
      "why": "While the timing was what made the play possible, the ultimate motivation was competition, on two different levels. The first level is of course the competition within the game of Poker, while the second has to do with the Team Bonding Bingo Game/Competitiion which pushed us to play in the first place. Without the challenge, we likely wouldn't have played at alll."
    },
    "signs": {
      "kind": "Voice (squeal, yell, gasp)",
      "why": "As a result of the play activity being a game of Poker, observing the other players mostly just showed them trying to remain blank-faced and concentrated on the game. However, while player's expressions were intentionally neutral; in spite of that, I noted a lot of conversation and laughter amogst everybody in the group relating to the poker game."
    },
    "extra": "",
    "reports": []
  },
  {
    "id": "me-capstone-teamwork",
    "title": "ME capstone teamwork",
    "category": "focus",
    "description": "Two groups of four working on ME capstone projects",
    "when": "Fri, Oct 23, 11:30 am",
    "where": "ME capstone lab, Northeastern",
    "area": "Capstone lab",
    "place": "ME Capstone Lab",
    "lat": 42.3383,
    "lng": -71.0889,
    "insight": "Attention on teammates and screens",
    "group": "Communal",
    "players": "Group 1: four members\nGroup 2: four members",
    "selfObserved": false,
    "domain": "Education",
    "mode": "Intellectual",
    "medium": "Digital",
    "trust": {
      "factor": "Space",
      "why": "Shared tables for group work"
    },
    "tool": "Laptops",
    "playful": {
      "quality": "Collaboration",
      "why": "Screens for sharing project ideas"
    },
    "pull": {
      "reason": "Challenge (Can I?)",
      "why": "Possibly solving design problems together"
    },
    "signs": {
      "kind": "Body (posture, exaggerated movement)",
      "why": "Facing teammates and looking at laptops"
    },
    "extra": "",
    "reports": []
  }
];
