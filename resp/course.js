// COURSE CONTENT. Edit words here. Every person and company is fictional.
// Shot = [set, cast, lines, extra]; cast = [name, x, mood(-1..1), look(-1..1), size]; line = [speaker, words]
const N='tara';
const COURSE=[
{t:"Start here",s:[
{k:"talk",h:"Welcome to Respect in Every Mile",set:"showroom",p:[
["Hello from Tara","Hello, I’m Tara. I look after learning here at Navyan Motors. We’re a fictional car company, but the situations you’ll see are the kind that happen in real offices."],
["What this course is about","This course is about preventing sexual harassment at work. In India we call it POSH. That stands for Prevention of Sexual Harassment. The law behind it was passed in 2013."],
["What you will be able to do","By the end, you’ll be able to do three things. Recognise sexual harassment, in the office and outside it. Respond safely when you see it or hear about it. And explain how a complaint reaches the Internal Committee, and what happens next."],
["How it works","You’ll watch short films, play a few games and step into three role-plays. In the role-plays, your choices change the story. You can replay them as often as you like. The course ends with a test of fifteen questions. You need twelve correct answers to pass."],
["Take care of yourself","Some scenes show unwelcome comments, messages and touch. Nothing is graphic, but it may feel close to home. You can pause at any time. If you need to talk to someone, the Help button at the top is always there."]]},
{k:"reflect",id:"before",h:"Before we begin",p:"Think of a place where you felt respected at work. What did people do, or not do, that made it feel that way?",hint:"One or two sentences are enough. Your answer stays on this device and is never sent to your company."}]},

{t:"Why this matters",s:[
{k:"film",h:"Film: Kavya’s first month",shots:[
["showroom",[["kavya",800,.9,0,1.1]],[[N,"This is Kavya Nair. She is twenty-six, and she has just joined the interior design team at Navyan Motors."],[N,"She has wanted to design cars since she was nine years old."],["kavya","My first real project! A door panel for the new electric hatchback."]]],
["meeting",[["vikram",420,.8,.8],["kavya",820,.7,-.5],["arjun",1200,.5,-.6]],[[N,"Her team lead is Vikram Sethi. People say he is funny, and that he gets things done."],["vikram","Everyone, meet Kavya. Finally, someone who makes this room look better!"],[N,"A few people laugh. Kavya smiles, because it is her first day and she doesn’t know what else to do."]]],
["office",[["vikram",560,.8,.7],["kavya",1020,-.1,-.2]],[[N,"In the second week, there is a comment about her perfume. Then a comment about her dress."],["vikram","That colour suits you. You should wear it on review days. The bosses will approve anything."],["kavya","Can we look at the drawings, please?"],["vikram","So serious! I’m only being friendly."]]],
["office",[["kavya",800,-.6,0,1.15]],[[N,"By the third week, Kavya has started to plan her day around him."],[N,"She takes the long way to the printer. She wears a jacket, even in May. She sends her drawings by email, so that she doesn’t have to stand at his desk."]]],
["meeting",[["vikram",420,.7,.6],["arjun",1200,-.2,-.6]],[[N,"In the fourth week, there is a design review, and Kavya’s chair is empty. Her panel is the best work on the table, but nobody is there to explain it."],["vikram","Where is she? This generation has no commitment."],["arjun","That’s strange. She was so excited about this."]]],
["canteen",[["kavya",800,-.8,.3,1.1]],[[N,"Nobody touched Kavya. Nobody shouted at her. If you asked the team, most of them would say that nothing happened."],["kavya","Maybe I’m too sensitive. Maybe this is just how it is."],[N,"But something did happen. It cost Kavya her confidence, and it cost the company her best work. In this course, you’ll learn to see it, name it and act on it."]]]]},
{k:"quiz",h:"Check: what did you notice?",q:[
{q:"Which sign showed that Vikram’s comments were unwelcome?",a:["Kavya told him clearly to stop","Kavya changed the subject and began to avoid him","Kavya made a written complaint","Kavya smiled on her first day"],c:1,f:"Many people don’t say “stop”, especially to someone senior. Changing the subject, silence and avoiding someone are also signs."},
{q:"Kavya missed the design review. What is the most likely reason?",a:["She lost interest in the project","She was not ready with her drawings","She was protecting herself from more comments","She misunderstood the time of the meeting"],c:2,f:"She had already changed her route, her clothes and how she shared her work. Missing the review was the next step. Harassment often looks like a performance problem from the outside."}]},
{k:"talk",h:"Where the law came from",set:"icroom",p:[
["1992: one woman’s courage","The story of this law begins in Rajasthan in 1992. Bhanwari Devi was a government worker in a village programme. She was attacked after she tried to stop a child marriage. She was doing her job."],
["1997: the Vishaka guidelines","Women’s groups went to the Supreme Court. In 1997, the court gave India its first workplace rules on sexual harassment. They are called the Vishaka guidelines, and employers had to follow them."],
["2013: the POSH Act","In 2013, Parliament passed a full law. Its long name is the Sexual Harassment of Women at Workplace, Prevention, Prohibition and Redressal, Act. Look at the order of those words. Prevention comes first."],
["Who the law protects","The Act protects women of any age at a workplace. She may be an employee, an intern, a trainee, a contract worker, a customer or a visitor. She doesn’t have to work for us to be protected here."],
["What about everyone else?","Harassment can happen to people of any gender. The 2013 Act covers complaints by women. At Navyan Motors, our conduct rules protect everybody, and anyone can report through HR. Many companies do the same, so always check your own policy."]]}]},

{t:"Recognise it",s:[
{k:"cards",h:"Five kinds of behaviour",p:"The Act describes sexual harassment as unwelcome behaviour of a sexual nature. It lists five kinds. Open each card to see an example from our world.",c:[
["Physical contact and advances","Unwelcome touch, or moving close in a sexual way. Example: a colleague keeps a hand on her back while they look at a clay model together. She steps away, and he does it again."],
["A demand or request for sexual favours","Asking for something sexual, directly or as a hint. Example: “Come to my room after the auto show, and we’ll talk about your promotion.”"],
["Sexually coloured remarks","Jokes, comments or questions with a sexual meaning. Example: comparing a colleague’s body to the curves of a car during a styling review."],
["Showing pornography","Showing or sending sexual pictures, videos or memes. Example: a “funny” clip in the team chat group. It counts even if it was sent to everyone."],
["Any other unwelcome sexual conduct","This can be physical, spoken or silent. Example: staring at someone’s body, repeated late-night personal messages, or following her to the parking area."]]},
{k:"talk",h:"The word that matters most: unwelcome",set:"office",p:[
["Unwelcome","The most important word in the law is unwelcome. The question is not “What did he mean?” The question is “Was it wanted?”"],
["“I was only joking”","People often say, “I was only joking,” or “I meant it as a compliment.” They may be telling the truth. But a good intention doesn’t remove the effect on the other person. If you step on someone’s foot by accident, it still hurts, and you still move your foot."],
["Silence is not a yes","A smile, silence or a short reply doesn’t mean yes. Think about power. If your team lead makes a comment about your body, how easy is it to say, “Please stop”? He writes your review. He decides your projects."],
["Once can be enough","Behaviour doesn’t need to repeat. One serious act can be sexual harassment. Smaller acts can also add up, as they did for Kavya."],
["What is not harassment","Not everything uncomfortable is sexual harassment. Honest feedback on work, a firm deadline or a disagreement about a design is part of the job. A manager can be strict and still be respectful."]]},
{k:"cards",h:"When work itself is used as pressure",p:"The Act also names five situations. If any of them comes with sexual behaviour, it may amount to sexual harassment.",c:[
["A promise","“Be nice to me, and I’ll put your name on the launch team.” Better treatment is offered in return."],
["A threat about work","“Say no, and you’ll be checking paint samples all year.” Worse treatment is threatened."],
["A threat about the future","“Your contract ends in March. Think about that.” Her job, now or later, is put at risk."],
["A hostile workplace","Comments, jokes or staring make it hard to do her work, or make the place feel frightening or offensive. This is what happened to Kavya."],
["Humiliation","She is treated in a degrading way that could harm her health or safety. For example, sexual rumours are spread about her after she says no."]]},
{k:"sort",h:"Game: traffic lights",p:"Read each situation and choose a light. Green means it’s fine. Amber means stop and check. Red means it’s likely to be sexual harassment.",b:[["Green","#2E7D4F"],["Amber","#B86E00"],["Red","#C23B33"]],i:[
["“Your clay model is excellent. The shoulder line is so clean.”",0,"This is praise for her work. It is specific and professional."],
["A manager tells an engineer, “This report has errors. Please fix it by six.”",0,"This is work feedback. It may feel uncomfortable, but it isn’t sexual."],
["“You look nice today,” said once, to a colleague you know well.",1,"It could be fine. Look at her reaction, your position and how often you say it. If you’re not sure, talk about work."],
["A colleague asks her out for coffee. She says no. He says, “No problem,” and never asks again.",0,"He asked once, accepted the answer and moved on. Asking again and again would change the light."],
["A team lead asks her out for the fourth time. She has given an excuse each time.",2,"Four excuses are an answer. He is also senior to her, which makes it harder for her to say no."],
["Someone puts a hand on a colleague’s shoulder to get her attention in a noisy workshop.",1,"There may be no sexual meaning, but touch may be unwelcome. Wave, or call her name."],
["A sexual meme is shared in the project chat group. Most people react with a laughing emoji.",2,"Showing sexual content is on the Act’s list. Laughing emojis don’t show that everyone welcomed it."],
["A vendor says to a buyer, “I’ll give you a better price if you have dinner with me alone.”",2,"This is a request with a reward attached. It counts even though he works for another company."],
["A manager calls a team member at 11 at night about a machine that has stopped.",1,"A real emergency can be fine. If late calls become personal or regular, the light turns red."],
["In a review, someone says, “This car has better curves than our new intern.”",2,"This is a sexually coloured remark. It’s aimed at a person, and everyone in the room hears it."]]},
{k:"quiz",h:"Check: recognise it",q:[
{q:"Rahul says, “I had no bad intention, so it can’t be harassment.” What is the best reply?",a:["That’s right. Intention decides everything.","What matters most is whether the behaviour was unwelcome.","It’s only harassment if you do it twice.","It’s only harassment if you touched her."],c:1,f:"The law looks at whether the behaviour was unwelcome. Intention doesn’t cancel the effect."},
{q:"Which of these is NOT an example of sexual harassment?",a:["Sending a sexual joke to a team group","Hinting that a promotion depends on a date","Giving strict feedback on a late drawing","Asking personal questions about her private life after she says stop"],c:2,f:"Strict feedback about work is part of a manager’s job, as long as it is respectful."}]}]},

{t:"Where work happens",s:[
{k:"film",h:"Film: The long drive",shots:[
["road",[],[[N,"Six months later, Navyan Motors is testing its new car on the highway to Pune. Anita Joseph, a test engineer, is in the back seat with her laptop."]]],
["car",[["anita",1130,.4,-.4,1],["sameer",560,.6,.5,1]],[[N,"Beside her is Sameer Khanna. He works for the company that supplies our brakes."],["sameer","Four hours together! They should give us music and a candle."],["anita","Let’s record the brake temperature every twenty minutes, please."]]],
["car",[["anita",1130,-.3,.7,1],["sameer",560,.7,.7,1]],[[N,"After an hour, he moves his bag to the floor and sits closer."],["sameer","You’re always looking at that laptop. Are you married? No? How is that possible?"],["anita","I’d like to talk about the test."],["sameer","Relax. We’re not in the office now."]]],
["road",[],[[N,"We’re not in the office now. Remember that sentence. Many people believe it changes the rules."]]],
["canteen",[["anita",560,-.5,.5],["arjun",1040,-.1,-.6]],[[N,"At the tea stop, Anita’s colleague Arjun arrives in the second car."],["arjun","Are you all right? You look tired."],["anita","Can I ride with you for the rest of the way? I don’t want to sit there."],["arjun","Of course. I’ll move the data logger. You don’t have to explain anything now."]]],
["car",[["anita",560,.1,.3,1],["arjun",1130,.2,-.4,1]],[["anita","He doesn’t even work for us. And we’re on a highway. Who would I complain to?"],["arjun","I’m not sure. But this is a work trip, so I think it counts. Let’s find out together."]]],
["office",[["anita",560,.2,.6],["sunita",1040,.4,-.6]],[[N,"The next morning, they find out. Sunita Rao is the Presiding Officer of the Internal Committee."],["sunita","A test drive is work. A car arranged by the company is part of the workplace. And you can come to us, even if he works for another company."],["anita","I thought I would have to just live with it."],["sunita","No. You don’t."]]]]},
{k:"talk",h:"The workplace is bigger than the office",set:"road",p:[
["Any place you go for work","The Act says that a workplace includes any place you visit because of your job. Our office, of course. But also a supplier’s factory, a dealer’s showroom, a hotel, an auto show and a test track."],
["The journey too","Transport provided by the employer is included. That means the company bus, a cab booked by the company and a test car."],
["Work events","A team dinner, a dealer conference or a launch party is connected to work. The music and the food don’t change the rules."],
["The screen","Work also happens in video calls, chat groups and messages. If you work from home, your home can be part of the workplace. The question is simple. Is this contact connected to work?"],
["People from outside","The person who harasses may be a customer, a vendor or a dealer. In December 2025, the Supreme Court made it clear that a woman can go to the committee at her own workplace, even if he works somewhere else."]]},
{k:"sort",h:"Game: does the policy travel?",p:"For each place, decide if the POSH Act is likely to apply.",b:[["Applies","#14555E"],["Probably not","#6B5A4A"]],i:[
["A company cab at 9 at night, after a late meeting.",0,"Transport provided by the employer is part of the workplace."],
["A dealer’s showroom that you visit for training.",0,"You are there because of your job."],
["A hotel lobby during the Delhi auto show.",0,"The trip is for work, so places you visit on it are included."],
["A video call where a colleague makes sexual comments about your room.",0,"It is a work call. Working from home doesn’t remove your protection."],
["A stranger’s comment at a cricket match you attend with your family.",1,"This has no link to work. It’s still wrong, and she can go to the police."],
["A private WhatsApp message at midnight from your team lead, about how you looked in the meeting.",0,"It’s a personal phone, but the contact comes from work and affects her at work."],
["An office farewell party at a restaurant.",0,"It’s a work event, even in the evening and away from the office."],
["Two neighbours argue in their apartment building. They work for different companies.",1,"There is no link to work here."]]}]},

{t:"Role-play: in the office",s:[
{k:"branch",id:"A",h:"The design review",role:"You are Arjun, a senior engineer. Kavya is a colleague. Vikram leads the team, and he is a friend of yours.",meters:["Kavya’s safety","Team trust"],start:"a1",n:{
a1:{sh:["meeting",[["vikram",420,.8,.6],["kavya",1180,-.2,-.5]]],say:[["vikram","Kavya, good work on the door panel. But with that smile, who is looking at the panel?"],[N,"Two people laugh. Kavya looks down at her drawing. Vikram looks at you, waiting for you to smile."]],q:"What do you do?",o:[
["“Let’s stay with the panel. Kavya, please go on. Tell us about the grip.”","a2",10,10],
["Say nothing now. Find Kavya after the meeting.","a3",0,0],
["Smile a little, so that the moment passes quickly.","a4",-15,-10],
["“Vikram, that is sexual harassment. Say sorry to her, right now.”","a5",-5,-5]]},
a2:{sh:["office",[["vikram",800,-.5,0,1.1]]],say:[[N,"The meeting goes back to work, and Kavya finishes her presentation. Later, Vikram stops you near the lift."],["vikram","What was that? You made me look bad. It was a joke, yaar."]],q:"What do you say to your friend?",o:[
["“I know you were joking. But she looked down and stopped talking. Comments on her looks don’t belong in a review.”","a6",10,10],
["“Sorry, I was stressed. Forget it.”","a7",-10,-5],
["“You’re right, it was small. But be careful, people complain these days.”","a7b",-10,-10]]},
a3:{sh:["canteen",[["kavya",800,-.6,.1,1.1]]],say:[[N,"You find Kavya in the canteen. Her tea has gone cold."],["kavya","It’s not only today. It’s every week. I’ve started missing the reviews."]],q:"What do you say?",o:[
["“I’m sorry. I saw it, and I should have said something. What would help you now?”","a8",15,10],
["“I’ll go to HR right now and complain for you.”","a9",-5,0],
["“He’s like that with everyone. He doesn’t mean anything.”","a10",-20,-10]]},
a4:{sh:["meeting",[["vikram",420,1,.6],["kavya",1180,-.8,-.2]]],say:[[N,"Kavya sees you smile. So does Vikram."],["vikram","See? Arjun agrees! If the next panel is this pretty, dinner is on me. Just the two of us."],[N,"The room is quiet now. Kavya is gathering her papers."]],q:"The comment has become worse. What now?",o:[
["“No, Vikram. That’s not all right. Let’s take five minutes.”","a4b",10,10],
["Look at your laptop and wait for the next topic.","xa1",-20,-15]]},
a4b:{sh:["office",[["kavya",800,-.4,.2,1.1]]],say:[[N,"In the break, you find Kavya near the window."],["kavya","You laughed the first time."]],q:"How do you answer?",o:[
["“Yes, I did. It was wrong, and I’m sorry. What do you need from me now?”","a8",10,10],
["“I was only being polite. And I stopped him, didn’t I?”","a10",-15,-10]]},
a5:{sh:["office",[["kavya",800,-.7,.2,1.1]]],say:[[N,"The room freezes. Vikram walks out. Within an hour, the whole floor is talking about it. Kavya comes to your desk."],["kavya","I know you wanted to help. But now everyone is asking me questions. I wish you had asked me first."]],q:"What do you say?",o:[
["“I’m sorry. I took the decision away from you. What would help now?”","a8",10,10],
["“I was only defending you. You should be thankful.”","xa2",-20,-10],
["“Don’t worry. I’ll tell everyone your side of the story.”","xa3",-15,-15]]},
a6:{sh:["office",[["vikram",800,-.2,.3,1.1]]],say:[["vikram","She stopped talking? I didn’t notice that. All right. I’ll watch it."],[N,"He seems to mean it. It would be easy to stop here."]],q:"What is your next step?",o:[
["Check on Kavya in private. Tell her what you saw, and ask how she is.","a8",10,5],
["Leave it. Vikram understands now, and Kavya didn’t ask for help.","xa4",-5,0]]},
a7:{sh:["meeting",[["vikram",420,.9,.6],["kavya",1180,-.8,-.4]]],say:[[N,"Vikram pats your arm and smiles. The next week, he makes another joke about Kavya. This time he looks at you first, and you both know that you won’t say anything."]],q:"You have one more chance. What do you do?",o:[
["Speak to Kavya today. Tell her that you saw it, and offer to support her.","a8",10,10],
["Keep the peace. You have to work with Vikram every day.","xa1",-20,-10]]},
a7b:{sh:["meeting",[["vikram",420,.6,.6],["arjun",1180,-.3,-.5]]],say:[[N,"Vikram learns the wrong lesson. In the next meeting, he says, “Careful, everyone. You can’t say anything these days!” People laugh. Kavya hears that complaining is a joke here."]],q:"What do you do?",o:[
["Tell Vikram, in private: “I said that badly. The problem isn’t complaints. The problem is the comments.”","a6",10,10],
["Say nothing. He has at least stopped commenting on her smile.","xa4",-10,-10]]},
a8:{sh:["canteen",[["kavya",800,-.1,.1,1.1]]],say:[["kavya","I’ve been writing things down. Dates, and what he said. But if I complain, will everyone know? Will I lose the project?"]],q:"What do you tell her?",o:[
["“The committee has to keep it confidential. Sunita Rao can explain your choices, and I can be a witness. You decide.”","xa5",20,15],
["“Don’t put it in writing. I’ll ask HR to talk to him quietly.”","xa6",-5,0],
["“Yes, people will know. Think about your career first.”","a10",-25,-10]]},
a9:{sh:["canteen",[["kavya",800,-.8,0,1.1]]],say:[["kavya","Please don’t! I haven’t decided anything. If you go now, he’ll know that it came from me."]],q:"What do you do?",o:[
["“You’re right. I won’t do anything without you. Can I tell you what the choices are?”","a8",15,10],
["Go anyway. This has to be stopped, even if she’s scared.","xa3",-20,-10]]},
a10:{sh:["canteen",[["kavya",800,-.9,-.6,1.1]]],say:[[N,"Kavya’s face closes."],["kavya","You’re right. Forget I said anything."],[N,"She picks up her bag."]],q:"Do you let her go?",o:[
["“Wait. That was the wrong thing to say. I believe you, and I’m sorry.”","a8",10,5],
["Let her go. She needs some time.","xa1",-15,-10]]},
xa1:{end:"poor",h:"Kavya leaves",sh:["office",[["vikram",420,.3,.4],["arjun",1180,-.7,-.3]]],say:[[N,"Two months later, Kavya resigns. In her last email she writes, “Everyone saw it. Nobody said anything.” Vikram gets a new trainee. Her name is Priya, and it is her first job."]],l:"Silence is also a message. To Vikram it said, “Go on.” To Kavya it said, “You are alone.”"},
xa2:{end:"poor",h:"Help that hurts",sh:["office",[["kavya",800,-.9,-.5,1.1]]],say:[[N,"Kavya stops talking to you. She now has two problems, Vikram’s comments and your help. She doesn’t tell anyone else."]],l:"Support is about what she needs, not about being thanked. Ask first, then act."},
xa3:{end:"poor",h:"The secret is out",sh:["office",[["kavya",800,-.9,.4,1.1]]],say:[[N,"By evening, everyone knows. Vikram tells people that Kavya wants attention. She says that nothing happened, just to make it stop."]],l:"Privacy protects her, him and the truth. When you act without her, she loses control for a second time."},
xa4:{end:"mixed",h:"Better, but not finished",sh:["office",[["kavya",800,-.2,.1,1.1]]],say:[[N,"The comments become less frequent. But Kavya still sits far from the door, and she still misses some reviews. She never learns that you noticed, or that she has choices."]],l:"Stopping the behaviour is half of the job. The other half is asking the person affected, “How are you? What would help?”"},
xa5:{end:"good",h:"Kavya decides",sh:["icroom",[["kavya",420,.2,.5],["sunita",1180,.4,-.5]]],say:[[N,"Kavya thinks about it over the weekend. On Monday, she meets Sunita Rao and gives a written complaint. You agree to be a witness, and you don’t discuss it with anyone."],[N,"At the next review, her chair isn’t empty."]],l:"You noticed, you listened, you gave facts, and you let her decide. That is what a good colleague does."},
xa6:{end:"mixed",h:"The quiet word",sh:["office",[["vikram",800,.2,.2,1.1]]],say:[[N,"HR has a quiet word with Vikram. There is no record. He is careful for three weeks, and then it starts again. Now it is Kavya’s word against his, and time has been lost."]],l:"An informal chat can feel kinder, but it can’t protect her in the way a written complaint can. Tell her about both choices, and let her choose."}}},
{k:"talk",h:"Four ways to help when you see it",set:"meeting",p:[
["Interrupt","You don’t need to be a hero. The first way to help is to interrupt. Change the subject. Ask a work question. “Let’s stay with the panel” takes three seconds, and it can stop the moment."],
["Get support","If it isn’t safe for you to step in, ask someone else to help. It could be a manager, a colleague or a member of the committee."],
["Check in","Afterwards, talk to the person in private. Say, “I saw that. Are you all right? What would help?” Then listen. This is often the thing that people remember for years."],
["Write it down","Note the date, the time, the place and the words you heard. Your notes can help later if she makes a complaint. Don’t share them in a group chat."],
["Speak to the person","If you know him well and feel safe, talk to him later, in private. Describe what you saw, not who he is. “She stopped talking after that comment” works better than “You’re a bad person.”"]]}]},

{t:"Role-play: away from the office",s:[
{k:"branch",id:"B",h:"The dealer dinner",role:"You are Nisha, a marketing manager. Your team member Deepa is with you at a dealer conference in Jaipur. Karan owns the biggest group of dealerships in the region.",meters:["Deepa’s safety","Your integrity"],start:"b1",n:{
b1:{sh:["dinner",[["karan",560,.9,.7],["deepa",1040,-.5,.3]]],say:[[N,"It is nine in the evening. Karan has moved his chair next to Deepa’s. His hand is on the back of her chair, and then on her shoulder. She moves away."],["karan","Nisha, teach your team how to celebrate! One dance, Deepa. Tomorrow I sign the contract."]],q:"What do you do?",o:[
["“Deepa, could you help me with something outside for a minute?”","b2",20,10],
["Send Deepa a message under the table: “Are you OK? Do you want to leave?”","b3",10,5],
["Wait. The contract will be signed tomorrow, and dinner is nearly over.","b4",-20,-15],
["“Karan, take your hand off her. Now.”","b1b",5,10]]},
b1b:{sh:["dinner",[["karan",560,-.8,.7],["deepa",1040,-.6,-.2]]],say:[[N,"The table goes silent. Karan takes his hand away, and his face turns red."],["karan","I was being friendly. Is this how Navyan treats its partners?"],[N,"Deepa is looking at the door."]],q:"What matters most now?",o:[
["Walk out with Deepa. The conversation with Karan can wait.","b2",10,10],
["Calm Karan down first, so that the evening isn’t spoiled.","b4",-15,-15]]},
b2:{sh:["lobby",[["deepa",800,-.4,.1,1.1]]],say:[[N,"In the hotel lobby, Deepa lets out a long breath."],["deepa","Thank you. He has been sending me messages since the afternoon. He asked for my room number."]],q:"What do you say?",o:[
["“You’re not going back in there. Let’s get your room changed. I’ll stay with you, and then we can talk about what you want to do.”","b5",20,10],
["“Are you sure he meant it in that way?”","b6",-20,-10],
["“Wait here. I’m going to bring him out and make him say sorry.”","b7",-10,0]]},
b3:{sh:["dinner",[["karan",560,.9,.7],["deepa",1040,-.7,-.3]]],say:[[N,"Deepa reads your message under the table. Her answer comes at once: “Please get me out of here.”"]],q:"What do you do?",o:[
["Stand up and say, “Deepa, we have a call with the head office. Excuse us, everyone.”","b2",15,10],
["Reply: “OK. Ten more minutes, and we’ll both leave after the dessert.”","b4",-15,-10]]},
b4:{sh:["lobby",[["deepa",800,-.9,-.3,1.1]]],say:[[N,"When you look up again, Deepa’s chair is empty. She has left alone. In the morning, you meet her in the lobby with her suitcase."],["deepa","You were sitting right there. You saw it. You said nothing."]],q:"What do you say?",o:[
["“You’re right. I should have acted, and I didn’t. I’m sorry. I want to put it right.”","b5",10,10],
["“I understand, but this contract matters to all of us. Let’s stay professional.”","xb1",-25,-20],
["“Why didn’t you tell me that you were uncomfortable?”","b6",-15,-10]]},
b5:{sh:["lobby",[["deepa",800,-.3,.2,1.1]]],say:[["deepa","But he isn’t our employee. And it was a dinner, not the office. Does it even count?"]],q:"What do you tell her?",o:[
["“Yes. We’re here for work, and you can go to our own committee. The company has to support you.”","b8",15,10],
["“I don’t think our policy covers dealers. You could go to the police.”","b9",-10,-5],
["“The easy way is to move you to a different account. Then you’ll never see him again.”","b10",-10,-5]]},
b6:{sh:["lobby",[["deepa",800,-.9,-.6,1.1]]],say:[[N,"Deepa looks at the floor."],["deepa","It’s fine. Forget it. It’s probably my fault for being friendly."]],q:"You can see that your question hurt her. What now?",o:[
["“No. It isn’t your fault, and I asked the wrong question. Please tell me what happened.”","b5",15,10],
["“All right. If you’re sure, let’s move on.”","xb1",-20,-15]]},
b7:{sh:["lobby",[["karan",420,-.7,.6],["deepa",1180,-.9,.2]]],say:[[N,"Karan is louder than you expected. Three dealers come out to watch."],["karan","She’s lying! Ask anyone. She was laughing all evening!"],[N,"Someone has taken out a phone. Deepa steps behind a pillar."]],q:"What do you do?",o:[
["Stop. Take Deepa somewhere private, away from the crowd.","b5",10,5],
["Continue. Everyone should know what kind of man he is.","xb2",-20,-5]]},
b8:{sh:["office",[["rohit",800,-.2,0,1.1]]],say:[[N,"Back at the office, your director, Rohit, calls you in."],["rohit","Karan is eighteen per cent of our region. Can we settle this quietly? Maybe Deepa can wait until the quarter closes."]],q:"What do you say to your director?",o:[
["“No. Deepa decides about a complaint, and nobody should ask her to wait. I’ll take over the contact with Karan today, so she can keep her account and her work.”","xb3",20,20],
["“I’ll ask her to wait. It’s only six weeks.”","xb4",-25,-20],
["“I’ll move Deepa to another account today. Then everyone will be calm.”","xb5",-10,-10]]},
b9:{sh:["lobby",[["deepa",800,-.7,.1,1.1]]],say:[["deepa","So he does this at our own event, and the company can’t do anything?"]],q:"You’re not sure about your answer. What do you do?",o:[
["“I may be wrong. Let me ask Sunita from the committee, without using your name.”","b8",15,10],
["“I’m afraid not. That’s how it is with dealers.”","xb1",-20,-15]]},
b10:{sh:["lobby",[["deepa",800,-.6,.4,1.1]]],say:[["deepa","I built that account from nothing. He behaves badly, and I lose my work?"]],q:"How do you answer?",o:[
["“You’re right, that isn’t fair. You keep the account. Let’s talk to the committee about him.”","b8",15,15],
["“It’s only until things are calm. It’s best for you.”","xb5",-15,-10]]},
xb1:{end:"poor",h:"The deal is signed",sh:["dinner",[["karan",800,.9,0,1.1]]],say:[[N,"The contract is signed. Deepa asks to stop travelling, and her next review says that she “lacks drive.” The next year, Karan sits next to someone else from your team."]],l:"When a manager looks away, the harassment becomes the company’s choice."},
xb2:{end:"poor",h:"The video",sh:["lobby",[["deepa",800,-1,-.4,1.1]]],say:[[N,"By morning, the video is in four dealer groups. Deepa’s name is in the comments. She wanted to be safe. Now she is a story."]],l:"A public fight can harm the person you want to protect, and it can damage a fair inquiry. Safety first, then the process."},
xb3:{end:"good",h:"The right order",sh:["icroom",[["deepa",420,.2,.5],["sunita",1180,.4,-.5]]],say:[[N,"Rohit is quiet for a moment. Then he says, “You’re right. Tell me what you need.”"],[N,"Deepa makes her complaint that week. The company tells Karan’s firm that he can’t contact her. Deepa presents her campaign herself, to a different person at the table."]],l:"You put safety first, you gave correct facts, and you protected her work. Business came after that, and it survived."},
xb4:{end:"poor",h:"Six weeks",sh:["office",[["deepa",800,-.8,.2,1.1]]],say:[[N,"Six weeks become ten. Karan’s messages are deleted. A waiter who saw everything has changed jobs. Deepa understands exactly how much she is worth, eighteen per cent."]],l:"She normally has three months to complain. Asking her to wait puts pressure on her, and it can cost her the evidence and the time."},
xb5:{end:"mixed",h:"The wrong person moves",sh:["office",[["deepa",800,-.6,-.3,1.1]]],say:[[N,"The office is calm again. But Deepa has lost her best account, and Karan has lost nothing. Other women on the team notice who had to move."]],l:"Moving her without her request can feel like punishment. During an inquiry, she can ask for a transfer. That must be her choice."}}},
{k:"cards",h:"Before, during and after a work trip",p:"Good plans prevent problems. Open each card for small habits that make travel safer for everyone.",c:[
["Before you go","Share the plan. Who is travelling, where you’ll stay and who to call at any hour. Never ask two colleagues to share a room or a car if one of them isn’t comfortable with it."],
["At dinner or a party","Alcohol is not an excuse. Nobody has to dance, drink or stay late. If you’re the senior person, leave early enough for others to feel free to leave."],
["In the hotel","Hold meetings in the lobby or a meeting room, not in a bedroom. Don’t ask for a room number unless there is a real work reason."],
["In a car or cab","Sit where you’re comfortable. You can change cars without giving a reason. If a colleague asks to ride with you, say yes first and ask questions later."],
["When you’re back","Check in with your team. “Did anything make you uncomfortable?” is a normal question for a manager after a trip."]]}]},

{t:"The Internal Committee",s:[
{k:"talk",h:"Meet the committee",set:"icroom",p:[
["What it is","Every office with ten or more workers must have an Internal Committee, or IC. If a company has several offices or branches, each one needs its own committee. You may also hear the older name, ICC."],
["The Presiding Officer","The committee is led by a woman who works at a senior level. She is called the Presiding Officer. At our fictional company, that’s Sunita Rao, our head of quality."],
["The employee members","There must be at least two members from among the employees. They should care about women’s rights, or have experience in social work or legal knowledge. Here, one of them is Imran Sheikh from finance."],
["The external member","One member must come from outside the company. This person may work with an organisation for women’s rights, or know this subject well. Ours is Leela Thomas. She helps to keep the process fair when the people involved are powerful inside the company."],
["The balance","At least half of the members must be women. A member can serve for up to three years. The names must be displayed where everyone can see them."]]},
{k:"build",h:"Game: build a committee",p:"Navyan Motors is opening a new office in Chennai with eighty people. Choose four people to form its Internal Committee. Then check your choice against the law.",need:4,c:[
["meena","Meena Pillai","Plant finance head, senior level, 14 years here",{w:1,sr:1,emp:1}],
["joseph","Joseph Mathew","Engineer who has worked with a local legal aid group",{emp:1}],
["ritu","Ritu Shah","HR executive with a degree in social work",{w:1,emp:1}],
["farah","Farah Ali","Runs a non-profit for women’s rights in Chennai",{w:1,ext:1}],
["rohit","Rohit Bansal","Regional director. He says, “I’ll keep things quiet.”",{emp:1,bad:"Rohit wants to keep things quiet. A committee member must be fair, and must follow the process."}],
["gopal","Gopal Iyer","The company’s own lawyer from an outside firm",{bad:"Gopal is paid to defend the company, so he isn’t an independent external member."}]]},
{k:"cards",h:"What the committee can and must do",p:"The committee has real powers and strict duties. Open each card.",c:[
["It can call people and documents","During an inquiry, it has some of the powers of a civil court. It can call witnesses, ask questions under oath and ask for documents such as emails, chat records and camera footage."],
["It must hear both sides","Both people get a fair chance to speak, to show evidence and to name witnesses. At least three members, including the Presiding Officer, must be present when the inquiry is held."],
["It works without lawyers","Neither person can bring a lawyer into the committee’s proceedings. This keeps the room simpler and less frightening for both sides."],
["It must keep it confidential","Names, statements and results can’t be shared. This applies to the committee, to both people, to witnesses and to anyone who handles the case."],
["It recommends, and the company acts","The committee writes a report with its findings and recommendations. The employer must then act on them within sixty days."],
["It reports every year","The committee sends a yearly report with the number of cases. It has no names in it. The company must also include this information in its own annual report."]]},
{k:"talk",h:"If there is no committee, or it is not enough",set:"office",p:[
["Small workplaces","What if a workplace has fewer than ten workers? Or what if the complaint is against the employer himself? Then she can go to the Local Committee, which is set up by the District Officer."],
["SHe-Box","There is also a government website called SHe-Box. A woman can file a complaint there, and it’s sent to the right committee. Companies are being asked to register their committee details on it."],
["The police","Sexual harassment can also be a crime. She has the right to go to the police at any time. If she wants to do that, the employer must help her. The committee and the police are not an either-or choice."],
["What the company must do","The company must provide a safe workplace, display the rules and the committee’s names, train people regularly and support the committee. A company that doesn’t form a committee can be fined up to fifty thousand rupees. A second offence can cost it double, or even its licence."]]},
{k:"quiz",h:"Check: the committee",q:[
{q:"Who must lead the Internal Committee?",a:["The head of HR","A woman employed at a senior level","A lawyer from outside the company","The most senior director"],c:1,f:"The Presiding Officer is a woman who is employed at a senior level."},
{q:"Why does the law ask for an external member?",a:["To represent the company in court","To reduce the work of the HR team","To bring independence and knowledge of the subject","To inform the police"],c:2,f:"An outside view helps to keep the process fair, especially when senior people are involved."},
{q:"A branch has forty people. Its head office in another city has a committee. What does the branch need?",a:["Nothing. The head office committee is enough.","Its own Internal Committee","One HR contact person","A committee only after the first complaint"],c:1,f:"Each office or branch with ten or more workers needs its own committee."}]}]},

{t:"The complaint journey",s:[
{k:"film",h:"Film: Inside the committee room",shots:[
["office",[["kavya",800,-.1,.1,1.1]],[[N,"Let’s go back to Kavya. She has decided to complain. She has never done anything like this, and her hands are cold."],["kavya","I’ve written down five dates, what he said and who was in the room. Is that enough?"]]],
["icroom",[["sunita",480,.4,.6],["kavya",1120,-.2,-.6]],[["sunita","It’s a good start. Your complaint must be in writing. If you had trouble writing it, we would have to help you."],["kavya","What happens to me while you look into it? He is my team lead."],["sunita","You can ask us for protection during the inquiry. You or he could be moved. You could take up to three months of extra leave. Or we can ask that he doesn’t write your performance review."],["kavya","I don’t want to leave my project."],["sunita","Then we’ll recommend that someone else does your review, and that he doesn’t lead your meetings for now."]]],
["office",[["vikram",800,-.6,.1,1.1]],[[N,"Within seven working days, Vikram receives a copy of the complaint. He has ten working days to reply in writing."],["vikram","Harassment? I made some jokes! Everyone makes jokes!"],[N,"Vikram is angry, and he’s also afraid. He has rights too. He can answer, show evidence and name witnesses. He must not contact Kavya about the case, or try to influence anyone."]]],
["icroom",[["sunita",330,.1,.5,.9],["imran",800,.1,.1,.9],["leela",1270,.1,-.5,.9]],[[N,"The committee meets both of them, separately and calmly. It also speaks to three witnesses."],["leela","Vikram, you say that they were jokes. After the first one, what did Kavya do?"],["imran","Two witnesses say that she stopped talking. They also say that she stopped coming to reviews."],[N,"Vikram has no quick answer. For the first time, he is looking at it from her chair."]]],
["icroom",[["arjun",800,-.2,0,1.1]],[[N,"Arjun is one of the witnesses. It isn’t easy for him. Vikram has been his friend for eight years."],["arjun","I’ll tell you what I heard, and what I saw. I should have spoken sooner."]]],
["icroom",[["sunita",480,.2,.6],["leela",1120,.2,-.6]],[[N,"The inquiry must finish within ninety days. The report is ready within ten days after that. In this case, the committee finds that the complaint is proved."],["sunita","We recommend a written apology, a warning on his record, no promotion this year, and counselling. He should no longer lead this team."],[N,"The company must act within sixty days. If either person disagrees, they can appeal within ninety days."]]],
["showroom",[["kavya",560,.7,.5],["arjun",1040,.6,-.5]],[[N,"Kavya’s door panel is now inside a car that you can buy."],["kavya","People ask me if it was worth it. It was hard. But I’m still here, and I’m still designing."]]]]},
{k:"order",h:"Game: put the journey in order",p:"Tap the steps in the order they happen.",i:[
["She gives a written complaint","Normally within 3 months of the incident, or of the last one in a series"],
["The respondent gets a copy","Within 7 working days"],
["The respondent replies in writing","Within 10 working days"],
["The committee holds the inquiry","Finished within 90 days"],
["The committee gives its report","Within 10 days after the inquiry"],
["The employer takes action","Within 60 days"],
["Either person can appeal","Within 90 days"]]},
{k:"talk",h:"Questions people are afraid to ask",set:"canteen",p:[
["“What if I’m late?”","She should normally complain within three months. If something prevented her, the committee can add up to three more months. It must write down its reasons. So if you’re not sure, talk to the committee anyway."],
["“Do I have to go through an inquiry?”","Not always. Before the inquiry begins, she can ask for conciliation. That means settling the matter with the committee’s help. It is only possible if she asks for it. Money can’t be the basis of the settlement, and nobody can push her into it."],
["“What if I can’t prove it?”","Not being able to prove a complaint doesn’t make it false. Many incidents have no witness. Action against her is possible only if the committee finds that she lied on purpose or used forged documents. That is a high bar, and it needs an inquiry of its own."],
["“What if she can’t complain herself?”","If she is ill, or can’t write a complaint, someone else can do it for her. This could be a relative, a friend or a colleague, depending on the reason. In some cases, her written consent is needed."],
["“What can happen to him?”","The result depends on the case. It can be a written apology, a warning, loss of a promotion or pay rise, counselling or losing the job. The committee can also recommend that money is paid to her from his salary."],
["“Will he be punished before the inquiry?”","No. A complaint is the start of a fair process, not the result. Until it’s finished, we call him the respondent, and we don’t call him guilty."]]},
{k:"sort",h:"Game: can I share this?",p:"A complaint is being looked into on your floor. Decide if each action is all right, or if it breaks confidentiality.",b:[["All right","#2E7D4F"],["Breaks confidentiality","#C23B33"]],i:[
["You tell the committee what you saw.",0,"This is exactly where your information should go."],
["You ask a colleague, “Did you hear who complained?”",1,"Even a question spreads the story. Don’t start it, and don’t pass it on."],
["You post “Stay strong, K!” in the team group.",1,"It’s kind, but it tells everyone who she is."],
["You tell a friend at another company, without names, “We did a POSH course today.”",0,"This has nothing to do with the case."],
["You save your own notes of what you saw, in case the committee asks.",0,"Notes made at the time are useful. Keep them private."],
["A manager warns another department, “Don’t hire him, there’s a case.”",1,"This shares his identity and damages him before there is any result."],
["The company says, “Two complaints were received and closed this year.”",0,"Numbers without names or details are allowed."]]},
{k:"quiz",h:"Check: the journey",q:[
{q:"The committee can’t find enough evidence to prove a complaint. What does this mean?",a:["The complaint was false, and she must be punished.","It isn’t proved. That alone doesn’t make it false.","The case must go to the police.","She must say sorry to him."],c:1,f:"Lack of proof is not proof of a lie. Action against her needs clear evidence that she lied on purpose."},
{q:"During the inquiry, Kavya wants to stay on her project. What can she ask for?",a:["That Vikram is dismissed at once","That someone else writes her performance review","That the committee gives a result in one week","That Vikram’s name is announced"],c:1,f:"She can ask for protection such as a transfer, leave, or a different reviewer. Punishment comes only after the findings."},
{q:"Who can ask for conciliation?",a:["The respondent","The HR head","The woman who complained","The Presiding Officer"],c:2,f:"Only she can ask for it, before the inquiry begins. Money can’t be the basis of the settlement."}]}]},

{t:"Role-play: messages after work",s:[
{k:"branch",id:"C",h:"The other side of the screen",role:"This time, look from the other side. You are Dev, a senior planner who works from home. Priya joined your team two months ago. You think that you’re being friendly.",meters:["Priya’s comfort","Your respect"],start:"c1",n:{
c1:{sh:["chat",[["dev",420,.7,.4]],{msg:[["dev","Great presentation today!"],["dev","You looked lovely in blue"],["priya","Thanks. I’ll send the report tomorrow."]]}],say:[[N,"It is 10:40 at night. You sent Priya two messages, and she sent back one line about work."]],q:"What do you do next?",o:[
["Read her reply again. Write: “Sorry, that was a personal comment. Tomorrow is fine for the report.”","c6",20,20],
["“Still working? Turn on your camera, let’s talk for a bit.”","c2",-20,-10],
["Put the phone away and leave it there.","c3",5,0]]},
c2:{sh:["chat",[["dev",420,.2,.4]],{msg:[["priya","Thanks. I’ll send the report tomorrow."],["dev","Still working? Turn on your camera, let’s talk"],["","Seen 10:52 pm"]]}],say:[[N,"She has read it. There is no reply. Ten minutes pass."]],q:"What does her silence mean to you?",o:[
["It’s an answer. Stop, and don’t write again tonight.","c3",10,5],
["She may be shy. Send: “Hello?? Are you ignoring me?”","c4",-20,-15]]},
c3:{sh:["home",[["dev",800,-.1,.2,1.1]]],say:[[N,"The next day, Priya keeps her camera off. She answers your questions in the group, and never in private. You feel that something has changed."]],q:"What do you do?",o:[
["Ask Arjun, a colleague you trust, how it may look from her side. Don’t use her name.","c5",5,10],
["Write to her: “Did I do something wrong? Don’t be so cold.”","c4",-20,-15],
["Keep to work topics, in work hours, in the group.","c6",15,10]]},
c4:{sh:["chat",[["dev",420,-.4,.4]],{msg:[["dev","Don’t be so cold"],["priya","Please message me only about work, and only in work hours."]]}],say:[[N,"This time her answer is very clear. It probably took her a long time to write it."]],q:"How do you answer?",o:[
["“Understood. I’m sorry. It won’t happen again.”","c6",20,20],
["“It was a compliment! You’re making a big thing out of it.”","c7",-25,-20],
["“OK.” Then leave her name off the new project. It’s easier for both of you.","xc1",-25,-25]]},
c5:{sh:["office",[["arjun",800,.1,0,1.1]]],say:[["arjun","You’re senior to her. If you send something personal at night, how easily can she say stop? She may be wondering if it will hurt her review."]],q:"That is hard to hear. What do you do?",o:[
["Send one short apology in work hours, and then change what you do.","c6",20,20],
["Go to her desk on office day, and explain that you’re a nice person.","c4b",-15,-10]]},
c4b:{sh:["office",[["dev",420,.4,.6],["priya",1180,-.8,.4]]],say:[[N,"You stand next to her chair and explain for ten minutes. Priya looks at her screen and nods. Everyone nearby is listening."],["priya","It’s fine. I have a meeting."]],q:"She walks away quickly. What now?",o:[
["Accept that you’ve made it harder. Stop all personal contact, and ask HR for guidance.","c6",10,10],
["Follow her. She has to understand you.","c7",-25,-20]]},
c6:{sh:["home",[["dev",800,.2,.1,1.1]]],say:[[N,"You keep to it. A month passes, and the team works well. Then you get an email from the committee. Before that night, Priya had already saved your older messages, and she has now made a complaint."]],q:"How do you react?",o:[
["Reply in writing within the time given. Be honest about the messages, and don’t contact Priya.","xc2",15,20],
["Send Priya a kind message: “Can we settle this between us?”","xc3",-25,-20],
["Delete the messages, so that there is nothing to discuss.","xc3",-20,-25]]},
c7:{sh:["office",[["dev",800,-.8,0,1.1]]],say:[[N,"On Thursday, you receive a copy of a written complaint from the committee. Your messages are attached. You have ten working days to reply."]],q:"What is your first step?",o:[
["Write an honest reply, keep every message, and speak only to the committee.","xc4",0,10],
["Ask three teammates to say that you’re a good person and that she overreacts.","xc3",-15,-20]]},
xc1:{end:"poor",h:"Quiet revenge",sh:["home",[["priya",800,-.9,.1,1.1]]],say:[[N,"Priya sees the project list. She understands the message. When she complains, she reports two things, your messages and what happened after she said no."]],l:"Punishing someone because she set a limit makes everything more serious. It’s a threat to her work, and the Act names it."},
xc2:{end:"good",h:"Taking responsibility",sh:["icroom",[["dev",420,-.1,.5],["sunita",1180,.2,-.5]]],say:[[N,"You tell the committee, “I wrote those messages. I didn’t see how they felt to her. I see it now.” There is a result, and it isn’t pleasant. But the process is fair, and Priya stays in the team without fear."]],l:"Good people can cross a line. What matters is that you notice early, stop, say sorry once, and respect the process."},
xc3:{end:"poor",h:"Now it is worse",sh:["icroom",[["leela",420,-.3,.5],["dev",1180,-.9,-.3]]],say:[["leela","You contacted people about this case, or you removed messages. Priya still has her copies."],[N,"What started as three messages is now also about interfering with an inquiry."]],l:"After a complaint, don’t contact her, don’t collect supporters and don’t delete anything. Speak only to the committee."},
xc4:{end:"mixed",h:"A fair hearing",sh:["icroom",[["dev",420,-.4,.5],["sunita",1180,.1,-.5]]],say:[[N,"Your honest reply helps the committee to understand. But the messages after she said “only about work” are hard to explain. The committee recommends a written apology, a warning and counselling."]],l:"You had several chances to stop. A short reply was the first sign, silence was the second and her clear words were the third."}}},
{k:"cards",h:"The three-question check",p:"Before you send a message or make a comment, ask yourself three questions.",c:[
["Is it about work?","If it’s about her body, clothes or private life, stop there. “Great presentation” is enough."],
["Would I say it to anyone?","Would you write the same words to a senior director, or with your family reading over your shoulder? If not, don’t send it."],
["Can she easily say no?","If you write her review, choose her projects or have been here much longer, “no” is hard for her. Make it easy, or don’t ask."]]}]},

{t:"Your part",s:[
{k:"film",h:"Film: A year later",shots:[
["showroom",[["priya",480,.7,.6],["kavya",1120,.8,-.6]],[[N,"One year later, there is a new trainee in the design team. It’s her first day."],["kavya","Welcome! I’m Kavya. I led the interior of this car."]]],
["meeting",[["rohit",420,.6,.6],["priya",1180,.2,-.4],["arjun",800,.2,-.4]],[[N,"In her first review, someone senior makes a comment."],["rohit","Ah, the design team is getting more beautiful every year!"],["arjun","Let’s stay with the design. Priya, please show us your idea."],[N,"It takes three seconds. Nobody laughs. Rohit nods."],["rohit","Fair point. Sorry, Priya. Please go on."]]],
["showroom",[["kavya",330,.8,.4,.9],["priya",800,.9,0,.9],["arjun",1270,.7,-.4,.9]],[[N,"The law gives us a committee, a process and dates. But most of the time, respect depends on small moments like that one."],[N,"One of those moments may come to you this week. Now you know what to do."]]]]},
{k:"rapid",h:"Game: myth or fact?",p:"You have twelve seconds for each statement. Choose quickly, and learn from the answer.",i:[
["If she didn’t say no, it was welcome.",0,"Silence, a short reply or walking away can all show that it was unwelcome."],
["A single incident can be sexual harassment.",1,"It doesn’t need to repeat."],
["The rules don’t apply at an office party.",0,"A work event is part of the workplace."],
["An intern can complain to the committee.",1,"Interns, trainees, contract workers and visitors are protected."],
["If a complaint isn’t proved, she will be punished.",0,"Only a complaint that is false on purpose can lead to action."],
["The committee must hear the respondent too.",1,"Both sides get a fair chance."],
["HR can ask her to settle for money.",0,"Money can’t be the basis of conciliation, and only she can ask for it."],
["She can go to the police and to the committee.",1,"She doesn’t have to choose one of them."],
["The person must be an employee of the same company.",0,"Vendors, dealers and customers are covered as well."],
["You can support a colleague without knowing every rule.",1,"Listen, believe that it’s serious, and bring her to the right people."]]},
{k:"reflect",id:"pledge",h:"One thing you will do",p:"Choose one small action for the next two weeks. For example: “If someone comments on a colleague’s looks in a meeting, I’ll bring us back to work.”",hint:"Write it as: “When … happens, I will …”. It will be printed on your certificate if you wish."},
{k:"talk",h:"What to remember",set:"road",p:[
["See it","Ask if it’s unwelcome, not if it was meant well. Look for silence, short replies and avoidance."],
["Remember where work happens","Offices, cars, hotels, dealer showrooms, parties and screens. If you’re there because of work, the rules travel with you."],
["Support the person","Interrupt if it’s safe. Check in. Give facts. Let her decide."],
["Know the committee","A written complaint, normally within three months. An inquiry within ninety days. Confidential from start to finish."],
["Start now","You don’t have to be perfect. You have to notice, and to do one small thing. Good luck with the test."]]}]},

{t:"Final test",s:[
{k:"final",h:"Final test",pass:80,q:[
{q:"A dealer sends a sales executive repeated messages about her looks during a product launch in Goa. Which statement is correct?",a:["It’s outside the policy, because he is not an employee.","It’s outside the policy, because it happened in Goa.","She can complain to her own company’s committee.","She can complain only to the dealer’s company."],c:2,f:"The launch is work, and she can go to the committee at her own workplace."},
{q:"What does “unwelcome” mean in practice?",a:["She said the word “no” clearly.","She didn’t want the behaviour, even if she only showed it through silence or avoidance.","He knew that it was wrong.","Someone else was offended by it."],c:1,f:"People show it in many ways, especially when the other person has more power."},
{q:"Your manager says, “Join me for dinner alone, and I’ll recommend you for the Germany project.” Which situation is this?",a:["A normal work invitation","A promise of better treatment in return","Feedback on performance","A private matter between two adults"],c:1,f:"A reward linked to a personal demand is one of the situations named in the Act."},
{q:"You see a colleague become quiet after a comment about her body in a meeting. What is the best first action?",a:["Tell the story to your team at lunch","Bring the meeting back to work, and check on her later in private","Send a complaint in her name","Wait to see if it happens again"],c:1,f:"Interrupt, then check in. Let her decide the next step."},
{q:"Which group meets the law’s basic rules for a committee?",a:["Three male directors and the HR head","A senior woman as Presiding Officer, two employees and one external member, with at least half women","Two lawyers and one HR executive","The CEO and four team leads"],c:1,f:"A senior woman leads, with at least two employee members and one external member. At least half must be women."},
{q:"By when should a complaint normally be made?",a:["Within 7 days","Within 1 month","Within 3 months of the incident, or of the last one in a series","Within 1 year"],c:2,f:"The committee can add up to three more months if something prevented her from complaining in time."},
{q:"How long does the committee have to finish its inquiry?",a:["30 days","60 days","90 days","180 days"],c:2,f:"The inquiry must be completed within 90 days."},
{q:"A complaint isn’t proved. The respondent wants action against the woman. What should the committee do?",a:["Punish her, because the complaint failed","Take action only if an inquiry shows that she lied on purpose or used forged documents","Ask her to pay him","Close the file and announce her name"],c:1,f:"Failing to prove a complaint doesn’t make it malicious."},
{q:"During an inquiry, a teammate asks you, “You were a witness, right? What did she say?” What do you answer?",a:["“I’ll tell you, but keep it secret.”","“I can’t talk about that.”","“Ask her yourself.”","“She has a strong case.”"],c:1,f:"Witnesses must keep it confidential too."},
{q:"Which of these can a woman ask for while the inquiry is going on?",a:["His immediate dismissal","Up to three months of leave, or a transfer","A cash payment","A public apology"],c:1,f:"She can ask for protection such as leave, a transfer or a different person to review her work."},
{q:"A manager hears that a client touched his team member at a dinner. What should he do first?",a:["Ask her to wait until the deal is closed","Make sure she is safe, listen to her, and explain her choices","Move her to another account","Call the client and settle it"],c:1,f:"Safety and listening come first. She decides about the complaint, and she shouldn’t lose her work."},
{q:"You receive a copy of a complaint against you. What is the right response?",a:["Call her and explain","Delete old messages","Reply in writing to the committee, keep all records and don’t contact her","Ask your friends to write letters about her"],c:2,f:"You have a right to be heard. Use the process, and don’t interfere with it."},
{q:"Who can start a conciliation?",a:["The employer","The respondent","The committee","The woman who complained"],c:3,f:"It is possible only at her request, before the inquiry begins."},
{q:"Which statement about video calls and chat is correct?",a:["Only messages on company phones count.","Sexual comments in work-related calls and messages can be sexual harassment.","Working from home is outside the Act.","Emojis can never be harassment."],c:1,f:"The question is whether the contact is connected to work, not which device was used."},
{q:"A company of sixty people hasn’t formed a committee. What can happen?",a:["Nothing, if there are no complaints","It can be fined up to ₹50,000","It only gets a reminder","Its employees are fined"],c:1,f:"A first offence can bring a fine of up to ₹50,000. A repeat can mean double the penalty, or loss of its licence."}]},
{k:"cert",h:"Your result"}]}];
