/*
  直され英会話 フレーズデータ
  ─────────────────────────────
  書き方：1行に1フレーズ
    日本語|お手本の英語|別の正しい言い方|別の正しい言い方…
  ・「#場面のキー」の行から下が、その場面のフレーズです。
  ・別の言い方はいくつ足してもOK。足すほど「正しいのに×」が減ります。
  ・大文字/小文字、句読点、I'm と I am、please の有無、7 と seven の違いは自動で無視します。
  ・お手本の英語を書き換えると、そのフレーズの学習記録はリセットされます。
*/
window.SCENES = [
  { k: 'greet',  n: 'あいさつ・雑談' },
  { k: 'ask',    n: '聞き返し・つなぐ' },
  { k: 'react',  n: 'リアクション' },
  { k: 'cafe',   n: 'カフェ・レストラン' },
  { k: 'shop',   n: '買い物' },
  { k: 'way',    n: '道・交通' },
  { k: 'hotel',  n: 'ホテル' },
  { k: 'plan',   n: '予定・約束' },
  { k: 'phone',  n: '電話・連絡' },
  { k: 'work',   n: '仕事' },
  { k: 'health', n: '体調・トラブル' },
  { k: 'home',   n: '家・日常' }
];

window.PHRASES_RAW = `
#greet
おはようございます。|Good morning.|Morning.
はじめまして。|Nice to meet you.|It's nice to meet you.|Pleased to meet you.
お元気ですか？|How are you?|How are you doing?|How's it going?
元気です、ありがとう。あなたは？|I'm good, thanks. How about you?|I'm good, thank you. And you?|I'm fine, thanks. How about you?|I'm good, thanks. And you?|I'm doing well, thanks. How about you?|I'm fine, thank you. And you?
久しぶり！|Long time no see!|It's been a while!|It's been a long time!
お名前は何ですか？|What's your name?|May I have your name?|Can I ask your name?
ケンと呼んでください。|Please call me Ken.|Call me Ken.|You can call me Ken.
どちらの出身ですか？|Where are you from?
日本の東京から来ました。|I'm from Tokyo, Japan.|I'm from Tokyo in Japan.|I came from Tokyo, Japan.
ここに住んでどれくらいですか？|How long have you lived here?|How long have you been living here?
お仕事は何をしていますか？|What do you do for work?|What do you do?|What do you do for a living?
空いた時間は何をしていますか？|What do you do in your free time?|What do you like to do in your free time?|What are your hobbies?
週末は何をしていましたか？|What did you do over the weekend?|What did you do on the weekend?|What did you do this weekend?|What did you do last weekend?
今日はいい天気ですね。|It's a nice day today.|It's nice weather today.|Nice weather today.|It's a beautiful day today.|The weather is nice today.
今日は寒いですね。|It's cold today.|It's cold today, isn't it?|It's so cold today.|It's really cold today.
最近どう？|How have you been?|What have you been up to?|How's everything?|How are things?
特に変わりないよ。|Not much.|Nothing much.|Not much is new.|Nothing new.
英語を勉強中です。|I'm learning English.|I'm studying English.
英語はまだ勉強中です。|I'm still learning English.|I'm still studying English.
話せてよかったです。|It was nice talking to you.|It was nice talking with you.|Nice talking to you.|It was great talking to you.|It was good talking to you.
またね。|See you later.|See you.|See you soon.|Catch you later.
良い一日を！|Have a nice day!|Have a good day!|Have a great day!
良い週末を！|Have a nice weekend!|Have a good weekend!|Have a great weekend!
お会いできてうれしかったです。|It was nice meeting you.|Nice meeting you.|It was nice to meet you.|It was great meeting you.|It was good to meet you.
気をつけてね。|Take care.|Take care of yourself.

#ask
もう一度言ってもらえますか？|Could you say that again?|Can you say that again?|Could you repeat that?|Can you repeat that?|Sorry, could you say that again?|Sorry, can you say that again?|Could you say it again?|Can you say it again?
もう少しゆっくり話してもらえますか？|Could you speak a little more slowly?|Could you speak more slowly?|Can you speak a little more slowly?|Can you speak more slowly?|Could you speak a little slower?|Can you speak a little slower?|Could you speak slower?|Can you speak slower?
すみません、よく聞こえませんでした。|Sorry, I didn't catch that.|Sorry, I couldn't hear you.|Sorry, I didn't hear that.|Sorry, I didn't hear you.
それはどういう意味ですか？|What does that mean?|What do you mean?|What does it mean?
それは英語で何と言いますか？|How do you say that in English?|How do you say it in English?
これは英語で何と言いますか？|What do you call this in English?|What is this called in English?|How do you say this in English?
つづりを教えてもらえますか？|How do you spell that?|Could you spell that?|Can you spell that?|Could you spell that for me?|How do you spell it?|Can you spell it?|Could you spell it?
書いてもらえますか？|Could you write it down?|Can you write it down?|Could you write that down?|Can you write that down?
ちょっと考えさせてください。|Let me think for a second.|Let me think.|Let me think for a moment.|Let me think about it for a second.|Let me think for a minute.
ちょっと待ってください。|Just a moment, please.|Wait a moment, please.|Hold on a second.|Just a second.|One moment, please.|Wait a minute.|Just a minute.|Hold on.|Wait a second.
なんて言えばいいかな。|How should I put it?|How can I put it?|How do I say this?|How should I say this?|How do I put it?
つまり、明日は休みってこと？|So you mean you're off tomorrow?|So you're off tomorrow?|You mean you're off tomorrow?|So you're saying you're off tomorrow?
なるほど、わかりました。|I see.|I got it.|Got it.|I understand.|I see, I got it.|I see. Got it.
すみません、わかりません。|Sorry, I don't understand.|I'm sorry, I don't understand.|I don't understand.
例えば？|For example?|Like what?|Can you give me an example?|Could you give me an example?
本当に？|Really?|Are you serious?|Seriously?
それで、どうなったの？|So what happened?|So, what happened next?|What happened then?|What happened next?|And then what happened?
ところで、|By the way.|By the way...
英語で続けてください。|Please keep going in English.|Please continue in English.|Keep going in English.|Keep talking in English.
私の英語、伝わっていますか？|Does my English make sense?|Do you understand my English?|Am I making sense?|Does that make sense?
もっと簡単な言葉で言ってもらえますか？|Could you say it in simpler words?|Could you put it more simply?|Can you say it in simpler words?|Could you use simpler words?|Can you use simpler words?|Can you put it more simply?|Could you say it more simply?|Can you say it more simply?
間違っていたら直してください。|Please correct me if I'm wrong.|Correct me if I'm wrong.|Please correct me if I make a mistake.|Please correct me if I make mistakes.
正しく言えていますか？|Am I saying it right?|Did I say that right?|Am I saying it correctly?|Did I say it right?|Did I say it correctly?
ゆっくりでいいですよ。|Take your time.|Take your time. No rush.|No rush.
聞きたいことがあります。|I have a question.|Can I ask you something?|Can I ask you a question?

#react
それはいいですね！|That sounds great!|That sounds good!|Sounds great!|Sounds good!|That sounds nice!|Sounds nice!
すごい！|That's amazing!|Amazing!|Wow, that's amazing!|That's awesome!|Awesome!|Wow!
それは残念です。|That's too bad.|That's a shame.|I'm sorry to hear that.|What a shame.
おめでとう！|Congratulations!|Congrats!
楽しみです！|I'm looking forward to it!|I can't wait!|I'm really looking forward to it!
うらやましい！|I'm jealous!|I'm so jealous!|Lucky you!
大丈夫ですよ。|It's okay.|It's fine.|That's okay.|That's fine.|No problem.|It's all right.|That's all right.
気にしないで。|Don't worry about it.|No worries.|Never mind.|Don't worry.
ありがとう、助かりました。|Thanks, that really helped.|Thank you, that was very helpful.|Thanks, that helped a lot.|Thank you, that really helped.|Thanks, that was really helpful.|Thank you, that helped a lot.
どういたしまして。|You're welcome.|No problem.|My pleasure.|Sure.|Anytime.
本当にごめんなさい。|I'm really sorry.|I'm so sorry.|I'm very sorry.|I'm truly sorry.
疲れました。|I'm tired.|I'm so tired.|I'm really tired.
おなかがすきました。|I'm hungry.|I'm getting hungry.|I'm so hungry.
緊張しています。|I'm nervous.|I'm a little nervous.|I'm so nervous.|I'm really nervous.
わくわくしています。|I'm excited.|I'm so excited.|I'm really excited.
びっくりしました。|I was surprised.|That surprised me.|What a surprise!|I was so surprised.
それは知らなかった。|I didn't know that.
私もそう思います。|I think so too.|I agree.|Me too.|I agree with you.
私はそう思いません。|I don't think so.|I don't agree.|I disagree.
いい考えですね。|That's a good idea.|Good idea.|That's a great idea.|Great idea.
たぶんね。|Maybe.|Probably.|Perhaps.
もちろん！|Of course!|Sure!|Definitely!|Absolutely!
冗談だよ。|I'm just kidding.|Just kidding.|I'm joking.|I'm just joking.
よかったね！|I'm happy for you!|Good for you!|That's great!|I'm so happy for you!
それはおもしろいね。|That's interesting.|Interesting.|That's funny.|That's really interesting.

#cafe
2人です。|Two, please.|A table for two, please.|Table for two, please.|There are two of us.|Two people.|We're two.
メニューをもらえますか？|Can I see the menu?|Could I see the menu?|Can I have the menu?|Could I have the menu?|Can I get a menu?|Could I get a menu?|Can I have a menu?|Could I have a menu?
おすすめは何ですか？|What do you recommend?|What would you recommend?|What's your recommendation?|What do you suggest?
これにします。|I'll have this.|I'll take this.|I'll have this one.|I'll go with this.|I'll take this one.|I'll go with this one.
アイスコーヒーのMサイズを1つください。|Can I get a medium iced coffee, please?|Could I have a medium iced coffee?|Can I have a medium iced coffee?|A medium iced coffee, please.|I'll have a medium iced coffee.|One medium iced coffee, please.|Could I get a medium iced coffee?|I'd like a medium iced coffee.
持ち帰りでお願いします。|To go, please.|Can I get it to go?|Can I get this to go?|I'd like it to go.|Could I get it to go?|Takeout, please.
店内で食べます。|For here, please.|I'll eat here.|We'll eat here.|For here.|I'll have it here.
氷少なめでお願いします。|Light ice, please.|Less ice, please.|Can I get it with less ice?|Can I get light ice?|Could I get it with less ice?|Not too much ice, please.
これには何が入っていますか？|What's in this?|What's in it?|What is in this one?|What's in this one?
ナッツは入っていますか？|Does this have nuts in it?|Does this have nuts?|Does this contain nuts?|Are there nuts in this?|Does it have nuts?|Does it have nuts in it?|Are there any nuts in this?
辛くしないでもらえますか？|Can you make it not spicy?|Could you make it mild?|Can you make it mild?|Can I get it not spicy?|Could you make it not spicy?|Could I get it mild?|Can I get it mild?
水をもらえますか？|Can I get some water?|Could I have some water?|Can I have some water?|Could I get some water?|Water, please.|Can I get a glass of water?|Could I have a glass of water?
お会計をお願いします。|Can I get the check, please?|Could I have the check?|Can I have the check?|Check, please.|Can I have the bill?|Could I have the bill?|Can I get the bill?|The check, please.|The bill, please.|Could I get the check?|Bill, please.
カードで払えますか？|Can I pay by card?|Can I pay with a card?|Can I pay with card?|Do you take cards?|Do you accept cards?|Do you take credit cards?|Can I pay by credit card?|Can I pay with a credit card?|Do you accept credit cards?
別々に払えますか？|Can we pay separately?|Can we split the check?|Could we pay separately?|Separate checks, please.|Can we get separate checks?|Can we split the bill?|Could we split the check?
注文したものがまだ来ていません。|My order hasn't come yet.|I haven't gotten my order yet.|I'm still waiting for my order.|My food hasn't come yet.|My order hasn't arrived yet.|My food hasn't arrived yet.
これは注文していません。|I didn't order this.|This isn't what I ordered.|This is not what I ordered.
とてもおいしかったです。|It was delicious.|It was really good.|That was delicious.|It was very good.|That was really good.|It was really delicious.|That was very good.
予約していません。|I don't have a reservation.|We don't have a reservation.|I didn't make a reservation.|We didn't make a reservation.
どれくらい待ちますか？|How long is the wait?|How long do we have to wait?|How long will it take?|How long do I have to wait?|How long's the wait?
窓側の席はありますか？|Do you have a table by the window?|Can we sit by the window?|Can I sit by the window?|Do you have a window seat?|Could we sit by the window?|Is there a table by the window?
これを下げてもらえますか？|Could you take this away?|Can you take this away?|Could you clear this?|Can you clear this?|Could you take this?|Can you take this?
おかわりをもらえますか？|Can I get a refill?|Could I have a refill?|Can I have a refill?|Could I get a refill?
Wi-Fiはありますか？|Do you have Wi-Fi?|Is there Wi-Fi here?|Do you have Wi-Fi here?|Is there Wi-Fi?
Wi-Fiのパスワードは何ですか？|What's the Wi-Fi password?|What is the Wi-Fi password?|What's the password for the Wi-Fi?|What's the password?

#shop
見ているだけです。|I'm just looking.|I'm just looking, thanks.|Just looking.|I'm just browsing.|Just looking, thanks.
これはいくらですか？|How much is this?|How much does this cost?|How much is it?|How much does it cost?
もう少し安いのはありますか？|Do you have anything cheaper?|Do you have a cheaper one?|Is there anything cheaper?|Do you have something cheaper?|Do you have anything a little cheaper?
試着してもいいですか？|Can I try this on?|Could I try this on?|May I try this on?|Can I try it on?|Could I try it on?|May I try it on?
試着室はどこですか？|Where's the fitting room?|Where are the fitting rooms?|Where's the dressing room?|Where are the dressing rooms?
もっと大きいサイズはありますか？|Do you have this in a bigger size?|Do you have a bigger size?|Do you have this in a larger size?|Do you have a larger size?|Do you have it in a bigger size?|Do you have it in a larger size?
ほかの色はありますか？|Do you have this in other colors?|Do you have other colors?|Does this come in other colors?|Do you have it in another color?|Do you have this in another color?|Do you have any other colors?|Does it come in other colors?
これをください。|I'll take this.|I'll take it.|I'll get this.|I'll take this one.|I'll get this one.
少し考えます。|I'll think about it.|Let me think about it.|I need to think about it.|I'll think about it a little.
袋はいりません。|I don't need a bag.|No bag, thanks.|No bag.|I don't need a bag, thanks.|I don't need a bag, thank you.
袋をもらえますか？|Can I get a bag?|Could I have a bag?|Can I have a bag?|Could I get a bag?
レシートをもらえますか？|Can I get a receipt?|Could I have a receipt?|Can I have the receipt?|Could I get a receipt?|Can I have a receipt?|Could I have the receipt?
プレゼント用に包んでもらえますか？|Could you gift wrap it?|Can you gift wrap this?|Could you wrap it as a gift?|Can you wrap this as a gift?|Could you gift wrap this?|Can you gift wrap it?|Could you wrap this as a gift?|Can you wrap it as a gift?
返品できますか？|Can I return this?|Can I return it?|Is it possible to return this?|Could I return this?
これを交換したいです。|I'd like to exchange this.|I want to exchange this.|Can I exchange this?|Could I exchange this?
セール中ですか？|Is this on sale?|Is it on sale?
免税で買えますか？|Can I buy this tax-free?|Is this tax-free?|Can I get a tax refund?|Can I shop tax-free?|Can I buy it tax-free?|Is it tax-free?
電池はどこにありますか？|Where can I find batteries?|Where are the batteries?|Where do you have batteries?|Where do you keep the batteries?|Do you have batteries?
在庫はありますか？|Do you have this in stock?|Is this in stock?|Do you have any in stock?|Do you have it in stock?|Is it in stock?
取り置きしてもらえますか？|Could you hold this for me?|Can you hold this for me?|Could you put this on hold?|Can you put this aside for me?|Could you put this aside for me?|Can you put this on hold?|Could you keep this for me?|Can you keep this for me?
もう少し安くなりませんか？|Can you give me a discount?|Could you give me a discount?|Can you lower the price a little?|Is there any discount?|Could you lower the price a little?|Can you make it a little cheaper?|Could you make it a little cheaper?
これは何でできていますか？|What is this made of?|What's this made of?|What's it made of?|What is it made of?
ポイントカードは持っていません。|I don't have a point card.|I don't have a rewards card.|I don't have a membership card.|I don't have a loyalty card.
お釣りが違うようです。|I think the change is wrong.|I think you gave me the wrong change.|I think this is the wrong change.|I think my change is wrong.
全部でいくらですか？|How much is it altogether?|How much is it in total?|How much is the total?|What's the total?|How much is everything?|How much altogether?|How much is it all together?|How much for everything?

#way
トイレはどこですか？|Where's the restroom?|Where's the bathroom?|Where's the toilet?|Where are the restrooms?|Where can I find the restroom?|Where can I find the bathroom?
駅までどうやって行けばいいですか？|How do I get to the station?|How can I get to the station?|How do I get to the train station?|How can I get to the train station?
ここから歩いて行けますか？|Can I walk there from here?|Can I walk from here?|Is it within walking distance?|Is it walking distance from here?|Is it within walking distance from here?
歩いてどれくらいかかりますか？|How long does it take to walk there?|How long does it take on foot?|How long is the walk?|How long does it take to walk?|How long will it take to walk there?
すみません、道に迷ってしまいました。|Excuse me, I'm lost.|Sorry, I'm lost.|Excuse me, I think I'm lost.|Sorry, I think I'm lost.|I'm lost.|I think I'm lost.|I got lost.|Sorry, I got lost.
この地図でいうと、今どこですか？|Where are we on this map?|Where am I on this map?|Can you show me where we are on this map?|Can you show me where I am on this map?|Could you show me where we are on this map?
この近くにコンビニはありますか？|Is there a convenience store near here?|Is there a convenience store nearby?|Is there a convenience store around here?
まっすぐ行って、2つ目の角を右です。|Go straight and turn right at the second corner.|Go straight and take a right at the second corner.|Go straight and turn right at the second intersection.|Go straight, then turn right at the second corner.|Go straight and make a right at the second corner.
この電車は空港に行きますか？|Does this train go to the airport?|Is this train going to the airport?|Does this train stop at the airport?
次の電車は何時ですか？|What time is the next train?|When is the next train?|When does the next train leave?|What time does the next train leave?|What time does the next train come?
どこで乗り換えればいいですか？|Where should I transfer?|Where do I transfer?|Where do I change trains?|Where should I change trains?
次の駅は何ですか？|What's the next station?|What's the next stop?
空港までいくらですか？|How much is it to the airport?|How much does it cost to get to the airport?|How much to the airport?|How much is the fare to the airport?
この住所までお願いします。|Please take me to this address.|Take me to this address.|To this address.|Could you take me to this address?|Can you take me to this address?|This address, please.
ここで止めてください。|Please stop here.|Stop here.|You can stop here.|Can you stop here?|Could you stop here?|Here is fine.|Right here is fine.
切符はどこで買えますか？|Where can I buy a ticket?|Where can I get a ticket?|Where do I buy a ticket?|Where can I buy tickets?|Where can I get tickets?|Where do I buy tickets?
片道切符を1枚ください。|A one-way ticket, please.|One one-way ticket, please.|I'd like a one-way ticket.|Can I get a one-way ticket?|Could I have a one-way ticket?|Can I have a one-way ticket?
往復でお願いします。|Round trip, please.|A round-trip ticket, please.|I'd like a round-trip ticket.|Can I get a round-trip ticket?|Round-trip, please.
バス停はどこですか？|Where's the bus stop?|Where can I find the bus stop?
このバスは駅に止まりますか？|Does this bus stop at the station?|Does this bus go to the station?|Is this bus going to the station?
どこで降りればいいか教えてもらえますか？|Could you tell me where to get off?|Can you tell me where to get off?|Could you let me know where to get off?|Can you let me know when to get off?|Could you tell me when to get off?|Can you tell me when to get off?|Could you let me know when to get off?|Can you let me know where to get off?
この席は空いていますか？|Is this seat taken?|Is this seat free?|Is anyone sitting here?|Is this seat available?|Is somebody sitting here?|Is someone sitting here?
遠いですか？|Is it far?|Is it far from here?
タクシー乗り場はどこですか？|Where's the taxi stand?|Where can I get a taxi?|Where can I catch a taxi?|Where's the taxi rank?
エレベーターはどこですか？|Where's the elevator?|Where's the lift?|Where can I find the elevator?

#hotel
チェックインをお願いします。|I'd like to check in.|Check in, please.|Can I check in?|I want to check in.|Could I check in?
予約しているタナカです。|I have a reservation under Tanaka.|I have a reservation under the name Tanaka.|I have a reservation for Tanaka.|I booked under Tanaka.|I have a reservation. My name is Tanaka.|I have a reservation. The name is Tanaka.
チェックアウトは何時ですか？|What time is checkout?|When is checkout?|What time do I need to check out?|What time do I have to check out?|What time is check-out?
荷物を預かってもらえますか？|Could you keep my luggage?|Can you hold my luggage?|Could you hold my bags?|Can I leave my luggage here?|Could you keep my bags?|Can you keep my luggage?|Can I leave my bags here?|Could you hold my luggage?|Can you keep my bags?|Can you hold my bags?|Could I leave my luggage here?
朝食は何時からですか？|What time does breakfast start?|What time is breakfast?|When does breakfast start?|When is breakfast?|What time is breakfast served?
朝食は含まれていますか？|Is breakfast included?|Does it include breakfast?|Does the room include breakfast?|Does that include breakfast?
部屋のカギをなくしました。|I lost my room key.|I've lost my room key.|I lost my key.|I've lost my key.
カギを部屋に置いたまま閉めてしまいました。|I locked myself out of my room.|I locked myself out.|I left my key in the room.|I left my key in my room.|I locked my key in the room.|I locked my key in my room.
お湯が出ません。|There's no hot water.|The hot water isn't working.|I don't have hot water.|There's no hot water in my room.|I can't get hot water.|The hot water doesn't work.
エアコンが壊れているみたいです。|I think the air conditioner is broken.|I think the AC is broken.|The air conditioner seems to be broken.|The air conditioner isn't working.|The AC isn't working.|I think the air conditioner isn't working.|I think the AC isn't working.|The air conditioner doesn't work.|The AC doesn't work.
タオルをもう1枚もらえますか？|Could I get another towel?|Can I get another towel?|Can I have another towel?|Could I have another towel?|Could I have one more towel?|Can I get one more towel?|Can I have one more towel?|Could I get one more towel?
部屋を変えてもらえますか？|Could I change rooms?|Can I change rooms?|Could I switch rooms?|Can I get a different room?|Could I get a different room?|Could you change my room?|Can you change my room?|Can I switch rooms?|Could I have a different room?|Can I have a different room?
隣の部屋がうるさいです。|The room next door is noisy.|The room next to mine is noisy.|The people next door are noisy.|The room next door is loud.|The people next door are loud.|The room next to mine is loud.
もう1泊したいです。|I'd like to stay one more night.|I want to stay one more night.|Can I stay one more night?|I'd like to stay another night.|Can I stay another night?|I want to stay another night.|Could I stay one more night?|Could I stay another night?
タクシーを呼んでもらえますか？|Could you call a taxi for me?|Can you call me a taxi?|Could you call me a taxi?|Can you call a taxi for me?|Could you call a taxi?|Can you call a taxi?|Could you get me a taxi?|Can you get me a taxi?
近くにおすすめのレストランはありますか？|Can you recommend a restaurant nearby?|Do you know any good restaurants nearby?|Are there any good restaurants near here?|Could you recommend a restaurant nearby?|Can you recommend a good restaurant nearby?|Are there any good restaurants nearby?|Could you recommend a good restaurant nearby?|Is there a good restaurant nearby?|Can you recommend a restaurant near here?|Could you recommend a restaurant near here?
コインランドリーはありますか？|Is there a laundromat nearby?|Do you have a laundry room?|Is there a coin laundry?|Is there a laundromat?|Do you have laundry facilities?|Is there a coin laundry nearby?|Is there a laundromat near here?
7時にモーニングコールをお願いできますか？|Could I get a wake-up call at seven?|Can I get a wake-up call at seven?|Could I have a wake-up call at seven?|Can I have a wake-up call at seven?|Could you give me a wake-up call at seven?|Can you give me a wake-up call at seven?|I'd like a wake-up call at seven.
金庫の使い方を教えてください。|How do I use the safe?|Could you tell me how to use the safe?|Can you show me how to use the safe?|Can you tell me how to use the safe?|Could you show me how to use the safe?|Please show me how to use the safe.|Please tell me how to use the safe.
空いている部屋はありますか？|Do you have any rooms available?|Do you have a room available?|Are there any rooms available?|Do you have any vacancies?|Do you have any available rooms?|Is there a room available?
1泊いくらですか？|How much is it per night?|How much is it for one night?|How much for one night?|How much per night?|How much is one night?
チェックアウトを遅らせられますか？|Can I check out late?|Could I get a late checkout?|Can I get a late checkout?|Is late checkout possible?|Could I check out late?|Can I have a late checkout?|Could I have a late checkout?
駐車場はありますか？|Is there parking?|Do you have parking?|Is there a parking lot?|Do you have a parking lot?|Is there anywhere to park?
部屋が掃除されていません。|My room hasn't been cleaned.|My room wasn't cleaned.|The room hasn't been cleaned.|The room wasn't cleaned.
電気がつきません。|The light doesn't work.|The light isn't working.|The lights don't work.|The lights aren't working.|The light won't turn on.|The lights won't turn on.

#plan
明日の夜、空いてる？|Are you free tomorrow night?|Are you free tomorrow evening?|Are you available tomorrow night?|Are you free tomorrow?
今週末、何か予定ある？|Do you have any plans this weekend?|Do you have plans this weekend?|Are you doing anything this weekend?|What are you doing this weekend?|Any plans this weekend?|Do you have any plans for the weekend?|Do you have plans for this weekend?|Do you have any plans for this weekend?|Got any plans this weekend?
一緒にランチ行かない？|Do you want to get lunch together?|Do you want to grab lunch?|Why don't we have lunch together?|Want to grab lunch?|Do you want to have lunch together?|How about lunch together?|Would you like to have lunch together?|Do you want to go to lunch together?|Let's have lunch together.|Do you want to grab lunch together?|Want to get lunch together?|Why don't we get lunch together?|Do you want to go for lunch?|Want to go for lunch?
何時がいい？|What time works for you?|What time is good for you?|What time is good?|What time works?|What time works best for you?|When is good for you?
どこで会う？|Where should we meet?|Where do you want to meet?|Where shall we meet?
7時に駅で会おう。|Let's meet at the station at seven.|Let's meet at seven at the station.|See you at the station at seven.|Meet you at the station at seven.
その日は都合が悪いです。|That day doesn't work for me.|I can't make it that day.|That day is not good for me.|I'm busy that day.|That day isn't good for me.|That day doesn't work.
金曜日はどう？|How about Friday?|What about Friday?|Does Friday work?|Does Friday work for you?|Is Friday okay?|Is Friday good for you?|Is Friday okay for you?|Is Friday good?
いいよ、そうしよう。|Sure, let's do that.|Okay, let's do that.|Sounds good, let's do that.|Sure, let's do it.|Okay, let's do it.|Sounds good, let's do it.|Yeah, let's do that.|Yeah, let's do it.
ちょっと遅れそう、ごめん。|Sorry, I'm running a little late.|Sorry, I'm going to be a little late.|Sorry, I'll be a little late.|Sorry, I'm running late.|Sorry, I'm going to be late.|Sorry, I'll be late.|Sorry, I'm running a bit late.|Sorry, I'll be a bit late.
今向かってるよ。|I'm on my way.|I'm on my way now.|On my way.
着いたよ。|I'm here.|I'm here now.|I've arrived.|I just got here.|I just arrived.
来週に変更してもいい？|Can we move it to next week?|Can we change it to next week?|Could we push it to next week?|Can we reschedule for next week?|Could we move it to next week?|Can we push it to next week?|Could we reschedule to next week?|Can we reschedule to next week?|Could we change it to next week?|Could we reschedule for next week?|Is it okay to move it to next week?
予定をキャンセルしなきゃいけなくなった。|I have to cancel our plans.|I need to cancel our plans.|I have to cancel.|I'm afraid I have to cancel.|Sorry, I have to cancel.|I'm going to have to cancel.|I need to cancel.|I'm afraid I have to cancel our plans.
また今度にしよう。|Let's do it another time.|Maybe next time.|Let's make it another time.|Let's do it some other time.|Let's do it next time.|Let's try another time.
後で連絡するね。|I'll get back to you later.|I'll let you know later.|I'll text you later.|I'll contact you later.|I'll get back to you.|I'll let you know.|I'll message you later.
予定を確認してみるね。|Let me check my schedule.|I'll check my schedule.|Let me check my calendar.|I'll check my calendar.
何時に終わる？|What time does it end?|What time will it finish?|What time do you finish?|When does it end?|What time will you be done?|What time does it finish?|What time are you done?|When will it end?|When will you be done?|What time will it end?|When do you finish?
そこで待ってて。|Wait for me there.|Wait there.|Please wait there.|Wait for me there, please.
前の日に連絡するね。|I'll message you the day before.|I'll text you the day before.|I'll contact you the day before.|I'll let you know the day before.|I'll call you the day before.
何か持っていくものある？|Should I bring anything?|Do I need to bring anything?|Is there anything I should bring?|Do you want me to bring anything?|Should I bring something?|Is there anything I need to bring?
誰が来るの？|Who's coming?|Who else is coming?|Who's going to be there?|Who will be there?
何人来る？|How many people are coming?|How many people are going?|How many people will be there?|How many are coming?
私も行っていい？|Can I come too?|Can I join you?|Mind if I join?|Can I come with you?|Can I go too?|Can I join?|Mind if I join you?|Could I come too?
今日は早く帰らなきゃ。|I have to go home early today.|I need to go home early today.|I have to leave early today.|I need to leave early today.|I have to get home early today.|I need to get home early today.|I've got to go home early today.

#phone
もしもし、ケンです。|Hello, this is Ken.|Hi, this is Ken.|Hello, it's Ken.|Hi, it's Ken.|Hello, Ken speaking.|Hello, Ken here.|Hi, Ken here.
田中さんはいらっしゃいますか？|May I speak to Mr. Tanaka?|Can I speak to Mr. Tanaka?|Could I speak to Mr. Tanaka?|Is Mr. Tanaka there?|Is Mr. Tanaka available?|May I speak with Mr. Tanaka?|Could I speak with Mr. Tanaka?|Can I speak with Mr. Tanaka?
折り返し電話してもらえますか？|Could you call me back?|Can you call me back?|Could you call me back later?|Can you call me back later?|Could you please call me back?
後でかけ直します。|I'll call you back later.|I'll call back later.|I'll call you later.|I'll call you back.|I'll call back.
電波が悪いみたいです。|I think the connection is bad.|The connection is bad.|I think we have a bad connection.|You're breaking up.|The signal is bad.|I think the signal is bad.|We have a bad connection.|I think you're breaking up.
聞こえますか？|Can you hear me?|Can you hear me okay?|Can you hear me now?
伝言をお願いできますか？|Could I leave a message?|Can I leave a message?|May I leave a message?
番号を間違えました。|Sorry, I have the wrong number.|I have the wrong number.|Sorry, wrong number.|I think I have the wrong number.|Sorry, I dialed the wrong number.|I dialed the wrong number.|Sorry, I called the wrong number.|I called the wrong number.
メールで送ってもらえますか？|Could you send it by email?|Can you email it to me?|Could you email it to me?|Can you send it by email?|Could you send it to me by email?|Can you send it to me by email?|Could you email it?|Can you email it?
メール見ました。|I saw your email.|I got your email.|I read your email.
返信が遅れてごめんなさい。|Sorry for the late reply.|Sorry for my late reply.|Sorry for the late response.|Sorry I'm late replying.|Sorry for replying late.|I'm sorry for the late reply.|Sorry for the slow reply.|Sorry for not replying sooner.|Sorry for the delay.|Sorry for the delayed reply.
LINEやってる？|Do you use LINE?|Are you on LINE?|Do you have LINE?
連絡先を交換しない？|Can we exchange contact info?|Should we exchange contact information?|Do you want to exchange numbers?|Can we exchange numbers?|Let's exchange contact info.|Shall we exchange contact info?|Can we exchange contact information?|Should we exchange numbers?|Let's exchange numbers.|Should we exchange contact info?|Do you want to exchange contact info?|Want to exchange numbers?|Let's exchange contact information.
電話番号を教えてもらえますか？|Can I get your phone number?|Could I have your phone number?|Can I have your phone number?|What's your phone number?|Could I get your phone number?|Can I get your number?|Could I get your number?|Can I have your number?|Could I have your number?|What's your number?
今、話しても大丈夫？|Is now a good time to talk?|Can you talk now?|Is this a good time?|Do you have a minute?|Can you talk right now?|Is it okay to talk now?|Do you have time to talk now?|Is now a good time?|Are you free to talk now?|Is this a good time to talk?
今、ちょっと手が離せない。|I'm a little busy right now.|I'm busy right now.|I can't talk right now.|I'm in the middle of something.|I'm kind of busy right now.|I'm a bit busy right now.|I'm tied up right now.
メッセージ送ったよ。|I sent you a message.|I texted you.|I sent you a text.|I just texted you.|I just sent you a message.|I messaged you.
着いたら連絡して。|Let me know when you get there.|Text me when you get there.|Call me when you get there.|Message me when you get there.|Let me know when you arrive.|Text me when you arrive.|Let me know when you get home.|Text me when you get home.
写真送るね。|I'll send you the photos.|I'll send you the pictures.|I'll send the photos.|I'll send you the picture.|I'll send you a photo.|I'll send you photos.|I'll send you pictures.|I'll send the pictures.|I'll send you the photo.
さっき電話くれた？|Did you call me earlier?|Did you just call me?|Did you call me a little while ago?|Did you call me just now?|Were you calling me earlier?
留守電を聞きました。|I got your voicemail.|I listened to your voicemail.|I got your voice message.|I heard your voicemail.|I got your message.|I listened to your message.
スピーカーにしてもいい？|Can I put you on speaker?|Is it okay if I put you on speaker?|Mind if I put you on speaker?|Do you mind if I put you on speaker?|Can I put you on speakerphone?
また後で話そう。|Let's talk later.|Talk to you later.|We'll talk later.|Let's talk again later.|Talk later.|Let's talk about it later.
バッテリーが切れそう。|My battery is about to die.|My phone is about to die.|My battery is almost dead.|My phone is almost dead.|My battery is dying.|My phone is dying.|My battery is running out.|My battery is low.
どちら様ですか？|Who's calling, please?|Who is this?|May I ask who's calling?|Who's calling?|May I ask who is calling?|Who am I speaking with?|Who am I speaking to?

#work
今日はよろしくお願いします。|I look forward to working with you today.|Looking forward to working with you today.|Thank you for having me today.|Thanks for having me today.|Nice to work with you today.|I'm looking forward to working with you today.
こちらは同僚の佐藤です。|This is my coworker, Sato.|This is my colleague, Sato.|This is Sato, my coworker.|This is Sato, my colleague.|This is my co-worker, Sato.
手伝ってもらえますか？|Could you help me?|Can you help me?|Could you give me a hand?|Can you give me a hand?|Could you help me with this?|Can you help me with this?|Can you help me out?|Could you help me out?
何か手伝いましょうか？|Can I help you with anything?|Do you need any help?|Can I help?|Is there anything I can do?|Do you need a hand?|Can I help you with something?|Is there anything I can help with?|How can I help?|Do you need help?|Is there anything I can do to help?|Can I help with anything?|Do you want me to help?
今、少しいいですか？|Do you have a minute?|Do you have a second?|Got a minute?|Do you have a moment?|Can I talk to you for a second?|Can I talk to you for a minute?|Got a second?|Have you got a minute?
質問してもいいですか？|Can I ask you a question?|May I ask a question?|Could I ask you a question?|Can I ask a question?|May I ask you a question?|Could I ask a question?
締め切りはいつですか？|When is the deadline?|What's the deadline?|When is it due?|When's it due?
今日中に終わらせます。|I'll finish it today.|I'll get it done today.|I'll have it done today.|I'll finish it by the end of the day.|I'll finish this today.|I'll get this done today.|I'll have it finished today.|I'll get it done by the end of the day.|I'll have this done today.
少し時間がかかりそうです。|It might take a little longer.|It's going to take a little longer.|It may take a little more time.|It'll take a little longer.|This might take a little longer.|It might take a bit longer.|It may take a little longer.|It might take a little more time.|It might take some time.|It may take some time.|It's going to take some time.
終わったら知らせます。|I'll let you know when it's done.|I'll let you know when I'm done.|I'll tell you when it's done.|I'll let you know when I finish.|I'll let you know when it's finished.|I'll let you know when I'm finished.|I'll tell you when I'm done.
確認してみます。|I'll check.|Let me check.|I'll check on that.|Let me check on that.|I'll look into it.|I'll check it.|Let me check that.|I'll check that.
確認してもらえますか？|Could you check this?|Can you check this?|Could you take a look at this?|Can you take a look at this?|Could you check this for me?|Can you check it?|Could you check it?|Can you check this for me?|Could you look at this?|Can you look at this?
いいと思います。|Looks good to me.|I think it's good.|It looks good.|I think it looks good.|Looks good.|It looks good to me.|I think it's fine.|That looks good.
ここを少し直してもらえますか？|Could you fix this part a little?|Can you change this part a little?|Could you make a small change here?|Could you fix this part?|Can you fix this part?|Could you change this part a little?|Can you fix this part a little?|Could you revise this part a little?|Could you change this part?|Can you change this part?|Could you fix this a little?|Can you fix this a little?
会議は何時からですか？|What time is the meeting?|What time does the meeting start?|When is the meeting?|When does the meeting start?
すみません、遅れました。|Sorry I'm late.|I'm sorry I'm late.|Sorry for being late.|Sorry for the delay.|I'm sorry for being late.|Sorry I was late.
お疲れさまでした。|Thanks for your hard work.|Thank you for your hard work.|Good work today.|Great work today.|Good job today.|Thanks for today.|Thank you for today.|Thanks for all your hard work.
お先に失礼します。|I'm heading out now.|I'm going to head out.|I'm leaving now.|I'll head out now.|I'm going home now.|See you tomorrow.|I'm heading out.|I'm off now.|I'm going to head out now.|I'm going to go now.
今日はお休みをいただいています。|I'm off today.|I have the day off today.|I'm taking the day off today.|I have today off.|I'm off work today.|I have the day off.|I'm taking the day off.|I'm taking today off.
メモしてもいいですか？|Can I take notes?|Do you mind if I take notes?|Mind if I take notes?|May I take notes?|Is it okay if I take notes?|Could I take notes?|Can I take some notes?|Is it okay to take notes?
もう一度説明してもらえますか？|Could you explain that again?|Can you explain that again?|Could you explain it again?|Can you explain it again?|Could you explain that one more time?|Can you explain that one more time?|Could you explain it one more time?|Can you explain it one more time?
わかりました、やってみます。|Okay, I'll give it a try.|Okay, I'll try.|Got it, I'll give it a try.|Okay, I'll try it.|Got it, I'll try.|Sure, I'll give it a try.|All right, I'll give it a try.|Okay, I'll give it a shot.|Got it, I'll give it a shot.|Sure, I'll try.|Okay, I'll try my best.|All right, I'll try.
いい質問ですね。|That's a good question.|Good question.|That's a great question.|Great question.
今日はここまでにしましょう。|Let's call it a day.|Let's stop here for today.|Let's finish here for today.|Let's end here for today.|That's it for today.|Let's wrap it up for today.|Let's leave it here for today.|Let's stop here today.|Let's finish here today.|Let's wrap up for today.
ご予約のお客様ですか？|Do you have an appointment?|Do you have a reservation?|Did you make an appointment?|Do you have a booking?|Did you make a reservation?|Do you have an appointment with us?|Do you have a reservation with us?

#health
気分が悪いです。|I don't feel well.|I'm not feeling well.|I feel sick.|I don't feel good.|I'm not feeling good.|I feel ill.|I don't feel very well.
頭が痛いです。|I have a headache.|My head hurts.|I've got a headache.
お腹が痛いです。|I have a stomachache.|My stomach hurts.|I have a stomach ache.|I've got a stomachache.|I've got a stomach ache.
熱があります。|I have a fever.|I think I have a fever.|I've got a fever.
風邪をひきました。|I have a cold.|I caught a cold.|I've caught a cold.|I've got a cold.|I think I caught a cold.|I think I have a cold.
近くに薬局はありますか？|Is there a pharmacy nearby?|Is there a pharmacy near here?|Is there a drugstore nearby?|Is there a drugstore near here?|Is there a pharmacy around here?|Where's the nearest pharmacy?|Is there a drugstore around here?|Where's the nearest drugstore?
病院に行きたいです。|I'd like to go to a hospital.|I want to go to a hospital.|I need to go to the hospital.|I need to see a doctor.|I want to see a doctor.|I'd like to see a doctor.|I'd like to go to the hospital.|I want to go to the hospital.|I need to go to a hospital.
救急車を呼んでください！|Please call an ambulance!|Call an ambulance!|Can you call an ambulance?|Could you call an ambulance?
助けて！|Help!|Help me!|Somebody help!|Someone help me!|Somebody help me!|Someone help!
卵アレルギーがあります。|I'm allergic to eggs.|I have an egg allergy.|I have an allergy to eggs.
財布をなくしました。|I lost my wallet.|I've lost my wallet.|I can't find my wallet.
スマホをどこかに置き忘れました。|I left my phone somewhere.|I left my smartphone somewhere.|I lost my phone.|I can't find my phone.|I forgot my phone somewhere.|I've lost my phone.|I left my phone behind somewhere.
警察に連絡してもらえますか？|Could you call the police?|Can you call the police?|Please call the police.|Call the police.|Could you call the police for me?|Can you call the police for me?|Could you contact the police?|Can you contact the police?
遺失物取扱所はどこですか？|Where's the lost and found?|Where's the lost and found office?|Where can I find the lost and found?
けがをしました。|I got hurt.|I'm hurt.|I hurt myself.|I've been hurt.|I injured myself.|I got injured.|I'm injured.
足首をひねりました。|I twisted my ankle.|I sprained my ankle.|I've twisted my ankle.|I've sprained my ankle.
ここが痛いです。|It hurts here.|It hurts right here.|I have pain here.|This hurts.|This part hurts.|I have a pain here.
少し休んでもいいですか？|Can I rest for a bit?|Could I take a short break?|Can I take a break?|Can I rest for a little while?|Can I sit down for a minute?|Could I rest for a bit?|Can I take a short break?|Could I take a break?|Can I rest a little?|Could I rest a little?|Can I rest for a minute?|Could I rest for a minute?|Can I take a little break?
大丈夫ですか？|Are you okay?|Are you all right?|Is everything okay?|Are you doing okay?
何かあったんですか？|What happened?|Is something wrong?|What's wrong?|Did something happen?|Is everything okay?
電車が止まっています。|The train has stopped.|The trains have stopped.|The trains aren't running.|The train isn't running.|The train is stopped.|The trains are stopped.|The trains aren't moving.|The train isn't moving.
道が混んでいます。|The traffic is bad.|There's a lot of traffic.|The roads are crowded.|Traffic is bad.|There's heavy traffic.|The traffic is heavy.|Traffic is heavy.|The roads are busy.|There's a traffic jam.
鍵が開きません。|I can't unlock the door.|The key doesn't work.|I can't open the lock.|The lock won't open.|The door won't open.|I can't get the door open.|I can't open the door.|The key won't work.
英語が話せる人はいますか？|Is there anyone who speaks English?|Does anyone speak English?|Is there someone who speaks English?|Does anyone here speak English?|Is there anyone here who speaks English?|Is there someone here who speaks English?|Does somebody here speak English?
日本大使館に連絡したいです。|I'd like to contact the Japanese embassy.|I want to contact the Japanese embassy.|I need to contact the Japanese embassy.|I'd like to call the Japanese embassy.|I want to call the Japanese embassy.|I need to call the Japanese embassy.|I'd like to get in touch with the Japanese embassy.

#home
ただいま。|I'm home.|I'm back.|Hi, I'm home.|I'm home now.|Hi, I'm back.
おかえり。|Welcome home.|Welcome back.|Hi, welcome home.|Hi, welcome back.
ご飯できたよ。|Dinner's ready.|Food's ready.|The food is ready.|Dinner is ready!|Food is ready!
いただきます。|Let's eat.|Time to eat.|Let's dig in.|This looks delicious.|It looks delicious.|Looks delicious.|Looks good.|This looks great.
お腹いっぱい。|I'm full.|I'm so full.|I'm stuffed.|I'm really full.
もう寝るね。|I'm going to bed.|I'm going to sleep.|I'm heading to bed.|I'm off to bed.|I'm going to bed now.|Time for bed.|I'm going to go to bed.|I'm going to go to sleep.
おやすみ。|Good night.|Night.|Sleep well.|Good night, sleep well.|Night night.
今日は何してたの？|What did you do today?|What have you been doing today?|What were you up to today?|What were you doing today?|What did you get up to today?
今日はどうだった？|How was your day?|How was today?|How did your day go?|How was your day today?|How'd your day go?
手伝おうか？|Do you need help?|Do you want some help?|Can I help?|Do you need a hand?|Want some help?|Do you want me to help?|Need any help?|Should I help?|Do you need any help?|Want me to help?|Need a hand?|Should I help you?|Do you want me to help you?
ゴミ出しておいてくれる？|Could you take out the trash?|Can you take out the trash?|Could you take the trash out?|Can you take the trash out?|Can you take out the garbage?|Could you take out the garbage?|Can you take the garbage out?|Could you take the garbage out?
窓を開けてもいい？|Do you mind if I open the window?|Can I open the window?|Is it okay if I open the window?|Mind if I open the window?|May I open the window?|Could I open the window?|Is it all right if I open the window?
テレビ消してもいい？|Can I turn off the TV?|Do you mind if I turn off the TV?|Is it okay if I turn off the TV?|Can I turn the TV off?|Mind if I turn off the TV?|Do you mind if I turn the TV off?|Is it okay if I turn the TV off?|Mind if I turn the TV off?|Could I turn off the TV?
雨が降りそう。|It looks like it's going to rain.|It looks like rain.|It's going to rain.|It might rain.|It looks like it might rain.|Looks like it's going to rain.|Looks like rain.|It looks like it will rain.|I think it's going to rain.
傘を持っていったほうがいいよ。|You should take an umbrella.|You should bring an umbrella.|You'd better take an umbrella.|Better take an umbrella.|Take an umbrella with you.|You should take an umbrella with you.|You'd better bring an umbrella.|You should bring an umbrella with you.
何食べたい？|What do you want to eat?|What would you like to eat?|What do you feel like eating?|What are you in the mood for?|What do you wanna eat?
なんでもいいよ。|Anything is fine.|Whatever is fine.|I'm fine with anything.|Anything works.|I don't mind.|Whatever you want.|I'm good with anything.|Anything is okay.|Whatever's fine.|Anything's good.
買い物に行ってくるね。|I'm going shopping.|I'm going to go shopping.|I'm going out to shop.|I'm going to the store.|I'm heading to the store.|I'm going grocery shopping.|I'm going to go to the store.|I'm going out shopping.
何か要るものある？|Do you need anything?|Is there anything you need?|Need anything?|Do you want anything?|Want anything?|Do you need anything from the store?|Is there anything you want?
すぐ戻るね。|I'll be right back.|I'll be back soon.|Be right back.|I'll be back in a minute.|Back in a minute.|I'll be back in a bit.
カギ持った？|Do you have your keys?|Did you take your keys?|Have you got your keys?|Did you bring your keys?|Do you have your key?|Got your keys?|Did you take your key?|Did you get your keys?
電気消してね。|Turn off the lights, please.|Please turn off the lights.|Can you turn off the lights?|Turn the lights off, please.|Could you turn off the lights?|Turn off the light, please.|Please turn off the light.|Can you turn off the light?|Could you turn off the light?|Can you turn the lights off?|Could you turn the lights off?
今日は家でゆっくりする。|I'm going to relax at home today.|I'm just going to stay home and relax today.|I'm staying home and relaxing today.|I'll relax at home today.|I'm going to take it easy at home today.|I'm taking it easy at home today.|I'm going to stay home and relax today.|I'm just going to relax at home today.|I'll just relax at home today.
最近ハマってるものある？|Are you into anything these days?|What are you into these days?|What are you into lately?|Are you into anything lately?|Have you been into anything lately?|What have you been into lately?
誕生日おめでとう！|Happy birthday!
`;
