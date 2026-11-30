// ============================================================
// GRAMMAR DATA – S2 Grammar Challenge
// Structure: GRAMMAR_DATA[term][topicKey] = { label, icon, iconClass, desc, type, questions[] }
//
// type: "mc" = standard MC (students choose question count)
//       "passage" = passage-based (preset number of blanks, no count choice)
// ============================================================

const GRAMMAR_DATA = {
  "First Term": {
    "comparatives-superlatives": {
      label: "Comparatives & Superlatives",
      icon: "\u{1F4C8}",
      iconClass: "c-green",
      desc: "higher than, the best, less tiring",
      type: "passage",
      blankType: "select",
      instructions: "Select the best complete phrase for each blank. The option includes any necessary word such as ‘than’ or ‘the’.",
      // Distractor rules for future passages:
      // - Use a dangling "... than" option at most once per group and only when it is clearly incomplete.
      // - Use only correctly spelled, standard English words; test structural grammar errors, never typos or invented forms.
      // - Never substitute "then" for "than", add a random -s, or use stacked/artificial suffixes such as "cheaperest".
      // - Never insert "a" or "an" before a superlative; only omit a required "the" when the full noun phrase is clearly wrong.
      // - Use only approved error types: wrong degree, real-word double marking, wrong/missing connector, word-class mismatch, or allowed missing "the".
      // - Never mix comparative, superlative, and equality frameworks (for example, "most more", "more fastest", "as more ... as", or "than as").
      // - A single unnecessary dangling "than" is allowed, but never with "as", repeated "than", or another mixed framework.
      // - Never use duplicated connectors such as "than than", whether inside an option or across the option/passage boundary.
      // - Every dropdown must contain exactly four answer choices. With one accepted alternative, use two distractors.
      // - Vary each distractor group across at least two error types; never make all distractors end in "than".
      exercises: [
        {
          id: "comparatives-superlatives-p-001",
          title: "Form 2 Hiking Day",
          segments: [
            "Last month, Miss Chan, our class teacher, asked us to help plan our Form 2 Hiking Day. We had to choose between three famous trails, so my group spent a week doing research online and asking older students for advice.\n\nFirst, we looked at Lantau Peak. At 934 metres, it is much ",
            {"prompt":"(high)","answer":"higher than","distractors":["high than","more higher than","highest"],"explanation":"Use 'higher than'. It compares the height of Lantau Peak with Lion Rock."},
            " Lion Rock, which is only 495 metres tall. The path is steep and full of loose rocks, so many hikers say it is ",
            {"prompt":"(dangerous)","answer":"the most dangerous","distractors":["most dangerous","the most dangerously","the most dangerous than"],"explanation":"Use 'the most dangerous'. It compares three trails, so use a superlative with 'the'."},
            " trail of the three. You also have to walk ",
            {"prompt":"(slowly)","answer":"more slowly than","distractors":["slowly than","more slower than","more slow"],"explanation":"Use 'more slowly than'. It compares how people walk on this path with a flat path, so use an adverb and 'than'."},
            " you would on a flat path, or you might slip and twist your ankle.\n\nLion Rock was next on our list. Getting there is ",
            {"prompt":"(convenient)","answer":"more convenient than","distractors":["convenient than","more conveniently than","more convenient"],"explanation":"Use 'more convenient than'. It compares getting to Lion Rock with getting to Lantau Peak."},
            " getting to Lantau Peak, because you can take the MTR to Wong Tai Sin and start walking right away. My cousin says the night view of Kowloon from the top is ",
            {"prompt":"(good)","answer":"the best","distractors":["the less better","the more better","the best than"],"explanation":"Use 'the best'. 'In the whole of Hong Kong' compares all the views, so use the superlative."},
            " in the whole of Hong Kong. The only problem is that the trail gets ",
            {"prompt":"(busy)","answer":"busier","distractors":["more busier","busy than","busily"],"explanation":"Use 'busier'. The trail becomes busier on Sundays, so use the comparative form."},
            " on Sundays. On weekday mornings, it is much quieter.\n\nFinally, we read about Dragon's Back. Of the three trails, it is the easiest. It is short and mostly gentle, so it is ",
            {"prompt":"(tiring)","answer":"less tiring than","distractors":["less tiring","the least tiring","less tiringly than"],"explanation":"Use 'less tiring than'. It compares Dragon's Back with the other two trails."},
            " the other two. It also has ",
            {"prompt":"(few)","answer":"the fewest","distractors":["the more fewer","the less fewer","the fewest than"],"explanation":"Use 'the fewest'. Steps are plural countable things, and the sentence compares three trails."},
            " steps of all three trails, which is great news for anyone who hates stairs! When my brother's class hiked it last year, his group was ",
            {"prompt":"(fast)","answer":"the fastest","distractors":["fastest","the more faster","the fastest than"],"explanation":"Use 'the fastest'. It compares all the groups, so use a superlative."},
            " group of all, finishing in under two hours.\n\nIn the end, most of my classmates voted for Dragon's Back because it is ",
            {"prompt":"(suitable)","answer":"the most suitable","distractors":["most suitable","the most suitably","the most suitable than"],"explanation":"Use 'the most suitable'. It compares all the trails for beginners, so use a superlative."},
            " trail for beginners like us. A few sporty boys wanted Lantau Peak, but Miss Chan said it would be ",
            {"prompt":"(well)","answer":"better","distractors":["well as","more better","well than"],"explanation":"Use 'better'. After 'would be', 'better' describes the choice to save the challenge for Form 4."},
            " to save that challenge for Form 4, when we are fitter. Personally, I think we chose ",
            {"prompt":"(wisely)","answer":"more wisely than","distractors":["wisely than","more wise than","the most wisely"],"explanation":"Use 'more wisely than'. It compares how the class chose with the students in 2C, so use the adverb 'wisely'."},
            " the students in 2C did. They picked Lantau Peak and had to turn back halfway because of the heat!"
          ]
        },
        {
          id: "comparatives-superlatives-p-002",
          title: "Mandy's New Flat",
          segments: [
            "Hi Tom,\n\nSorry I haven't written for so long, but life has been crazy. We finally moved house last month! Our new flat in Tseung Kwan O is on the 32nd floor and has huge windows, so it is much ",
            {"prompt":"(bright)","answer":"brighter than","distractors":["bright than","more brighter than","the brightest"],"explanation":"Use 'brighter than'. It compares the new flat with the old flat."},
            " our old flat in Sham Shui Po. We also have a small balcony now. I think it's ",
            {"prompt":"(nice)","answer":"the nicest","distractors":["nice than","nicest","the nicest than"],"explanation":"Use 'the nicest'. 'My family has ever had' compares all the family's homes, so use a superlative."},
            " home my family has ever had.\n\nThere is one big problem, though. I'm still studying at the same secondary school in Sham Shui Po, so I now live a lot ",
            {"prompt":"(far)","answer":"farther","alternatives":["further"],"distractors":["more farther","farther than","far"],"explanation":"Use 'farther'. 'A lot' strengthens the comparison of the new and old distances to school.","displayAlternatives":[]},
            " from it. To get to school on time, I have to wake up ",
            {"prompt":"(early)","answer":"earlier than","distractors":["early than","earliest than","earlier"],"explanation":"Use 'earlier than'. It compares the time Mandy wakes up now with the time she used to wake up."},
            " I used to, at 6:15 every morning! Then I have to squeeze onto the MTR with hundreds of office workers. Honestly, standing on that packed train for 50 minutes is ",
            {"prompt":"(bad)","answer":"the worst","distractors":["worst","the more worse","the worst than"],"explanation":"Use 'the worst'. It names the most unpleasant part of Mandy's whole day."},
            " part of my whole day.\n\nStill, there are lots of good things about Tseung Kwan O. There's a long promenade by the sea, and the air here feels fresher. My little sister cycles there every weekend. She's only six, but she rides ",
            {"prompt":"(confidently)","answer":"more confidently than","distractors":["confidently than","more confidently","the most confidently"],"explanation":"Use 'more confidently than'. It compares how Mandy's sister rides now with a month ago, so use the adverb 'confidently'."},
            " she did a month ago, and she no longer needs Dad to hold the back of her bike. Our new neighbourhood is also ",
            {"prompt":"(noisy)","answer":"less noisy than","distractors":["more noisily than","least noisy than","less noisily"],"explanation":"Use 'less noisy than'. It compares the new neighbourhood with the old one."},
            " the old one. There are no street hawkers shouting outside our window, so I can concentrate ",
            {"prompt":"(easily)","answer":"more easily","distractors":["more easier","more easy","easily than"],"explanation":"Use 'more easily'. It compares how easily Mandy can concentrate now with before, so use an adverb after 'concentrate'."},
            " when I do my homework at night.\n\nOf course, I miss some things about Sham Shui Po. There are far ",
            {"prompt":"(few)","answer":"fewer","distractors":["few","fewest","fewer than"],"explanation":"Use 'fewer'. Street-food stalls are plural countable things, so use 'fewer'."},
            " street-food stalls here, so I can't buy curry fishballs on my way home any more. ",
            {"sentenceInitial":true,"prompt":"(sad)","answer":"The saddest","distractors":["The more sadder","The saddest than","Saddest"],"explanation":"Use 'The saddest'. 'Of all' compares all the things Mandy misses, so use a superlative."},
            " thing of all is that I can't hang out with my best friend Jason after school. Luckily, we video-call almost every night, so we still chat just ",
            {"prompt":"(often)","answer":"as often as","distractors":["as often","more often","often than"],"explanation":"Use 'as often as'. It shows that they chat equally often now and before."},
            " we did when we lived five minutes apart!\n\nAnyway, you must visit next summer. I promise the sunset from our balcony is ",
            {"prompt":"(amazing)","answer":"the most amazing","distractors":["most amazing","the most amazingly","the most amazing than"],"explanation":"Use 'the most amazing'. It compares all the views Tom will ever see, so use a superlative."},
            " view you'll ever see!\n\nWrite back soon,\n\nMandy"
          ]
        },
        {
          id: "comparatives-superlatives-p-003",
          title: "Kayla's Sports Day",
          segments: [
            "Dear Diary,\n\nToday was ",
            {"prompt":"(exciting)","answer":"the most exciting","distractors":["most exciting","the most exciting than","the most excitingly"],"explanation":"Use 'the most exciting'. It compares all the days in Kayla's first term, so use a superlative."},
            " day of my first term at secondary school! It was our annual Sports Day. When I walked into Tin Shui Wai Sports Ground this morning, I felt like ",
            {"prompt":"(small)","answer":"the smallest","distractors":["smallest","the more smaller","the smallest than"],"explanation":"Use 'the smallest'. It compares Kayla with everyone in the stadium, so use a superlative."},
            " person in the whole stadium. Some of the Secondary 6 boys were even ",
            {"prompt":"(tall)","answer":"taller than","distractors":["tall than","more taller than","as tall"],"explanation":"Use 'taller than'. It compares the boys with Mr Wong."},
            " Mr Wong, our PE teacher, and he's 1.85 metres!\n\nMy first event was the 100-metre race for Form 2 girls. I came fourth, but I was happy because I ran ",
            {"prompt":"(fast)","answer":"faster than","distractors":["fast than","faster","more faster than"],"explanation":"Use 'faster than'. It compares Kayla's race time with her practice time."},
            " I did at our practice last week. My time was 15.1 seconds instead of 15.9! Mr Wong said my start was steadier this time because I didn't look around at the other runners.\n\nSadly, the long jump went much ",
            {"prompt":"(badly)","answer":"worse than","distractors":["worst than","more worse than","more badly"],"explanation":"Use 'worse than'. It compares how the long jump went with the race."},
            " the race. I slipped on my first try, and my best jump was only 2.7 metres. That was ",
            {"prompt":"(short)","answer":"the shortest","distractors":["shortest","the more shorter","the shortest than"],"explanation":"Use 'the shortest'. It compares all the distances in Kayla's group, so use a superlative."},
            " distance in my group. I was so embarrassed that I hid in the stand for twenty minutes!\n\nThe best part of the day was the 4 × 100-metre relay. Our team from Red House wasn't ",
            {"prompt":"(experienced)","answer":"as experienced as","distractors":["as experienced","more experienced","most experienced than"],"explanation":"Use 'as experienced as'. After 'wasn't', it compares the team with the other teams."},
            " the other teams, because three of us were only in Form 2. But we had practised ",
            {"prompt":"(hard)","answer":"harder than","distractors":["more harder than","as hard","harder"],"explanation":"Use 'harder than'. It compares how hard Red House practised with everyone else."},
            " anyone else, and we stayed behind every Tuesday and Thursday after school for a month. I was the last runner. Surprisingly, I felt much ",
            {"prompt":"(nervous)","answer":"less nervous than","distractors":["more nervous","less nervous","more nervously than"],"explanation":"Use 'less nervous than'. It compares how nervous Kayla felt with what she had expected."},
            " I had expected. With my whole House cheering my name, I felt calm and focused. In the end, we finished second, just 0.4 seconds behind Blue House. They are ",
            {"prompt":"(successful)","answer":"the most successful","distractors":["most successful","the most successful than","the most successfully"],"explanation":"Use 'the most successful'. It compares all the Houses in the school's history, so use a superlative."},
            " House in our school's history, so coming second to them is nothing to be ashamed of!\n\nAt the closing ceremony, our Principal announced that Red House had come second overall. That's our ",
            {"prompt":"(good)","answer":"best","distractors":["best than","better than","more better"],"explanation":"Use 'best'. After 'our', use 'best' to compare this result with all the results in the last ten years."},
            " result in ten years! The House Captain gave each of us a sticker with the Red House logo on it, and I've already stuck mine on my pencil case.\n\nI've made up my mind. Next year, I'm going to train ",
            {"prompt":"(seriously)","answer":"more seriously","distractors":["seriously than","more serious than","as seriously as"],"explanation":"Use 'more seriously'. It describes how Kayla will train, so use the adverb 'seriously'."},
            " and go for gold in the long jump!\n\nKayla"
          ]
        },
        {
          id: "comparatives-superlatives-p-004",
          title: "At the Club Fair",
          segments: [
            "Chloe: Wow, look at all these booths! The hall is much ",
            {"prompt":"(crowded)","answer":"more crowded than","distractors":["more crowded","most crowded","crowded than"],"explanation":"Use 'more crowded than'. It compares the hall now with the hall last year."},
            " it was last year.\n\nIvan: That's because the school has added six new clubs. So, have you decided which one to join this year?\n\nChloe: Not yet. I want something that will help me later on. Which club do you think is ",
            {"prompt":"(useful)","answer":"the most useful","distractors":["more usefully","the most usefully","the most useful than"],"explanation":"Use 'the most useful'. It asks which club is most useful for the future, so use a superlative."},
            " for our future?\n\nIvan: Probably Robotics Club. My brother joined it in Form 1. Now he writes code ",
            {"prompt":"(well)","answer":"better than","distractors":["best","more better than","good than"],"explanation":"Use 'better than', the comparative form of 'well'. It compares how well he writes code with anyone else in his class."},
            " anyone else in his class, and he's even won a prize at a STEM competition.\n\nChloe: Really? But I'm so bad at maths.\n\nIvan: Don't worry. Mr Ho, the teacher in charge, is the friendliest teacher in our school. He explains everything step by step.\n\nChloe: I'll think about it. Oh, what about Drama Club? Their booth looks ",
            {"prompt":"(colourful)","answer":"the most colourful","distractors":["most colourful","the most colourfully","the most colourful than"],"explanation":"Use 'the most colourful'. It compares all the booths in the hall, so use a superlative."},
            " one in the whole hall. Look at all those costumes and masks!\n\nIvan: It's fun, but it takes up a lot of time. Drama members have to rehearse ",
            {"prompt":"(often)","answer":"more often than","distractors":["often than","more often","most often than"],"explanation":"Use 'more often than'. It compares how frequently Drama members rehearse with members of other clubs."},
            " members of other clubs. Before the Inter-school Drama Festival, they stay at school until seven o'clock almost every evening.\n\nChloe: That sounds exhausting. Hey, you play the erhu, right? Is Chinese Orchestra ",
            {"prompt":"(hard)","answer":"harder than","distractors":["hard than","harder","more harder than"],"explanation":"Use 'harder than'. It compares Chinese Orchestra with Robotics Club."},
            " Robotics Club?\n\nIvan: Not really. In fact, I'd say it's a lot ",
            {"prompt":"(stressful)","answer":"less stressful","distractors":["less stressfully","least stressful","less stressful than"],"explanation":"Use 'less stressful'. After 'a lot', use this phrase to compare Chinese Orchestra with Robotics Club."},
            ". There are no tight deadlines and nobody shouts at you when you make a mistake.\n\nChloe: But I've never even touched a Chinese instrument. I'm sure I'd learn ",
            {"prompt":"(slowly)","answer":"the most slowly","alternatives":["the slowest"],"distractors":["more slowly than","the slow","more slower"],"explanation":"Use 'the most slowly'. 'Of all the beginners' compares Chloe with the whole group, so use a superlative adverb to describe how she would learn.","displayAlternatives":[]},
            " of all the beginners.\n\nIvan: Don't be silly! Ms Lam, our conductor, is just ",
            {"prompt":"(patient)","answer":"as patient as","distractors":["patient than","the most patient","as patiently as"],"explanation":"Use 'as patient as'. It compares Ms Lam's patience with a saint's."},
            " a saint. Also, the orchestra really needs new members. Right now it has ",
            {"prompt":"(few)","answer":"the fewest","distractors":["the fewest than","the fewer","the fewer than"],"explanation":"Use 'the fewest'. Members are plural countable people, and the sentence compares all the music clubs."},
            " members of all the music clubs, so we'd love to have you.\n\nChloe: OK, you've convinced me! I think Chinese Orchestra is ",
            {"prompt":"(good)","answer":"the best","distractors":["best","the best than","the more better"],"explanation":"Use 'the best'. It describes the best choice for Chloe among her choices."},
            " choice for me. Where do I sign up?\n\nIvan: Over there, but we'd better hurry. The queue is getting ",
            {"prompt":"(long)","answer":"longer","distractors":["more longer","longer than","less longer"],"explanation":"Use 'longer'. The phrase 'by the minute' means the queue is becoming longer, so use the comparative form."},
            " by the minute! Don't forget to get your form stamped by Miss Yeung before Friday."
          ]
        },
        {
          id: "comparatives-superlatives-p-005",
          title: "Report on the Lunch Supplier Survey",
          segments: [
            "To: Mr Leung, Teacher Advisor of the Student Union\nFrom: Jasmine Ho (5C), Welfare Secretary\nDate: 20 March\n\n1. Introduction\n\nOur school's contract with its current lunch box supplier ends in July. Last month, three companies (Happy Bento, Golden Wok and Green Bowl) each provided sample lunches for two weeks. The Student Union then asked 300 students from Secondary 1 to Secondary 6 to compare them. The main findings are below.\n\n2. Findings\n\nTaste\n\nGolden Wok's food was clearly ",
            {"prompt":"(popular)","answer":"the most popular","distractors":["the most popularly","more more popular","the most popular than"],"explanation":"Use 'the most popular'. It shows that Golden Wok's food was more popular than the food from both other companies."},
            " of the three. Over 60% of students voted for it as their favourite. Many said its char siu rice tasted just ",
            {"prompt":"(good)","answer":"as good as","distractors":["as good","good than","the best"],"explanation":"Use 'as good as'. It compares the taste of the char siu rice with the dishes at a real cha chaan teng and shows they are equally good."},
            " the dishes at a real cha chaan teng. In contrast, Happy Bento received ",
            {"prompt":"(bad)","answer":"the worst","distractors":["the worse than","the most badly","the worst than"],"explanation":"Use 'the worst', the superlative form of 'bad'. It compares the comments for the three companies."},
            " comments in the survey. Students complained that its rice was hard and its vegetables were overcooked.\n\nHealth\n\nGreen Bowl's meals were the healthiest. They contain much ",
            {"prompt":"(little)","answer":"less","distractors":["more less","least","little"],"explanation":"Use 'less'. Oil and salt are uncountable, so use 'less' for a smaller amount."},
            " oil and salt than the other suppliers' meals. However, its portions were ",
            {"prompt":"(small)","answer":"smaller than","distractors":["small than","more smaller than","smaller"],"explanation":"Use 'smaller than'. It compares Green Bowl's portions with Golden Wok's portions."},
            " Golden Wok's. Several Form 6 boys said they felt hungry ",
            {"prompt":"(early)","answer":"earlier than","distractors":["more earlier than","earlier","as early"],"explanation":"Use 'earlier than'. It compares the time the students felt hungry with the usual time."},
            " usual on Green Bowl days, often by three o'clock.\n\nPrice\n\nHappy Bento is ",
            {"prompt":"(cheap)","answer":"the cheapest","distractors":["cheapest","the most cheaply","the cheapest than"],"explanation":"Use 'the cheapest'. It compares the three lunch options, so use a superlative."},
            " option, at $32 per meal. Golden Wok costs $36, so it is slightly ",
            {"prompt":"(expensive)","answer":"more expensive than","distractors":["expensive than","most expensive","more expensive"],"explanation":"Use 'more expensive than'. It compares the price of Golden Wok with Happy Bento."},
            " Happy Bento. At $42 per meal, Green Bowl is not nearly ",
            {"prompt":"(affordable)","answer":"as affordable as","distractors":["as affordable","affordable as","the least affordable"],"explanation":"Use 'as affordable as'. After 'not nearly', it compares Green Bowl's affordability with the other two suppliers."},
            " the other two, and some parents may find it too costly.\n\nDelivery\n\nOf the three companies, Golden Wok delivered ",
            {"prompt":"(reliably)","answer":"the most reliably","distractors":["reliable","more more reliably","more reliably than"],"explanation":"Use 'the most reliably'. This superlative adverb shows that Golden Wok's delivery was more reliable than either of the other companies' delivery."},
            ". Its van arrived before 12:30 p.m. every single day. Happy Bento was late three times during the trial, and Green Bowl turned up late even ",
            {"prompt":"(often)","answer":"more often","distractors":["more oftener","more more often","more often than"],"explanation":"Use 'more often'. It compares how often Green Bowl was late with Happy Bento."},
            ". It was late five times in just two weeks.\n\n3. Recommendation\n\nBased on these findings, the Student Union believes that Golden Wok is ",
            {"prompt":"(good)","answer":"the best","distractors":["best","the most well","the best than"],"explanation":"Use 'the best'. It compares the three suppliers, so use a superlative."},
            " choice for our school. Its food is tasty and its delivery is dependable. It costs only $4 more per meal than Happy Bento. We suggest that the school send a letter to parents about the new supplier before the Easter holiday."
          ]
        }
      ]
    },
    "present-past": {
      label: "The Present & the Past",
      icon: "\u23F3",
      iconClass: "c-purple",
      desc: "simple and continuous tenses",
      type: "passage",
      blankType: "select",
      instructions: "Complete the passage using the correct form of the verbs in brackets. Use the simple present, present continuous, simple past or past continuous. The first one has been done as an example.",
      exercises: [
        {
          id: "present-past-p-001",
          title: "Mandy and Kelvin's Octopus Card",
          segments: [
            "Mandy: Kelvin, you look (look) really worried. What's wrong?\n\nKelvin: I can't find my Octopus card anywhere! I'm sure I ",
            {"showPrompt":true,"prompt":"(have)","answer":"had","distractors":["has","am having","was have"],"explanation":"Use 'had' for possession at the earlier train journey. Tapping the card shows that Kelvin had it then."},
            " it this morning because I tapped it when I ",
            {"showPrompt":true,"prompt":"(get)","answer":"got","distractors":["get","am getting","was get"],"explanation":"Use 'got'. It describes the completed action of getting on the train in the past."},
            " on the train at Tsuen Wan.\n\nMandy: Oh no! ",
            {"showPrompt":true,"sentenceInitial":true,"prompt":"(use)","answer":"Did you use","distractors":["Did you used","Do you used","Are you use"],"explanation":"Use 'Did you use' to ask about an earlier action at recess. Use did + the base verb use."},
            " it at the tuck shop at recess?\n\nKelvin: No. I ",
            {"showPrompt":true,"prompt":"(not buy)","answer":"didn't buy","alternatives":["did not buy"],"distractors":["does not buy","did not bought","was not buy"],"explanation":"Use 'didn't buy' for the earlier action. Didn't means did not and is followed by the base verb buy.","displayAlternatives":[]},
            " anything today. My mum always ",
            {"showPrompt":true,"prompt":"(pack)","answer":"packs","distractors":["pack","was pack","is pack"],"explanation":"Use 'packs' to describe Mum's regular habit. With 'my mum', add -s to the verb in the present simple."},
            " a snack and a lunch box for me.\n\nMandy: OK, let's think carefully. What ",
            {"showPrompt":true,"prompt":"(do)","answer":"were you doing","distractors":["was you doing","were you do","did you doing"],"explanation":"Use 'were you doing' to ask about an action that was happening in the past."},
            " on the train?\n\nKelvin: Hmm... Oh, I remember now! I ",
            {"showPrompt":true,"prompt":"(play)","answer":"was playing","distractors":["am playing","were playing","was play"],"explanation":"Use 'was playing' for an action that was continuing in the past."},
            " a game on my phone the whole time, so I ",
            {"showPrompt":true,"prompt":"(not notice)","answer":"didn't notice","alternatives":["did not notice"],"distractors":["does not notice","did not noticed","was not notice"],"explanation":"Use 'didn't notice' for the earlier train journey. Didn't means did not and is followed by the base verb notice.","displayAlternatives":[]},
            " anything around me. Maybe the card ",
            {"showPrompt":true,"prompt":"(fall)","answer":"fell","distractors":["fall","was fall","was fell"],"explanation":"Use 'fell' for the completed past action when the card came out of Kelvin's pocket."},
            " out of my pocket when I stood up at Lai King.\n\nMandy: Don't panic. Look, I ",
            {"showPrompt":true,"prompt":"(search)","answer":"am searching","alternatives":["'m searching"],"distractors":["am search","are searching","is searching"],"explanation":"Use 'am searching' for the search in progress now. With 'I', the present continuous is am + the -ing form.","displayAlternatives":[]},
            " the MTR website on my phone right now. It says the MTR staff usually ",
            {"showPrompt":true,"prompt":"(keep)","answer":"keep","distractors":["were keep","did kept","keeping"],"explanation":"Use 'keep' to state the MTR staff's usual practice in the present simple."},
            " lost items at the Lost Property Office, so you can call them after school.\n\nKelvin: That's a relief. Thanks, Mandy! Oh no, listen! The bell ",
            {"showPrompt":true,"prompt":"(ring)","answer":"is ringing","alternatives":["'s ringing"],"distractors":["is ring","are ringing","ringing"],"explanation":"Use 'is ringing' for the sound happening now. The singular noun 'bell' takes is + the -ing form.","displayAlternatives":[]},
            ". Let's hurry back to the classroom!"
          ]
        },
        {
          id: "present-past-p-002",
          title: "Kitty's Typhoon Day",
          segments: [
            "Wednesday, 18 September\n\nDear Diary,\n\nAs I write this, strong winds are blowing (blow) outside my bedroom window, and heavy rain is hitting the glass. The Hong Kong Observatory ",
            {"showPrompt":true,"prompt":"(raise)","answer":"raised","distractors":["raises","is raising","raise"],"explanation":"Use 'raised'. The signal was raised at a specific time this morning."},
            " Typhoon Signal No. 8 at six o'clock this morning, so there are no classes today.\n\nI ",
            {"showPrompt":true,"prompt":"(sleep)","answer":"was sleeping","distractors":["were sleeping","was sleep","am sleeping"],"explanation":"Use 'was sleeping'. Mum knocked while Kitty was in the middle of sleeping."},
            " soundly when Mum knocked on my door with the news. At first, I ",
            {"showPrompt":true,"prompt":"(not believe)","answer":"didn't believe","alternatives":["did not believe"],"distractors":["does not believe","did not believed","was not believe"],"explanation":"Use 'didn't believe'. This describes Kitty's reaction in the past; after didn't, use the base verb believe.","displayAlternatives":[]},
            " her because the sky outside looked so calm. Then I jumped out of bed with a big grin. When Mum saw my face, she laughed and asked, \"Why ",
            {"showPrompt":true,"prompt":"(smile)","answer":"are you smiling","distractors":["is you smiling","are you smile","do you smiling"],"explanation":"Use 'are you smiling'. Mum is asking what Kitty is doing at that moment."},
            " so much? You still have your Chinese test next week!\"\n\nDuring typhoons, my family always ",
            {"showPrompt":true,"prompt":"(stay)","answer":"stay","distractors":["did stayed","is stay","does stays"],"explanation":"Use 'stay'. The present simple describes the family's usual habit during typhoons; 'family' can take plural agreement in British English."},
            " indoors. Dad says it ",
            {"showPrompt":true,"prompt":"(not be)","answer":"isn't","alternatives":["is not"],"distractors":["are not","does not be","were not"],"explanation":"Use 'isn't'. Dad is giving a general safety rule; use is with the singular subject it.","displayAlternatives":[]},
            " safe to go out because the wind can blow down trees and signboards.\n\nThis afternoon, while Mum ",
            {"showPrompt":true,"prompt":"(cook)","answer":"was cooking","distractors":["cooks","is cooking","were cooking"],"explanation":"Use 'was cooking'. Mum's cooking was in progress when the lights went out."},
            " instant noodles for lunch, the lights suddenly ",
            {"showPrompt":true,"prompt":"(go)","answer":"went","distractors":["gone","going","goes"],"explanation":"Use 'went'. The lights went out in a completed event this afternoon."},
            " out. My little sister was so scared that she ",
            {"showPrompt":true,"prompt":"(begin)","answer":"began","distractors":["begins","begin","begun"],"explanation":"Use 'began'. Kitty's sister started to cry during the past event."},
            " to cry. Luckily, Dad found a torch and told her funny stories until the power came back half an hour later.\n\nNow everything is calm again. Dad ",
            {"showPrompt":true,"prompt":"(watch)","answer":"is watching","alternatives":["'s watching"],"distractors":["are watching","is watch","does watching"],"explanation":"Use 'is watching'. Now shows that Dad's action is happening at this moment.","displayAlternatives":[]},
            " the latest typhoon news on TV, and my sister ",
            {"showPrompt":true,"prompt":"(draw)","answer":"is drawing","alternatives":["'s drawing"],"distractors":["are drawing","is draw","does drawing"],"explanation":"Use 'is drawing'. Kitty's sister is drawing at the moment, so use the present continuous.","displayAlternatives":[]},
            " a picture of a rainbow at the dining table. I really ",
            {"showPrompt":true,"prompt":"(want)","answer":"want","distractors":["wants","wanting","am want"],"explanation":"Use 'want'. Kitty is describing what she feels now, so use the present simple with I."},
            " the signal to stay up tomorrow, but I'd better start revising for that Chinese test just in case!\n\nKitty"
          ]
        },
        {
          id: "present-past-p-003",
          title: "Greetings from a dim sum restaurant!",
          segments: [
            "To: emma.wilson@mailbox.co.uk\nSubject: Greetings from a dim sum restaurant!\n\nHi Emma,\n\nThanks for the lovely photos of London that you sent (send) me last week! Sorry I ",
            {"showPrompt":true,"prompt":"(not reply)","answer":"didn't reply","alternatives":["did not reply"],"distractors":["does not reply","did not replied","did not replying"],"explanation":"Use 'didn't reply'. The reply was delayed, so use didn't + the base verb reply.","displayAlternatives":[]},
            " sooner. I ",
            {"showPrompt":true,"prompt":"(prepare)","answer":"was preparing","distractors":["am preparing","were preparing","was prepare"],"explanation":"Use 'was preparing'. The preparation was in progress when the email arrived."},
            " for my end-of-term exams when your email arrived, so I had no time to write back.\n\nRight now, I ",
            {"showPrompt":true,"prompt":"(sit)","answer":"am sitting","alternatives":["'m sitting"],"distractors":["is sitting","am sit","am sits"],"explanation":"Use 'am sitting'. 'Right now' shows that the action is happening at this moment.","displayAlternatives":[]},
            " in a noisy Chinese restaurant in Sha Tin with my whole family. Every Sunday morning, we ",
            {"showPrompt":true,"prompt":"(have)","answer":"have","distractors":["has","having","are have"],"explanation":"Use 'have' for the family's Sunday habit. With 'we', the simple present uses the base form have."},
            " yum cha with my grandparents here. It's a real Hong Kong tradition! At the moment, Grandpa ",
            {"showPrompt":true,"prompt":"(pour)","answer":"is pouring","alternatives":["'s pouring"],"distractors":["are pouring","is pour","is pours"],"explanation":"Use 'is pouring'. 'At the moment' shows an action happening now, and Grandpa takes is.","displayAlternatives":[]},
            " tea for everyone, and as I type this, my two little cousins ",
            {"showPrompt":true,"prompt":"(argue)","answer":"are arguing","distractors":["is arguing","are argue","were arguing"],"explanation":"Use 'are arguing'. As I type this shows an action happening now, and the subject is plural."},
            " over the last char siu bao.\n\n",
            {"showPrompt":true,"sentenceInitial":true,"prompt":"(know)","answer":"Do you know","distractors":["Does you know","Do you knows","Do you knowing"],"explanation":"Use 'Do you know' to ask for information now. After do, use the base verb know."},
            " what har gow is? They are steamed shrimp dumplings, and they're my favourite dim sum. You must try them when you visit Hong Kong!\n\nSomething funny happened when we first got here. While Dad ",
            {"showPrompt":true,"prompt":"(look)","answer":"was looking","distractors":["were looking","was look","is look"],"explanation":"Use 'was looking'. Dad's search was in progress when the waiter bumped him."},
            " for a free table, a waiter with a huge tray of dumplings ",
            {"showPrompt":true,"prompt":"(bump)","answer":"bumped","distractors":["bump","was bump","did bumped"],"explanation":"Use 'bumped' to describe the completed bump. Bumped is the past simple form of bump."},
            " right into him. Luckily, nothing ",
            {"showPrompt":true,"prompt":"(fall)","answer":"fell","distractors":["were falling","falling","was fall"],"explanation":"Use 'fell' to describe the result of the incident. Fell is the past simple form of fall."},
            " onto the floor, and the waiter ",
            {"showPrompt":true,"prompt":"(give)","answer":"gave","distractors":["give","giving","did gave"],"explanation":"Use 'gave' to describe the completed action. Gave is the past simple form of give."},
            " us a free plate of mango pudding to say sorry. Grandma ",
            {"showPrompt":true,"prompt":"(not like)","answer":"doesn't like","alternatives":["does not like"],"distractors":["do not like","does not likes","does not liking"],"explanation":"Use 'doesn't like'. Grandma is one person, so use doesn't + the base verb like.","displayAlternatives":[]},
            " sweet things, so I got to eat her share too!\n\nWrite back soon and tell me what your family usually does on Sundays.\n\nLove,\n\nChloe"
          ]
        },
        {
          id: "present-past-p-004",
          title: "Live from Sports Day!",
          segments: [
            "Posted by Jason Lee (3B) at 11:30 a.m.\n\nEvery year, our school holds (hold) its Sports Day at Wan Chai Sports Ground, and today is the big day! At the moment, I ",
            {"showPrompt":true,"prompt":"(type)","answer":"am typing","distractors":["am type","typed","is typing"],"explanation":"Use 'am typing'. At the moment shows that the action is happening now."},
            " this post on my phone in the stands. My race ",
            {"showPrompt":true,"prompt":"(not start)","answer":"does not start","distractors":["do not start","did not start","does not starts"],"explanation":"Use 'does not start'. The singular subject race takes does not, followed by start."},
            " until 2:30 p.m., so I have plenty of time.\n\nThe atmosphere here is amazing. Down on the track right now, the Form 1 girls ",
            {"showPrompt":true,"prompt":"(run)","answer":"are running","distractors":["is running","are run","are ran"],"explanation":"Use 'are running'. Right now shows the present continuous, and the Form 1 girls are plural."},
            " the 400-metre race, and their classmates are screaming at the top of their lungs. My House, Blue House, usually ",
            {"showPrompt":true,"prompt":"(come)","answer":"comes","distractors":["does coming","coming","does comes"],"explanation":"Use 'comes'. 'Usually' describes a regular result, and 'comes' treats Blue House as one team."},
            " last in the overall results, but this year we have a real chance of winning.\n\nLast year, lots of my friends asked me, \"Why ",
            {"showPrompt":true,"prompt":"(not join)","answer":"did you not join","distractors":["did you not joined","was you not joining","did you not joining"],"explanation":"Use 'did you not join'. Last year shows a past question, so use did + join."},
            " the relay team?\" Here's the embarrassing truth: I ",
            {"showPrompt":true,"prompt":"(hurt)","answer":"hurt","distractors":["was hurt","were hurt","am hurt"],"explanation":"Use 'hurt'. The past form of hurt is also hurt."},
            " my ankle just two weeks before Sports Day. I ",
            {"showPrompt":true,"prompt":"(practise)","answer":"was practising","distractors":["practise","am practising","were practising"],"explanation":"Use 'was practising'. The practice was in progress when Jason tripped."},
            " on the school basketball court after school when I ",
            {"showPrompt":true,"prompt":"(trip)","answer":"tripped","distractors":["trip","am tripping","tripping"],"explanation":"Use 'tripped'. It was a completed action in the past."},
            " over a ball that someone had left on the ground. I had to watch the whole event from the stands with a bandage on my foot!\n\nThis year is different. While we ",
            {"showPrompt":true,"prompt":"(stretch)","answer":"were stretching","distractors":["was stretching","is stretching","were stretch"],"explanation":"Use 'were stretching'. The stretching was in progress when the principal announced the result."},
            " behind the stands this morning, the principal ",
            {"showPrompt":true,"prompt":"(announce)","answer":"announced","distractors":["announce","did announced","was announce"],"explanation":"Use 'announced'. The principal made the announcement in the past."},
            " over the loudspeaker that Blue House was in second place. Everyone went wild! I really ",
            {"showPrompt":true,"prompt":"(not want)","answer":"do not want","distractors":["does not want","do not wanted","am not want"],"explanation":"Use 'do not want'. This describes how Jason feels now, and I takes do not."},
            " to let my teammates down this afternoon.\n\nOh, Mr Chan ",
            {"showPrompt":true,"prompt":"(call)","answer":"is calling","distractors":["are calling","call","is call"],"explanation":"Use 'is calling'. Now shows an action happening at this moment."},
            " my name now. It's time to get ready. Wish me luck!"
          ]
        },
        {
          id: "present-past-p-005",
          title: "Creative Writing Corner",
          segments: [
            "The Runaway Rabbit by Ivy Cheung (2C)\n\nLast Mid-Autumn Festival, thousands of families were enjoying (enjoy) the lantern carnival in Victoria Park when our little adventure began.\n\nMy six-year-old brother, Tommy, was very excited that night because Grandma ",
            {"showPrompt":true,"prompt":"(buy)","answer":"bought","distractors":["buy","buys","was bought"],"explanation":"Use 'bought'. That afternoon shows the action happened in the past."},
            " him a big rabbit lantern that afternoon. While we ",
            {"showPrompt":true,"prompt":"(walk)","answer":"were walking","distractors":["are walking","was walking","were walk"],"explanation":"Use 'were walking'. The walking was in progress when the wind blew."},
            " past the lantern riddle stalls, a strong gust of wind suddenly ",
            {"showPrompt":true,"prompt":"(blow)","answer":"blew","distractors":["blows","was blow","blowing"],"explanation":"Use 'blew'. The gust did this suddenly in the past."},
            " the lantern out of his hands. It flew over the crowd and got stuck high up in a tree. Poor Tommy ",
            {"showPrompt":true,"prompt":"(not stop)","answer":"did not stop","distractors":["did not stopped","did not stopping","was not stop"],"explanation":"Use 'did not stop'. After did not, use the base verb stop."},
            " crying for ten whole minutes!\n\nDad quickly went to find a security guard. The guard looked up at the tree and smiled. \"Don't worry. This ",
            {"showPrompt":true,"prompt":"(happen)","answer":"happens","distractors":["happen","are happening","is happen"],"explanation":"Use 'happens'. Every year shows a regular action."},
            " here every year,\" he said.\n\n\"",
            {"showPrompt":true,"sentenceInitial":true,"prompt":"(keep)","answer":"Do you always keep","distractors":["Do you always keeps","Did you always kept","Were you always keep"],"explanation":"Use 'Do you always keep'. After do, use the base verb keep."},
            " a ladder in the park?\" Dad asked.\n\n\"No,\" the guard replied, \"but I ",
            {"showPrompt":true,"prompt":"(know)","answer":"know","distractors":["knows","knowing","did knew"],"explanation":"Use 'know'. The guard is saying what he knows now."},
            " where to find one.\"\n\nFive minutes later, he ",
            {"showPrompt":true,"prompt":"(climb)","answer":"climbed","distractors":["climbs","climbing","was climb"],"explanation":"Use 'climbed'. Five minutes later shows a completed action in the past."},
            " up the ladder and brought the rabbit safely back down. Tommy hugged it as if it were a real pet!\n\nNow it is Mid-Autumn Festival again. As I write this story, Tommy ",
            {"showPrompt":true,"prompt":"(tie)","answer":"is tying","distractors":["are tying","tie","is tie"],"explanation":"Use 'is tying'. As I write this story shows an action happening now."},
            " a long string around his new lantern so that it can't fly away, and in the kitchen, Grandma ",
            {"showPrompt":true,"prompt":"(cut)","answer":"is cutting","distractors":["are cutting","is cuts","did cuts"],"explanation":"Use 'is cutting'. Grandma is one person, and the action is happening now."},
            " mooncakes for the whole family. My brother is only six, but he certainly ",
            {"showPrompt":true,"prompt":"(not forget)","answer":"does not forget","distractors":["does not forgot","do not forget","does not forgetting"],"explanation":"Use 'does not forget'. My brother is singular, so use does not + forget."},
            " his lessons! When he hears me giggling at him, he frowns and asks, \"Why ",
            {"showPrompt":true,"prompt":"(laugh)","answer":"are you laughing","distractors":["is you laughing","are you laugh","did you laughing"],"explanation":"Use 'are you laughing'. The question is about an action happening now."},
            " at me?\""
          ]
        }
      ]
    },
    "gerunds-to-infinitives": {
      label: "Gerunds & To-Infinitives",
      icon: "\u{1F4DA}",
      iconClass: "c-orange",
      desc: "enjoy doing, decide to do",
      type: "passage",
      blankType: "select",
      instructions: "Read and complete the passage using the correct form of the verbs in brackets.",
      // Use only teacher-approved form distractors: gerund, bare infinitive,
      // to-infinitive, to + gerund, to + past participle, or past participle.
      // Reject any grammatical alternative.
      exercises: [
        {
          id: "gerunds-to-infinitives-p-001",
          title: "My first beach clean-up!",
          instructions: "Read and complete the email using the correct form of the verbs in brackets.",
          segments: [
            "From: Chloe Wong\nTo: Jason Wong\nSubject: My first beach clean-up!\n\nHi Jason,\n\nAre you interested in hearing about my weekend? Last Saturday, the Green Club at my school went to Pui O Beach on Lantau Island for a beach clean-up. Mr Chan, our club teacher, had promised ",
            {"showPrompt":true,"prompt":"(take)","answer":"to take","distractors":["taking","take","to taking"],"explanation":"Use 'to take'. After 'had promised', use to + verb."},
            " us there before the summer holiday, and he kept his word!\n\nWe met at Tung Chung MTR Station at 8 a.m. Getting up so early on a Saturday wasn't easy, but nobody wanted ",
            {"showPrompt":true,"prompt":"(miss)","answer":"to miss","distractors":["missing","miss","to missing"],"explanation":"Use 'to miss'. After 'wanted', use to + verb."},
            " the trip. On the bus, Mr Chan reminded us ",
            {"showPrompt":true,"prompt":"(put)","answer":"to put","distractors":["putting","put","to putting"],"explanation":"Use 'to put'. We say remind someone to + verb."},
            " on sunscreen, and he gave everyone a pair of gloves.\n\nWhen we arrived, I couldn't believe my eyes. There were plastic bottles, straws and takeaway boxes everywhere! We spent three hours ",
            {"showPrompt":true,"prompt":"(pick)","answer":"picking","distractors":["pick","to picking","picked"],"explanation":"Use 'picking'. After spend + time, use verb-ing."},
            " up rubbish under the hot sun. My best friend Kelly kept ",
            {"showPrompt":true,"prompt":"(complain)","answer":"complaining","distractors":["complain","to complain","complained"],"explanation":"Use 'complaining'. After kept, use verb-ing."},
            " about the smell, but she still refused ",
            {"showPrompt":true,"prompt":"(leave)","answer":"to leave","distractors":["leaving","leave","to leaving"],"explanation":"Use 'to leave'. After refused, use to + verb."},
            " until her rubbish bag was full.\n\nDo you know what surprised me most? A lot of the rubbish wasn't left by people at the beach. The sea washes it there from other places! Mr Chan told us, \"",
            {"showPrompt":true,"sentenceInitial":true,"prompt":"(reduce)","answer":"Reducing","distractors":["Reduce","To reducing","To reduced"],"explanation":"Use 'Reducing'. A verb-ing form can be the subject of a sentence."},
            " plastic waste in our daily lives is the best way to protect the ocean.\" After ",
            {"showPrompt":true,"prompt":"(collect)","answer":"collecting","distractors":["collect","to collect","collected"],"explanation":"Use 'collecting'. After 'after', use verb-ing."},
            " more than 30 bags of rubbish, we were all exhausted, but I felt really proud of our team.\n\nSince then, I've decided ",
            {"showPrompt":true,"prompt":"(bring)","answer":"to bring","distractors":["bringing","bring","brought"],"explanation":"Use 'to bring'. After 'decided', use to + verb."},
            " my own water bottle to school every day. My mum has also agreed ",
            {"showPrompt":true,"prompt":"(use)","answer":"to use","distractors":["use","using","to used"],"explanation":"Use 'to use'. After 'agreed', use to + verb."},
            " her own containers when she buys takeaway food. I'm even thinking about ",
            {"showPrompt":true,"prompt":"(start)","answer":"starting","distractors":["start","to start","started"],"explanation":"Use 'starting'. After 'thinking about', use verb-ing."},
            " a \"No Straw Week\" at school. Do you think it's a good idea?\n\nAre you coming back to Hong Kong next summer? I'm really looking forward to ",
            {"showPrompt":true,"prompt":"(show)","answer":"showing","distractors":["show","to show","shown"],"explanation":"Use 'showing'. After 'looking forward to', use verb-ing."},
            " you the beach. It's much cleaner now!\n\nWrite back soon!\n\nChloe"
          ]
        },
        {
          id: "gerunds-to-infinitives-p-002",
          title: "Paddling to Success: An Interview with Our Dragon Boat Captain",
          instructions: "Read and complete the interview using the correct form of the verbs in brackets.",
          segments: [
            "THE SCHOOL VOICE — Student Reporter Corner\n\nLast month, our school dragon boat team came second in a youth race in Stanley during the Tuen Ng Festival. Our reporter, Yuki Cheung (3B), talked to team captain Marcus Lee (5A).\n\nYuki: Congratulations, Marcus! How did you feel when your boat crossed the finish line?\n\nMarcus: Amazing! We had hoped to finish in the top three, but we never expected ",
            {"showPrompt":true,"prompt":"(come)","answer":"to come","distractors":["come","coming","to coming"],"explanation":"Use 'to come'. After 'expected', use to + verb."},
            " second out of twenty teams!\n\nYuki: How did you get into dragon boating?\n\nMarcus: In Form 2, my PE teacher, Miss Ho, encouraged me ",
            {"showPrompt":true,"prompt":"(join)","answer":"to join","distractors":["joining","join","to joining"],"explanation":"Use 'to join'. After encouraged + person, use to + verb."},
            " the team. I couldn't swim very well back then, so I had to take swimming lessons before ",
            {"showPrompt":true,"prompt":"(get)","answer":"getting","distractors":["get","to get","to getting"],"explanation":"Use 'getting'. After 'before', use verb-ing."},
            " into a boat for the first time.\n\nYuki: What's training like?\n\nMarcus: Tough! We practise three times a week on the Shing Mun River in Sha Tin. ",
            {"showPrompt":true,"sentenceInitial":true,"prompt":"(paddle)","answer":"Paddling","distractors":["Paddle","To paddling","Paddled"],"explanation":"Use 'Paddling'. The -ing phrase 'Paddling for two hours in the summer heat' is the subject of 'is really tiring'."},
            " for two hours in the summer heat is really tiring. Some new members give up after a few weeks, but most of us really enjoy ",
            {"showPrompt":true,"prompt":"(train)","answer":"training","distractors":["train","to train","trained"],"explanation":"Use 'training'. After 'enjoy', use verb-ing."},
            " together.\n\nYuki: Isn't it hard to balance training and schoolwork?\n\nMarcus: Yes, especially with the HKDSE coming next year. I usually do my homework on the MTR instead of ",
            {"showPrompt":true,"prompt":"(play)","answer":"playing","distractors":["play","to play","played"],"explanation":"Use 'playing'. After 'instead of', use verb-ing."},
            " games on my phone. My parents don't mind me ",
            {"showPrompt":true,"prompt":"(stay)","answer":"staying","distractors":["stay","to stay","to staying"],"explanation":"Use 'staying'. After 'mind + person', use verb-ing."},
            " out late on training days, as long as my grades don't drop.\n\nYuki: What was the most difficult moment of the race?\n\nMarcus: Halfway through, our drummer, Carmen, nearly dropped her drumstick into the sea! Luckily, she managed ",
            {"showPrompt":true,"prompt":"(hold)","answer":"to hold","distractors":["to held","hold","held"],"explanation":"Use 'to hold'. 'Managed to + verb' means Carmen succeeded in doing something."},
            " on to it, and she kept ",
            {"showPrompt":true,"prompt":"(beat)","answer":"beating","distractors":["beat","to beat","beaten"],"explanation":"Use 'beating'. After 'kept', use verb-ing."},
            " the drum so that we could paddle together.\n\nYuki: What's next for the team?\n\nMarcus: We're planning ",
            {"showPrompt":true,"prompt":"(enter)","answer":"to enter","distractors":["to entered","enter","to entering"],"explanation":"Use 'to enter'. 'Plan to + verb' describes what the team intends to do."},
            " a race in Macau in October. We also need more Form 1 and Form 2 members. Anyone who's interested can visit Room 204 after school on Friday ",
            {"showPrompt":true,"prompt":"(sign)","answer":"to sign","distractors":["sign","to signing","to signed"],"explanation":"Use 'to sign'. It shows why students should visit Room 204."},
            " up.\n\nYuki: Any advice for new paddlers?\n\nMarcus: Don't be afraid of ",
            {"showPrompt":true,"prompt":"(make)","answer":"making","distractors":["make","to make","made"],"explanation":"Use 'making'. After 'afraid of', use verb-ing."},
            " mistakes. Everyone is slow at the beginning. Just keep going!"
          ]
        },
        {
          id: "gerunds-to-infinitives-p-003",
          title: "Mandy's Mid-Autumn Visit",
          instructions: "Read and complete the diary entry using the correct form of the verbs in brackets.",
          segments: [
            "Saturday, 14 September\n\nDear Diary,\n\nToday the Community Service Club visited an elderly home in Sham Shui Po to celebrate the Mid-Autumn Festival. It was my first volunteer activity since I started Form 1, and I was really nervous last night. What if the old people didn't want ",
            {"showPrompt":true,"prompt":"(talk)","answer":"to talk","distractors":["talking","talk","to talking"],"explanation":"Use 'to talk'. After 'want', use to + verb."},
            " to me? What if my performance was terrible?\n\nTwo weeks ago, our teacher advisor, Ms Yip, asked each of us to prepare a short performance. My classmate Ethan is good at ",
            {"showPrompt":true,"prompt":"(do)","answer":"doing","distractors":["do","to do","to doing"],"explanation":"Use 'doing'. After 'good at', use verb-ing."},
            " magic tricks, so he offered ",
            {"showPrompt":true,"prompt":"(perform)","answer":"to perform","distractors":["performing","perform","to performing"],"explanation":"Use 'to perform'. After 'offered', use to + verb."},
            " first. I chose an old Cantonese song that my grandma loves. I practised ",
            {"showPrompt":true,"prompt":"(sing)","answer":"singing","distractors":["sing","to singing","sung"],"explanation":"Use 'singing'. After 'practised', use verb-ing."},
            " it in my bedroom every night for a whole week. My little brother covered his ears every time!\n\nOn the way to the elderly home, we stopped at a supermarket ",
            {"showPrompt":true,"prompt":"(buy)","answer":"to buy","distractors":["buy","to buying","bought"],"explanation":"Use 'to buy'. It shows the purpose of stopping at the supermarket."},
            " mooncakes and some fruit for the residents. When we arrived, about thirty grandpas and grandmas were waiting for us in the hall, and they were all wearing bright red jackets.\n\nEthan's magic show was a big hit. Then it was my turn. At first, I tried to avoid ",
            {"showPrompt":true,"prompt":"(look)","answer":"looking","distractors":["look","to look","looked"],"explanation":"Use 'looking'. After 'avoid', use verb-ing."},
            " at the audience because I was so shy. But Grandma Lau in the front row clapped along to the whole song, and I couldn't help ",
            {"showPrompt":true,"prompt":"(smile)","answer":"smiling","distractors":["smile","to smiling","smiled"],"explanation":"Use 'smiling'. After 'couldn't help', use verb-ing."},
            " at her. By the end, some of the residents were even singing with me!\n\nAfter the performances, we shared the mooncakes and chatted with the residents. Grandpa Chow taught me how ",
            {"showPrompt":true,"prompt":"(play)","answer":"to play","distractors":["play","playing","to playing"],"explanation":"Use 'to play'. After 'how', use to + verb."},
            " Chinese chess. He beat me three times in a row, and he did it without even ",
            {"showPrompt":true,"prompt":"(think)","answer":"thinking","distractors":["think","to think","thought"],"explanation":"Use 'thinking'. After 'without even', use verb-ing."},
            " hard! He laughed and said I needed more practice.\n\n",
            {"showPrompt":true,"sentenceInitial":true,"prompt":"(spend)","answer":"Spending","distractors":["Spend","To spending","To spent"],"explanation":"Use 'Spending'. The verb-ing phrase 'Spending time with the elderly' is the subject and names the activity that turned out to be fun."},
            " time with the elderly turned out to be much more fun than I expected. Before we left, Grandma Lau held my hand and asked, \"Will you come back to see us?\" I promised ",
            {"showPrompt":true,"prompt":"(visit)","answer":"to visit","distractors":["visiting","visit","to visiting"],"explanation":"Use 'to visit'. After 'promised', use to + verb."},
            " again at Christmas. I really can't wait ",
            {"showPrompt":true,"prompt":"(see)","answer":"to see","distractors":["seeing","see","to seeing"],"explanation":"Use 'to see'. After 'can't wait', use to + verb."},
            " them again!\n\nMandy"
          ]
        },
        {
          id: "gerunds-to-infinitives-p-004",
          title: "ASK MISS WISE: Your Problems, Our Advice",
          instructions: "Read and complete the letters using the correct form of the verbs in brackets.",
          segments: [
            "Dear Miss Wise,\n\nI'm a Form 4 student, and I have a big problem. I just can't stop ",
            {"showPrompt":true,"prompt":"(scroll)","answer":"scrolling","distractors":["scroll","to scrolling","scrolled"],"explanation":"Use 'scrolling'. After 'can't stop', use verb-ing."},
            " through social media on my phone!\n\nEvery night, I sit down at my desk at eight o'clock and plan ",
            {"showPrompt":true,"prompt":"(revise)","answer":"to revise","distractors":["revise","to revising","to revised"],"explanation":"Use 'to revise'. 'Plan to + verb' describes what you intend to do."},
            " for my tests. But after five minutes, I pick up my phone \"just to check one message.\" Before I know it, it's midnight. Most nights, I haven't even finished ",
            {"showPrompt":true,"prompt":"(do)","answer":"doing","distractors":["do","to do","done"],"explanation":"Use 'doing'. After 'finished', use verb-ing."},
            " my Maths homework.\n\nMy results in last term's uniform tests were terrible. Now my parents have threatened ",
            {"showPrompt":true,"prompt":"(take)","answer":"to take","distractors":["to taken","take","to taking"],"explanation":"Use 'to take'. 'Threaten to + verb' describes an action someone says they may take."},
            " away my phone if my grades don't improve. I really want to change, but I don't know where ",
            {"showPrompt":true,"prompt":"(start)","answer":"to start","distractors":["starting","start","to starting"],"explanation":"Use 'to start'. We say 'where to + verb'."},
            ". Can you help me?\n\nWorried in Tsuen Wan\n\nDear Worried,\n\nYou're definitely not alone. Lots of teenagers find it hard to put their phones down! The good news is that you've already taken the most important step: you've admitted there's a problem.\n\nHere are a few tips that may help.\n\nFirst, I suggest ",
            {"showPrompt":true,"prompt":"(leave)","answer":"leaving","distractors":["leave","to leaving","left"],"explanation":"Use 'leaving'. After 'suggest', use verb-ing."},
            " your phone in the living room while you study. If it isn't on your desk, you won't feel like ",
            {"showPrompt":true,"prompt":"(check)","answer":"checking","distractors":["check","to checking","checked"],"explanation":"Use 'checking'. After 'feel like', use verb-ing."},
            " it every few minutes.\n\nSecond, don't try to study for three hours without a rest. Study for 25 minutes and then take a five-minute break. ",
            {"showPrompt":true,"sentenceInitial":true,"prompt":"(work)","answer":"Working","distractors":["Worked","To working","To worked"],"explanation":"Use 'Working'. The -ing phrase names the activity and is the subject of 'helps'."},
            " in short sessions like this helps your brain stay focused.\n\nThird, why not ask a classmate ",
            {"showPrompt":true,"prompt":"(study)","answer":"to study","distractors":["study","to studying","studied"],"explanation":"Use 'to study'. After 'ask someone', use to + verb."},
            " with you at the public library on weekends? It's much harder to waste time when a friend is sitting next to you.\n\nYou could also consider ",
            {"showPrompt":true,"prompt":"(turn)","answer":"turning","distractors":["turn","to turn","to turning"],"explanation":"Use 'turning'. After 'consider', use verb-ing."},
            " off your app notifications in the evening. Then your phone won't keep distracting you.\n\nFinally, don't forget ",
            {"showPrompt":true,"prompt":"(reward)","answer":"to reward","distractors":["reward","to rewarding","to rewarded"],"explanation":"Use 'to reward'. After 'don't forget', use to + verb for something you need to remember to do."},
            " yourself when you reach a goal. For example, you could watch one episode of your favourite drama after you finish a past paper.\n\nChanging a habit takes time. Some days will go better than others, but whatever happens, don't give up ",
            {"showPrompt":true,"prompt":"(try)","answer":"trying","distractors":["try","to try","tried"],"explanation":"Use 'trying'. After 'give up', use verb-ing."},
            ". You can do it!\n\nMiss Wise"
          ]
        },
        {
          id: "gerunds-to-infinitives-p-005",
          title: "💬 3C Class Chat",
          instructions: "Read and complete the group chat using the correct form of the verbs in brackets.",
          segments: [
            "Jacky: Guys, bad news 😢 Miss Tam told us today she's moving to the UK in August.\n\nBella: I know... I can't imagine ",
            {"showPrompt":true,"prompt":"(have)","answer":"having","distractors":["have","to having","to had"],"explanation":"Use 'having'. After 'imagine', use verb-ing."},
            " a different class teacher next year.\n\nJacky: Me neither. Why don't we throw a surprise party for her on the last day of term?\n\nOwen: Count me in! I don't mind ",
            {"showPrompt":true,"prompt":"(stay)","answer":"staying","distractors":["stay","to stay","stayed"],"explanation":"Use 'staying'. After 'mind', use verb-ing."},
            " after school to decorate the classroom.\n\nHailey: Me too! But we need ",
            {"showPrompt":true,"prompt":"(keep)","answer":"to keep","distractors":["kept","to kept","to keeping"],"explanation":"Use 'to keep'. After 'need', use to + verb."},
            " it a secret. Miss Tam always seems to know everything 👀\n\nJacky: Haha, true. OK, so what do we need? Food, decorations and a present?\n\nOwen: I want ",
            {"showPrompt":true,"prompt":"(order)","answer":"to order","distractors":["to ordered","order","to ordering"],"explanation":"Use 'to order'. Owen uses 'want to + verb' to say what he would like to do."},
            " pizza! Everyone loves pizza 🍕\n\nHailey: Miss Tam is a vegetarian, remember? Let's get some dim sum from that vegetarian restaurant in Mong Kok instead.\n\nOwen: Fine 😂\n\nBella: For the present, I'd like everyone ",
            {"showPrompt":true,"prompt":"(write)","answer":"to write","distractors":["write","to writing","to written"],"explanation":"Use 'to write'. We say 'would like someone to + verb'."},
            " a short card for her. Then we can put all the cards in a photo album.\n\nJacky: Love it! But ",
            {"showPrompt":true,"prompt":"(collect)","answer":"collecting","distractors":["collect","to collecting","collected"],"explanation":"Use 'collecting'. 'Collecting 32 cards in one week' is the subject of 'won't be easy'."},
            " 32 cards in one week won't be easy. Some people in our class forget everything!\n\nHailey: Don't worry. I'll be in charge of ",
            {"showPrompt":true,"prompt":"(remind)","answer":"reminding","distractors":["remind","to remind","to reminding"],"explanation":"Use 'reminding'. After 'in charge of', use verb-ing."},
            " them every morning in homeroom 😤\n\nOwen: What about a performance? Miss Tam trained us for the Choral Speaking competition at the Speech Festival, and we won! We could perform the poem for her again.\n\nBella: Omg yes, she'd love that! But that was months ago. Does anyone still remember the lines?\n\nJacky: Not really 😅 But we can practise ",
            {"showPrompt":true,"prompt":"(say)","answer":"saying","distractors":["say","to saying","said"],"explanation":"Use 'saying'. The -ing form names the activity the class can practise."},
            " them together at lunchtime.\n\nHailey: There's still one problem. How do we get Miss Tam to the classroom without ",
            {"showPrompt":true,"prompt":"(tell)","answer":"telling","distractors":["tell","to tell","told"],"explanation":"Use 'telling'. After 'without', use verb-ing."},
            " her why?\n\nOwen: Easy. I'll ask Mr Ho ",
            {"showPrompt":true,"prompt":"(bring)","answer":"to bring","distractors":["bring","bringing","to bringing"],"explanation":"Use 'to bring'. We say 'ask someone to + verb'."},
            " her there after the last lesson. He can tell her something's wrong with the projector 😏\n\nBella: Genius!\n\nJacky: Hailey, could you make a list of who's doing what? I'm too forgetful ",
            {"showPrompt":true,"prompt":"(be)","answer":"to be","distractors":["been","be","to being"],"explanation":"Use 'to be'. 'Too forgetful to be in charge' means Jacky is not reliable enough to manage the list."},
            " in charge of the list.\n\nHailey: Sure, I'll post it tonight. And everyone, please be careful not ",
            {"showPrompt":true,"prompt":"(mention)","answer":"to mention","distractors":["mention","mentioning","to mentioning"],"explanation":"Use 'to mention'. After 'be careful not', use to + verb."},
            " the party in front of her! 🤫"
          ]
        }
      ]
    },
    "present-perfect": {
      label: "The Present Perfect",
      icon: "\u2713",
      iconClass: "c-blue",
      desc: "present perfect or simple past",
      type: "passage",
      blankType: "select",
      instructions: "Read this passage about Jason, a nervous swimmer. Fill in the blanks with the correct form of the verbs in brackets. Decide carefully whether to use the present perfect tense or the simple past tense. (12 marks)",
      exercises: [
        {
          id: "present-perfect-p-001",
          title: "Exercise 1: Jason, a Nervous Swimmer",
          segments: [
            "Jason is a Form 3 student at a secondary school in Sha Tin. He ",
            {"showPrompt":true,"prompt":"(never / be)","answer":"has never been","distractors":["never be","never was","has never be"],"explanation":"Use 'has never been'. 'In his life so far' describes his experience from the past up to now, so use the present perfect."},
            " a strong swimmer in his life so far. When he was in Primary 4, he ",
            {"showPrompt":true,"prompt":"(fall)","answer":"fell","distractors":["has fall","fall","has fallen"],"explanation":"Use 'fell'. 'When he was in Primary 4' places the accident in a finished past period, so use the simple past."},
            " into the deep end of the pool during a swimming lesson. After that, he ",
            {"showPrompt":true,"prompt":"(not want)","answer":"did not want","alternatives":["didn't want"],"distractors":["has not wanted","was not want","has not want"],"explanation":"Use 'did not want'. His reluctance ended last September, so use the simple past for this finished period.","displayAlternatives":[]},
            " to go near the water for years, until last September.\n\nThings changed last September, when his best friend Ryan ",
            {"showPrompt":true,"prompt":"(join)","answer":"joined","distractors":["join","was join","has joined"],"explanation":"Use 'joined'. Ryan joined the team last September, a definite finished time in the past."},
            " the school swimming team and ",
            {"showPrompt":true,"prompt":"(ask)","answer":"asked","distractors":["has asked","ask","has ask"],"explanation":"Use 'asked'. Ryan invited Jason last September, so use the simple past for the invitation."},
            " Jason to try out too. Since then, Jason ",
            {
              "showPrompt": true,
              "prompt": "(practise)",
              "answer": "has practised",
              "alternatives": [
                "has been practising"
              ],
              "distractors": [
                "has practise",
                "practise",
                "was practise"
              ],
              "explanation": "Use 'has practised'. This form sums up Jason's repeated practice from last September to now; after 'has', use 'practised'.",
              "displayAlternatives": []
            },
            " at the Sha Tin Jockey Club Swimming Pool three times a week. He is very proud because he ",
            {"showPrompt":true,"prompt":"(not miss)","answer":"has not missed","alternatives":["hasn't missed"],"distractors":["did not miss","was not miss","has not miss"],"explanation":"Use 'has not missed'. 'So far' means up to now, so use the present perfect for his attendance.","displayAlternatives":[]},
            " a single training session so far.\n\nMiss Lau, the swimming coach, is pleased with him. After training yesterday, she said, \"Jason, you ",
            {"showPrompt":true,"prompt":"(improve)","answer":"have improved","distractors":["were improve","improved","have improve"],"explanation":"Use 'have improved'. 'Since the start of this term' links Jason's progress to the time Miss Lau speaks, so use the present perfect."},
            " a lot since the start of this term. ",
            {"showPrompt":true,"sentenceInitial":true,"prompt":"(swim)","answer":"Have you ever swum","distractors":["Have you ever swim","Were you ever swim","Did you ever swim"],"explanation":"Use 'Have you ever swum'. 'Since joining our team' asks about experience up to the time of speaking, so use have + subject + past participle."},
            " in a real competition since joining our team?\" Jason shook his head. He is going to swim the 50-metre freestyle for Green House at the Swimming Gala next Friday.\n\nHis family is very supportive. Since Jason joined the team, his parents ",
            {
              "showPrompt": true,
              "prompt": "(already / buy)",
              "answer": "have already bought",
              "distractors": [
                "were already buy",
                "have already buy",
                "were already bought"
              ],
              "explanation": "Use 'have already bought'. The present perfect links the purchase to the family's support now; 'bought' is the past participle of 'buy'."
            },
            " him a new pair of goggles. Last night, his younger sister ",
            {"showPrompt":true,"prompt":"(make)","answer":"made","distractors":["make","has made","was make"],"explanation":"Use 'made'. 'Last night' is a finished time in the past, so use the simple past."},
            " a colourful poster that says \"Go, Jason, Go!\" Jason ",
            {"showPrompt":true,"prompt":"(just / finish)","answer":"has just finished","distractors":["has just finish","was just finish","just finish"],"explanation":"Use 'has just finished' for a very recent action linked to now; after has, use the past participle finished."},
            " his final practice. He feels a little nervous, but he is ready!"
          ]
        },
        {
          id: "present-perfect-p-002",
          title: "Exercise 2: Meet the Milk Tea Master of Sham Shui Po!",
          instructions: "Read this interview from a school newspaper. Fill in the blanks with the correct form of the verbs in brackets. Decide carefully whether to use the present perfect tense or the simple past tense. (12 marks)",
          segments: [
            "Last Monday, our Form 2 reporter, Chloe Wong, ",
            {"showPrompt":true,"prompt":"(visit)","answer":"visited","distractors":["has visit","was visited","has visited"],"explanation":"Use 'visited'. 'Last Monday' places the visit at a specific, finished time in the past, so use the simple past."},
            " Wing Kee Café, a small cha chaan teng on Fuk Wing Street. Its owner, Mr Chan, ",
            {"showPrompt":true,"prompt":"(run)","answer":"has run","alternatives":["has been running"],"distractors":["has ran","ran","was ran"],"explanation":"Use 'has run'. 'Since 1998' links Mr Chan's management of the café from that year up to the present.","displayAlternatives":[]},
            " the café since 1998. Here is part of their interview.\n\nChloe: How did the café first start?\n\nMr Chan: My father ",
            {"showPrompt":true,"prompt":"(open)","answer":"opened","distractors":["open","has opened","was opened"],"explanation":"Use 'opened'. 'In 1975' tells us when this completed event happened, so use the simple past."},
            " it in 1975. I ",
            {"showPrompt":true,"prompt":"(begin)","answer":"began","distractors":["was began","have begun","have began"],"explanation":"Use 'began'. 'When I was only fifteen' places the start of Mr Chan's work at a definite, finished time in the past."},
            " helping him in the kitchen when I was only fifteen.\n\nChloe: ",
            {"showPrompt":true,"sentenceInitial":true,"prompt":"(change)","answer":"Has the café changed","distractors":["Has the café change","Did the café change","Was the café change"],"explanation":"Use 'Has the café changed'. 'Since then' asks about changes from Mr Chan's teenage years up to the interview, so use the present perfect."},
            " much since then?\n\nMr Chan: Not really. We ",
            {
              "showPrompt": true,
              "prompt": "(not change)",
              "answer": "have not changed",
              "alternatives": [
                "haven't changed"
              ],
              "distractors": [
                "were not changed",
                "have not change",
                "were not change"
              ],
              "explanation": "Use 'have not changed'. The recipe has stayed the same from the past up to the interview, so use the present perfect.",
              "displayAlternatives": []
            },
            " our milk tea recipe in almost fifty years. Our customers love it just the way it is!\n\nChloe: What is your most popular item?\n\nMr Chan: Our pineapple bun with butter, of course. We ",
            {"showPrompt":true,"prompt":"(already / sell)","answer":"have already sold","distractors":["already sell","have already sell","already sold"],"explanation":"Use 'have already sold'. 'So far today' gives the total from the start of the day up to the time of speaking, so use the present perfect."},
            " over two hundred so far today, and it's only eleven o'clock!\n\nChloe: Wow! Has anything exciting happened recently?\n\nMr Chan: Yes. Two months ago, a famous food blogger ",
            {"showPrompt":true,"prompt":"(write)","answer":"wrote","distractors":["has wrote","was wrote","has written"],"explanation":"Use 'wrote'. 'Two months ago' places the post at a definite, finished time in the past, so use the simple past."},
            " a post about us. Lots of tourists ",
            {"showPrompt":true,"prompt":"(come)","answer":"have come","distractors":["came","were came","have came"],"explanation":"Use 'have come'. 'Since then' links the tourists' visits from the blogger's post up to the interview; use have with the plural subject."},
            " here since then.\n\nChloe: ",
            {"showPrompt":true,"sentenceInitial":true,"prompt":"(think)","answer":"Have you ever thought","distractors":["Were you ever thought","Have you ever think","Did you ever think"],"explanation":"Use 'Have you ever thought'. 'Since 1998' asks about experience over a period continuing up to the interview, so use the present perfect."},
            " about retiring since 1998?\n\nMr Chan: Sometimes. But my daughter ",
            {"showPrompt":true,"prompt":"(not decide)","answer":"has not decided","alternatives":["hasn't decided"],"distractors":["did not decide","has not decide","was not decide"],"explanation":"Use 'has not decided'. 'Yet' shows that her decision is still unresolved at the time of speaking.","displayAlternatives":[]},
            " yet whether she wants to take over the business.\n\nBefore Chloe left, Mr Chan ",
            {"showPrompt":true,"prompt":"(give)","answer":"gave","distractors":["was gave","has given","has gave"],"explanation":"Use 'gave'. Mr Chan gave Chloe the tea during her completed visit last Monday, before she left, so use the simple past."},
            " her a free cup of his famous milk tea. She says it was the best she has ever tasted!"
          ]
        },
        {
          id: "present-perfect-p-003",
          title: "Exercise 3: My New Friends at the Elderly Centre!",
          instructions: "Read this email from Natalie to her cousin Kelly. Fill in the blanks with the correct form of the verbs in brackets. Decide carefully whether to use the present perfect tense or the simple past tense. (12 marks)",
          segments: [
            "To: kelly.cheung@mailbox.com\nSubject: My new friends at the elderly centre!\n\nDear Kelly,\n\nSorry I ",
            {"showPrompt":true,"prompt":"(not reply)","answer":"have not replied","alternatives":["haven't replied"],"distractors":["was not replied","did not reply","have not reply"],"explanation":"Use 'have not replied'. 'Yet' shows that the reply is still outstanding now, so use have not + the past participle replied.","displayAlternatives":[]},
            " to your email yet. I ",
            {"showPrompt":true,"prompt":"(be)","answer":"have been","distractors":["was","have was","was be"],"explanation":"Use 'have been'. 'Since our first visit to the centre' links Natalie's busy period from that visit up to now."},
            " really busy since our first visit to the centre, but I have some exciting news to share!\n\nThree weeks ago, our class teacher, Mr Ho, ",
            {"showPrompt":true,"prompt":"(take)","answer":"took","distractors":["has took","has taken","was took"],"explanation":"Use 'took'. 'Three weeks ago' places the visit at a definite, finished time in the past, so use the simple past."},
            " our class to an elderly centre in Wong Tai Sin as part of our OLE programme. On our first visit, I ",
            {"showPrompt":true,"prompt":"(feel)","answer":"felt","distractors":["have felt","was feel","have feel"],"explanation":"Use 'felt'. The first visit happened three weeks ago, so use the simple past to describe Natalie's feelings on that completed visit."},
            " very shy. I ",
            {
              "showPrompt": true,
              "prompt": "(not know)",
              "answer": "did not know",
              "alternatives": [
                "didn't know"
              ],
              "distractors": [
                "was not knew",
                "have not know",
                "have not knew"
              ],
              "explanation": "Use 'did not know' for Natalie's uncertainty during that first visit. After did not, use the base form know.",
              "displayAlternatives": []
            },
            " what to say to the elderly people at all.\n\nSince then, things have changed a lot. I ",
            {"showPrompt":true,"prompt":"(make)","answer":"have made","distractors":["have make","made","was make"],"explanation":"Use 'have made'. 'Since our first visit' links Natalie's new friendships to the present, so use the present perfect."},
            " some wonderful new friends at the centre since our first visit. My favourite is Granny Leung. She is 88 years old, and she ",
            {"showPrompt":true,"prompt":"(live)","answer":"has lived","alternatives":["has been living"],"distractors":["lived","has live","was live"],"explanation":"Use 'has lived'. 'Since she was born' links Granny Leung's residence from birth up to now, so use has + the past participle lived.","displayAlternatives":[]},
            " in Wong Tai Sin since she was born, so she knows lots of interesting stories about the old days.\n\nLast Saturday, Granny Leung ",
            {"showPrompt":true,"prompt":"(teach)","answer":"taught","distractors":["teach","was taught","has taught"],"explanation":"Use 'taught'. 'Last Saturday' is a definite, finished time in the past, so use the simple past."},
            " me how to play Chinese chess. She is really good at it! I ",
            {"showPrompt":true,"prompt":"(lose)","answer":"have lost","distractors":["have lose","lose","was lose"],"explanation":"Use 'have lost'. 'So far' summarises the games played up to now; after have, use the past participle lost."},
            " every game so far, but I'm getting better.\n\nHere's the best part: our class ",
            {
              "showPrompt": true,
              "prompt": "(just / start)",
              "answer": "have just started",
              "distractors": [
                "were just start",
                "have just start",
                "have just starting"
              ],
              "explanation": "Use 'have just started' to describe a very recent beginning linked to now; after have, use the past participle started."
            },
            " planning a Mid-Autumn Festival party for the centre. We are going to sing songs and make lanterns with the elderly. ",
            {"showPrompt":true,"sentenceInitial":true,"prompt":"(do)","answer":"Have you ever done","distractors":["Have you ever did","Were you ever did","Did you ever do"],"explanation":"Use 'Have you ever done'. 'Since the start of this school year' asks about experience up to now, so use have + subject + past participle."},
            " any volunteer work since the start of this school year? It's so much fun!\n\nWhen I told Mum about the party yesterday, she ",
            {"showPrompt":true,"prompt":"(offer)","answer":"offered","distractors":["has offered","has offer","was offer"],"explanation":"Use 'offered'. Mum made the offer when Natalie spoke to her yesterday, a finished time in the past."},
            " to make some lotus seed mooncakes for everyone. I can't wait!\n\nWrite back soon,\n\nNatalie"
          ]
        },
        {
          id: "present-perfect-p-004",
          title: "Exercise 4: 🌱 Green Club Blog: Life on Our Rooftop Farm",
          instructions: "Read this post from a school club blog. Fill in the blanks with the correct form of the verbs in brackets. Decide carefully whether to use the present perfect tense or the simple past tense. (12 marks)",
          segments: [
            "Posted by Marcus Lee, 4C\n\n",
            {"showPrompt":true,"sentenceInitial":true,"prompt":"(eat)","answer":"Have you ever eaten","distractors":["Have you ever ate","Have you ever eat","Were you ever ate"],"explanation":"Use 'Have you ever eaten' to ask about experience up to now; after have, use the past participle eaten."},
            " a vegetable that you grew yourself? Believe it or not, before I joined the Green Club in Form 3, I ",
            {"showPrompt":true,"prompt":"(think)","answer":"thought","distractors":["have think","have thought","was thought"],"explanation":"Use 'thought'. Marcus describes his belief during the finished period before he joined the Green Club, so use the simple past."},
            " that choi sum just came from the supermarket!\n\nOur principal, Mrs Yip, ",
            {
              "showPrompt": true,
              "prompt": "(set up)",
              "answer": "set up",
              "distractors": [
                "has set up",
                "have set up",
                "were set up"
              ],
              "explanation": "Use 'set up'. 'In 2022' places the action at a finished past time, and the simple past of set up is also set up."
            },
            " the rooftop farm in 2022. Since then, club members ",
            {
              "showPrompt": true,
              "prompt": "(grow)",
              "answer": "have grown",
              "distractors": [
                "were grew",
                "have grow",
                "have grew"
              ],
              "explanation": "Use 'have grown' to describe the club's growing achievements up to now. With the plural subject 'club members', use have + grown."
            },
            " more than twenty kinds of vegetables and herbs, including choi sum, cherry tomatoes and mint. We want our farm to be fully organic, so since the beginning of this year we ",
            {"showPrompt":true,"prompt":"(not buy)","answer":"have not bought","alternatives":["haven't bought"],"distractors":["have not buy","did not buy","were not buy"],"explanation":"Use 'have not bought'. 'Since the beginning of this year' describes the period up to now, so use the present perfect.","displayAlternatives":[]},
            " any chemical sprays at all.\n\nOf course, farming isn't always easy. Last summer, a strong typhoon ",
            {"showPrompt":true,"prompt":"(blow)","answer":"blew","distractors":["was blew","has blown","has blew"],"explanation":"Use 'blew'. 'Last summer' places the typhoon at a finished time in the past, so use the simple past."},
            " down almost all of our tomato plants. We ",
            {"showPrompt":true,"prompt":"(have)","answer":"had","distractors":["have had","were had","have have"],"explanation":"Use 'had'. The replanting happened the week after last summer's typhoon; had to expresses something necessary in the past."},
            " to replant everything the following week. It was really hard work!\n\nLuckily, things are going much better this term. I ",
            {"showPrompt":true,"prompt":"(just / pick)","answer":"have just picked","distractors":["have just pick","was just pick","just pick"],"explanation":"Use 'have just picked' to describe a recent harvest with a result now; after have, use the past participle picked."},
            " our first basket of cherry tomatoes of the season, and they are huge! Mr Tsang, our club teacher, says he ",
            {"showPrompt":true,"prompt":"(never / see)","answer":"has never seen","distractors":["has never saw","has never see","was never saw"],"explanation":"Use 'has never seen' for Mr Tsang's experience up to now; after has, use the past participle seen, not see or saw."},
            " such big ones on a school rooftop.\n\nLast Friday, we ",
            {"showPrompt":true,"prompt":"(sell)","answer":"sold","distractors":["were sell","have sold","have sell"],"explanation":"Use 'sold'. 'Last Friday' tells us when the completed sale happened, so use the simple past."},
            " some of our vegetables at a stall on Parents' Day. Lots of parents and students stopped by, and so far, fifteen new members ",
            {
              "showPrompt": true,
              "prompt": "(sign up)",
              "answer": "have signed up",
              "distractors": [
                "has signed up",
                "were sign up",
                "have sign up"
              ],
              "explanation": "Use 'have signed up' to give the total number of new members up to now. With the plural subject 'fifteen new members', use have + signed up."
            },
            " for the Green Club. Welcome, everyone!\n\nFinally, a question for all our readers: ",
            {
              "showPrompt": true,
              "sentenceInitial": true,
              "prompt": "(try)",
              "answer": "Have you tried",
              "distractors": [
                "Have you try",
                "Were you tried",
                "Were you try"
              ],
              "explanation": "Use 'Have you tried' to ask about tasting the lemonade by now. After have, use the past participle tried."
            },
            " our homemade mint lemonade yet? If not, come up to the rooftop at lunchtime and have a cup!"
          ]
        },
        {
          id: "present-perfect-p-005",
          title: "Exercise 5: Hailey's New Pet",
          instructions: "Read Hailey's diary entry about her new pet. Fill in the blanks with the correct form of the verbs in brackets. Decide carefully whether to use the present perfect tense or the simple past tense. (12 marks)",
          segments: [
            "Saturday, 15 March\n\nDear Diary,\n\nI will never forget today! At ten o'clock this morning, Dad and I ",
            {"showPrompt":true,"prompt":"(bring)","answer":"brought","distractors":["have brought","were bring","bring"],"explanation":"Use 'brought'. 'At ten o'clock this morning' gives a specific past time for the completed action, so use the simple past."},
            " home a puppy from the SPCA centre in Wan Chai. I ",
            {"showPrompt":true,"prompt":"(want)","answer":"have wanted","distractors":["was wanted","have want","was want"],"explanation":"Use 'have wanted' to link Hailey's long-standing wish with its fulfilment today; after have, use the past participle wanted."},
            " a dog of my own for as long as I can remember. Now my dream has finally come true!\n\nIt wasn't easy to make it happen, though. Mum always said our flat in Tseung Kwan O was too small for a pet. Last Christmas, I ",
            {"showPrompt":true,"prompt":"(write)","answer":"wrote","distractors":["have wrote","have written","have write"],"explanation":"Use 'wrote'. 'Last Christmas' refers to a finished time in the past, so use the simple past."},
            " my parents a long letter. In it, I promised to feed the dog, walk it and clean up after it every day. At first, they ",
            {"showPrompt":true,"prompt":"(not give)","answer":"did not give","alternatives":["didn't give"],"distractors":["have not given","have not gave","were not give"],"explanation":"Use 'did not give'. The wait ended when Mum agreed in February, so use the simple past for that completed period.","displayAlternatives":[]},
            " me an answer for weeks. Then in February, Mum ",
            {"showPrompt":true,"prompt":"(agree)","answer":"agreed","distractors":["was agree","has agree","has agreed"],"explanation":"Use 'agreed'. 'In February' places Mum's decision at a finished time before this diary entry, so use the simple past."},
            " at last.\n\nOur puppy is a little brown mixed-breed dog called Toffee. Two months ago, the SPCA staff ",
            {"showPrompt":true,"prompt":"(find)","answer":"found","distractors":["have found","were find","have find"],"explanation":"Use 'found'. 'Two months ago' is a definite, finished time in the past, so use the simple past of find."},
            " him all alone near a building site. Poor thing!\n\nToffee has only been with us for a day, but so far he ",
            {"showPrompt":true,"prompt":"(already / chew)","answer":"has already chewed","distractors":["already chewed","has already chew","was already chew"],"explanation":"Use 'has already chewed'. 'So far' describes the period from Toffee's arrival up to now, so use the present perfect."},
            " one of my slippers to pieces! He ",
            {
              "showPrompt": true,
              "prompt": "(not eat)",
              "answer": "has not eaten",
              "alternatives": [
                "hasn't eaten"
              ],
              "distractors": [
                "has not ate",
                "has not eat",
                "was not eat"
              ],
              "explanation": "Use 'has not eaten'. This describes how little Toffee has eaten from his arrival up to now.",
              "displayAlternatives": []
            },
            " much since he arrived, though. The SPCA staff told us this is normal for a new pet, so I'm trying not to worry.\n\nMy little brother Ethan is in Primary 3, and he is a bit scared of Toffee. So far, he ",
            {"showPrompt":true,"prompt":"(never / touch)","answer":"has never touched","distractors":["has never touch","was never touch","never touched"],"explanation":"Use 'has never touched'. 'So far' makes this a statement about Ethan's experience up to now, so use the present perfect."},
            " a dog. When Toffee licked his hand this afternoon, Ethan ",
            {"showPrompt":true,"prompt":"(scream)","answer":"screamed","distractors":["has screamed","was scream","has scream"],"explanation":"Use 'screamed'. Ethan's reaction belongs to the completed event when Toffee licked his hand this afternoon, and it matches the past action hid."},
            " and hid behind the sofa. Mum and I couldn't stop laughing!\n\nAfter dinner, I sent my best friend Mandy a message: \"",
            {"showPrompt":true,"sentenceInitial":true,"prompt":"(have)","answer":"Have you ever had","distractors":["Were you ever had","Have you ever have","Were you ever have"],"explanation":"Use 'Have you ever had' to ask about Mandy's experience up to now; in this perfect question, have comes before the subject and had is the past participle."},
            " a pet? I need some tips!\" She is coming over tomorrow to meet Toffee.\n\nIt's ten o'clock now, and Toffee ",
            {"showPrompt":true,"prompt":"(just / fall)","answer":"has just fallen","distractors":["has just fell","was just fell","has just fall"],"explanation":"Use 'has just fallen' for a very recent event with a result now: Toffee is asleep; after has, use the past participle fallen."},
            " asleep in his new bed next to mine. Goodnight, Toffee!\n\nHailey"
          ]
        }
      ]
    },
    "conditionals": {
      "label": "Conditional Sentences (Types 0, 1 and 2)",
      "icon": "🔀",
      "iconClass": "c-blue",
      "desc": "general truths, real possibilities and imaginary situations",
      "type": "passage",
      "blankType": "select",
      "instructions": "Complete the following WhatsApp conversation with the correct forms of the verbs in brackets. The first one has been done as an example. (12 marks)",
      "exercises": [
        {
          "id": "conditionals-p-001",
          "title": "Exercise 1: Typhoon Day WhatsApp Chat",
          "instructions": "Complete the following WhatsApp conversation with the correct forms of the verbs in brackets. The first one has been done as an example. (12 marks)",
          "segments": [
            "Kelly: Jason, have you seen the news? A typhoon is heading our way! If the Observatory e.g. hoists (hoist) Signal No. 8 tomorrow morning, we won't have the Maths test.\n\nJason: Don't get too excited yet. Typhoons are hard to predict. If a typhoon moves away from Hong Kong, the Observatory ",
            {
              "prompt": "(lower)",
              "answer": "lowers",
              "distractors": [
                "lower",
                "lowering",
                "will lowered"
              ],
              "alternatives": [],
              "displayAlternatives": [],
                "showPrompt": true,
              "explanation": "Use 'lowers'. This Type 0 sentence describes what always happens, and the singular subject 'the Observatory' takes an -s verb."
            },
            " the signal. That's how it always works.\n\nKelly: I know, but I really hope it stays! If we don't have the test tomorrow, I ",
            {
              "prompt": "(have)",
              "answer": "will have",
              "distractors": [
                "having",
                "will having",
                "would had"
              ],
              "alternatives": [],
              "displayAlternatives": [],
                "showPrompt": true,
              "explanation": "Use 'will have' for the possible result tomorrow. This is Type 1: if + present simple, then will + base verb."
            },
            " one more day to revise.\n\nJason: Same here. So what ",
            {
              "prompt": "(you / do)",
              "answer": "will you do",
              "distractors": [
                "you do",
                "are you do",
                "will you doing"
              ],
              "alternatives": [],
              "displayAlternatives": [],
                "showPrompt": true,
              "explanation": "Use 'will you do' to ask about a real possibility tomorrow (Type 1). Put 'will' before 'you' and use the base verb 'do'."
            },
            " if school is closed?\n\nKelly: Stay at home, of course! My mum always says that if people ",
            {
              "prompt": "(go)",
              "answer": "go",
              "distractors": [
                "gone",
                "will going",
                "would went"
              ],
              "alternatives": [],
              "displayAlternatives": [],
                "showPrompt": true,
              "explanation": "Use ‘go’. Mum is stating a general truth: in this Type 0 conditional, both clauses use the present simple."
            },
            " out during a No. 8 signal, they put themselves in danger. That's just common sense.\n\nJason: She's right. My family always stocks up on food before a typhoon. If the supermarkets ",
            {
              "prompt": "(be)",
              "answer": "are",
              "distractors": [
                "been",
                "will being",
                "would be"
              ],
              "alternatives": [],
              "displayAlternatives": [],
                "showPrompt": true,
              "explanation": "Use 'are' for Jason’s usual pattern: Type 0 uses the present simple in the if-clause. 'Supermarkets' is plural, so use 'are'."
            },
            " crowded the night before, it usually means a big storm is coming!\n\nKelly: Haha, that's so true! Oh no, I just remembered something. If I ",
            {
              "prompt": "(not finish)",
              "answer": "do not finish",
              "distractors": [
                "will not finishing",
                "not finishing",
                "am not finish"
              ],
              "alternatives": [
                "don't finish"
              ],
              "displayAlternatives": [],
                "showPrompt": true,
              "explanation": "Use 'do not finish'. This is a real possibility for tonight, so use the present simple negative in the if-clause: I do not + finish."
            },
            " my Chinese homework tonight, my mum won't let me play video games tomorrow.\n\nJason: Then stop texting me! If you ",
            {
              "prompt": "(start)",
              "answer": "start",
              "distractors": [
                "starting",
                "will starting",
                "would started"
              ],
              "alternatives": [],
              "displayAlternatives": [],
                "showPrompt": true,
              "explanation": "Use 'start' in the if-clause for this real possibility. The result is 'you'll be done before dinner', so this is a Type 1 conditional."
            },
            " now, you'll be done before dinner.\n\nKelly: OK, OK. But honestly, if I ",
            {
              "prompt": "(be)",
              "answer": "were",
              "distractors": [
                "been",
                "being",
                "will be"
              ],
              "alternatives": [
                "was"
              ],
              "displayAlternatives": [],
                "showPrompt": true,
              "explanation": "Use ‘were’ because Kelly is imagining herself as the Chief Executive. This Type 2 sentence uses ‘if I were’ with ‘I would give’ for the imagined result."
            },
            " the Chief Executive, I would give every student a \"typhoon day\" once a month!\n\nJason: LOL! If that happened, nobody ",
            {
              "prompt": "(want)",
              "answer": "would want",
              "distractors": [
                "want",
                "will wanting",
                "would wanted"
              ],
              "alternatives": [],
              "displayAlternatives": [],
                "showPrompt": true,
              "explanation": "Use 'would want'. Jason is imagining the result of Kelly's made-up plan, so Type 2 uses would + the base verb."
            },
            " to go back to school.\n\nKelly: True. My cousin in London never gets typhoon days. She says she ",
            {
              "prompt": "(feel)",
              "answer": "would feel",
              "distractors": [
                "feeling",
                "will feeling",
                "would felt"
              ],
              "alternatives": [],
              "displayAlternatives": [],
                "showPrompt": true,
              "explanation": "Use 'would feel'. Her cousin imagines having typhoon days, so this Type 2 sentence uses 'would + base verb' for the result, even before the if-clause."
            },
            " so lucky if she had them like us.\n\nJason: Lucky? Not for families whose homes get flooded! If you don't lock your windows properly during a typhoon, rainwater ",
            {
              "prompt": "(get)",
              "answer": "gets",
              "distractors": [
                "get",
                "getting",
                "will got"
              ],
              "alternatives": [],
              "displayAlternatives": [],
                "showPrompt": true,
              "explanation": "Use 'gets': 'It happens every single time' shows a repeated result, so Type 0 fits here. 'Rainwater' is singular, so add -s to 'get'."
            },
            " inside. It happens every single time.\n\nKelly: Good point. I'll check my windows now. And if the Observatory ",
            {
              "prompt": "(not raise)",
              "answer": "does not raise",
              "distractors": [
                "is not raise",
                "will not raising",
                "would not raised"
              ],
              "alternatives": [
                "doesn't raise"
              ],
              "displayAlternatives": [],
                "showPrompt": true,
              "explanation": "Use 'does not raise'. In this Type 1 sentence about tomorrow, the if-clause uses the present simple, and 'the Observatory' takes 'does'."
            },
            " Signal No. 8 by tomorrow morning, I'll see you at school, with my calculator!"
          ]
        },
        {
          "id": "conditionals-p-002",
          "title": "Exercise 2: Yellow House Sports Day",
          "instructions": "Complete the following conversation with the correct forms of the verbs in brackets. The first one has been done as an example. (12 marks)",
          "segments": [
            "Mr Chan: Good morning, Yellow House! Our Sports Day is next Friday at Wan Chai Sports Ground. If you e.g. want (want) to join the 4 x 100m relay team, please sign up with me by Wednesday.\n\nHoi Yan: I'd love to, Mr Chan, but I'm not very fast. If I ",
            {
              "prompt": "(be)",
              "answer": "were",
              "distractors": [
                "been",
                "being",
                "would be"
              ],
              "alternatives": [
                "was"
              ],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'were'. Hoi Yan is not as fast as Marcus, so this Type 2 sentence imagines an unreal situation: if + were, then would + base verb."
            },
            " as fast as Marcus, I would sign up straight away.\n\nMarcus: Come on, Hoi Yan! You're faster than you think. If you ",
            {
              "prompt": "(not try)",
              "answer": "do not try",
              "distractors": [
                "are not try",
                "not tried",
                "will not trying"
              ],
              "alternatives": [
                "don't try"
              ],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'do not try'. This Type 1 sentence is about a real possibility, so the if-clause uses the present simple negative: you do not + try."
            },
            ", you'll never know.\n\nMr Chan: Marcus is right. Remember, if runners ",
            {
              "prompt": "(train)",
              "answer": "train",
              "distractors": [
                "training",
                "would training",
                "will trained"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'train'. Mr Chan is stating a general fact about the body, so this Type 0 sentence uses the present simple in both clauses."
            },
            " regularly, their speed improves. That's simply how the body works.\n\nHoi Yan: OK, I'll give it a go. But what ",
            {
              "prompt": "(happen)",
              "answer": "would happen",
              "distractors": [
                "happen",
                "is happen",
                "would happened"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'would happen'. Hoi Yan imagines dropping the baton ('if I dropped'), so this Type 2 question uses would + the base verb."
            },
            " if I dropped the baton in the final? I'd be so embarrassed!\n\nMarcus: Don't worry. If we ",
            {
              "prompt": "(practise)",
              "answer": "practise",
              "distractors": [
                "practising",
                "will practising",
                "would practised"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'practise'. This is a real plan with the result 'you won't drop it', so the Type 1 if-clause uses the present simple."
            },
            " passing the baton every day after school, you won't drop it on the big day.\n\nMr Chan: Good idea. And always warm up before practice. If you skip your warm-up, your muscles ",
            {
              "prompt": "(get)",
              "answer": "get",
              "distractors": [
                "getting",
                "got",
                "will getting"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'get': 'That's true for every athlete' shows a general truth, so Type 0 uses the present simple. 'Muscles' is plural, so do not add -s."
            },
            " stiff and you can easily get hurt. That's true for every athlete.\n\nHoi Yan: Got it. Mr Chan, ",
            {
              "prompt": "(we / still have)",
              "answer": "will we still have",
              "distractors": [
                "are we still have",
                "will we still having",
                "would we still had"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'will we still have' to ask about a real possibility on Sports Day (Type 1). Put 'will' before 'we' and use the base verb 'have'."
            },
            " Sports Day if it rains heavily that day?\n\nMr Chan: It depends. If the Observatory ",
            {
              "prompt": "(issue)",
              "answer": "issues",
              "distractors": [
                "issuing",
                "will issuing",
                "would issued"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'issues'. This Type 1 if-clause uses the present simple for a real possibility, and the singular subject 'the Observatory' takes an -s verb."
            },
            " a Red or Black Rainstorm Warning that morning, the school will postpone it. A light shower is fine, though.\n\nMarcus: But if it rains, the track ",
            {
              "prompt": "(become)",
              "answer": "becomes",
              "distractors": [
                "become",
                "became",
                "will becoming"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'becomes': 'It happens every time' shows a general truth, so Type 0 fits here. 'The track' is singular, so add -s to 'become'."
            },
            " slippery. It happens every time!\n\nMr Chan: That's why everyone must wear proper running shoes with a good grip.\n\nMarcus: Honestly, I really want to win the overall championship this year. If Green House ",
            {
              "prompt": "(not have)",
              "answer": "did not have",
              "distractors": [
                "was not have",
                "not having",
                "would not have"
              ],
              "alternatives": [
                "didn't have"
              ],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'did not have'. Green House really has many strong athletes, so Marcus imagines the opposite: Type 2 uses if + past simple."
            },
            " so many strong athletes, we would have a much better chance.\n\nHoi Yan: Haha, if I were in Green House, I ",
            {
              "prompt": "(not worry)",
              "answer": "would not worry",
              "distractors": [
                "would not worried",
                "not worrying",
                "will not worrying"
              ],
              "alternatives": [
                "wouldn't worry"
              ],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'would not worry'. 'If I were in Green House' is imaginary, so this Type 2 result uses would not + the base verb."
            },
            " about losing at all!\n\nMr Chan: Winning isn't everything. If you all ",
            {
              "prompt": "(do)",
              "answer": "do",
              "distractors": [
                "done",
                "will doing",
                "would did"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'do'. This Type 1 if-clause uses the present simple for a real possibility, with 'I'll be proud' in the main clause."
            },
            " your best and cheer loudly for your teammates, I'll be proud of Yellow House no matter what."
          ]
        },
        {
          "id": "conditionals-p-003",
          "title": "Exercise 3: Lunar New Year Fair",
          "instructions": "Complete the following conversation with the correct forms of the verbs in brackets. The first one has been done as an example. (12 marks)",
          "segments": [
            "Grandma: Hurry up, you two! If you come to the Lunar New Year Fair after eight o'clock, it e.g. is (be) always packed with people.\n\nRyan: Coming, Grandma! I'm so excited about tomorrow. How much lai see ",
            {
              "prompt": "(I / get)",
              "answer": "will I get",
              "distractors": [
                "am I get",
                "will I getting",
                "would I got"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'will I get'. Ryan asks about a real future possibility, so this Type 1 question uses will + subject + base verb."
            },
            " if I visit all our relatives this year?\n\nGrandma: Ryan! That's not a polite question. If children talk about the money inside their red packets, elders usually ",
            {
              "prompt": "(think)",
              "answer": "think",
              "distractors": [
                "thinking",
                "will thinking",
                "would thought"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'think'. Grandma describes a general social custom, so this Type 0 sentence uses the present simple in both clauses."
            },
            " it's rude.\n\nRyan: Sorry, Grandma. I just want to buy lots of toys.\n\nChloe: Be careful. If you ",
            {
              "prompt": "(spend)",
              "answer": "spend",
              "distractors": [
                "spending",
                "will spending",
                "would spent"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'spend'. This Type 1 sentence describes a real possibility, so the if-clause uses the present simple before the result 'you won't have'."
            },
            " it all on toys, you won't have enough for the Lego set you want in the summer.\n\nRyan: But if I ",
            {
              "prompt": "(have)",
              "answer": "had",
              "distractors": [
                "having",
                "will having",
                "would had"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'had'. Ryan imagines having enough money for both purchases, so this Type 2 sentence uses if + past simple with would + base verb."
            },
            " enough money for both, I would buy the toys right now!\n\nChloe: That's why you should put some in the bank. If you put money in a savings account, it ",
            {
              "prompt": "(earn)",
              "answer": "earns",
              "distractors": [
                "earn",
                "earning",
                "will earned"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'earns'. 'That's how banks work' signals a general fact (Type 0), and the singular subject 'it' takes a present-simple verb ending in -s."
            },
            " interest. That's how banks work.\n\nRyan: Hardly any interest! If banks paid more, I ",
            {
              "prompt": "(not mind)",
              "answer": "would not mind",
              "distractors": [
                "would not minded",
                "not minding",
                "will not minding"
              ],
              "alternatives": [
                "wouldn't mind"
              ],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'would not mind'. 'If banks paid more' imagines a different situation, so the Type 2 result uses would not + base verb."
            },
            " saving every dollar.\n\nGrandma: Enough about money! Let's choose a peach blossom for the living room. Prices drop late on New Year's Eve, but if we ",
            {
              "prompt": "(wait)",
              "answer": "wait",
              "distractors": [
                "waiting",
                "will waiting",
                "would waited"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'wait'. Grandma is considering a real possibility, so this Type 1 if-clause uses the present simple."
            },
            " until midnight, the best ones ",
            {
              "prompt": "(not be)",
              "answer": "will not be",
              "distractors": [
                "not been",
                "will not being",
                "would not being"
              ],
              "alternatives": [
                "won't be"
              ],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'will not be'. This is the future result of waiting until midnight, so the Type 1 main clause uses will not + base verb."
            },
            " there any more.\n\nRyan: Grandma, what ",
            {
              "prompt": "(happen)",
              "answer": "happens",
              "distractors": [
                "happen",
                "happening",
                "will happened"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'happens'. Ryan asks about a general fact (Type 0); 'what' is the singular subject, so use the present simple with -s."
            },
            " to peach blossoms if they don't get enough water?\n\nGrandma: Their flowers fall off very quickly. So if we buy one, you're in charge of watering it! Oh, and remember: no cleaning on the first day of the new year. If you sweep the floor that day, you ",
            {
              "prompt": "(sweep)",
              "answer": "sweep",
              "distractors": [
                "sweeping",
                "will sweeping",
                "would swept"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'sweep'. Grandma states a traditional belief as a general rule, so this Type 0 sentence uses the present simple in both clauses."
            },
            " away your good luck. That's what people of my generation believe.\n\nChloe: I'll remember that. Grandma, if you had your own stall here, what ",
            {
              "prompt": "(you / sell)",
              "answer": "would you sell",
              "distractors": [
                "are you sell",
                "would you selling",
                "will you sold"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'would you sell'. 'If you had your own stall' is imaginary, so this Type 2 question uses would + subject + base verb."
            },
            "?\n\nGrandma: Hmm… If I were twenty years younger, I ",
            {
              "prompt": "(open)",
              "answer": "would open",
              "distractors": [
                "opening",
                "would opened",
                "will opening"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'would open'. 'If I were twenty years younger' is unreal, so the Type 2 result uses would + base verb."
            },
            " a stall selling my homemade turnip cakes!\n\nRyan: Everyone would queue for them! They're the best in Hong Kong!\n\nGrandma: Haha, thank you! If you two help me carry the flowers home, I'll make some for you tonight."
          ]
        },
        {
          "id": "conditionals-p-004",
          "title": "Exercise 4: Preparing for the Speech Festival",
          "instructions": "Complete the following conversation with the correct forms of the verbs in brackets. The first one has been done as an example. (12 marks)",
          "segments": [
            "Miss Lau: Jayden, Mei, the Speech Festival is only three weeks away. Honestly, if I were a judge, I e.g. would feel (feel) very impressed by both of your poems already.\n\nJayden: Thanks, Miss Lau! But I still get really nervous. My hands always shake if I ",
            {
              "prompt": "(stand)",
              "answer": "stand",
              "distractors": [
                "standing",
                "will standing",
                "would stood"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'stand'. 'Always' shows a repeated reaction (Type 0), so the if-clause uses the present simple even though it comes after the main clause."
            },
            " in front of a big audience.\n\nMei: Me too. And if I forget a line on the day of the competition next month, ",
            {
              "prompt": "(the judges / give)",
              "answer": "will the judges give",
              "distractors": [
                "are the judges give",
                "will the judges giving",
                "would the judges gave"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'will the judges give'. Mei asks about a real future possibility, so this Type 1 question uses will + subject + base verb."
            },
            " me a really low mark?\n\nMiss Lau: Not necessarily. If a speaker ",
            {
              "prompt": "(keep)",
              "answer": "keeps",
              "distractors": [
                "keeping",
                "will keeping",
                "would kept"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'keeps'. Miss Lau describes a general pattern (Type 0), and the singular subject 'a speaker' takes an -s verb, like 'carries'."
            },
            " calm and carries on, the audience hardly notices the mistake. I've seen it happen at every Speech Festival.\n\nJayden: But how can I stay calm? If I ",
            {
              "prompt": "(have)",
              "answer": "had",
              "distractors": [
                "having",
                "will having",
                "would had"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'had'. Jayden imagines having Miss Lau's confidence, so this Type 2 sentence uses if + past simple with would + base verb."
            },
            " your confidence, Miss Lau, I wouldn't be so worried.\n\nMiss Lau: Confidence comes from practice. If you ",
            {
              "prompt": "(record)",
              "answer": "record",
              "distractors": [
                "recording",
                "will recording",
                "would recorded"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'record'. This Type 1 sentence describes a real possibility this week, so the if-clause uses the present simple before 'you'll hear'."
            },
            " yourself reading your poem every night this week, you'll hear exactly what you need to improve.\n\nMei: Good idea, but my little brother is so noisy at home. If he ",
            {
              "prompt": "(not be)",
              "answer": "were not",
              "distractors": [
                "not been",
                "will not being",
                "would not being"
              ],
              "alternatives": [
                "weren't",
                "wasn't",
                "was not"
              ],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'were not'. Mei imagines her noisy brother being quieter, so this Type 2 if-clause uses the past form; 'were' is preferred for unreal situations."
            },
            " so loud, I would practise in my bedroom every evening.\n\nMiss Lau: Then come to the English Room instead. If you two ",
            {
              "prompt": "(come)",
              "answer": "come",
              "distractors": [
                "coming",
                "will coming",
                "would came"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'come'. Miss Lau proposes a real plan, so this Type 1 if-clause uses the present simple with 'will listen' in the main clause."
            },
            " here at lunchtime on Mondays and Wednesdays, I ",
            {
              "prompt": "(listen)",
              "answer": "will listen",
              "distractors": [
                "listening",
                "will listening",
                "would listened"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'will listen'. Miss Lau offers future help if they come to the English Room, so this Type 1 result uses will + base verb."
            },
            " to your poems and give you some feedback.\n\nJayden: Thank you so much! Oh, and should I drink cold water before I go on stage?\n\nMiss Lau: Warm water is much better. Your throat ",
            {
              "prompt": "(feel)",
              "answer": "feels",
              "distractors": [
                "feel",
                "feeling",
                "will felt"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'feels'. Miss Lau presents this as a general pattern (Type 0), so the singular subject 'your throat' takes the present simple with -s."
            },
            " tight if you drink something icy. That happens to most singers and speakers.\n\nMei: I never knew that! Anything else we should remember?\n\nMiss Lau: Yes. Wear your full school uniform and arrive early. If you're late, the staff ",
            {
              "prompt": "(not let)",
              "answer": "will not let",
              "distractors": [
                "not let",
                "will not letting",
                "would not letting"
              ],
              "alternatives": [
                "won't let"
              ],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'will not let'. This is the future result of arriving late, so the Type 1 main clause uses will not + base verb."
            },
            " you into the hall until the next speaker finishes.\n\nJayden: Got it. Miss Lau, if you could choose any poem in the world, which one ",
            {
              "prompt": "(you / perform)",
              "answer": "would you perform",
              "distractors": [
                "are you perform",
                "would you performing",
                "will you performed"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'would you perform'. 'If you could choose any poem' is imaginary, so this Type 2 question uses would + subject + base verb."
            },
            "?\n\nMiss Lau: Ha! Probably something funny by Roald Dahl.\n\nMei: Just imagine if Jayden and I both won first place in our classes. Our class ",
            {
              "prompt": "(go)",
              "answer": "would go",
              "distractors": [
                "going",
                "will going",
                "would went"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'would go'. Winning first place is an imagined situation signalled by 'won', so the Type 2 result uses would + base verb."
            },
            " crazy!\n\nMiss Lau: Let's focus on practising first. If you're both ready, let's begin with Jayden!"
          ]
        },
        {
          "id": "conditionals-p-005",
          "title": "Exercise 5: 🥾 Hiking Squad (3 members)",
          "instructions": "Complete the following group chat with the correct forms of the verbs in brackets. The first one has been done as an example. (12 marks)",
          "segments": [
            "Tiffany: Guys, are we still going to Dragon's Back tomorrow? If we leave home after ten, we e.g. won't reach (not reach) the top before lunch.\n\nKa Ho: Let's meet at Shau Kei Wan MTR Station at 8:30, then. Bus 9 stops right at the start of the trail.\n\nPriya: OK! But my weather app says it'll be 34°C tomorrow. What ",
            {
              "prompt": "(we / do)",
              "answer": "will we do",
              "distractors": [
                "are we do",
                "will we doing",
                "would we did"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'will we do'. Priya asks about a real future possibility tomorrow, so this Type 1 question uses will + subject + base verb."
            },
            " if the Observatory issues the Very Hot Weather Warning?\n\nTiffany: We'll just bring extra water and walk slowly. If you don't drink enough water on a hot day, your body ",
            {
              "prompt": "(lose)",
              "answer": "loses",
              "distractors": [
                "lose",
                "losing",
                "will lost"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'loses'. Tiffany describes a general pattern (Type 0), and the singular subject 'your body' takes a present-simple verb ending in -s."
            },
            " water fast and you start to feel dizzy. That's basic science.\n\nKa Ho: True, but my backpack is tiny. If it ",
            {
              "prompt": "(be)",
              "answer": "were",
              "distractors": [
                "been",
                "being",
                "will being"
              ],
              "alternatives": [
                "was"
              ],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'were'. Ka Ho imagines his tiny backpack being bigger, so this Type 2 if-clause uses a past form; 'were' is preferred for unreal situations."
            },
            " bigger, I would bring three bottles.\n\nPriya: I'll carry one for you. Oh, and I need to bring my insect spray. Mosquitoes always ",
            {
              "prompt": "(bite)",
              "answer": "bite",
              "distractors": [
                "biting",
                "will biting",
                "would bit"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'bite'. 'Always' and 'every single hike' show a repeated event (Type 0), so the plural subject 'mosquitoes' takes the present simple without -s."
            },
            " me if I ",
            {
              "prompt": "(not wear)",
              "answer": "do not wear",
              "distractors": [
                "am not wear",
                "not wearing",
                "will not wearing"
              ],
              "alternatives": [
                "don't wear"
              ],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'do not wear'. This is a repeated situation on every hike (Type 0), so the if-clause uses the present simple negative: I do not + base verb."
            },
            " any. It happens on every single hike!\n\nTiffany: I'll bring some for everyone. Also, Ka Ho, please don't throw your leftover snacks into the bushes like last time. If people ",
            {
              "prompt": "(feed)",
              "answer": "feed",
              "distractors": [
                "feeding",
                "will feeding",
                "would fed"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'feed'. Tiffany states a general pattern of animal behaviour (Type 0), so the if-clause uses the present simple."
            },
            " wild boars, the animals learn to come close to humans. That's why feeding them is against the law now.\n\nKa Ho: OK, OK! Honestly, if I ",
            {
              "prompt": "(see)",
              "answer": "saw",
              "distractors": [
                "seeing",
                "will seeing",
                "would saw"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'saw'. 'I'd' means 'I would' here: Ka Ho imagines meeting a wild boar, so this Type 2 if-clause uses the past simple."
            },
            " a wild boar on the trail, I'd probably scream and run away! 😱\n\nPriya: Don't run! I read the advice from the AFCD. If you ",
            {
              "prompt": "(stay)",
              "answer": "stay",
              "distractors": [
                "staying",
                "will staying",
                "would stayed"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'stay'. Priya describes a real possibility tomorrow, so the Type 1 if-clause uses the present simple."
            },
            " calm and walk away slowly tomorrow, the boar ",
            {
              "prompt": "(not bother)",
              "answer": "will not bother",
              "distractors": [
                "not bothering",
                "will not bothering",
                "would not bothered"
              ],
              "alternatives": [
                "won't bother"
              ],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'will not bother'. Priya describes a possible future result tomorrow, so the Type 1 main clause uses will not + base verb."
            },
            " you.\n\nTiffany: Good to know. After the hike, let's go for a swim at Big Wave Bay! If we ",
            {
              "prompt": "(finish)",
              "answer": "finish",
              "distractors": [
                "finishing",
                "will finishing",
                "would finished"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'finish'. This Type 1 sentence describes a real possibility, so the if-clause uses the present simple before 'we'll have'."
            },
            " the trail by one o'clock, we'll have the whole afternoon at the beach.\n\nKa Ho: Great idea! To be honest, if Hong Kong ",
            {
              "prompt": "(not have)",
              "answer": "did not have",
              "distractors": [
                "was not have",
                "not having",
                "will not having"
              ],
              "alternatives": [
                "didn't have"
              ],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'did not have'. Hong Kong really has many hiking trails, so Ka Ho imagines the opposite: this Type 2 if-clause uses the past simple negative."
            },
            " so many beautiful hiking trails, I would spend every weekend playing video games at home.\n\nPriya: Haha, same here. Tiffany, if you could hike anywhere in the world, where ",
            {
              "prompt": "(you / go)",
              "answer": "would you go",
              "distractors": [
                "are you go",
                "would you going",
                "will you went"
              ],
              "alternatives": [],
              "displayAlternatives": [],
              "showPrompt": true,
              "explanation": "Use 'would you go'. 'If you could hike anywhere' is imaginary, so this Type 2 question uses would + subject + base verb."
            },
            "?\n\nTiffany: Mount Fuji, for sure! But first, Dragon's Back. And if anyone is late tomorrow, they're buying everyone bubble tea! 🧋"
          ]
        }
      ]
    }
  },
  "Second Term": {
    "relative-clauses": {
      label: "Relative Clauses",
      icon: "\u{1F517}",
      iconClass: "c-blue",
      desc: "who, which, whose, when, where",
      type: "builder",
      // 3-step sentence builder. 3 marks per question:
      //   Step 1 (pronoun): pick the correct relative pronoun.
      //   Step 2 (clause):  tap word-tiles in order to build the relative clause.
      //                     The repeated word/phrase is added as a distractor that must NOT be used.
      //   Step 3 (place):   tap the gap in sentence 1 where the clause belongs.
      // No repeats within an exercise; the app draws unique questions at random.
      instructions: "Combine the following sentences into one sentence by turning the second sentence into a relative clause.",
      pronouns: ["who", "which", "whose", "when", "where"],
      questions: [
        {"id":"relative-clauses-q-001","s1":"I like Ms Lo.","s2":"Her designs are casual but stylish.","pronoun":"whose","clause":["designs","are","casual","but","stylish"],"distractor":"Her","segs":["I","like Ms Lo."],"correctGap":1,"combined":"I like Ms Lo, whose designs are casual but stylish."},
        {"id":"relative-clauses-q-002","s1":"Yesterday, we visited a museum.","s2":"It has a collection of rare coins.","pronoun":"which","clause":["has","a","collection","of","rare","coins"],"distractor":"It","segs":["Yesterday, we","visited a museum."],"correctGap":1,"combined":"Yesterday, we visited a museum which has a collection of rare coins."},
        {"id":"relative-clauses-q-003","s1":"The boy is my cousin.","s2":"He won the science competition.","pronoun":"who","clause":["won","the","science","competition"],"distractor":"He","segs":["The boy","is my cousin."],"correctGap":0,"combined":"The boy who won the science competition is my cousin."},
        {"id":"relative-clauses-q-004","s1":"I know a girl.","s2":"Her father is a famous chef.","pronoun":"whose","clause":["father","is","a","famous","chef"],"distractor":"Her","segs":["I","know a girl."],"correctGap":1,"combined":"I know a girl whose father is a famous chef."},
        {"id":"relative-clauses-q-005","s1":"This is the park.","s2":"We first met there.","pronoun":"where","clause":["we","first","met"],"distractor":"there","segs":["This","is the park."],"correctGap":1,"combined":"This is the park where we first met."},
        {"id":"relative-clauses-q-006","s1":"The laptop is very expensive.","s2":"It was stolen from the office.","pronoun":"which","clause":["was","stolen","from","the","office"],"distractor":"It","segs":["The laptop","is very expensive."],"correctGap":0,"combined":"The laptop which was stolen from the office is very expensive."},
        {"id":"relative-clauses-q-007","s1":"My uncle lives in Bangkok.","s2":"He is a doctor.","pronoun":"who","clause":["is","a","doctor"],"distractor":"He","segs":["My uncle","lives in Bangkok."],"correctGap":0,"combined":"My uncle, who is a doctor, lives in Bangkok."},
        {"id":"relative-clauses-q-008","s1":"They stayed at a hotel.","s2":"The hotel was close to the beach.","pronoun":"which","clause":["was","close","to","the","beach"],"distractor":"The hotel","segs":["They","stayed at a hotel."],"correctGap":1,"combined":"They stayed at a hotel which was close to the beach."},
        {"id":"relative-clauses-q-009","s1":"The woman teaches us English.","s2":"Her daughter studies at my school.","pronoun":"whose","clause":["daughter","studies","at","my","school"],"distractor":"Her","segs":["The woman","teaches us English."],"correctGap":0,"combined":"The woman whose daughter studies at my school teaches us English."},
        {"id":"relative-clauses-q-010","s1":"Summer is the season.","s2":"Many people travel then.","pronoun":"when","clause":["many","people","travel"],"distractor":"then","segs":["Summer is the","season."],"correctGap":1,"combined":"Summer is the season when many people travel."},
        {"id":"relative-clauses-q-011","s1":"My dad took me to visit a village.","s2":"My grandfather grew up there.","pronoun":"where","clause":["my","grandfather","grew","up"],"distractor":"there","segs":["My dad","took me to visit a village."],"correctGap":1,"combined":"My dad took me to visit a village where my grandfather grew up."},
        {"id":"relative-clauses-q-012","s1":"The girl is the captain of our basketball team.","s2":"She scored the final point.","pronoun":"who","clause":["scored","the","final","point"],"distractor":"She","segs":["The girl","is the captain of our basketball team."],"correctGap":0,"combined":"The girl who scored the final point is the captain of our basketball team."},
        {"id":"relative-clauses-q-013","s1":"Last Friday, we joined a workshop.","s2":"It taught students how to make short videos.","pronoun":"which","clause":["taught","students","how","to","make","short","videos"],"distractor":"It","segs":["Last Friday, we","joined a workshop."],"correctGap":1,"combined":"Last Friday, we joined a workshop which taught students how to make short videos."},
        {"id":"relative-clauses-q-014","s1":"This is the café.","s2":"My friends and I often study there after school.","pronoun":"where","clause":["my","friends","and","I","often","study","after","school"],"distractor":"there","segs":["This","is the café."],"correctGap":1,"combined":"This is the café where my friends and I often study after school."},
        {"id":"relative-clauses-q-015","s1":"I borrowed a comic book from Leo.","s2":"Its cover was designed by a local artist.","pronoun":"whose","clause":["cover","was","designed","by","a","local","artist"],"distractor":"Its","segs":["I borrowed a comic book","from Leo."],"correctGap":0,"combined":"I borrowed a comic book whose cover was designed by a local artist from Leo."},
        {"id":"relative-clauses-q-016","s1":"The teacher gave a prize to the student.","s2":"The student's robot cleaned the classroom floor.","pronoun":"whose","clause":["robot","cleaned","the","classroom","floor"],"distractor":"The student's","segs":["The teacher gave a prize","to the student."],"correctGap":1,"combined":"The teacher gave a prize to the student whose robot cleaned the classroom floor."},
        {"id":"relative-clauses-q-017","s1":"April is the month.","s2":"Our school usually holds its music festival then.","pronoun":"when","clause":["our","school","usually","holds","its","music","festival"],"distractor":"then","segs":["April","is the month."],"correctGap":1,"combined":"April is the month when our school usually holds its music festival."},
        {"id":"relative-clauses-q-018","s1":"My sister follows a blogger.","s2":"Her travel photos are very creative.","pronoun":"whose","clause":["travel","photos","are","very","creative"],"distractor":"Her","segs":["My sister","follows a blogger."],"correctGap":1,"combined":"My sister follows a blogger whose travel photos are very creative."},
        {"id":"relative-clauses-q-019","s1":"The headphones are mine.","s2":"They were left in the computer room.","pronoun":"which","clause":["were","left","in","the","computer","room"],"distractor":"They","segs":["The headphones","are mine."],"correctGap":0,"combined":"The headphones which were left in the computer room are mine."},
        {"id":"relative-clauses-q-020","s1":"At the sports day, we met a photographer.","s2":"He works for a popular online magazine.","pronoun":"who","clause":["works","for","a","popular","online","magazine"],"distractor":"He","segs":["At the sports day, we","met a photographer."],"correctGap":1,"combined":"At the sports day, we met a photographer who works for a popular online magazine."},
        {"id":"relative-clauses-q-021","s1":"They chose a quiet library.","s2":"The library had comfortable reading corners.","pronoun":"which","clause":["had","comfortable","reading","corners"],"distractor":"The library","segs":["They","chose a quiet library."],"correctGap":1,"combined":"They chose a quiet library which had comfortable reading corners."},
        {"id":"relative-clauses-q-022","s1":"The coach introduced us to a new player.","s2":"The new player moved here from Canada.","pronoun":"who","clause":["moved","here","from","Canada"],"distractor":"The new player","segs":["The coach","introduced us to a new player."],"correctGap":1,"combined":"The coach introduced us to a new player who moved here from Canada."},
        {"id":"relative-clauses-q-023","s1":"Yesterday, I downloaded a puzzle game.","s2":"It helps players practise problem-solving.","pronoun":"which","clause":["helps","players","practise","problem-solving"],"distractor":"It","segs":["Yesterday, I","downloaded a puzzle game."],"correctGap":1,"combined":"Yesterday, I downloaded a puzzle game which helps players practise problem-solving."},
        {"id":"relative-clauses-q-024","s1":"The boy is in my coding club.","s2":"His app won first prize.","pronoun":"whose","clause":["app","won","first","prize"],"distractor":"His","segs":["The boy","is in my coding club."],"correctGap":0,"combined":"The boy whose app won first prize is in my coding club."},
        {"id":"relative-clauses-q-025","s1":"We watched a livestream on Saturday.","s2":"A famous gamer answered questions then.","pronoun":"when","clause":["a","famous","gamer","answered","questions"],"distractor":"then","segs":["We watched a livestream","on Saturday."],"correctGap":1,"combined":"We watched a livestream on Saturday, when a famous gamer answered questions."},
        {"id":"relative-clauses-q-026","s1":"This is the room.","s2":"Our team practises e-sports there.","pronoun":"where","clause":["our","team","practises","e-sports"],"distractor":"there","segs":["This","is the room."],"correctGap":1,"combined":"This is the room where our team practises e-sports."},
        {"id":"relative-clauses-q-027","s1":"Mia invited a friend to the tournament.","s2":"The friend had just moved to our school.","pronoun":"who","clause":["had","just","moved","to","our","school"],"distractor":"The friend","segs":["Mia invited a friend","to the tournament."],"correctGap":0,"combined":"Mia invited a friend who had just moved to our school to the tournament."},
        {"id":"relative-clauses-q-028","s1":"The tablet belongs to my brother.","s2":"It was repaired last week.","pronoun":"which","clause":["was","repaired","last","week"],"distractor":"It","segs":["The tablet","belongs to my brother."],"correctGap":0,"combined":"The tablet which was repaired last week belongs to my brother."},
        {"id":"relative-clauses-q-029","s1":"On social media, I follow an artist.","s2":"Her drawings are used in many mobile games.","pronoun":"whose","clause":["drawings","are","used","in","many","mobile","games"],"distractor":"Her","segs":["On social media, I","follow an artist."],"correctGap":1,"combined":"On social media, I follow an artist whose drawings are used in many mobile games."},
        {"id":"relative-clauses-q-030","s1":"The café has free Wi-Fi.","s2":"Many students meet there after lessons.","pronoun":"where","clause":["many","students","meet","after","lessons"],"distractor":"there","segs":["The café","has free Wi-Fi."],"correctGap":0,"combined":"The café where many students meet after lessons has free Wi-Fi."},
        {"id":"relative-clauses-q-031","s1":"The girl helped me fix my controller.","s2":"She sits next to me in maths class.","pronoun":"who","clause":["sits","next","to","me","in","maths","class"],"distractor":"She","segs":["The girl","helped me fix my controller."],"correctGap":0,"combined":"The girl who sits next to me in maths class helped me fix my controller."},
        {"id":"relative-clauses-q-032","s1":"December is the time of year.","s2":"Many gaming companies release new updates then.","pronoun":"when","clause":["many","gaming","companies","release","new","updates"],"distractor":"then","segs":["December is","the time of year."],"correctGap":1,"combined":"December is the time of year when many gaming companies release new updates."},
        {"id":"relative-clauses-q-033","s1":"Our teacher showed us a website.","s2":"It explains how to stay safe online.","pronoun":"which","clause":["explains","how","to","stay","safe","online"],"distractor":"It","segs":["Our teacher","showed us a website."],"correctGap":1,"combined":"Our teacher showed us a website which explains how to stay safe online."},
        {"id":"relative-clauses-q-034","s1":"After the race, the coach praised a runner.","s2":"The runner had trained every morning.","pronoun":"who","clause":["had","trained","every","morning"],"distractor":"The runner","segs":["After the race, the coach","praised a runner."],"correctGap":1,"combined":"After the race, the coach praised a runner who had trained every morning."},
        {"id":"relative-clauses-q-035","s1":"Last month, we visited a stadium.","s2":"It can hold fifty thousand fans.","pronoun":"which","clause":["can","hold","fifty","thousand","fans"],"distractor":"It","segs":["Last month, we","visited a stadium."],"correctGap":1,"combined":"Last month, we visited a stadium which can hold fifty thousand fans."},
        {"id":"relative-clauses-q-036","s1":"This is the gym.","s2":"Our volleyball team practises there.","pronoun":"where","clause":["our","volleyball","team","practises"],"distractor":"there","segs":["This","is the gym."],"correctGap":1,"combined":"This is the gym where our volleyball team practises."},
        {"id":"relative-clauses-q-037","s1":"At the competition, I met a swimmer.","s2":"Her brother is an Olympic athlete.","pronoun":"whose","clause":["brother","is","an","Olympic","athlete"],"distractor":"Her","segs":["At the competition, I","met a swimmer."],"correctGap":1,"combined":"At the competition, I met a swimmer whose brother is an Olympic athlete."},
        {"id":"relative-clauses-q-038","s1":"The bicycle is too small for me now.","s2":"It was a birthday present from my parents.","pronoun":"which","clause":["was","a","birthday","present","from","my","parents"],"distractor":"It","segs":["The bicycle","is too small for me now."],"correctGap":0,"combined":"The bicycle which was a birthday present from my parents is too small for me now."},
        {"id":"relative-clauses-q-039","s1":"Saturday is the day.","s2":"Our school usually has football practice then.","pronoun":"when","clause":["our","school","usually","has","football","practice"],"distractor":"then","segs":["Saturday","is the day."],"correctGap":1,"combined":"Saturday is the day when our school usually has football practice."},
        {"id":"relative-clauses-q-040","s1":"The student helped me stretch properly.","s2":"He is also in my science class.","pronoun":"who","clause":["is","also","in","my","science","class"],"distractor":"He","segs":["The student","helped me stretch properly."],"correctGap":0,"combined":"The student who is also in my science class helped me stretch properly."},
        {"id":"relative-clauses-q-041","s1":"They bought sports shoes from a shop.","s2":"The shop offers discounts to students.","pronoun":"which","clause":["offers","discounts","to","students"],"distractor":"The shop","segs":["They bought sports shoes","from a shop."],"correctGap":1,"combined":"They bought sports shoes from a shop which offers discounts to students."},
        {"id":"relative-clauses-q-042","s1":"My cousin joined a fitness club.","s2":"Its trainers are very friendly.","pronoun":"whose","clause":["trainers","are","very","friendly"],"distractor":"Its","segs":["My cousin","joined a fitness club."],"correctGap":1,"combined":"My cousin joined a fitness club whose trainers are very friendly.","pronounOptions":["who","which","whose","when"]},
        {"id":"relative-clauses-q-043","s1":"The field was closed for repairs.","s2":"We played our first match there.","pronoun":"where","clause":["we","played","our","first","match"],"distractor":"there","segs":["The field","was closed for repairs."],"correctGap":0,"combined":"The field where we played our first match was closed for repairs."},
        {"id":"relative-clauses-q-044","s1":"The girl won a gold medal.","s2":"Her team practised in the rain for weeks.","pronoun":"whose","clause":["team","practised","in","the","rain","for","weeks"],"distractor":"Her","segs":["The girl","won a gold medal."],"correctGap":0,"combined":"The girl whose team practised in the rain for weeks won a gold medal."},
        {"id":"relative-clauses-q-045","s1":"Last night, I watched a school band.","s2":"It played three original songs.","pronoun":"which","clause":["played","three","original","songs"],"distractor":"It","segs":["Last night, I","watched a school band."],"correctGap":1,"combined":"Last night, I watched a school band which played three original songs.","pronounOptions":["which","whose","when","where"]},
        {"id":"relative-clauses-q-046","s1":"The singer is in my art class.","s2":"Her voice won the audience's attention.","pronoun":"whose","clause":["voice","won","the","audience's","attention"],"distractor":"Her","segs":["The singer","is in my art class."],"correctGap":0,"combined":"The singer whose voice won the audience's attention is in my art class."},
        {"id":"relative-clauses-q-047","s1":"This is the hall.","s2":"We had our drama rehearsal there.","pronoun":"where","clause":["we","had","our","drama","rehearsal"],"distractor":"there","segs":["This","is the hall."],"correctGap":1,"combined":"This is the hall where we had our drama rehearsal."},
        {"id":"relative-clauses-q-048","s1":"The student forgot his guitar at school.","s2":"He performed first in the concert.","pronoun":"who","clause":["performed","first","in","the","concert"],"distractor":"He","segs":["The student","forgot his guitar at school."],"correctGap":0,"combined":"The student who performed first in the concert forgot his guitar at school."},
        {"id":"relative-clauses-q-049","s1":"June is the month.","s2":"Our class usually prepares for the talent show then.","pronoun":"when","clause":["our","class","usually","prepares","for","the","talent","show"],"distractor":"then","segs":["June","is the month."],"correctGap":1,"combined":"June is the month when our class usually prepares for the talent show."},
        {"id":"relative-clauses-q-050","s1":"My brother bought a keyboard.","s2":"It connects easily to a laptop.","pronoun":"which","clause":["connects","easily","to","a","laptop"],"distractor":"It","segs":["My brother","bought a keyboard."],"correctGap":1,"combined":"My brother bought a keyboard which connects easily to a laptop."},
        {"id":"relative-clauses-q-051","s1":"We met a dancer after the show.","s2":"Her costume was made from recycled materials.","pronoun":"whose","clause":["costume","was","made","from","recycled","materials"],"distractor":"Her","segs":["We met a dancer","after the show."],"correctGap":0,"combined":"After the show, we met a dancer whose costume was made from recycled materials."},
        {"id":"relative-clauses-q-052","s1":"The teacher introduced us to a composer.","s2":"The composer writes music for films.","pronoun":"who","clause":["writes","music","for","films"],"distractor":"The composer","segs":["The teacher","introduced us to a composer."],"correctGap":1,"combined":"The teacher introduced us to a composer who writes music for films."},
        {"id":"relative-clauses-q-053","s1":"They practised in a small studio.","s2":"The studio was near the bus stop.","pronoun":"which","clause":["was","near","the","bus","stop"],"distractor":"The studio","segs":["They","practised in a small studio."],"correctGap":1,"combined":"They practised in a small studio which was near the bus stop."},
        {"id":"relative-clauses-q-054","s1":"The microphone stopped working during the song.","s2":"It had been borrowed from the music room.","pronoun":"which","clause":["had","been","borrowed","from","the","music","room"],"distractor":"It","segs":["The microphone","stopped working during the song."],"correctGap":0,"combined":"The microphone which had been borrowed from the music room stopped working during the song."},
        {"id":"relative-clauses-q-055","s1":"I thanked the classmate.","s2":"The classmate's playlist helped us choose the final song.","pronoun":"whose","clause":["playlist","helped","us","choose","the","final","song"],"distractor":"The classmate's","segs":["I","thanked the classmate."],"correctGap":1,"combined":"I thanked the classmate whose playlist helped us choose the final song."}
      ]
    },
    "passive-voice": {
      label: "Passive Voice",
      icon: "\u{1F504}",
      iconClass: "c-amber",
      desc: "be + past participle",
      type: "passage",
      blankType: "select",
      instructions: "Select the correct option to complete the passage.",
      // blankType "select": each blank is a dropdown with 4 options (1 correct + 3 distractors).
      // A blank object: { prompt: "(verb)", answer: "...", distractors: [...], explanation: "..." }
      // The system randomly assigns one exercise each time this topic is played.
      exercises: [
        {
          id: "passive-voice-p-001",
          title: "Green Day Event",
          segments: [
            "Last month, our school held a Green Day event. Normally, the classrooms ",
            { prompt: "(clean)", answer: "are cleaned", distractors: ["cleaned", "are clean", "clean"], explanation:"Use 'are cleaned'. 'The classrooms' is plural, and 'every morning' shows a routine, so use 'are' + past participle." },
            " every morning by the cleaning staff, but on that day, students ",
            { prompt: "(decorate)", answer: "decorated", distractors: ["was decorated", "decorate", "is decorate"], explanation:"Use 'decorated'. The students did the action during the event, so use the past simple active verb." },
            " them by themselves. A lot of posters ",
            { prompt: "(make)", answer: "were made", distractors: ["made", "were make", "make"], explanation:"Use 'were made'. 'A lot of posters' is plural and the posters received the action before the event, so use 'were' + past participle." },
            " by the art club before the event started. Our teacher told us that plastic bottles should ",
            { prompt: "(not use)", answer: "not be used", distractors: ["not used", "not be use", "not use"], explanation:"Use 'not be used'. After 'should', use 'not be' + past participle for a negative passive sentence." },
            " at school. Also, more trees ",
            { prompt: "(plant)", answer: "will be planted", distractors: ["planted", "will be plant", "will plant"], explanation:"Use 'will be planted'. The trees will receive the action in the future, so use 'will be' + past participle." },
            " in the future if we want a cleaner environment.\n\nDuring the event, some students picked up rubbish while others ",
            { prompt: "(plant)", answer: "planted", distractors: ["were planted", "plant", "is plant"], explanation:"Use 'planted'. The students did the action during the event, so use the past simple active verb." },
            " flowers in the garden. Snacks ",
            { prompt: "(provide)", answer: "were provided", distractors: ["provided", "were provide", "provide"], explanation:"Use 'were provided'. 'Snacks' is plural and the snacks received the action in the past, so use 'were' + past participle." },
            " by the canteen because the event lasted all day, but soft drinks ",
            { prompt: "(not allow)", answer: "were not allowed", distractors: ["not allowed", "were not allow", "did not allow"], explanation:"Use 'were not allowed'. 'Soft drinks' is plural and they were not allowed in the past, so use 'were not' + past participle." },
            " because the school wanted everyone to be healthy. At noon, a short speech ",
            { prompt: "(give)", answer: "was given", distractors: ["given","were given","gave"], explanation:"Use 'was given'. 'A short speech' is singular and it was given in the past, so use 'was' + past participle." },
            " by the principal, and all students ",
            { prompt: "(listen)", answer: "listened", distractors: ["was listened", "listen", "is listen"], explanation:"Use 'listened'. The students did the listening in the past, so use the past simple active verb." },
            " carefully.\n\nAfter the event, the playground was very clean. The rubbish ",
            { prompt: "(put)", answer: "was put", distractors: ["being put", "were put", "put"], explanation:"Use 'was put'. 'Rubbish' is uncountable, so it takes singular 'was'; the past participle of 'put' is also 'put'." },
            " into large bags, and the bags ",
            { prompt: "(send)", answer: "were sent", distractors: ["sent", "were send", "send"], explanation:"Use 'were sent'. 'The bags' is plural and they received the action in the past, so use 'were' + past participle." },
            " to the recycling center later that afternoon. Our class teacher was proud because we ",
            { prompt: "(put)", answer: "put", distractors: ["were put", "puts", "is put"], explanation:"Use 'put'. 'We' did the action in the past, and the past form of 'put' is 'put'." },
            " a lot of effort into the activity. She says that another Green Day ",
            { prompt: "(hold)", answer: "will be held", distractors: ["held", "will be hold", "will hold"], explanation:"Use 'will be held'. Another Green Day will receive the action next year, so use 'will be' + past participle." },
            " next year, and even more parents ",
            { prompt: "(invite)", answer: "will be invited", distractors: ["invited", "will be invite", "will invite"], explanation:"Use 'will be invited'. More parents will receive the action in the future, so use 'will be' + past participle." },
            " to join."
          ]
        },
        {
          id: "passive-voice-p-002",
          title: "Class Video Channel",
          segments: [
            "Every Friday, short videos ",
            { prompt: "(upload)", answer: "are uploaded", distractors: ["uploaded", "are upload", "upload"], explanation:"Use 'are uploaded'. 'Short videos' is plural, and 'every Friday' shows a routine, so use 'are' + past participle." },
            " to our class channel. Two weeks ago, Mina suggested a mini-documentary about interesting places in our town. The main idea ",
            { prompt: "(discuss)", answer: "was discussed", distractors: ["discussed","was discuss","were discussed"], explanation:"Use 'was discussed'. 'The main idea' is singular and it received the action in the past, so use 'was' + past participle." },
            " during lunch, and everyone ",
            { prompt: "(give)", answer: "gave", distractors: ["was given", "give", "is give"], explanation:"Use 'gave'. Everyone did the action during lunch, so use the past simple active verb." },
            " one suggestion. We agreed that private messages should ",
            { prompt: "(not show)", answer: "not be shown", distractors: ["not shown", "not be show", "not show"], explanation:"Use 'not be shown'. After 'should', use 'not be' + past participle for a negative passive sentence." },
            " in the video. Also, students\u2019 faces ",
            { prompt: "(blur)", answer: "will be blurred", distractors: ["blurred", "will be blur", "will blur"], explanation:"Use 'will be blurred'. Students' faces will receive the action in the future, so use 'will be' + past participle." },
            " in the future if they ask for privacy.\n\nOn Saturday morning, our group met near the old library. Some clips ",
            { prompt: "(film)", answer: "were filmed", distractors: ["filmed", "were film", "film"], explanation:"Use 'were filmed'. 'Some clips' is plural and the clips received the action in the past, so use 'were' + past participle." },
            " by the river, while Leo ",
            { prompt: "(record)", answer: "recorded", distractors: ["was recorded", "record", "is record"], explanation:"Use 'recorded'. Leo did the action on Saturday morning, so use the past simple active verb." },
            " background sounds on his phone. The drone ",
            { prompt: "(not use)", answer: "was not used", distractors: ["not used","was not use","were not used"], explanation:"Use 'was not used'. 'The drone' is singular and it was not used in the past, so use 'was not' + past participle." },
            " because the park was too crowded. Later, all the phones ",
            { prompt: "(charge)", answer: "were charged", distractors: ["charged", "were charge", "charge"], explanation:"Use 'were charged'. 'All the phones' is plural and they received the action in the past, so use 'were' + past participle." },
            " at a caf\u00e9, and Sara ",
            { prompt: "(edit)", answer: "edited", distractors: ["was edited", "edit", "is edit"], explanation:"Use 'edited'. Sara did the action in the past, so use the past simple active verb." },
            " the first part of the video there.\n\nBefore the final version went online, the captions ",
            { prompt: "(add)", answer: "were added", distractors: ["added", "were add", "add"], explanation:"Use 'were added'. 'The captions' is plural and they received the action before the video went online, so use 'were' + past participle." },
            " by Tom, and all the facts ",
            { prompt: "(check)", answer: "were checked", distractors: ["checked", "were check", "check"], explanation:"Use 'were checked'. 'All the facts' is plural and they received the action in the past, so use 'were' + past participle." },
            " carefully. By Monday morning, the video ",
            { prompt: "(watch)", answer: "was watched", distractors: ["watched","was watch","were watched"], explanation:"Use 'was watched'. 'The video' is singular and it received the action in the past, so use 'was' + past participle." },
            " by hundreds of students. Our teacher says that another episode ",
            { prompt: "(produce)", answer: "will be produced", distractors: ["produced", "will be produce", "will produce"], explanation:"Use 'will be produced'. Another episode will receive the action next month, so use 'will be' + past participle." },
            " next month, and a behind-the-scenes clip ",
            { prompt: "(share)", answer: "will be shared", distractors: ["shared", "will be share", "will share"], explanation:"Use 'will be shared'. The clip will receive the action in the future, so use 'will be' + past participle." },
            " on the school website."
          ]
        },
        {
          id: "passive-voice-p-003",
          title: "Green Week Book Stall",
          segments: [
            "Last month, our Form 2 class took part in Green Week at our secondary school in Kowloon. During our first meeting, our class monitor ",
            { prompt: "(collect)", answer: "collected", distractors: ["was collected", "collect", "is collect"], explanation:"Use 'collected'. The class monitor did the action at the meeting, so use the past simple active verb." },
            " ideas from everyone. After a short discussion, a second-hand book stall ",
            { prompt: "(choose)", answer: "was chosen", distractors: ["chosen","was choose","were chosen"], explanation:"Use 'was chosen'. 'A second-hand book stall' is singular and it received the action in the past, so use 'was' + past participle." },
            " as our class project. Every morning that week, unwanted books ",
            { prompt: "(bring)", answer: "were brought", distractors: ["brought", "were bring", "bring"], explanation:"Use 'were brought'. 'Unwanted books' is plural and they received the action in the past, so use 'were' + past participle." },
            " to the classroom by students from different forms. Our class teacher reminded us that damaged books should ",
            { prompt: "(not sell)", answer: "not be sold", distractors: ["not sold", "not be sell", "not sell"], explanation:"Use 'not be sold'. After 'should', use 'not be' + past participle for a negative passive sentence." },
            ", so we checked each book carefully.\n\nOn Wednesday afternoon, three prefects ",
            { prompt: "(help)", answer: "helped", distractors: ["were helped", "help", "is help"], explanation:"Use 'helped'. The three prefects did the action on Wednesday afternoon, so use the past simple active verb." },
            " us move the books to the covered playground. The tables ",
            { prompt: "(set up)", answer: "were set up", distractors: ["set up", "were set", "set"], explanation:"Use 'were set up'. 'The tables' is plural and they received the action in the past, so use 'were' + 'set up'." },
            " near the tuck shop, and colourful signs ",
            { prompt: "(put)", answer: "were put", distractors: ["put", "was put", "being put"], explanation:"Use 'were put'. 'Colourful signs' is plural and they received the action in the past; the past participle of 'put' is also 'put'." },
            " on the walls. Some Primary 6 visitors from a nearby school came for a campus tour, so free bookmarks ",
            { prompt: "(give)", answer: "were given", distractors: ["given", "were give", "gave"], explanation:"Use 'were given'. 'Free bookmarks' is plural and they received the action in the past, so use 'were' + past participle." },
            " to them. However, the loudspeaker ",
            { prompt: "(not use)", answer: "was not used", distractors: ["not used","was not use","were not used"], explanation:"Use 'was not used'. 'The loudspeaker' is singular and it was not used in the past, so use 'was not' + past participle." },
            " because an oral exam was taking place in the next block.\n\nBy lunchtime, many storybooks and comics ",
            { prompt: "(buy)", answer: "were bought", distractors: ["bought", "were buy", "buy"], explanation:"Use 'were bought'. 'Many storybooks and comics' is plural and they received the action in the past, so use 'were' + past participle." },
            " by junior students. Our group ",
            { prompt: "(raise)", answer: "raised", distractors: ["was raised", "raise", "is raise"], explanation:"Use 'raised'. Our group did the action before the bell rang, so use the past simple active verb." },
            " over eight hundred dollars before the bell rang. The remaining books ",
            { prompt: "(pack)", answer: "were packed", distractors: ["packed", "were pack", "pack"], explanation:"Use 'were packed'. 'The remaining books' is plural and they received the action in the past, so use 'were' + past participle." },
            " into boxes after school, and the money ",
            { prompt: "(count)", answer: "was counted", distractors: ["counted","was count","were counted"], explanation:"Use 'was counted'. 'The money' is singular and it received the action in the past, so use 'was' + past participle." },
            " twice by the class treasurer. This coming Friday, the donation ",
            { prompt: "(send)", answer: "will be sent", distractors: ["sent", "will be send", "will send"], explanation:"Use 'will be sent'. The donation will receive the action this coming Friday, so use 'will be' + past participle." },
            " to a local children\u2019s charity. Our teacher says that a thank-you notice ",
            { prompt: "(post)", answer: "will be posted", distractors: ["posted", "will be post", "will post"], explanation:"Use 'will be posted'. The thank-you notice will receive the action in the future, so use 'will be' + past participle." },
            " on the school noticeboard after the charity receives the money."
          ]
        },
        {
          id: "passive-voice-p-004",
          title: "Sports Day Cheering Corner",
          segments: [
            "At our school, Sports Day ",
            { prompt: "(hold)", answer: "is held", distractors: ["held","is hold","are held"], explanation:"Use 'is held'. 'Sports Day' is singular, and 'every year' shows a routine, so use 'is' + past participle." },
            " every year at the public sports ground in Wan Chai. This year, our Secondary 3 class decided to design a cheering area for our House. First, the House captain ",
            { prompt: "(explain)", answer: "explained", distractors: ["was explained", "explain", "is explain"], explanation:"Use 'explained'. The House captain did the action during assembly, so use the past simple active verb." },
            " the plan during assembly. Then several designs ",
            { prompt: "(draw)", answer: "were drawn", distractors: ["drawn", "were draw", "drew"], explanation:"Use 'were drawn'. 'Several designs' is plural and they received the action in the past, so use 'were' + past participle." },
            " by our classmates after school. Our teacher told us that rude slogans must ",
            { prompt: "(not write)", answer: "not be written", distractors: ["not written", "not be write", "not write"], explanation:"Use 'not be written'. After 'must', use 'not be' + past participle for a negative passive sentence." },
            " on any banners.\n\nOn the day before Sports Day, the final banner ",
            { prompt: "(paint)", answer: "was painted", distractors: ["painted","was paint","were painted"], explanation:"Use 'was painted'. 'The final banner' is singular and it received the action in the past, so use 'was' + past participle." },
            " in the art room. Jason and Mei Ling ",
            { prompt: "(carry)", answer: "carried", distractors: ["were carried", "carry", "is carry"], explanation:"Use 'carried'. Jason and Mei Ling did the action in the past, so use the past simple active verb." },
            " boxes of water bottles to the school hall, while the name stickers ",
            { prompt: "(prepare)", answer: "were prepared", distractors: ["prepared", "were prepare", "prepare"], explanation:"Use 'were prepared'. 'The name stickers' is plural and they received the action in the past, so use 'were' + past participle." },
            " by two prefects. The medals ",
            { prompt: "(not display)", answer: "were not displayed", distractors: ["not displayed", "were not display", "did not display"], explanation:"Use 'were not displayed'. 'The medals' is plural and they were not displayed in the past, so use 'were not' + past participle." },
            " on that day because the teachers wanted to keep them safe. Later, a short notice ",
            { prompt: "(send)", answer: "was sent", distractors: ["sent","was send","were sent"], explanation:"Use 'was sent'. 'A short notice' is singular and it received the action in the past, so use 'was' + past participle." },
            " to all students through the school app.\n\nWhen we arrived at the sports ground the next morning, the seats for each House ",
            { prompt: "(mark)", answer: "were marked", distractors: ["marked", "were mark", "mark"], explanation:"Use 'were marked'. 'The seats' is plural and they received the action in the past, so use 'were' + past participle." },
            " clearly. Our class ",
            { prompt: "(cheer)", answer: "cheered", distractors: ["was cheered", "cheer", "is cheer"], explanation:"Use 'cheered'. Our class did the action during the relay races, so use the past simple active verb." },
            " loudly during the relay races, and many photos ",
            { prompt: "(take)", answer: "were taken", distractors: ["taken", "were take", "took"], explanation:"Use 'were taken'. 'Many photos' is plural and they received the action in the past, so use 'were' + past participle." },
            " by the school photographer. After the prize presentation, the used paper cups ",
            { prompt: "(collect)", answer: "were collected", distractors: ["collected", "were collect", "collect"], explanation:"Use 'were collected'. 'The used paper cups' is plural and they received the action in the past, so use 'were' + past participle." },
            " for recycling. This coming week, the best photos ",
            { prompt: "(show)", answer: "will be shown", distractors: ["shown", "will be show", "will show"], explanation:"Use 'will be shown'. The best photos will receive the action this coming week, so use 'will be' + past participle." },
            " on the school website, and a report about Sports Day ",
            { prompt: "(write)", answer: "will be written", distractors: ["written", "will be write", "will write"], explanation:"Use 'will be written'. A report will receive the action in the future, so use 'will be' + past participle." },
            " by the English Club."
          ]
        },
        {
          id: "passive-voice-p-005",
          title: "English Week Board Game Corner",
          segments: [
            "English Week ",
            { prompt: "(organise)", answer: "is organised", distractors: ["organised", "is organise", "organises"], explanation:"Use 'is organised'. 'English Week' is singular, and 'every March' shows a routine, so use 'is' + past participle." },
            " every March at our secondary school in Sha Tin. This year, our Form 1 class wanted to run a board-game corner outside the library. During the planning meeting, Miss Chan ",
            { prompt: "(show)", answer: "showed", distractors: ["was shown", "show", "is show"], explanation:"Use 'showed'. Miss Chan did the action at the meeting, so use the past simple active verb." },
            " us several word games, and the rules ",
            { prompt: "(explain)", answer: "were explained", distractors: ["explained", "were explain", "explain"], explanation:"Use 'were explained'. 'The rules' is plural and they received the action in the past, so use 'were' + past participle." },
            " clearly on the screen. We decided that mobile phones should ",
            { prompt: "(not allow)", answer: "not be allowed", distractors: ["not allowed", "not be allow", "not allow"], explanation:"Use 'not be allowed'. After 'should', use 'not be' + past participle for a negative passive sentence." },
            " during the games because players needed to talk to one another in English.\n\nAfter school on Tuesday, our group ",
            { prompt: "(make)", answer: "made", distractors: ["was made", "make", "is make"], explanation:"Use 'made'. Our group did the action after school, so use the past simple active verb." },
            " small prize cards in the classroom. The game tables ",
            { prompt: "(move)", answer: "were moved", distractors: ["moved", "were move", "move"], explanation:"Use 'were moved'. 'The game tables' is plural and they received the action in the past, so use 'were' + past participle." },
            " to the corridor by two janitors, and colourful instruction sheets ",
            { prompt: "(put up)", answer: "were put up", distractors: ["put up", "were put", "put"], explanation:"Use 'were put up'. 'Colourful instruction sheets' is plural and they received the action in the past, so use 'were' + 'put up'." },
            " on the noticeboards. A few difficult words ",
            { prompt: "(not include)", answer: "were not included", distractors: ["not included", "were not include", "did not include"], explanation:"Use 'were not included'. 'A few difficult words' is plural and they were not included in the past, so use 'were not' + past participle." },
            " in the first round because some junior-form students might not know them. Before we left, the prize stickers ",
            { prompt: "(put)", answer: "were put", distractors: ["put", "was put", "being put"], explanation:"Use 'were put'. 'The prize stickers' is plural and they received the action in the past; the past participle of 'put' is also 'put'." },
            " into separate envelopes.\n\nAt lunchtime the next day, many students ",
            { prompt: "(join)", answer: "joined", distractors: ["were joined", "join", "is join"], explanation:"Use 'joined'. Many students did the action at lunchtime, so use the past simple active verb." },
            " the games happily. Each winning team ",
            { prompt: "(give)", answer: "was given", distractors: ["given", "was give", "gave"], explanation:"Use 'was given'. 'Each winning team' is singular and received a stamp in the past, so use 'was' + past participle." },
            " a stamp on its score card. The best players\u2019 names ",
            { prompt: "(write)", answer: "were written", distractors: ["written", "were write", "wrote"], explanation:"Use 'were written'. 'The best players’ names' is plural and they received the action in the past, so use 'were' + past participle." },
            " on the English Corner board after the final round. During the week, over two hundred students ",
            { prompt: "(visit)", answer: "visited", distractors: ["were visited", "visit", "is visit"], explanation:"Use 'visited'. Over two hundred students did the action during the week, so use the past simple active verb." },
            " the board-game corner. This coming term, a bigger English activity ",
            { prompt: "(plan)", answer: "will be planned", distractors: ["planned", "will be plan", "will plan"], explanation:"Use 'will be planned'. A bigger English activity will receive the action this coming term, so use 'will be' + past participle." },
            " by the English Club, and more student helpers ",
            { prompt: "(invite)", answer: "will be invited", distractors: ["invited", "will be invite", "will invite"], explanation:"Use 'will be invited'. More student helpers will receive the action in the future, so use 'will be' + past participle." },
            " to take part."
          ]
        }
      ]
    },
        "articles": {
      label: "Nouns With and Without Articles",
      icon: "\u{1F4D6}",
      iconClass: "c-purple",
      desc: "a, an, the, or zero article",
      type: "passage",
      instructions: "Complete the passage with the correct articles. Select \u2018X\u2019 if no article is needed.",
      // Each exercise: title (internal), and `segments` array.
      // A segment is either a plain text string, or a blank object { answer: "..." }.
      // The system randomly assigns one exercise each time this topic is played.
      exercises: [
        {
          id: "articles-p-001",
          title: "A Day at the Beach",
          segments: [
            "Last Saturday, my family and I went to ",
            { answer: "the" },
            " only beach near our home. It was ",
            { answer: "a" },
            " sunny day, so many people were swimming in ",
            { answer: "the" },
            " sea. My sister wanted to build ",
            { answer: "a" },
            " sandcastle, while I looked for shells on ",
            { answer: "the" },
            " sand.\n\nAfter that, we had ",
            { answer: "X" },
            " lunch at ",
            { answer: "a" },
            " small restaurant near the beach. My father ordered ",
            { answer: "a" },
            " plate of fish and chips, and my mother had ",
            { answer: "a" },
            " bowl of salad. I chose ",
            { answer: "a" },
            " glass of orange juice and ",
            { answer: "a" },
            " hamburger. The waiter at the restaurant was very friendly, and he gave us ",
            { answer: "a" },
            " useful map of the area.\n\nIn the afternoon, we went for a walk in ",
            { answer: "the" },
            " only park beside the beach. We saw children flying kites and feeding ",
            { answer: "X" },
            " hungry birds. Before going home, we took ",
            { answer: "X" },
            " beautiful photos of the view. It was ",
            { answer: "an" },
            " enjoyable day for everyone."
          ]
        },
        {
          id: "articles-p-002",
          title: "A School Trip to Europe",
          segments: [
            "Last winter, my cousins and I went on ",
            { answer: "a" },
            " school trip to ",
            { answer: "the" },
            " Netherlands. Before we left, our teacher gave us ",
            { answer: "a" },
            " useful booklet about the places we would visit. On the first day, we stayed at ",
            { answer: "the" },
            " only Hilton Hotel near the city centre. After lunch, we visited ",
            { answer: "the" },
            " Rijksmuseum, where we saw ",
            { answer: "an" },
            " amazing painting by Rembrandt.\n\nThe next morning, our guide told us that ",
            { answer: "X" },
            " Europe has many famous rivers, and he showed us pictures of ",
            { answer: "the" },
            " Rhine. Later, we travelled south and learned about ",
            { answer: "the" },
            " Alps and ",
            { answer: "X" },
            " Mont Blanc. During the trip, we visited ",
            { answer: "a" },
            " university called Erasmus University Rotterdam. Some students thought Mont Blanc was in ",
            { answer: "the" },
            " United States, but of course it is not.\n\nOn the last day, we wrote ",
            { answer: "a" },
            " short report in our notebooks before leaving ",
            { answer: "the" },
            " hotel. At the airport, I bought ",
            { answer: "an" },
            " umbrella and ",
            { answer: "a" },
            " box of chocolates for my family."
          ]
        },
        {
          id: "articles-p-003",
          title: "A Class Picnic to Sai Kung",
          segments: [
            "Last Friday, our Form 2 class went on ",
            { answer: "a" },
            " school picnic to Sai Kung Country Park. A school bus was waiting for us at the main gate, and we took ",
            { answer: "the" },
            " bus from there. Before we left, our class teacher reminded us to bring ",
            { answer: "X" },
            " water, snacks, and our Octopus cards. Ken forgot to bring ",
            { answer: "an" },
            " umbrella, but luckily the weather stayed fine.\n\nThree teachers came with us. When we arrived, ",
            { answer: "the" },
            " teachers counted the students carefully. Then we walked along ",
            { answer: "a" },
            " short path near the sea. It was ",
            { answer: "an" },
            " easy walk, so everyone could learn about ",
            { answer: "X" },
            " nature and take photos. At about noon, we had ",
            { answer: "X" },
            " lunch under some trees. Some students played ",
            { answer: "X" },
            " badminton, while others sat on ",
            { answer: "the" },
            " grass in the picnic area and chatted.\n\nAfter lunch, we joined ",
            { answer: "an" },
            " interesting nature quiz. Our group found ",
            { answer: "the" },
            " answer to the last question at the top of a signboard. Before going home, Miss Chan gave each student ",
            { answer: "a" },
            " small stamp on the picnic worksheet. We returned to school by ",
            { answer: "X" },
            " bus and arrived before four. It was ",
            { answer: "a" },
            " wonderful day for our class."
          ]
        },
        {
          id: "articles-p-004",
          title: "A History Club Museum Visit",
          segments: [
            "On Tuesday, our History Club visited ",
            { answer: "the" },
            " Hong Kong Museum of History after school. We first gathered outside ",
            { answer: "the" },
            " General Office because Ms Wong had to check our names. She gave each group ",
            { answer: "a" },
            " useful guidebook and told us not to run in the station. Then we walked to Prince Edward Station and travelled by ",
            { answer: "X" },
            " MTR.\n\nDuring the journey, I stood near ",
            { answer: "the" },
            " train door closest to me and held the handrail. My friend Jason was reading ",
            { answer: "an" },
            " article about old Hong Kong shops on his phone. When we changed trains at Tsim Sha Tsui, ",
            { answer: "the" },
            " platform was crowded, but everyone stayed calm. We arrived at the museum at four o\u2019clock and entered ",
            { answer: "the" },
            " main exhibition hall on the first floor.\n\nInside, we saw ",
            { answer: "an" },
            " old tram, some fishing tools, and models of public housing estates. I took notes about ",
            { answer: "X" },
            " daily life in the past because I needed ideas for my project. A museum guide welcomed us at the entrance. Later, ",
            { answer: "the" },
            " guide explained how families celebrated festivals in small flats. It was ",
            { answer: "an" },
            " interesting talk, and even the quiet students asked questions.\n\nBefore we left, we bought ",
            { answer: "X" },
            " postcards from the gift shop. Ms Wong reminded us to go ",
            { answer: "X" },
            " home before dinner and not to stay out too late at ",
            { answer: "X" },
            " night. I felt tired, but it was ",
            { answer: "a" },
            " meaningful visit."
          ]
        },
        {
          id: "articles-p-005",
          title: "The Schools Speech Festival",
          segments: [
            "Every November, many students in our school take part in ",
            { answer: "the" },
            " Hong Kong Schools Speech Festival. This year, I decided to take part in one event, ",
            { answer: "an" },
            " English Solo Verse Speaking event, for the first time. My English teacher gave me ",
            { answer: "a" },
            " poem and asked me to practise after school twice a week. At first, I was nervous because ",
            { answer: "the" },
            " poem was quite long.\n\nOn the day of the competition, my mother and I travelled to Wan Chai by ",
            { answer: "X" },
            " MTR. We arrived early and waited outside ",
            { answer: "a" },
            " classroom that was being used for the competition with other contestants. Some students were reading quietly, while others drank ",
            { answer: "X" },
            " water and stretched their arms. I looked at ",
            { answer: "the" },
            " clock above the door and tried to breathe slowly.\n\nWhen my number was called, I walked into ",
            { answer: "the" },
            " same room and greeted the adjudicator. She gave me ",
            { answer: "a" },
            " friendly smile, so I felt calmer. I remembered to speak clearly and use ",
            { answer: "X" },
            " eye contact. After all the students had performed, ",
            { answer: "the" },
            " adjudicator announced the results.\n\nI did not win ",
            { answer: "a" },
            " prize, but I received ",
            { answer: "a" },
            " certificate and useful comments. My teacher said that ",
            { answer: "X" },
            " regular practice would help me improve. I went back to school with ",
            { answer: "a" },
            " happier heart."
          ]
        }
      ]
    },
    "reported-speech": {
      label: "Reported Speech",
      icon: "\u{1F4AC}",
      iconClass: "c-rose",
      desc: "said, told, asked; tense, pronoun & time shifts",
      type: "builder-rs",
      // 3-step reported-speech builder. Up to 3 marks per question:
      //   Step 1 (frame):  pick the correct reporting frame (3 options, 1 correct).
      //   Step 2 (clause): tap word-tiles in order to build the reported clause.
      //                    Some slots accept more than one verb form (e.g. saw / had seen).
      //                    `that` is an optional leading tile (accepted with or without).
      //   Step 3 (time):   pick the correct reported time expression (3 options;
      //                    more than one may be accepted). Omitted when no time word changes.
      // No repeats within an exercise; the app draws unique questions at random.
      instructions: "Rewrite the sentence in reported speech. Choose the reporting verb, build the reported clause, then choose the time expression.",
      questions: [
        {"id":"reported-speech-q-001","prompt": "Tom said, ‘I am doing my homework now.’", "frameCorrect": "Tom said", "frameWrong": ["Tom said me", "Tom told"], "clauseCorrect": ["he", ["was doing", "had been doing"], "his", "homework"], "clauseWrong": ["I", "is doing", "my"], "timeCorrect": ["then", "at that moment"], "timeWrong": ["now", "today"], "type": "statement", "combined": "Tom said that he [was doing / had been doing] his homework [then / at that moment]."},
        {"id":"reported-speech-q-002","prompt": "Susan said, ‘We may visit our grandparents tomorrow.’", "frameCorrect": "Susan said", "frameWrong": ["Susan said us", "Susan told"], "clauseCorrect": ["they", "might visit", "their", "grandparents"], "clauseWrong": ["we", "may visit", "our"], "timeCorrect": ["the next day", "the following day"], "timeWrong": ["tomorrow", "yesterday"], "type": "statement", "combined": "Susan said that they might visit their grandparents the [next / following] day."},
        {"id":"reported-speech-q-003","prompt": "Jenny told me, ‘I will help you with your project next week.’", "frameCorrect": "Jenny told me", "frameWrong": ["Jenny said me", "Jenny told"], "clauseCorrect": ["she", "would help", "me", "with my project"], "clauseWrong": ["I", "will help", "you", "your"], "timeCorrect": ["the next week", "the following week"], "timeWrong": ["next week", "last week"], "type": "statement", "combined": "Jenny told me that she would help me with my project the [next / following] week."},
        {"id":"reported-speech-q-004","prompt": "‘Stop walking on the grass, children!’ ordered the guard.", "frameCorrect": "The guard ordered the children", "frameWrong": ["The guard ordered", "The guard said the children"], "clauseCorrect": ["to stop", "walking on the grass"], "clauseWrong": ["stop", "stopping"], "timeCorrect": [], "timeWrong": [], "type": "command", "combined": "The guard ordered the children to stop walking on the grass."},
        {"id":"reported-speech-q-005","prompt": "Kevin said, ‘My sister has already finished her project.’", "frameCorrect": "Kevin said", "frameWrong": ["Kevin said me", "Kevin told"], "clauseCorrect": ["his", "sister", "had already finished", "her project"], "clauseWrong": ["my", "has already finished"], "timeCorrect": [], "timeWrong": [], "type": "statement", "combined": "Kevin said that his sister had already finished her project."},
        {"id":"reported-speech-q-006","prompt": "The policeman warned the driver, ‘Do not park the car here tonight.’", "frameCorrect": "The policeman warned the driver", "frameWrong": ["The policeman said the driver","The policeman told","The policeman told to the driver"], "clauseCorrect": ["not to park", "the car", "there"], "clauseWrong": ["do not park", "here"], "timeCorrect": ["that night"], "timeWrong": ["tonight", "last night"], "type": "command", "combined": "The policeman warned the driver not to park the car there that night."},
        {"id":"reported-speech-q-007","prompt": "Mr Lee reminded the students, ‘Hand in your homework next Monday.’", "frameCorrect": "Mr Lee reminded the students", "frameWrong": ["Mr Lee reminded", "Mr Lee said the students"], "clauseCorrect": ["to hand in", "their", "homework"], "clauseWrong": ["hand in", "your"], "timeCorrect": ["the next Monday", "the following Monday"], "timeWrong": ["next Monday", "last Monday"], "type": "command", "combined": "Mr Lee reminded the students to hand in their homework the [next / following] Monday."},
        {"id":"reported-speech-q-008","prompt": "Karen told me, ‘I can meet you here today.’", "frameCorrect": "Karen told me", "frameWrong": ["Karen said me", "Karen told"], "clauseCorrect": ["she", "could meet", "me", "there"], "clauseWrong": ["I", "can meet", "here", "you"], "timeCorrect": ["that day"], "timeWrong": ["today", "yesterday"], "type": "statement", "combined": "Karen told me that she could meet me there that day."},
        {"id":"reported-speech-q-009","prompt": "Paul said to his sister, ‘I saw your teacher at the supermarket yesterday.’", "frameCorrect": "Paul said to his sister", "frameWrong": ["Paul said his sister","Paul told to his sister","Paul told"], "clauseCorrect": ["he", ["saw", "had seen"], "her", "teacher at the supermarket"], "clauseWrong": ["I", "see", "your"], "timeCorrect": ["the day before", "the previous day"], "timeWrong": ["yesterday", "tomorrow"], "type": "statement", "combined": "Paul said to his sister that he [saw / had seen] her teacher at the supermarket the [day before / previous day]."},
        {"id":"reported-speech-q-010","prompt": "‘Please buy me a newspaper on your way home,’ my father asked me.", "frameCorrect": "My father asked me", "frameWrong": ["My father asked", "My father said me"], "clauseCorrect": ["to buy", "him", "a newspaper on", "my", "way home"], "clauseWrong": ["buy", "me", "your"], "timeCorrect": [], "timeWrong": [], "type": "command", "combined": "My father asked me to buy him a newspaper on my way home."},
        {"id":"reported-speech-q-011","prompt": "‘I’ll come home late tonight,’ Cathy said.", "frameCorrect": "Cathy said", "frameWrong": ["Cathy said me", "Cathy told"], "clauseCorrect": ["she", "would go", "home late"], "clauseWrong": ["I", "will come"], "timeCorrect": ["that night"], "timeWrong": ["tonight", "last night"], "type": "statement", "combined": "Cathy said that she would go home late that night."},
        {"id":"reported-speech-q-012","prompt": "‘These books are expensive to me,’ said Tom.", "frameCorrect": "Tom said", "frameWrong": ["Tom said me", "Tom told"], "clauseCorrect": ["those", "books", ["were", "had been"], "expensive to", "him"], "clauseWrong": ["these", "are", "me"], "timeCorrect": [], "timeWrong": [], "type": "statement", "combined": "Tom said that those books [were / had been] expensive to him."},
        {"id":"reported-speech-q-013","prompt": "‘I’m not going to buy this dress,’ said Lily.", "frameCorrect": "Lily said", "frameWrong": ["Lily said me", "Lily told"], "clauseCorrect": ["she", ["was not going", "had not been going"], "to buy", "that", "dress"], "clauseWrong": ["I", "am not going", "this"], "timeCorrect": [], "timeWrong": [], "type": "statement", "combined": "Lily said that she [was not going / had not been going] to buy that dress."},
        {"id":"reported-speech-q-014","prompt": "Mike said, ‘I handed in my homework two days ago.’", "frameCorrect": "Mike said", "frameWrong": ["Mike said me", "Mike told"], "clauseCorrect": ["he", ["handed", "had handed"], "in", "his", "homework"], "clauseWrong": ["I", "hand", "my"], "timeCorrect": ["two days before", "two days previously"], "timeWrong": ["two days ago", "in two days"], "type": "statement", "combined": "Mike said that he [handed / had handed] in his homework two days before."},
        {"id":"reported-speech-q-015","prompt": "‘You should not go out tomorrow,’ Mum said.", "frameCorrect": "Mum said", "frameWrong": ["Mum said me", "Mum told"], "clauseCorrect": ["I", "should not go", "out"], "clauseWrong": ["you", "shall not go"], "timeCorrect": ["the next day", "the following day"], "timeWrong": ["tomorrow", "yesterday"], "type": "statement", "combined": "Mum said that I should not go out the [next / following] day."},
        {"id":"reported-speech-q-016","prompt": "Emma said, ‘I have uploaded the poster for the talent show already.’", "frameCorrect": "Emma said", "frameWrong": ["Emma said me", "Emma told"], "clauseCorrect": ["she", "had uploaded", "the poster for the talent show already"], "clauseWrong": ["I", "have uploaded"], "timeCorrect": [], "timeWrong": [], "type": "statement", "combined": "Emma said that she had uploaded the poster for the talent show already."},
        {"id":"reported-speech-q-017","prompt": "‘Please bring your guitar to school tomorrow,’ Ryan asked Ben.", "frameCorrect": "Ryan asked Ben", "frameWrong": ["Ryan said Ben","Ryan told","Ryan told to Ben"], "clauseCorrect": ["to bring", "his", "guitar to school"], "clauseWrong": ["bring", "your"], "timeCorrect": ["the next day", "the following day"], "timeWrong": ["tomorrow", "yesterday"], "type": "command", "combined": "Ryan asked Ben to bring his guitar to school the [next / following] day."},
        {"id":"reported-speech-q-018","prompt": "The coach warned the players, ‘Do not leave your water bottles here after practice.’", "frameCorrect": "The coach warned the players", "frameWrong": ["The coach said the players","The coach told","The coach warned to the players"], "clauseCorrect": ["not to leave", "their", "water bottles", "there", "after practice"], "clauseWrong": ["do not leave", "here", "your"], "timeCorrect": [], "timeWrong": [], "type": "command", "combined": "The coach warned the players not to leave their water bottles there after practice."},
        {"id":"reported-speech-q-019","prompt": "Mia told me, ‘I can design the stage background today.’", "frameCorrect": "Mia told me", "frameWrong": ["Mia said me", "Mia told"], "clauseCorrect": ["she", "could design", "the stage background"], "clauseWrong": ["I", "can design"], "timeCorrect": ["that day"], "timeWrong": ["today", "yesterday"], "type": "statement", "combined": "Mia told me that she could design the stage background that day."},
        {"id":"reported-speech-q-020","prompt": "‘Meet me outside the music room at five o’clock,’ Jason told his brother.", "frameCorrect": "Jason told his brother", "frameWrong": ["Jason told", "Jason said his brother"], "clauseCorrect": ["to meet", "him", "outside the music room at five o’clock"], "clauseWrong": ["meet", "me"], "timeCorrect": [], "timeWrong": [], "type": "command", "combined": "Jason told his brother to meet him outside the music room at five o’clock."},
        {"id":"reported-speech-q-021","prompt": "Olivia said, ‘We are practising our dance routine now.’", "frameCorrect": "Olivia said", "frameWrong": ["Olivia said me", "Olivia told"], "clauseCorrect": ["they", ["were practising", "had been practising"], "their", "dance routine"], "clauseWrong": ["we", "are practising", "our"], "timeCorrect": ["then", "at that moment"], "timeWrong": ["now", "today"], "type": "statement", "combined": "Olivia said that they [were practising / had been practising] their dance routine [then / at that moment]."},
        {"id":"reported-speech-q-022","prompt": "Mr Chan reminded the class, ‘Send your video clips by next Friday.’", "frameCorrect": "Mr Chan reminded the class", "frameWrong": ["Mr Chan reminded", "Mr Chan said the class"], "clauseCorrect": ["to send", "their", "video clips by"], "clauseWrong": ["send", "your"], "timeCorrect": ["the next Friday", "the following Friday"], "timeWrong": ["next Friday", "last Friday"], "type": "command", "combined": "Mr Chan reminded the class to send their video clips by the [next / following] Friday."},
        {"id":"reported-speech-q-023","prompt": "Noah said to Lily, ‘I found your notebook in the library yesterday.’", "frameCorrect": "Noah said to Lily", "frameWrong": ["Noah said Lily","Noah told","Noah told to Lily"], "clauseCorrect": ["he", ["found", "had found"], "her", "notebook in the library"], "clauseWrong": ["I", "find", "your"], "timeCorrect": ["the day before", "the previous day"], "timeWrong": ["yesterday", "tomorrow"], "type": "statement", "combined": "Noah said to Lily that he [found / had found] her notebook in the library the [day before / previous day]."},
        {"id":"reported-speech-q-024","prompt": "‘Don’t share this photo online tonight,’ Grace warned her friend.", "frameCorrect": "Grace warned her friend", "frameWrong": ["Grace said her friend","Grace told","Grace told to her friend"], "clauseCorrect": ["not to share", "that", "photo online"], "clauseWrong": ["don’t share", "this"], "timeCorrect": ["that night"], "timeWrong": ["tonight", "last night"], "type": "command", "combined": "Grace warned her friend not to share that photo online that night."},
        {"id":"reported-speech-q-025","prompt": "Daniel said, ‘My team will perform first next week.’", "frameCorrect": "Daniel said", "frameWrong": ["Daniel said me", "Daniel told"], "clauseCorrect": ["his", "team", "would perform", "first"], "clauseWrong": ["my", "will perform"], "timeCorrect": ["the next week", "the following week"], "timeWrong": ["next week", "last week"], "type": "statement", "combined": "Daniel said that his team would perform first the [next / following] week."},
        {"id":"reported-speech-q-026","prompt": "‘These costumes are too small for us,’ said the dancers.", "frameCorrect": "The dancers said", "frameWrong": ["The dancers said me", "The dancers told"], "clauseCorrect": ["those", "costumes", ["were", "had been"], "too small for", "them"], "clauseWrong": ["these", "are", "us"], "timeCorrect": [], "timeWrong": [], "type": "statement", "combined": "The dancers said that those costumes [were / had been] too small for them."},
        {"id":"reported-speech-q-027","prompt": "Sophie told me, ‘I may join the drama club tomorrow.’", "frameCorrect": "Sophie told me", "frameWrong": ["Sophie said me", "Sophie told"], "clauseCorrect": ["she", "might join", "the drama club"], "clauseWrong": ["I", "may join"], "timeCorrect": ["the next day", "the following day"], "timeWrong": ["tomorrow", "yesterday"], "type": "statement", "combined": "Sophie told me that she might join the drama club the [next / following] day."},
        {"id":"reported-speech-q-028","prompt": "‘Please check the microphone before the show,’ the teacher asked the student helper.", "frameCorrect": "The teacher asked the student helper", "frameWrong": ["The teacher said the student helper","The teacher told","The teacher told to the student helper"], "clauseCorrect": ["to check", "the microphone before the show"], "clauseWrong": ["check", "checking"], "timeCorrect": [], "timeWrong": [], "type": "command", "combined": "The teacher asked the student helper to check the microphone before the show."},
        {"id":"reported-speech-q-029","prompt": "Ethan said, ‘I am not going to sing this song.’", "frameCorrect": "Ethan said", "frameWrong": ["Ethan said me", "Ethan told"], "clauseCorrect": ["he", ["was not going", "had not been going"], "to sing", "that", "song"], "clauseWrong": ["I", "am not going", "this"], "timeCorrect": [], "timeWrong": [], "type": "statement", "combined": "Ethan said that he [was not going / had not been going] to sing that song."},
        {"id":"reported-speech-q-030","prompt": "Mum said, ‘You should finish your revision before the concert tomorrow.’", "frameCorrect": "Mum said", "frameWrong": ["Mum said me", "Mum told"], "clauseCorrect": ["I", "should finish", "my", "revision before the concert"], "clauseWrong": ["you", "shall finish", "your"], "timeCorrect": ["the next day", "the following day"], "timeWrong": ["tomorrow", "yesterday"], "type": "statement", "combined": "Mum said that I should finish my revision before the concert the [next / following] day."},
        {"id":"reported-speech-q-031","prompt": "Leo said, ‘Our team is joining the online tournament now.’", "frameCorrect": "Leo said", "frameWrong": ["Leo said me", "Leo told"], "clauseCorrect": ["their", "team", ["was joining", "had been joining"], "the online tournament"], "clauseWrong": ["our", "is joining"], "timeCorrect": ["then", "at that moment"], "timeWrong": ["now", "today"], "type": "statement", "combined": "Leo said that their team [was joining / had been joining] the online tournament [then / at that moment]."},
        {"id":"reported-speech-q-032","prompt": "‘Please send me the game code tonight,’ Alex asked Mia.", "frameCorrect": "Alex asked Mia", "frameWrong": ["Alex asked", "Alex said Mia"], "clauseCorrect": ["to send", "him", "the game code"], "clauseWrong": ["send", "me"], "timeCorrect": ["that night"], "timeWrong": ["tonight", "last night"], "type": "command", "combined": "Alex asked Mia to send him the game code that night."},
        {"id":"reported-speech-q-033","prompt": "The organiser reminded the players, ‘Check your internet connection before the match tomorrow.’", "frameCorrect": "The organiser reminded the players", "frameWrong": ["The organiser reminded", "The organiser said the players"], "clauseCorrect": ["to check", "their", "internet connection before the match"], "clauseWrong": ["check", "your"], "timeCorrect": ["the next day", "the following day"], "timeWrong": ["tomorrow", "yesterday"], "type": "command", "combined": "The organiser reminded the players to check their internet connection before the match the [next / following] day."},
        {"id":"reported-speech-q-034","prompt": "Nina told me, ‘I will stream the final round next week.’", "frameCorrect": "Nina told me", "frameWrong": ["Nina said me", "Nina told"], "clauseCorrect": ["she", "would stream", "the final round"], "clauseWrong": ["I", "will stream"], "timeCorrect": ["the next week", "the following week"], "timeWrong": ["next week", "last week"], "type": "statement", "combined": "Nina told me that she would stream the final round the [next / following] week."},
        {"id":"reported-speech-q-035","prompt": "‘Do not shout into the microphone, boys!’ warned Dad.", "frameCorrect": "Dad warned the boys", "frameWrong": ["Dad said the boys","Dad told","Dad asked to the boys"], "clauseCorrect": ["not to shout", "into the microphone"], "clauseWrong": ["do not shout", "shout"], "timeCorrect": [], "timeWrong": [], "type": "command", "combined": "Dad warned the boys not to shout into the microphone."},
        {"id":"reported-speech-q-036","prompt": "Ben said, ‘I have already chosen my character.’", "frameCorrect": "Ben said", "frameWrong": ["Ben said me", "Ben told"], "clauseCorrect": ["he", "had already chosen", "his", "character"], "clauseWrong": ["I", "have already chosen", "my"], "timeCorrect": [], "timeWrong": [], "type": "statement", "combined": "Ben said that he had already chosen his character."},
        {"id":"reported-speech-q-037","prompt": "Chloe said to Ryan, ‘I watched your practice match yesterday.’", "frameCorrect": "Chloe said to Ryan", "frameWrong": ["Chloe said Ryan","Chloe told","Chloe told to Ryan"], "clauseCorrect": ["she", ["watched", "had watched"], "his", "practice match"], "clauseWrong": ["I", "watch", "your"], "timeCorrect": ["the day before", "the previous day"], "timeWrong": ["yesterday", "tomorrow"], "type": "statement", "combined": "Chloe said to Ryan that she [watched / had watched] his practice match the [day before / previous day]."},
        {"id":"reported-speech-q-038","prompt": "‘Take a short break after this round,’ the coach told the team.", "frameCorrect": "The coach told the team", "frameWrong": ["The coach told", "The coach said the team"], "clauseCorrect": ["to take", "a short break after", "that", "round"], "clauseWrong": ["take", "this"], "timeCorrect": [], "timeWrong": [], "type": "command", "combined": "The coach told the team to take a short break after that round."},
        {"id":"reported-speech-q-039","prompt": "Max said, ‘These headphones are uncomfortable for me.’", "frameCorrect": "Max said", "frameWrong": ["Max said me", "Max told"], "clauseCorrect": ["those", "headphones", ["were", "had been"], "uncomfortable for", "him"], "clauseWrong": ["these", "are", "me"], "timeCorrect": [], "timeWrong": [], "type": "statement", "combined": "Max said that those headphones [were / had been] uncomfortable for him."},
        {"id":"reported-speech-q-040","prompt": "Sara told me, ‘I may invite my cousin to play tomorrow.’", "frameCorrect": "Sara told me", "frameWrong": ["Sara said me", "Sara told"], "clauseCorrect": ["she", "might invite", "her", "cousin to play"], "clauseWrong": ["I", "may invite", "my"], "timeCorrect": ["the next day", "the following day"], "timeWrong": ["tomorrow", "yesterday"], "type": "statement", "combined": "Sara told me that she might invite her cousin to play the [next / following] day."},
        {"id":"reported-speech-q-041","prompt": "‘Don’t download that file here,’ the teacher warned the students.", "frameCorrect": "The teacher warned the students", "frameWrong": ["The teacher warned", "The teacher said the students"], "clauseCorrect": ["not to download", "that file", "there"], "clauseWrong": ["don’t download", "here"], "timeCorrect": [], "timeWrong": [], "type": "command", "combined": "The teacher warned the students not to download that file there."},
        {"id":"reported-speech-q-042","prompt": "Jake said, ‘I cannot join the voice chat today.’", "frameCorrect": "Jake said", "frameWrong": ["Jake said me", "Jake told"], "clauseCorrect": ["he", "could not join", "the voice chat"], "clauseWrong": ["I", "cannot join"], "timeCorrect": ["that day"], "timeWrong": ["today", "yesterday"], "type": "statement", "combined": "Jake said that he could not join the voice chat that day."},
        {"id":"reported-speech-q-043","prompt": "‘Please help your sister set up the computer,’ Mum asked Jake.", "frameCorrect": "Mum asked Jake", "frameWrong": ["Mum told","Mum said Jake","Mum told to Jake"], "clauseCorrect": ["to help", "his", "sister set up the computer"], "clauseWrong": ["help", "your"], "timeCorrect": [], "timeWrong": [], "type": "command", "combined": "Mum asked Jake to help his sister set up the computer."},
        {"id":"reported-speech-q-044","prompt": "Ella said, ‘I am not going to play this level again.’", "frameCorrect": "Ella said", "frameWrong": ["Ella said me", "Ella told"], "clauseCorrect": ["she", ["was not going", "had not been going"], "to play", "that", "level again"], "clauseWrong": ["I", "am not going", "this"], "timeCorrect": [], "timeWrong": [], "type": "statement", "combined": "Ella said that she [was not going / had not been going] to play that level again."},
        {"id":"reported-speech-q-045","prompt": "Tom said, ‘We should practise our strategy tomorrow.’", "frameCorrect": "Tom said", "frameWrong": ["Tom said me", "Tom told"], "clauseCorrect": ["they", "should practise", "their", "strategy"], "clauseWrong": ["we", "shall practise", "our"], "timeCorrect": ["the next day", "the following day"], "timeWrong": ["tomorrow", "yesterday"], "type": "statement", "combined": "Tom said that they should practise their strategy the [next / following] day."},
        {"id":"reported-speech-q-046","prompt": "Ava said, ‘I will make a poster about recycling next week.’", "frameCorrect": "Ava said", "frameWrong": ["Ava said me", "Ava told"], "clauseCorrect": ["she", "would make", "a poster about recycling"], "clauseWrong": ["I", "will make"], "timeCorrect": ["the next week", "the following week"], "timeWrong": ["next week", "last week"], "type": "statement", "combined": "Ava said that she would make a poster about recycling the [next / following] week."},
        {"id":"reported-speech-q-047","prompt": "‘Please collect the empty bottles after lunch today,’ Ms Wong asked the helpers.", "frameCorrect": "Ms Wong asked the helpers", "frameWrong": ["Ms Wong said the helpers","Ms Wong told","Ms Wong told to the helpers"], "clauseCorrect": ["to collect", "the empty bottles after lunch"], "clauseWrong": ["collect", "collecting"], "timeCorrect": ["that day"], "timeWrong": ["today", "yesterday"], "type": "command", "combined": "Ms Wong asked the helpers to collect the empty bottles after lunch that day."},
        {"id":"reported-speech-q-048","prompt": "Liam told me, ‘We are building a small garden here now.’", "frameCorrect": "Liam told me", "frameWrong": ["Liam said me", "Liam told"], "clauseCorrect": ["they", ["were building", "had been building"], "a small garden", "there"], "clauseWrong": ["we", "are building", "here"], "timeCorrect": ["then", "at that moment"], "timeWrong": ["now", "today"], "type": "statement", "combined": "Liam told me that they [were building / had been building] a small garden there [then / at that moment]."},
        {"id":"reported-speech-q-049","prompt": "The teacher warned the students, ‘Do not throw paper on the floor.’", "frameCorrect": "The teacher warned the students", "frameWrong": ["The teacher warned to the students","The teacher said the students","The teacher told to the students"], "clauseCorrect": ["not to throw", "paper on the floor"], "clauseWrong": ["do not throw", "throw"], "timeCorrect": [], "timeWrong": [], "type": "command", "combined": "The teacher warned the students not to throw paper on the floor."},
        {"id":"reported-speech-q-050","prompt": "Zoe said, ‘My brother has already donated some old books.’", "frameCorrect": "Zoe said", "frameWrong": ["Zoe said me", "Zoe told"], "clauseCorrect": ["her", "brother", "had already donated", "some old books"], "clauseWrong": ["my", "has already donated"], "timeCorrect": [], "timeWrong": [], "type": "statement", "combined": "Zoe said that her brother had already donated some old books."},
        {"id":"reported-speech-q-051","prompt": "‘Bring your reusable cups tomorrow,’ the club leader reminded the members.", "frameCorrect": "The club leader reminded the members", "frameWrong": ["The club leader reminded", "The club leader said the members"], "clauseCorrect": ["to bring", "their", "reusable cups"], "clauseWrong": ["bring", "your"], "timeCorrect": ["the next day", "the following day"], "timeWrong": ["tomorrow", "yesterday"], "type": "command", "combined": "The club leader reminded the members to bring their reusable cups the [next / following] day."},
        {"id":"reported-speech-q-052","prompt": "Ethan said to Grace, ‘I saw your plant display in the hall yesterday.’", "frameCorrect": "Ethan said to Grace", "frameWrong": ["Ethan said Grace","Ethan told","Ethan told to Grace"], "clauseCorrect": ["he", ["saw", "had seen"], "her", "plant display in the hall"], "clauseWrong": ["I", "see", "your"], "timeCorrect": ["the day before", "the previous day"], "timeWrong": ["yesterday", "tomorrow"], "type": "statement", "combined": "Ethan said to Grace that he [saw / had seen] her plant display in the hall the [day before / previous day]."},
        {"id":"reported-speech-q-053","prompt": "‘Turn off the lights before you leave this room,’ ordered the caretaker.", "frameCorrect": "The caretaker ordered us", "frameWrong": ["The caretaker ordered", "The caretaker said us"], "clauseCorrect": ["to turn off", "the lights before", "we", "left", "that", "room"], "clauseWrong": ["turn off", "you", "leave", "this"], "timeCorrect": [], "timeWrong": [], "type": "command", "combined": "The caretaker ordered us to turn off the lights before we left that room."},
        {"id":"reported-speech-q-054","prompt": "Lily told me, ‘I can help at the food stall today.’", "frameCorrect": "Lily told me", "frameWrong": ["Lily said me", "Lily told"], "clauseCorrect": ["she", "could help", "at the food stall"], "clauseWrong": ["I", "can help"], "timeCorrect": ["that day"], "timeWrong": ["today", "yesterday"], "type": "statement", "combined": "Lily told me that she could help at the food stall that day."},
        {"id":"reported-speech-q-055","prompt": "Noah said, ‘These leaflets are useful to us.’", "frameCorrect": "Noah said", "frameWrong": ["Noah said me", "Noah told"], "clauseCorrect": ["those", "leaflets", ["were", "had been"], "useful to", "them"], "clauseWrong": ["these", "are", "us"], "timeCorrect": [], "timeWrong": [], "type": "statement", "combined": "Noah said that those leaflets [were / had been] useful to them."},
        {"id":"reported-speech-q-056","prompt": "‘Please lend me your scissors for the craft activity,’ Ruby asked Jack.", "frameCorrect": "Ruby asked Jack", "frameWrong": ["Ruby said Jack","Ruby told","Ruby said him"], "clauseCorrect": ["to lend", "her", "his", "scissors for the craft activity"], "clauseWrong": ["lend", "me", "your"], "timeCorrect": [], "timeWrong": [], "type": "command", "combined": "Ruby asked Jack to lend her his scissors for the craft activity."},
        {"id":"reported-speech-q-057","prompt": "Daniel said, ‘I may join the clean-up team tomorrow.’", "frameCorrect": "Daniel said", "frameWrong": ["Daniel said me", "Daniel told"], "clauseCorrect": ["he", "might join", "the clean-up team"], "clauseWrong": ["I", "may join"], "timeCorrect": ["the next day", "the following day"], "timeWrong": ["tomorrow", "yesterday"], "type": "statement", "combined": "Daniel said that he might join the clean-up team the [next / following] day."},
        {"id":"reported-speech-q-058","prompt": "‘Don’t put plastic bags here tonight,’ the volunteer warned the visitors.", "frameCorrect": "The volunteer warned the visitors", "frameWrong": ["The volunteer said the visitors","The volunteer told","The volunteer told to the visitors"], "clauseCorrect": ["not to put", "plastic bags", "there"], "clauseWrong": ["don’t put", "here"], "timeCorrect": ["that night"], "timeWrong": ["tonight", "last night"], "type": "command", "combined": "The volunteer warned the visitors not to put plastic bags there that night."},
        {"id":"reported-speech-q-059","prompt": "Mia said, ‘I am not going to buy this plastic bottle.’", "frameCorrect": "Mia said", "frameWrong": ["Mia said me", "Mia told"], "clauseCorrect": ["she", ["was not going", "had not been going"], "to buy", "that", "plastic bottle"], "clauseWrong": ["I", "am not going", "this"], "timeCorrect": [], "timeWrong": [], "type": "statement", "combined": "Mia said that she [was not going / had not been going] to buy that plastic bottle."},
        {"id":"reported-speech-q-060","prompt": "Mum said, ‘You should prepare your speech before the fair tomorrow.’", "frameCorrect": "Mum said", "frameWrong": ["Mum said me", "Mum told"], "clauseCorrect": ["I", "should prepare", "my", "speech before the fair"], "clauseWrong": ["you", "shall prepare", "your"], "timeCorrect": ["the next day", "the following day"], "timeWrong": ["tomorrow", "yesterday"], "type": "statement", "combined": "Mum said that I should prepare my speech before the fair the [next / following] day."},
      ]
    }
  }
};

// Term-to-keys mapping for easy access
const TERM_KEYS = {
  "First Term": Object.keys(GRAMMAR_DATA["First Term"]),
  "Second Term": Object.keys(GRAMMAR_DATA["Second Term"])
};
