/* ============================================================
   WHAT EVERYBODY SAYS. One block per personality, 40 lines each.
   open = first message, pitch = the sales pitch, back = trying again, deny = not Dave.
   {s} becomes an amount of SOL and {d} becomes a number of days.
   Keep a line under about 60 characters so it fits the bubble.
   ============================================================ */
const LINES = {
suit: { open: `
Good morning dev. Circling back.
Dev, quick question.
Hello dev, hope this DM finds you.
Dev, do you have a sec to sync?
Dev, I was told you are the decision maker.
Reaching out about an exciting opportunity: me.
Dev, per nobody's request, check DM.`, pitch: `
I have a slide deck. It is one slide.
We offer synergy at {s} SOL.
My team of professionals is just me.
I would love 5 minutes of your wallet.
Our KPIs are up. Do not ask which.
Let us align on you paying me.
I have an MBA. My Big Audience.
We are a full service agency with no services.
Our onboarding fee is {s} SOL. So is offboarding.
I will put 50k organic members on your calendar.
We leverage leverage.
The proof of pump is attached. The attachment is not.
I manage expectations. Mostly downward.
Our retention rate is 100 percent. We keep your SOL.
I can make you trend by end of business.
Think of it as an investment in my rent.`, back: `
Per my last 11 DMs.
Bumping this to the top of your inbox.
Did this go to spam again?
I have put 30 minutes on your calendar.
Just floating this back up, dev.
Touching base about touching base.
Closing the loop. Reopening the loop.
Any update on your end? I have none on mine.
I have cc'd myself for visibility.
Dev, let us take this offline. I am outside.
My boss is asking. My boss is me.
Marking you as a warm lead. Very warm.`, deny: `
Dave is no longer with the company.
I am out of office. Please contact Not Dave.
Dave was a different department.
HR has confirmed I am not Dave.
That is Dave's signature, but my tie.` },

cowboy: { open: `
Howdy dev. Check DM.
Well well. A dev in the wild.
Dev, this town needs a pump.
Whoa there, dev. Check them DMs.
Mornin, partner. Nice little token ya got.
Dev, I tracked ya for three days.
Tip of the hat to ya, dev. Now the deposit.`, pitch: `
I wrangled 50k holders this morning.
My horse is also an investor.
Reach for the sky. That is the target.
{s} SOL and I ride at dawn.
I lasso whales, partner.
Never lost a chart. Lost a few cows.
This chart ain't big enough for two promoters.
I got a posse. It is organic.
I can round up volume by sundown.
Rode in with proof of pump and one boot.
I shoot straight. The chart does not.
My saloon is full of alpha callers.
Stake your claim for {s} SOL.
Been brandin tokens since before the railroad.
I will hang your ticker on every wanted poster.
Cattle go down. We go up. Allegedly.`, back: `
Tumbleweeds in here, dev.
I can see your campfire, dev.
Dev, the horse is getting worried.
I will wait here till sundown.
Sun went down, dev. Still here.
Dev, I am writin a sad song about ya.
Been tied to this post for {d} days.
You draw first. Or reply. Either one.
Saddle is gettin cold, partner.
The whole saloon went quiet, dev. Like you.
Sent my horse to check on ya.
Ain't nobody ever ignored me this good.`, deny: `
Ain't no Dave in this here town.
Dave? He rode out years ago.
You got the wrong cowboy, partner. I ain't Dave.
Dave's horse just looks like my horse.
I shot a man named Dave. So I can't be him.` },

grandma: { open: `
Dev, sweetie. Check DM.
Hello dear, is this the token?
Dev, you look thin. Check DM.
Yoo hoo. Dev. It is your grandmother, probably.
Dear dev, how do I send a DM? Did it send?
Sweetie, I found you on the computer.
Dev, put on a jacket and check your DMs.`, pitch: `
I baked cookies. They are {s} SOL.
My bingo club can get you trending.
In my day, pumps lasted a week.
I knitted you a green candle.
All 50k members are my grandkids.
I put {s} SOL in your birthday card. Send it back.
I keep my seed phrase on the fridge, dear.
My book club shills every Tuesday.
I pinch cheeks and I pinch liquidity.
Your chart needs soup.
I have proof of pump in my purse somewhere.
We raid after church and before lunch.
I only want {s} SOL and a phone call.
My hip says the market goes up tomorrow.
I showed your token to my doctor.
A little deposit never hurt anybody, sweetie.`, back: `
You never write, you never pump.
Dev, I am not getting any younger.
Your cookies are getting cold.
I told my whole street about you.
Are you eating? Are you replying?
Your cousin's token always answers me.
I sat by the phone for {d} days, dear.
Fine. I will just sit here in the dark.
Did you block me by accident, sweetie?
I am not mad, dev. Just disappointed.
I left the porch light on for you.
Dev, I wore my good pearls for this DM.`, deny: `
Dave? That's my grandson, sweetie. Allegedly.
This mustache runs in the family, dear.
I have never met Dave. Such a handsome boy, though.
My maiden name was not Dave either.
Grandmas can't be Dave, dear. Look it up.` },

wizard: { open: `
I foresee a pump.
Dev, the orb has mentioned you.
The stars say check DM.
Hark, dev. A message appears.
Dev, I have read your runes. Yikes.
You have been chosen. By me. Just now.
I travelled through time for this DM.`, pitch: `
I cast Volume. It costs {s} SOL.
The prophecy requires a deposit.
Your chart is cursed. I can help.
I turned a frog into a KOL.
My staff has a staff of 50.
I saw your future. I was in it, invoicing.
I summon 50k members from a hole in the ground.
One potion, two pumps, no refunds.
Any chart is green if you believe.
Abracadabra. That will be {s} SOL.
I keep the proof of pump in another realm.
My beard contains several alpha groups.
I can make resistance disappear. And your SOL.
The spell only fails on days that end in Y.
I studied charts in a tower. No windows.
Eye of newt, tongue of whale, {s} SOL.`, back: `
I foresaw you ignoring this.
The orb is on read, dev.
I will now cast Follow Up.
Dev, I know you are there. Magic.
The orb shows you scrolling past me.
Your silence has angered the moon.
I have waited {d} moons, dev.
I put a mild curse on your notifications.
Behold! The same DM again!
My owl says it was delivered.
Speak, friend, and send SOL.
I shall vanish. Okay I did not vanish.`, deny: `
Dave is but an illusion.
The scroll says Dave, but it is smudged.
I have many names. Dave is not the main one.
I turned Dave into a newt. He was not me.
You see Dave. I see a very good beard.` },

baby: { open: `
Goo goo. Check DM.
Dev. Uppies.
Me have proof of pump.
Dada? No. Dev.
Peekaboo. I see your token.
Dev, me found your wallet. It taste funny.
Hi. Me new here. To everything.`, pitch: `
First word was deposit.
I am 6 months old with 9 years experience.
Chart go up. Nap go down.
Give {s} SOL or I cry.
My playgroup is 50k strong.
I shill for milk. And {s} SOL.
Me can count to pump.
My crib has a trading desk.
Me do marketing. Me also do diaper.
All my friends is organic. And sticky.
Me drew your chart. With applesauce.
Big whale in my bath. Me know him.
Me crawl to exchange listing for you.
One bottle, one pump.
Me no have wallet. Send to my mustache.
Teething. Need {s} SOL for pain.`, back: `
WAAAH. Dev no reply.
I crawled back to this DM.
Nap over. Still waiting.
Dev, I need changing. And a deposit.
Me drop pacifier. Me drop DM.
Dev say no no? Me say again.
Me awake at 3 AM. You too, dev.
Me throw toy at your inbox.
{d} naps and still no reply.
Dev, me stood up today. To message you.
Tantrum in 3. 2. 4. What number next?
Dev, if you there, clap hands.`, deny: `
Me no Dave. Me baby.
Baby can't be Dave. Baby is baby.
This is baby mustache. Is normal.
Who Dave? Me only know milk.
Me born yesterday. Dave born 1984.` },

astro: { open: `
Dev, come in dev. Check DM.
Moon confirmed. Pay first.
Houston, we have a proposal.
Dev, I can see your token from here.
Greetings from low orbit, dev.
T minus one deposit, dev.
This is ground control. I mean, space.`, pitch: `
I am literally on the moon.
Send {s} SOL so I can get home.
Your chart is visible from space. Sadly.
Zero gravity. Zero refunds.
50k aliens are ready to ape.
Fuel is {s} SOL. I am the fuel.
Moon mission leaves when payment lands.
I planted your flag. Same fee as mine.
In space, nobody can hear you get rugged.
My rocket is a van. It still goes up.
There is no ceiling up here. I checked.
I trained for this in my garage.
Mars wants in, dev. I spoke to Mars.
The proof of pump burned up on re-entry.
We have liftoff. We do not have brakes.
Your token could be the first on Saturn.`, back: `
Signal lost? Or ignoring me?
I have 2 hours of oxygen, dev.
One small step: reply.
It is very quiet up here, dev.
Orbit number {d}. Still no reply.
Dev, I waved. Did you see me wave?
Repeating transmission. Check DM. Over.
The delay is space. The other delay is you.
I am drifting, dev. Emotionally.
Mission log, day {d}. Dev remains silent.
Dev, please advise. The snacks are gone.
I am re-entering your inbox at high speed.`, deny: `
Negative, dev. There is no Dave on this crew.
My name tag says Dave because of gravity.
Dave stayed on Earth. I am in space. Look.
Commander Dave? Never heard of me.
That is not Dave's voice. It is the helmet.` },

pirate: { open: `
Arr ser. Proof of pump.
Ahoy dev. Check DM.
Dev! Prepare to be boarded.
Land ho! A fresh token!
Ahoy. I smelled yer launch from the sea.
Dev, I followed a map to yer DMs.
Permission to come aboard yer inbox?`, pitch: `
The treasure is {s} SOL. Yours, to me.
I buried the proof of pump.
My crew be 50k strong and organic.
X marks the entry point.
I sail with whales, literally.
The parrot does our market making.
Me hook be great for engagement.
Yer chart needs more rum.
I raid X posts and coastal towns.
Half now, half when we reach the island.
I lost an eye watchin candles.
Me ship has no leaks. Me group does.
Every pump starts with {s} doubloons. I mean SOL.
We be a democracy. I be the captain.
Seven seas, seven alpha groups, one password.
I never rugged a soul. I plundered them.`, back: `
Dev, reply or walk the plank.
The parrot misses ye.
I be circling yer DMs.
Yer silence smells of mutiny.
The tide came back. So did I.
I put me message in a bottle. And also here.
{d} days at sea and nary a reply.
The crew be askin if ye are real.
I taught the parrot to say check DM.
I can see yer light on from the crow's nest.
Do not make me send the shanty, dev.
Me heart be sinkin, dev. Also the ship.`, deny: `
Dave be in the brig. I be someone else.
Arr, I ate the last man who called me Dave.
Dave has two eyes. Count mine.
Nay, Dave went down with his ship. Sad.
The wanted poster says Dave. Bad artist.` },

surgeon: { open: `
Your chart needs me, dev.
Dev, sit down. Check DM.
Dev, your results are in.
The doctor will DM you now.
Dev, does it hurt when I shill here?
I have seen your chart. Are you alone?
Dev, this is about your liquidity levels.`, pitch: `
Your chart is flatlining.
You need {s} SOL, stat.
I accept insurance or {s} SOL.
I trained at a very good website.
I prescribe one green candle daily.
It is just a small procedure on your wallet.
You have low volume. It runs in the token.
I can remove your holders painlessly.
I operate on trust and no sleep.
The good news is me. The bad news is {s} SOL.
Scalpel. Clamp. Deposit.
My waiting room holds 50k organic patients.
Take two raids and call me in the morning.
We had to amputate the roadmap.
Side effects include trending.
I washed my hands of the last project.`, back: `
Dev, you missed your appointment.
It is spreading, dev. Reply.
I am keeping the table warm.
Second opinion: also check DM.
Dev, I already put the gloves on.
Your chart asked for you by name.
No reply for {d} days. Checking for a pulse.
You left your wallet open. I peeked.
The anesthesia is wearing off, dev.
I am paging you. Beep. Beep.
Dev, the family is asking for updates.
You are still my favorite patient.`, deny: `
Dave is my patient. I cannot discuss it.
There is no Dr. Dave. I checked the wall.
My diploma says Dave because it is a rental.
Paging Dr. Dave? Do not look at me.
I removed the Dave. It was benign.` },

king: { open: `
50k loyal subjects, ser.
Kneel, dev. Then check DM.
By royal decree: check DM.
Hear ye, hear ye. A deposit is due.
Dev, thou mayest speak to me now.
We are pleased to notice thy token.
Bring me the dev. Oh. Hello dev.`, pitch: `
The royal tribute is {s} SOL.
My subjects are all organic.
I shall knight thy token.
The jester runs our socials.
I own a castle. It is an alt account.
Thy chart displeases me. I can fix it.
Taxes are {s} SOL. Pumps are extra.
I conquered three group chats this week.
Off with their red candles.
My crown is real. Do not touch my crown.
We rule by divine right and admin rights.
I will put thy ticker on the royal curtains.
A feast! Thou art paying.
My kingdom for {s} SOL. Seriously.
Every king needs a treasury. Fill mine.
The peasants yearn to be thy exit liquidity.`, back: `
One does not leave a king on read.
The crown awaits thy reply.
I have sent a horse to thy house.
Guards! Bump this DM.
We are not amused. We are also lonely.
The throne room echoes, dev.
{d} days of silence. A declaration of war?
I had a chair brought out for thee.
The royal thumb is tired of typing.
Thy silence has been noted by the scribe.
I decree this message unread again.
Fine. Half a kingdom. Final offer.`, deny: `
There has never been a King Dave.
Dave is the stable boy. We look alike.
We do not recognize the name Dave.
The royal portrait of Dave is a gift.
Off with the head of whoever said Dave.` },

ghost: { open: `
Dev, why you ghost me?
Boo. Check DM.
Dev... check... DM...
Dev, did you feel a cold breeze? DM.
I float into your inbox. Wooo.
Knock knock. No I just came through the door.
Do not be scared, dev. Be generous.`, pitch: `
I died waiting for your reply.
I haunt 14 alpha groups.
Boo. Also {s} SOL.
My holders are dead serious.
I can walk through paywalls.
I sheet you not, 50k members.
Your volume is a ghost town. I live there.
I offer lifetime support. After mine.
The proof of pump is on the other side.
I can possess a KOL for {s} SOL.
Dead cat bounce? I know the cat.
Eye holes are extra on this package.
We do overnight raids. Midnight sharp.
I passed away but the invoice did not.
Transparent team. Look, you can see right through.
I scare the paper hands right out.`, back: `
I am behind you, dev.
The lights flickering? That was me.
I have unfinished business: {s} SOL.
You cannot block the dead.
I moved your keys. Reply to find out where.
I wrote check DM on your bathroom mirror.
Wooo. That was the follow-up.
I have been in your walls for {d} days.
Dev, I rattled the chains. Twice.
It is cold in this sheet, dev.
Blink twice if you saw my DM.
I went to the light. It was your phone.`, deny: `
There is no Dave under this sheet.
Dave is still alive. I am a ghost. Different.
That is Dave's bedsheet. I borrowed it.
Not Dave. It is even on my badge.
Lift the sheet? No. Union rules.` },

detective: { open: `
Dev. I have some questions.
We meet again, dev. Check DM.
Dev, where were you at launch?
It was a dark and stormy DM.
Do not close this chat, dev. I have eyes.
Dev, a body was found. Of work. Yours.
Mind if I smoke out your holders, dev?`, pitch: `
I found your missing volume. {s} SOL.
All the evidence points to a pump.
I followed the money. It was mine.
The whale did it. In the pool.
I never reveal my sources. It is me.
Case closed. Invoice open.
I dusted your chart for prints. All thumbs.
My informants are 50k strong.
She walked in with a chart that would not quit.
I crack cold wallets. Legally. Ask nobody.
My rate is {s} SOL a day plus donuts.
The proof of pump is in an evidence bag.
I know who sold. I also sold.
Every token has a motive.
I took the case. Then I took the deposit.
There are no coincidences, only KOLs.`, back: `
Suspect was online 2 minutes ago.
You read this at 9:41. Curious.
I am parked outside your DMs.
The case of the silent dev, day {d}.
I am holding a newspaper. You cannot see me.
You blinked, dev. I wrote it down.
The trail went cold. So did my coffee.
I put your picture on the corkboard.
Anything you do not say can be used too.
I have string going to your last seen.
Dev, just one more thing. {s} SOL.
Rain again. No reply again.`, deny: `
I have been looking for this Dave myself.
All clues point to Dave. Weird. Moving on.
Dave had a motive. I have a mustache.
I interrogated the mirror. It was not Dave.
Case file: Dave. Status: definitely not me.` },

clown: { open: `
Honk honk. Check DM.
Dev, this is not a joke.
Knock knock. It is proof of pump.
Dev, pull my finger. It opens a DM.
Ladies, gentlemen and dev.
Smell this flower, dev. Now check DM.
Step right up, dev.`, pitch: `
I am a serious businessman. Honk.
50k members fit in my car.
I make volume out of balloons.
{s} SOL and I stop honking.
I run the whole circus. You launched it.
Pie chart? I brought actual pie.
I juggle six tokens and drop them all.
My shoes are big because my bags are.
I can twist your chart into a poodle.
Every clown in the market follows me.
My nose goes red, your chart goes green.
I tripled a token by falling on it.
The ringmaster takes {s} SOL. I am he.
I squirt water at paper hands.
Cotton candy backed. Fully audited by a monkey.
The proof of pump is behind your ear.`, back: `
Honk if you are ignoring me.
Why so quiet, dev? Honk.
I am still in the tiny car.
Sad honk.
I slipped back into your DMs. On a banana.
The balloon is losing air, dev. Like us.
I did a cartwheel for you. Nobody saw.
{d} days, {d} pies. All in my own face.
Is it the shoes? Tell me it is the shoes.
My handkerchief has no end. Neither do I.
The show must go on. So must this DM.
Honk. That was the final notice.`, deny: `
Dave is not funny. I am hilarious. See?
Who hired Dave? This is my birthday party.
You saw Dave get in the car. I got out.
I am not Dave. I am a professional. Honk.
Under this nose is another nose. Not Dave's.` },

robot: { open: `
BEEP. DEV. CHECK DM.
HELLO HUMAN DEV. I AM ROBOT.
I am not a bot. Beep.
GREETINGS. I HAVE SCANNED YOUR TOKEN. OW.
DEV DETECTED. INITIATING FRIENDSHIP.
BOOP. This is a sound robots make.
LOADING PERSONALITY... CHECK DM.`, pitch: `
ORGANIC MEMBERS: 50,000. ERROR.
INSERT {s} SOL TO CONTINUE.
I am a robot. I have a mortgage.
COMPUTING PUMP... DEPOSIT REQUIRED.
My box says fragile. So is your chart.
I passed the captcha on try {d}.
MY CODE IS CLEAN. MY BOX IS DAMP.
I RUN ON {s} SOL AND SANDWICHES.
PROOF OF PUMP: FILE NOT FOUND.
ENGAGEMENT LEVELS: YES.
I WAS BUILT IN A LAB. FINE, A GARAGE.
Do robots sweat? Asking for a robot.
UPGRADE TO PREMIUM BEEPS FOR {s} SOL.
I CAN DO 9,000 COMMENTS A MINUTE. LFG. LFG.
CALCULATING ROI... HA HA. SORRY.
MY ARMS ARE TAPE. MY HEART IS MARKETING.`, back: `
NO REPLY DETECTED. SAD MODE.
RETRY {d} OF 9,000.
It is very hot in this box, dev.
REBOOTING CONVERSATION.
PING. PING. PING. PLEASE.
BATTERY AT 4 PERCENT. SEND HELP OR SOL.
DOES NOT COMPUTE: WHY NO LIKE ME.
RUNNING BEG.EXE
SOMEONE LEFT ME IN THE RAIN. I AM SOGGY.
SYSTEM UPDATE: STILL WAITING.
ERROR 404: DEV MANNERS NOT FOUND.
I DREW A TEAR ON THE BOX, DEV.`, deny: `
DAVE NOT FOUND. STOP SEARCHING.
DAVE IS HUMAN. I AM CARDBOARD.
THE MUSTACHE IS A SENSOR.
VOICE MATCH WITH DAVE: 100 PERCENT. GLITCH.
I AM NOT DAVE IN A BOX. BEEP.` },

vampire: { open: `
Good evening dev. Check DM.
Dev, may I come in? To your DMs?
I vant to pump your token.
The night is young, dev. I am not.
Dev, I rose for this.
Leave the window open, dev. And the DMs.
Listen to the shills of the night.`, pitch: `
I only drain liquidity a little.
I have been in crypto since 1431.
{s} SOL, or one pint.
I hate red. Except that one kind.
50k members. All night owls.
I do not show up in charts either.
My castle has 40 rooms and no buyers.
I sleep in a box. So do my holders.
I turned three KOLs. They work nights now.
No garlic. No audits. No sunlight.
Your token has a lovely neck. I mean deck.
I bite, but only the dip.
Immortal hands. The strongest hold.
I have seen empires rug, dev.
My cape is lined with proof of pump.
A stake? Yes, {s} SOL. The other kind, no.`, back: `
I have waited 600 years. I can wait.
Dev, the sun is coming. Hurry.
You must invite me in, dev.
I am at your window. As a bat.
Another night, another DM, dev.
I turned into fog. Still no reply.
I have not eaten in {d} days, dev.
Your silence sucks. That is my job.
The coffin is lonely, dev.
I hung upside down thinking of you.
Do you smell garlic? Is that why?
Forever is a long time to be on read.`, deny: `
I have not gone by Dave in centuries.
Dave has a reflection. I cannot confirm mine.
Dave is in the sun right now. I am not.
The coffin says Dave because it was used.
I bit a Dave once. That explains the face.` },

viking: { open: `
DEV. WE RAID AT DAWN.
Hail dev. Check DM.
I have rowed far for this DM.
DEV. I SMELL A NEW TOKEN.
The gods told me your ticker.
I kicked down the door to your DMs.
Raise your horn, dev. Lower your guard.`, pitch: `
We raid X posts AND villages.
My longship holds 50k members.
{s} SOL or we take the goats.
Your token shall feast in Valhalla.
I pillaged a whole group chat.
My axe is called Marketing.
We do not buy the dip. We conquer it.
I carved your ticker on a big rock.
The mead is free. The pump is {s} SOL.
My cousins are organic. And very loud.
Thunder is just my notifications.
We burned the roadmap for warmth.
I wrestled a whale. It is a holder now.
Shield wall at support. AXES AT RESISTANCE.
The proof of pump is a long poem. Sit down.
No village survives our engagement.`, back: `
THE HORN HAS SOUNDED. REPLY.
We have landed on your beach, dev.
My arms are tired, dev. Reply.
The goats are asking about you.
WINTER CAME. YOU DID NOT.
I sharpened the axe {d} times, dev.
The feast is cold. I saved you a leg.
I yelled your name across a fjord.
WE ROW AGAIN. TO YOUR DMS.
Even my enemies write back, dev.
The ravens found you scrolling.
I will weep in the longship. LOUDLY.`, deny: `
DAVE? THAT IS NOT A VIKING NAME.
Dave stayed home. Dave gets seasick.
My father was not Dave. Nor am I.
The rune says Dave. It is a typo.
WE SACKED A TOWN CALLED DAVE. UNRELATED.` },

knight: { open: `
Good dev, check thy DM.
M'lord dev, a word.
I pledge my sword to thy token.
Halt! Who goes there? A dev? Perfect.
Fair dev, I have ridden through spam for thee.
Dev, a quest hath appeared.
I come bearing a scroll. It is a DM.`, pitch: `
I seek the Holy Green Candle.
My quest costs {s} SOL.
I slew a bear. Market, I think.
Thy chart needs a hero. I am cheap.
50k squires, all organic.
I took an oath and a deposit.
My armor is rented by the hour.
I shall defend thy floor. With a spoon.
The round table is a group chat.
Chivalry is dead. Marketing is {s} SOL.
I joust with paper hands.
No dragon hath survived my shilling.
This helmet was once a bucket. Still is.
A noble cause, a noble fee.
I guard the proof of pump. None may see it.
My steed is two men. Also organic.`, back: `
I shall kneel here till thou reply.
My knee hurts, dev.
Hast thou muted me?
The dragon replied faster than thee.
I stand at thy gate. The bell is broken.
{d} days in armor, dev. I must pee.
I wrote thee a ballad. It is mostly SOL.
Thy moat is deep. My DMs are deeper.
I am rusting, dev.
Shall I storm the castle or just wait?
My squire says thou art online.
I threw down my glove. Please return it.`, deny: `
Sir Dave fell in battle. I am another sir.
I know not this Dave, though he is brave.
The visor stays down. For no Dave reason.
Dave was the back half of my horse.
I swear upon my sword I am not Dave. Oops.` },

builder: { open: `
Dev, we are still building.
Dev, who did this chart? Yikes.
Hard hat on. Check DM.
Dev, you got a permit for this token?
Yep. There's your problem, dev.
Dev, I was in the area with my truck.
Somebody call about a leaky chart?`, pitch: `
I can raise your floor. {s} SOL.
Your support line is not up to code.
I poured 50k members this morning.
We build in bear markets. Slowly.
Quote is {s} SOL. It will be double.
The ceiling? We removed it.
Measure twice, shill once.
Last guy used cheap holders. Look at that.
I need {s} SOL for materials. Sandwiches.
That's a load bearing whale. Don't touch it.
Community built brick by brick. By me. Tuesday.
We can knock out that wall of sells.
Proof of pump's in the truck.
I got a guy for that. I'm the guy.
Duct tape and volume. That's the business.
Wet cement. Do not sell.`, back: `
Ran into delays. You are the delay.
I left my ladder in your DMs.
Be there between 8 and 5, dev.
Lunch is over, dev. Reply.
Crew's just standing around, dev. All of me.
Dug a hole while I waited. It's deep now.
Waiting on parts. And you.
{d} days on site. No sign of the dev.
I'm gonna need you to sign off, dev.
Dev, I already took the wall down.
The meter's running. So's the mixer.
Your doorbell works. I tested it all day.`, deny: `
Dave does drywall. I do concrete.
That's Dave's truck. I just drive it.
Dave quit. Took the good hammer.
Name's on the hat. No, the other hat.
You want Dave, try the other job site.` },

gym: { open: `
Dev. Do you even pump?
Bro. Dev. Bro. Check DM.
Dev, let us get this pump.
Dev, spot me. In your DMs.
Yo dev, your token skipped leg day.
Dev, are you using this chart?
Big fan of your gains, dev. All zero.`, pitch: `
I lift charts. {s} SOL a rep.
My proof of pump is my arms.
Never skip leg up day.
Your volume is weak. Eat something.
50k members. All natural. No bots.
One more rep. One more deposit.
I bench whales, bro.
Pre-workout, pre-sale, pre-pay.
Rest days are for rugs.
My protein shake has better liquidity.
We go up, we go down, that is one set.
Your holders need stronger hands. And wrists.
{s} SOL gets you the platinum towel.
I flexed and the chart moved. True story.
No refunds. The only R is reps.
Sweat is just bags leaving the body.`, back: `
No pain, no reply, no gain.
I am doing burpees till you answer.
Day {d} of messaging dev. Feel the burn.
Bro. I am holding a plank here.
Dev, my arms are shaking. Say something.
Not gonna lie bro, that hurt my core.
I wiped down your DMs. You're welcome.
Come on dev, one more message. Push!
Bro, I cried in the sauna about this.
My smartwatch says you raised my heart rate.
Dropping sets, dropping DMs.
Dev, my pump is fading, bro.`, deny: `
Dave can't lift this. Watch. See? Wait.
Bro, Dave is a cardio guy.
That's Dave's locker. We share towels.
Not Dave, bro. Same tank top, different guy.
Dave has one chin. I have a jawline, bro.` },

scuba: { open: `
Blub. Check DM.
Dev, I am at the bottom. Of the dip.
I know the whales personally.
Dev, I surfaced just for you.
Permission to dive into your DMs.
Psst. Dev. Down here.
Glub. Sorry. Hello dev.`, pitch: `
I bought the dip. I live here now.
The whales want {s} SOL.
Your liquidity is a puddle, dev.
I speak whale. They said maybe.
50k members. Mostly fish.
Holding my breath for your launch.
I found a chest of proof of pump. Empty.
Dolphins are bullish. Sharks are neutral.
Sea level is just support.
Air is {s} SOL. It is a market down here.
I tagged a whale. He is in your group now.
The deeper the dip, the better the seaweed.
I can blow bubbles. Market bubbles.
Everything is under water, dev. Relax.
Octopus does our multi-sig.
Fins up means pump. Fins down also pump.`, back: `
Blub? Dev? Blub?
Still holding my breath, dev.
My tank is at 4 percent, dev.
I am under your boat.
I tapped on the glass. You looked away.
My fingers are so wrinkly, dev.
{d} days down here. A crab moved in.
The whales are laughing at me, dev.
Sent up a flare. It got wet.
Dev, I got the bends from this silence.
I am in your pool. You have a pool, right?
Even the anchor writes back.`, deny: `
Dave can't swim. I am clearly wet.
Dave is a type of fish. Not me.
Cannot hear you over the bubbles. Dave who?
I saw Dave down there. Different snorkel.
The water makes everyone look like Dave.` },

santa: { open: `
Ho ho ho. Check DM.
Dev, you made the list.
Dev, have you been good? Deposit.
I came down the chimney with a proposal.
Jingle jingle. It is your inbox.
Dev, sit on this opportunity.
Dev, I got your letter. You want volume.`, pitch: `
All I want is {s} SOL.
The elves are 50k strong, organic.
I bring green candles only.
I know when you are reading this.
One chimney, one pump, {s} SOL.
I checked it twice. Still down bad.
Leave out milk, cookies and {s} SOL.
Reindeer do our cross-chain delivery.
Rudolph saw red once. We do not discuss it.
I deliver to every wallet in one night.
The proof of pump is under the tree.
My sack is heavy. They are called bags.
Naughty devs pay double.
The workshop also makes alt accounts.
It is always Christmas if you deposit.
Batteries and pump not included.`, back: `
You are moving to the other list.
I left coal in your DMs.
Dev, the reindeer are double parked.
It is not even December, dev. Reply.
I ate the cookies. We need to talk.
I am stuck in your chimney, dev.
Only {d} sleeps till my next message.
Mrs. Claus says you are being rude.
The elves unionized while I waited.
Ho ho hello? Dev?
Dev, I saw you when you were scrolling.
Silent night. Silent dev.`, deny: `
Dave works at the other mall.
The beard is real. The Dave is not.
There is no Dave at the North Pole. Too cold.
You are thinking of Dave the elf. Tall one.
You still believe in Dave? At your age?` },

fisher: { open: `
Dev, something is biting.
Got a big one for you. Check DM.
Shh, dev. You will scare the whales.
Mornin dev. Good day for a cast.
Dev, look what I pulled out of the lake.
Just droppin a line, dev.
Pull up a cooler, dev. Let's talk.`, pitch: `
I had a whale THIS big.
It is not phishing. It is fishing.
Bait costs {s} SOL.
My chart got away. It was huge.
50k fish in the group. Biting daily.
I reel them in, you pay me, I leave.
Teach a man to shill, he shills for life.
I got worms and whitelist spots.
My boat is named Exit Liquidity.
Your token needs a better hook.
I know a secret pond. {s} SOL. Bring boots.
Catch and release. That's our tokenomics.
Proof of pump slipped off the line.
I throw the small holders back.
The net is wide. The net worth is not.
Been out here since the last bull run.`, back: `
Felt a nibble. Was that you, dev?
I have all day, dev. And a cooler.
Casting this DM again.
Hook, line, still waiting.
Fish are quiet. You're quieter.
Used up {d} worms on you, dev.
Rain's comin in. I'm still sittin here.
Caught a boot. Thought it was your reply.
Dev, the ice is meltin.
Told the bass about you. He gets it.
You swam right past my DM, dev.
Just gonna leave this line in the water.`, deny: `
Dave got away. Shame. Big fella.
Dave fishes the other side of the lake.
That was Dave's hat. Lake gave it to me.
Only thing I catch is Dave's mail.
Never met Dave. He owes me a boat.` },

farmer: { open: `
Mornin dev. Check DM.
Dev, your token needs waterin.
Got a crop of holders for ya.
Dev, I seen your chart from the tractor.
Mind if I park this hay in your DMs?
Dev, the chickens been talkin about you.
Howdy neighbor. Fine dirt you launched on.`, pitch: `
50k members. Certified organic.
I been farmin since the first airdrop.
Seeds is {s} SOL. Pump comes in fall.
My cow called the top.
I got chickens that hold longer.
Free range engagement, dev.
I can plow you some volume.
You reap what you deposit.
This here is a genuine pump. For the well.
My scarecrow has 12k followers.
Got pigs smarter than your last KOL.
Fertilizer is {s} SOL. You already got plenty.
Barn raising, floor raising, same crew.
I milked one token for three years.
The proof of pump is in the silo. Dark in there.
We grow it slow and sell it fast.`, back: `
Rooster is up. You up, dev?
Been standin at this fence a while.
The cow asked if you replied.
Corn is taller than your patience.
Planted a DM {d} days ago. Nothin sprouted.
Dev, the goat ate my last message.
Sittin on the porch. Watchin the inbox.
Crickets, dev. Actual crickets.
Gonna need rain or a reply.
I named a pig after you. He don't write back.
Tractor's warm, dev. Just say when.
Well, these DMs ain't gonna plow themselves.`, deny: `
Dave's the one with the goats. I got cows.
Dave sold the farm. I'm the new fella.
Ain't Dave. Dave's scarecrow, maybe.
Lots of folks out here look like Dave.
Dave's overalls. My straps.` },

mail: { open: `
Dev, you have mail. It is me.
DM for dev. Sign here.
Special delivery: check DM.
Dev, this one was marked urgent. By me.
Got a package. It is shaped like a pitch.
Dev, your inbox is my whole route.
Knock knock, dev. Need a signature.`, pitch: `
Postage due: {s} SOL.
I delivered 50k members today.
Neither rain nor rug stops me.
This package says pump. Shake it.
Express trending. 3 to 5 years.
I read your mail. Marketing is weak.
Handle with care. Or with {s} SOL.
I put flyers in every mailbox. Even the sea.
Forwarding your token to a better chart.
Every stamp has my face on it.
First class shilling, economy results.
I lost the proof of pump at sorting.
Tracking number for the pump: pending.
Two day pump. Business days. Someday.
I lick every envelope personally.
Return address is a parking lot. Do not visit.`, back: `
Sorry we missed you. Again.
Final notice, dev. Of nine.
Your dog likes me more than you do.
I put one through the window.
Your mailbox is full. I climbed in.
Leaving this with a neighbor.
Attempted delivery {d} times, dev.
I wore out a pair of shoes on you, dev.
Return to sender? I am the sender.
I slid it under the door. And the cat flap.
Postcard from your porch: hi dev.
Dev, the flag on your mailbox is lying.`, deny: `
Wrong address. No Dave here.
I deliver Dave's mail. To my house.
Dave moved. Left no forwarding face.
The uniform says Dave. It came that way.
Letter for Dave? I'll take it. For Dave.` },

judge: { open: `
Order! Check DM.
Dev, you have been served. A DM.
All rise. Including the chart.
The court calls dev to the inbox.
Dev, how do you plead? Think of the chart.
This DM is now in session.
Let the record show: hi dev.`, pitch: `
I find the dev guilty of no marketing.
I sentence you to {s} SOL.
My proof of pump is admissible.
Not legal advice. Not legal, period.
The jury is 50k strong and organic.
Objection! To your chart.
Bail is set at {s} SOL. Payable to me.
I rule in favor of pumping.
The wig is authority. The wig is also itchy.
I will allow it. For {s} SOL.
Paper hands will be held in contempt.
My gavel is a hammer from a garage sale.
Your whitepaper has been struck from the record.
Justice is blind. So is our roadmap.
The bailiff also does raids.
Precedent says up only. I set it just now.`, back: `
You are in contempt of DM.
The court notes your silence.
Case number {d}: me v. your inbox.
I will allow one more follow-up.
Bang bang. That was the gavel. Reply.
We are in recess. I am still typing.
The jury has been hungry for {d} days.
Do not make me approach the bench, dev.
Failure to reply is a confession.
I overrule your do not disturb.
Your lawyer blocked me too. Interesting.
Appeal denied. Resending.`, deny: `
Dave is a sealed matter.
Any resemblance to Dave is inadmissible.
I recused Dave. He was too close to me.
Dave took the stand. I took his robe.
Under oath? Then I would rather not say.` },

local: { open: `
I grew up here. Which way is here?
Hello fellow local. Check DM.
Dev, welcome to my town. What is it called?
Ah, dev. Classic weather for us locals.
Dev, take our picture? I mean, check DM.
Greetings from around here, dev.
Dev, I know this chain like the back of my map.`, pitch: `
I know a guy. He works at the gift shop.
Skip the tourist traps. Pay me directly.
50k locals. Every one of us just landed.
I give tours of the chart. {s} SOL.
The best pump is where the locals go. Me.
My fanny pack is full of alpha.
I have a timeshare in your token.
Guided raids leave every hour. Bring water.
Exchange rate is {s} SOL to one handshake.
I brought you a keychain. It is proof of pump.
Everyone here knows me. Ask at the airport.
The view from the top is lovely. Brochure says.
I speak the language. Wen. Moon. Bathroom.
Two for one bags at the souvenir stand.
I have lived here for a long weekend.
Buy the postcard, skip the audit.`, back: `
Dev, I am lost. In your DMs.
I sent a postcard. Did it get there?
Been here {d} days, dev. My visa of patience.
The bus left without me. I stayed for you.
Dev, I am sunburned and ignored.
I asked for directions to your reply.
Wish you were here. In this DM.
My flight is at 6, dev. Hurry.
I took a photo of your silence. Lovely.
Still at the hotel lobby, dev. By the plant.
Dev, the tour is waiting on you.
I left a one star review of this chat.`, deny: `
Dave? No, us locals do not know a Dave.
The luggage tag says Dave. It is a brand.
Dave is from out of town. Unlike me.
I bought this Dave shirt at the airport.
We have a Dave Street. No relation.` },

insider: { open: `
They do not want you to check DM.
Dev, is this line secure?
Pssst. Dev. Do not look up. Check DM.
Dev, you are closer to the truth than you know.
Open your eyes, dev. Then your wallet.
I can only type for 30 seconds. Or hours.
Dev, they are watching. I am they.`, pitch: `
The charts are drawn by six guys. I met four.
50k members and not one is real. Think.
{s} SOL and I tell you what the birds know.
My hat blocks bearish waves.
Every red candle spells something.
I have proof of pump. They redacted it.
Pumps are real. Dips were invented in 1962.
I connected all the dots. It is a duck.
The moon is a hologram. We go anyway.
My sources are inside the vending machine.
Untraceable payment only. {s} SOL. In public.
Wake up, dev. It is cheaper before noon.
I decoded your ticker backwards. Chilling.
The whales are drones. The drones are bullish.
Trust no one. Except this link I will not send.
I predicted the last top. After it.`, back: `
They got to you, dev. Did they?
Your silence confirms everything.
I wrapped my phone in foil. Did it send?
Burn this message. Then answer it.
Dev, blink if they are in the room.
No reply for {d} days. Exactly as predicted.
I moved bunkers. Same DMs.
A pigeon looked at me today, dev. Hurry.
Coincidence? You read this. Then nothing.
Dev, the foil is getting warm.
I posted on the forum about you. In code.
You are either busy or a lizard.`, deny: `
Dave is a cover story. Dig deeper.
That is what they want you to think. Dave.
Dave was replaced in 2009. By not me.
I have seen the Dave files. I cannot be in them.
Say Dave again and we both disappear.` },

cone: { open: `
I can direct 50k people to your token.
Dev, pull over. Check DM.
Beep beep. DM coming through.
Dev, you are going the wrong way. Follow me.
Caution, dev. Wet pitch ahead.
Dev, I noticed heavy traffic. In my head.
Merge into this DM, dev.`, pitch: `
Website traffic is {s} SOL. Real traffic is free.
Left lane pumps. Right lane also pumps.
I can wave 50k cars past your token.
Stop signs are just resistance.
Detour through my alpha group.
I closed a highway for the last launch.
Speed limit on this chart is none.
Green light, dev. Permanently. I broke it.
Your exit liquidity is at exit 14.
I am the cone. The cone is the brand.
Toll is {s} SOL. No, I do not work here.
Rush hour is when I shill.
I have a whistle and a vision.
U-turns are not allowed. No refunds either.
The proof of pump was in the glovebox.
Expect delays, then expect a deposit.`, back: `
Dev, you are blocking the intersection.
I have been waving at you for {d} days.
Honk if you got my DM.
You ran right through my message, dev.
Still standing in the road, dev.
A bus splashed me. No reply from you.
Yield, dev. Yield to this follow-up.
My arms are out of directions.
Put your hazards on if you need time.
Parked in your inbox. Left the engine on.
Somebody hit me with a scooter, dev.
The light changed. You did not.`, deny: `
Dave is stuck in traffic. I am traffic.
You passed Dave two exits ago.
Nobody named Dave has ever worn a cone. Twice.
The parking ticket says Dave. Not mine.
Move along. No Dave to see here.` },

intern: { open: `
Is this the metaverse? I am new.
Hi dev, my boss told me to say hi dev.
Dev, it is my first day. Check DM.
Hello [INSERT DEV NAME], check DM.
Dev, sorry, is this the right chat?
Hi dev. I was told there would be pizza.
Um, hi. Is now a bad time to pump?`, pitch: `
I am paid in exposure. You pay {s} SOL.
I replied all to 50k members by mistake.
What is a chart? Anyway, it goes up.
My supervisor is also me. He is strict.
I pressed the pump button. It was the lights.
I made your logo in the break room.
The manual says ask for {s} SOL here.
I get college credit if you deposit.
I have 3 years of experience starting today.
Do you want the bronze or the other bronze?
I spilled coffee on the proof of pump.
Our growth strategy is a sticky note.
I can fetch you a latte and some volume.
Is organic when the bots are nice?
They gave me the company wallet. Uh oh.
I wrote LFG on the whiteboard. In marker.`, back: `
Hi dev, just following up like they said to.
Sorry to bother you. I will bother you again.
Dev, I get in trouble if you do not reply.
Was it something I pasted?
Day {d}. They still have not shown me the exit.
Hi [DEV], as discussed in [LAST MESSAGE].
I practiced this DM in the mirror, dev.
Can you rate this interaction? Please say 5.
Nobody at lunch believes you are real, dev.
I accidentally unsent it, so here it is again.
Dev, the propeller stopped. I am sad.
My badge does not open the door. Hello?`, deny: `
Dave trained me. He is taller. I think.
The lanyard says Dave. It is a hand-me-down.
I am not Dave, I am his summer replacement.
Dave is on vacation. I have his password.
They said if anyone asks, I am not Dave.` },

lamp: { open: `
I am very connected. Mostly to this lamp.
DEV! You made it! Check DM!
Dev, who invited you? Me! Check DM!
Woo! Dev is here! Somebody get him a chart!
Dev, hold my drink and check your DMs.
Is this your token or did I walk into a pool?
Dev, you have such a good vibe. {s} SOL.`, pitch: `
I can light up your chart. Get it? Lamp.
50k people at my party. Nobody knows who I am.
The conga line is our distribution model.
Cover charge is {s} SOL. You are the DJ.
I danced on a table for the last token.
Best afterparty in crypto. No during party.
Your volume is low. Turn it UP.
I know everybody. Their names? No.
We pump till the neighbors call.
Pinata full of proof of pump. Swing hard.
My best friend is a whale. Or a couch.
Two drinks in, I am a KOL.
I bring the confetti. You bring {s} SOL.
Limbo market. How low can it go?
I am the plus one of 14 alpha groups.
Karaoke then raids. Raids then karaoke.`, back: `
Dev? The party is not the same.
Everyone left, dev. It is just me and the bulb.
I saved you a slice. Then I ate it.
Dev, are you mad? You seem mad. Hug?
Somebody turned me off, dev. Click.
Been at this party for {d} days, dev.
I texted you from the coat pile.
Dev, I love you, man. Reply though.
The music stopped. My DMs did not.
I am in the bushes, dev. Good bushes.
Woke up in your inbox again.
Last call, dev. For real. Maybe one more.`, deny: `
Dave left hours ago. In a different lamp.
Dave? Everybody at a party looks like Dave.
Lift the shade? Then the party is over.
I came WITH Dave. I did not come AS Dave.
Woo! Not Dave! Woo!` },

chicken: { open: `
Bawk. Check DM.
Dev, why did I cross the road? Your DMs.
Cock a doodle dev.
Dev, I hatched a plan.
Bawk bawk. That means hello and deposit.
Dev, do not chicken out. That is my job.
Sup dev. Just winging it.`, pitch: `
I lay green candles only. Bawk.
All my eggs are in your basket. Send {s} SOL.
50k chicks in the coop. Free range.
I do not count them before they hatch. 50k.
My chicken scratch is technical analysis.
Halftime show and a pump. {s} SOL.
I dance outside car dealerships. And tokens.
The golden egg is on layaway.
This suit has seen things, dev.
I peck at the dip.
The proof of pump came first. Then the egg.
Cluck means buy. Bawk means buy more.
I work for scraps. Scraps are {s} SOL.
The fox runs our risk department.
Finger clickin good marketing.
My beak is sealed until payment.`, back: `
Bawk? Dev? Bawk?
I sat on this DM for {d} days. Still warm.
Dev, you have ruffled my feathers.
I am pacing the coop, dev.
Nobody here but us chickens. Not even you.
Sad little cluck.
It is hot in this suit, dev. So hot.
I flapped at your window. Got two feet up.
My eggs are getting cold. All of them.
Do not duck me, dev. Wrong bird.
A kid kicked me today, dev. Just reply.
Sun is up. I screamed. You slept.`, deny: `
Dave is not in this chicken. Bawk.
Dave is allergic to feathers. Achoo. Bawk.
Unzip the suit? There is no zip. Only bird.
I was an egg last year. Dave was not.
Chickens cannot be named Dave. It is the law.` }
};
for (const k in LINES) for (const t in LINES[k]) LINES[k][t] = LINES[k][t].trim().split('\n').map(s => s.trim()).filter(Boolean);
