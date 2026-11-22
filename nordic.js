// Icelandic, Norwegian Bokmål and Swedish, in that order.
const nordicLanguages = ['is', 'nb', 'sv'];
const nordicRows = source => source.trim().split('\n').map(row => row.split('|'));
const nordicSite = nordicRows(`
Skip to content|Fara í efni|Hopp til innhold|Hoppa till innehållet
Language|Tungumál|Språk|Språk
Menu|Valmynd|Meny|Meny
Home|Forsíða|Hjem|Hem
Drinks & What’s On|Drykkir og viðburðir|Drikke og arrangementer|Drycker och evenemang
Visit Us|Heimsæktu okkur|Besøk oss|Besök oss
Gallery|Myndasafn|Galleri|Galleri
Meet|Kynnstu|Bli kjent med|Lär känna
A premium, relaxed LGBTQ+ cocktail bar in the heart of Playa del Inglés—made for beautifully mixed drinks, good music and easy conversation.|Vandaður og afslappaður LGBTQ+ kokteilbar í hjarta Playa del Inglés, með vel blönduðum drykkjum, góðri tónlist og notalegu spjalli.|En avslappet LGBTQ+-cocktailbar av høy kvalitet midt i Playa del Inglés, med gode drinker, god musikk og rom for en hyggelig prat.|En avslappnad hbtq+-cocktailbar av hög klass mitt i Playa del Inglés, med välblandade drinkar, bra musik och plats för trevliga samtal.
Explore Queenie’s|Kannaðu Queenie’s|Utforsk Queenie’s|Upptäck Queenie’s
Find us in the Yumbo|Finndu okkur í Yumbo|Finn oss på Yumbo|Hitta oss på Yumbo
The Queenie’s mood|Stemningin á Queenie’s|Stemningen på Queenie’s|Stämningen på Queenie’s
Premium without the pretence.|Hágæða án tilgerðar.|Høy kvalitet uten jåleri.|Hög klass utan pretentioner.
Come as you are, settle in and enjoy a calmer corner of the Yumbo—welcoming, sociable and proudly LGBTQ+.|Komdu eins og þú ert og njóttu rólegra horns í Yumbo. Hér er hlýleg stemning, gott félag og stolt LGBTQ+ samfélag.|Kom som du er, slå deg ned og nyt et roligere hjørne av Yumbo. Her er det sosialt, inkluderende og stolt LGBTQ+. |Kom som du är, slå dig ner och njut av ett lugnare hörn av Yumbo. Här är det välkomnande, socialt och stolt hbtq+.
Cocktails|Kokteilar|Cocktailer|Cocktails
Mixed with care|Blandað af alúð|Blandet med omtanke|Blandat med omsorg
Classics, signature serves, Pride specials and a regularly changing cocktail of the month.|Klassískir kokteilar, einkennisdrykkir, Pride-tilboð og nýr kokteill mánaðarins.|Klassikere, signaturdrinker, Pride-spesialiteter og en ny månedens cocktail jevnlig.|Klassiker, signaturdrinkar, Pride-specialiteter och en månadens cocktail som byts regelbundet.
Atmosphere|Stemning|Atmosfære|Atmosfär
Relaxed by design|Afslappað andrúmsloft|En avslappet ramme|Avslappnat från början
A wide range of music videos spanning genres and decades—something for everyone—in an electric-blue and purple setting made for comfortable conversation.|Fjölbreytt tónlistarmyndbönd úr ýmsum áttum og áratugum, í bláu og fjólubláu umhverfi þar sem gott er að spjalla.|Musikkvideoer fra ulike sjangre og tiår, i elektrisk blå og lilla omgivelser der det er lett å prate sammen.|Musikvideor från olika genrer och årtionden, i elektriskt blå och lila miljö där det är lätt att prata.
Everyone welcome|Öll velkomin|Alle er velkomne|Alla är välkomna
Friendly & inclusive|Vinalegt og opið öllum|Vennlig og inkluderende|Vänligt och inkluderande
A proudly LGBTQ+ venue for visitors, locals, friends—and well-behaved four-legged companions.|Stoltur LGBTQ+ staður fyrir ferðalanga, heimafólk, vini og vel siðaða ferfætlinga.|Et stolt LGBTQ+-sted for besøkende, lokalbefolkningen, venner og veloppdragne firbeinte.|Ett stolt hbtq+-ställe för besökare, lokalbor, vänner och väluppfostrade fyrbenta.
Good drinks.|Góðir drykkir.|Gode drinker.|Goda drinkar.
Great nights.|Frábær kvöld.|Flotte kvelder.|Härliga kvällar.
What’s on|Á döfinni|Hva skjer|Det händer
Reasons to come back.|Ástæður til að koma aftur.|Gode grunner til å komme tilbake.|Anledningar att komma tillbaka.
Play|Taktu þátt|Spill|Spela
Music bingo|Tónlistarbíngó|Musikkbingo|Musikbingo
Coming soon|Væntanlegt|Kommer snart|Kommer snart
Familiar songs, a little friendly competition and a lively Queenie’s finish.|Kunnugleg lög, létt keppni og fjörugur endir að hætti Queenie’s.|Kjente sanger, litt vennlig konkurranse og en livlig avslutning på Queenie’s.|Välkända låtar, lite vänskaplig tävling och en livlig avslutning på Queenie’s.
Gather|Hittumst|Møtes|Umgås
We turn the vibe up a little with club anthems, dancefloor classics and a touch of that irresistible Spanish-night energy.|Við lífgum upp á stemninguna með klúbbslögurum, dansgólfsklassík og smá af ómótstæðilegri spænskri kvöldorku.|Vi skrur opp stemningen litt med klubbhits, dansegulvklassikere og litt av den uimotståelige spanske kveldsenergien.|Vi höjer stämningen med klubbhits, dansgolvsklassiker och en dos av den oemotståndliga spanska kvällsenergin.
Celebrate|Fögnum|Feire|Fira
Special nights|Sérstök kvöld|Spesielle kvelder|Specialkvällar
Occasional DJs, artists and themed events, announced as the calendar develops.|Plötusnúðar, listafólk og þemakvöld af og til. Við kynnum dagskrána jafnóðum.|DJ-er, artister og temakvelder av og til. Vi annonserer programmet fortløpende.|DJ:ar, artister och temakvällar då och då. Vi berättar vad som händer allt eftersom.
Visit Queenie’s|Heimsæktu Queenie’s|Besøk Queenie’s|Besök Queenie’s
Find your way|Finndu leiðina|Finn veien|Hitta
to us.|til okkar.|til oss.|till oss.
We’re on the second floor of the Yumbo Centre, close to the main square in Playa del Inglés.|Við erum á annarri hæð í Yumbo Centre, nálægt aðaltorginu í Playa del Inglés.|Du finner oss i andre etasje på Yumbo Centre, nær hovedtorget i Playa del Inglés.|Du hittar oss på andra våningen i Yumbo Centre, nära huvudtorget i Playa del Inglés.
Open in Google Maps|Opna í Google Maps|Åpne i Google Maps|Öppna i Google Maps
Address|Heimilisfang|Adresse|Adress
Second Floor, Sector 5|Önnur hæð, svæði 5|Andre etasje, sektor 5|Andra våningen, sektor 5
Gran Canaria, Spain|Gran Canaria, Spánn|Gran Canaria, Spania|Gran Canaria, Spanien
Where to look|Hvar erum við?|Hvor finner du oss?|Var hittar du oss?
Above Wunderbar, near the main square.|Fyrir ofan Wunderbar, nálægt aðaltorginu.|Over Wunderbar, nær hovedtorget.|Ovanför Wunderbar, nära huvudtorget.
Opening|Opnun|Åpning|Öppning
Contact|Hafðu samband|Kontakt|Kontakt
Accessibility|Aðgengi|Tilgjengelighet|Tillgänglighet
Planning your visit.|Skipuleggðu heimsóknina.|Planlegg besøket.|Planera ditt besök.
Queenie’s is on the second floor of the Yumbo Centre. The centre has lift access between levels, though routes and lift availability can vary. Message us through our official social channels to check your individual access needs before visiting.|Queenie’s er á annarri hæð Yumbo Centre. Lyftur ganga milli hæða, en leiðir og framboð á lyftum geta verið breytileg. Sendu okkur skilaboð á opinberum samfélagsmiðlum okkar ef þú hefur spurningar um aðgengi fyrir heimsóknina.|Queenie’s ligger i andre etasje på Yumbo Centre. Senteret har heis mellom etasjene, men ruter og heistilgang kan variere. Send oss en melding via våre offisielle sosiale medier hvis du har spørsmål om tilgjengelighet før besøket.|Queenie’s ligger på andra våningen i Yumbo Centre. Det finns hiss mellan våningarna, men vägar och tillgång till hiss kan variera. Kontakta oss via våra officiella sociala medier före besöket om du har frågor om tillgänglighet.
Stay connected|Vertu í sambandi|Hold kontakten|Håll kontakten
Follow Queenie’s|Fylgdu Queenie’s|Følg Queenie’s|Följ Queenie’s
Follow our official channels for opening updates, drinks, entertainment and everything happening at Queenie’s.|Fylgdu opinberum miðlum okkar til að fá fréttir af opnun, drykkjum, skemmtun og því sem er á döfinni hjá Queenie’s.|Følg våre offisielle kanaler for oppdateringer om åpning, drinker, underholdning og alt som skjer på Queenie’s.|Följ våra officiella kanaler för nyheter om öppning, drinkar, underhållning och allt som händer på Queenie’s.
Social media|Samfélagsmiðlar|Sosiale medier|Sociala medier
Primary navigation|Aðalvalmynd|Hovedmeny|Huvudmeny
Open navigation|Opna valmynd|Åpne menyen|Öppna menyn
Queenie’s home|Forsíða Queenie’s|Queenie’s forside|Queenie’s startsida
Queenie’s neon Q|Neon-Q Queenie’s|Queenie’s neon-Q|Queenie’s neon-Q
Stylised location marker for Queenie’s in the Yumbo Centre|Staðsetningarmerki Queenie’s í Yumbo Centre|Stilisert kartmarkør for Queenie’s på Yumbo Centre|Stiliserad kartmarkör för Queenie’s i Yumbo Centre
Queenie’s social media|Samfélagsmiðlar Queenie’s|Queenie’s i sosiale medier|Queenie’s i sociala medier
Queenie’s on Instagram|Queenie’s á Instagram|Queenie’s på Instagram|Queenie’s på Instagram
Queenie’s on Facebook|Queenie’s á Facebook|Queenie’s på Facebook|Queenie’s på Facebook
Queenie’s on TikTok|Queenie’s á TikTok|Queenie’s på TikTok|Queenie’s på TikTok
Grand opening · 21 November 2026 · From 4pm|Opnunarhátíð · 21. nóvember 2026 · Frá kl. 16|Åpningsfest · 21. november 2026 · Fra kl. 16|Invigning · 21 november 2026 · Från kl. 16
Saturday 21 November · From 4pm|Laugardaginn 21. nóvember · Frá kl. 16|Lørdag 21. november · Fra kl. 16|Lördag 21 november · Från kl. 16
Our grand opening is official! We can’t wait to welcome you with open arms.|Opnunarhátíðin er staðfest! Við hlökkum til að taka á móti þér með opnum örmum.|Åpningsfesten er bekreftet! Vi gleder oss til å ta imot deg med åpne armer.|Invigningen är bekräftad! Vi längtar efter att välkomna dig med öppna armar.
You’re invited|Þér er boðið|Du er invitert|Du är inbjuden
Let’s make it official.|Nú er komið að opnun.|Nå åpner vi offisielt.|Nu öppnar vi officiellt.
Join us for our grand opening on Saturday 21 November 2026 from 4pm. Cocktails, music and a very warm Queenie’s welcome.|Komdu á opnunarhátíðina laugardaginn 21. nóvember 2026 frá kl. 16. Kokteilar, tónlist og hlýjar móttökur á Queenie’s.|Bli med på åpningsfest lørdag 21. november 2026 fra kl. 16. Cocktailer, musikk og en varm velkomst på Queenie’s.|Kom på vår invigning lördag 21 november 2026 från kl. 16. Cocktails, musik och ett varmt välkomnande på Queenie’s.
Grand opening · Saturday 21 November · From 4pm|Opnunarhátíð · Laugardaginn 21. nóvember · Frá kl. 16|Åpningsfest · Lørdag 21. november · Fra kl. 16|Invigning · Lördag 21 november · Från kl. 16
Discover everything on offer at Queenie’s|Sjáðu hvað Queenie’s hefur upp á að bjóða|Se alt Queenie’s har å by på|Upptäck allt Queenie’s har att erbjuda
View the full menu|Skoða allan drykkjaseðilinn|Se hele menyen|Se hela menyn
Explore the gallery|Skoða myndasafnið|Se galleriet|Se galleriet
Original posters are in English. Select your language to read the menu and opening details.|Upprunalegu veggspjöldin eru á ensku. Veldu tungumál til að lesa drykkjaseðilinn og upplýsingar um opnunina.|Originalplakatene er på engelsk. Velg språk for å lese menyen og informasjonen om åpningen.|Originalaffischerna är på engelska. Välj ditt språk för att läsa menyn och informationen om invigningen.
A little thank you|Smá þakklætisvottur|En liten takk|Ett litet tack
Your 9th drink is on us.|Við bjóðum þér níunda drykkinn.|Vi spanderer din niende drink.|Vi bjuder på din nionde drink.
Ask at the bar for a Queenie’s loyalty card. Collect eight stamps, then enjoy your ninth eligible drink free. Ask our team which purchases earn a stamp.|Biddu um vildarkort Queenie’s á barnum. Safnaðu átta stimplum og fáðu níunda drykkinn ókeypis ef hann fellur undir tilboðið. Spurðu starfsfólkið hvaða kaup gefa stimpil.|Be om et Queenie’s stempelkort i baren. Samle åtte stempler, så får du den niende drikken gratis hvis den omfattes av tilbudet. Spør oss hvilke kjøp som gir stempel.|Be om ett Queenie’s stämpelkort i baren. Samla åtta stämplar så får du den nionde drycken gratis om den omfattas av erbjudandet. Fråga oss vilka köp som ger en stämpel.
Redeem your free drink on standard cocktails, wines, beers, single spirits with a mixer or soft drinks.|Ókeypis drykkurinn gildir fyrir hefðbundna kokteila, vín, bjór, einfaldan skammt af sterku áfengi með blöndu eða óáfengan drykk.|Velg en standardcocktail, vin, øl, enkel brennevinsdrink med blandevann eller alkoholfri drikke som gratisdrikk.|Välj en standardcocktail, vin, öl, en enkel spritdrink med blanddryck eller en alkoholfri dryck som gratisdryck.
Signature cocktails, Prosecco and Champagne are excluded from free drink redemption.|Einkenniskokteilar, Prosecco og kampavín falla ekki undir tilboðið um ókeypis drykk.|Signaturcocktailer, prosecco og champagne er unntatt fra tilbudet om gratis drikke.|Signaturcocktails, prosecco och champagne ingår inte i erbjudandet om gratis dryck.
The full menu|Allur drykkjaseðillinn|Hele menyen|Hela menyn
Find your new favourite.|Finndu nýja uppáhaldið þitt.|Finn din nye favoritt.|Hitta din nya favorit.
Unique, different and surprising combinations. Explore our cocktails, spritz and everything else at the bar.|Einstakar og óvæntar bragðsamsetningar. Skoðaðu kokteilana okkar, spritz og allt hitt sem barinn býður upp á.|Unike, annerledes og overraskende kombinasjoner. Se cocktailene våre, spritz og alt annet i baren.|Unika, annorlunda och överraskande kombinationer. Upptäck våra cocktails, spritz och allt annat i baren.
Original English menu & posters|Upprunalegur drykkjaseðill og veggspjöld á ensku|Originalmeny og plakater på engelsk|Originalmeny och affischer på engelska
These are the original English artworks. The readable menu above changes with your selected language.|Hér eru upprunalegu myndirnar á ensku. Drykkjaseðillinn hér að ofan birtist á tungumálinu sem þú velur.|Her er de engelske originalene. Menyen ovenfor vises på språket du velger.|Här finns de engelska originalen. Menyn ovan visas på språket du väljer.
Thoughtful cocktails, relaxed service and entertainment that brings people together. Join us from 4pm on Saturday 21 November 2026 for our grand opening.|Vandaðir kokteilar, afslöppuð þjónusta og skemmtun sem sameinar fólk. Komdu á opnunarhátíðina laugardaginn 21. nóvember 2026 frá kl. 16.|Gjennomtenkte cocktailer, avslappet service og underholdning som samler folk. Bli med på åpningsfest lørdag 21. november 2026 fra kl. 16.|Välgjorda cocktails, avslappnad service och underhållning som för människor samman. Kom på invigning lördag 21 november 2026 från kl. 16.
Grand opening: Saturday 21 November 2026 from 4pm.|Opnunarhátíð: laugardaginn 21. nóvember 2026 frá kl. 16.|Åpningsfest: lørdag 21. november 2026 fra kl. 16.|Invigning: lördag 21 november 2026 från kl. 16.
Message us through our official social channels.|Sendu okkur skilaboð á opinberum samfélagsmiðlum okkar.|Send oss en melding via våre offisielle sosiale medier.|Skicka ett meddelande via våra officiella sociala medier.
Take a look around.|Líttu í kringum þig.|Ta en titt rundt.|Ta en titt.
From sunny terrace afternoons to neon-lit evenings. Your next favourite spot in the Yumbo.|Frá sólríkum síðdegisstundum á veröndinni til kvölda í neonljósi. Nýi uppáhaldsstaðurinn þinn í Yumbo.|Fra solrike ettermiddager på terrassen til kvelder i neonlys. Ditt neste favorittsted på Yumbo.|Från soliga eftermiddagar på terrassen till neonupplysta kvällar. Ditt nästa favoritställe på Yumbo.
Neon nights at Queenie’s|Neonkvöld á Queenie’s|Neonkvelder på Queenie’s|Neonkvällar på Queenie’s
Pull up a chair at the bar|Fáðu þér sæti við barinn|Slå deg ned ved baren|Slå dig ner vid baren
Find us on the upper floor of the Yumbo|Við erum á efri hæð Yumbo|Finn oss i øvre etasje på Yumbo|Hitta oss på övre våningen på Yumbo
Our sheltered seating in the sunshine|Sólrík sæti í skjóli|Skjermede sitteplasser i solen|Skyddade sittplatser i solen
A sunny afternoon on the terrace|Sólríkt síðdegi á veröndinni|En solrik ettermiddag på terrassen|En solig eftermiddag på terrassen
Our terrace after dark|Veröndin okkar eftir myrkur|Terrassen vår etter mørkets frembrudd|Vår terrass efter mörkrets inbrott
Close photo|Loka mynd|Lukk bildet|Stäng fotot
Queenie’s grand opening poster|Veggspjald opnunarhátíðar Queenie’s|Plakat for Queenie’s åpningsfest|Affisch för Queenie’s invigning
Queenie’s full menu reveal poster|Veggspjald með drykkjaseðli Queenie’s|Plakat som presenterer hele Queenie’s-menyen|Affisch som presenterar hela Queenie’s-menyn
Queenie’s loyalty card: get your ninth drink free|Vildarkort Queenie’s: fáðu níunda drykkinn ókeypis|Queenie’s stempelkort: få din niende drink gratis|Queenie’s stämpelkort: få din nionde drink gratis
Original English cocktail menu|Upprunalegur kokteilseðill á ensku|Original cocktailmeny på engelsk|Cocktailmenyn i engelskt original
Original English spritz and drinks menu|Upprunalegur spritz- og drykkjaseðill á ensku|Original spritz- og drikkemeny på engelsk|Spritz- och dryckesmenyn i engelskt original
Queenie’s shots: €2 each, 20ml|Skot hjá Queenie’s: 2 € stykkið, 20 ml|Queenie’s shots: 2 € per stk., 20 ml|Queenie’s shots: 2 € styck, 20 ml
Venue photo|Mynd af staðnum|Bilde av lokalet|Foto av lokalen
Queenie’s logo|Merki Queenie’s|Queenie’s logo|Queenie’s logotyp
`);
const nordicIngredients = nordicRows(`
rum|Hvítt romm|Hvit rom|Vit rom
passion|Ástaraldinslíkjör|Pasjonsfruktlikør|Passionsfruktslikör
puree|Ástaraldinsmauk|Pasjonsfruktpuré|Passionsfruktspuré
vanilla|Vanillusíróp|Vaniljesirup|Vaniljsirap
lime|Límónusafi|Limejuice|Limejuice
pineapple|Ananassafi|Ananasjuice|Ananasjuice
elderflower|Ylliblómalíkjör|Hylleblomstlikør|Fläderlikör
raspberry|Hindberjasíróp|Bringebærsirup|Hallonsirap
cranberry|Trönuberjasafi|Tranebærjuice|Tranbärsjuice
lemon|Sítrónusafi|Sitronjuice|Citronjuice
soda|Sódavatn|Sodavann|Sodavatten
peach|Ferskjusnaps|Ferskensnaps|Persikosnaps
orange|Appelsínusafi|Appelsinjuice|Apelsinjuice
tequila|Hvítt tekíla|Blanco tequila|Blanco tequila
blue|Blátt curaçao|Blå curaçao|Blå curaçao
lemonlime|Sítrónu- og límónugos|Sitron- og limebrus|Citron- och limeläsk
mango|Mangósafi|Mangojuice|Mangojuice
spiced|Kryddað romm|Krydret rom|Kryddad rom
bitter|Beiskur rauður fordrykkur|Bitter rød aperitiff|Bitter röd aperitif
sugar|Sykursíróp|Sukkersirup|Sockerlag
coconutrum|Kókosrommlíkjör|Kokosromlikør|Kokosromlikör
darkrum|Dökkt kryddað romm|Mørk krydret rom|Mörk kryddad rom
coffee|Kaffilíkjör|Kaffelikør|Kaffelikör
tonic|Sykurlaust tónikvatn|Sukkerfritt tonicvann|Sockerfritt tonicvatten
saltlemon|Salt- og sítrónulíkjör|Salt- og sitronlikør|Salt- och citronlikör
lemonsoda|Sítrónugos|Sitronbrus|Citronläsk
aperitif|Beisk-sætur appelsínufordrykkur|Bittersøt appelsinaperitiff|Bittersöt apelsinaperitif
peachliqueur|Ferskjulíkjör|Ferskenlikør|Persikolikör
cuban|Kúbverskt hvítt romm|Kubansk hvit rom|Kubansk vit rom
brut|Brut-freyðivín|Brut musserende vin|Brut mousserande vin
coconut|Kókoslíkjör|Kokoslikør|Kokoslikör
strawberry|Jarðarberjalíkjör|Jordbærlikør|Jordgubbslikör
caramel|Karamelluvodki|Karamellvodka|Karamellvodka
cinnamon|Kanelviskílíkjör|Kanelwhiskylikør|Kanelwhiskylikör
orangesoda|Appelsínugos|Appelsinbrus|Apelsinläsk
whitewine|Þurrt hvítvín|Tørr hvitvin|Torrt vitt vin
redwine|Þurrt rauðvín|Tørr rødvin|Torrt rött vin
`);
const nordicMenu = nordicRows(`
menu|Drykkjaseðill Queenie’s|Queenie’s drikkemeny|Queenie’s dryckesmeny
cocktails|Kokteilar|Cocktailer|Cocktails
spritz|Spritz|Spritz|Spritz
beers|Bjór|Øl|Öl
spirits|Sterkt áfengi|Brennevin|Sprit
wines|Vín og freyðivín|Vin og musserende|Vin och mousserande
soft|Óáfengir drykkir|Alkoholfri drikke|Alkoholfria drycker
shots|Skot · 20 ml · 2 € stykkið|Shots · 20 ml · 2 € per stk.|Shots · 20 ml · 2 € styck
ingredients|Hráefni|Ingredienser|Ingredienser
each|stykkið|per stk.|styck
blueTitle|The Blue Drink Group · Tveir eins drykkir á 9 €|The Blue Drink Group · To like drinker for 9 €|The Blue Drink Group · Två likadana drinkar för 9 €
spritzNote|Viltu sætari spritz? Skiptu sódavatni út fyrir Sprite án aukagjalds.|Vil du ha en søtere spritz? Bytt sodavann med Sprite uten tillegg.|Vill du ha en sötare spritz? Byt sodavatten mot Sprite utan extra kostnad.
regular|Hefðbundið · 4,50 €|Standard · 4,50 €|Standard · 4,50 €
premium|Úrvals · 5,50 €|Premium · 5,50 €|Premium · 5,50 €
mixer|Bættu við gosi fyrir 1 €: Coca-Cola Original, Coca-Cola Zero, Fanta Orange, Fanta Lemon, Sprite, Schweppes Soda Water eða Schweppes Tonic Zero. Red Bull: 2 €.|Blandevann for 1 €: Coca-Cola Original, Coca-Cola Zero, Fanta Orange, Fanta Lemon, Sprite, Schweppes Soda Water eller Schweppes Tonic Zero. Red Bull: 2 €.|Groggvirke för 1 €: Coca-Cola Original, Coca-Cola Zero, Fanta Orange, Fanta Lemon, Sprite, Schweppes Soda Water eller Schweppes Tonic Zero. Red Bull: 2 €.
pops|Boozy Pops · 3,50 € stykkið · Tveir að eigin vali á 6 €|Boozy Pops · 3,50 € per stk. · To valgfrie for 6 €|Boozy Pops · 3,50 € styck · Valfria två för 6 €
flavours|WKD, Smirnoff Ice og Bacardi Breezer · 275 ml flöskur · Spyrðu um bragðtegundir.|WKD, Smirnoff Ice og Bacardi Breezer · 275 ml flasker · Spør om smakene.|WKD, Smirnoff Ice och Bacardi Breezer · 275 ml flaskor · Fråga vilka smaker vi har.
terms|Öll verð eru með IGIC. Greitt er við pöntun.|Alle priser inkluderer IGIC. Betal når du bestiller.|Alla priser inkluderar IGIC. Betalning sker vid beställning.
wine|Castillo de Liria · Rauðvín, þurrt hvítvín eða rósavín · 175 ml glas|Castillo de Liria · Rødvin, tørr hvitvin eller rosé · 175 ml glass|Castillo de Liria · Rött, torrt vitt eller rosé · 175 ml glas
cava|Don Luciano Brut Cava · 150 ml glas|Don Luciano Brut Cava · 150 ml glass|Don Luciano Brut Cava · 150 ml glas
prosecco|Canti Prosecco · 150 ml glas|Canti Prosecco · 150 ml glass|Canti Prosecco · 150 ml glas
fizzy|Coca-Cola Original, Coca-Cola Zero, Fanta Orange, Fanta Lemon og Sprite · 330 ml dós|Coca-Cola Original, Coca-Cola Zero, Fanta Orange, Fanta Lemon og Sprite · 330 ml boks|Coca-Cola Original, Coca-Cola Zero, Fanta Orange, Fanta Lemon och Sprite · 330 ml burk
redbull|Red Bull Energy Drink · 250 ml dós|Red Bull Energy Drink · 250 ml boks|Red Bull Energy Drink · 250 ml burk
schweppes|Schweppes Tonic Zero og Schweppes Soda Water · 200 ml flaska|Schweppes Tonic Zero og Schweppes Soda Water · 200 ml flaske|Schweppes Tonic Zero och Schweppes Soda Water · 200 ml flaska
water|Font D’Or vatn án kolsýru · 500 ml flaska|Font D’Or vann uten kullsyre · 500 ml flaske|Font D’Or stilla vatten · 500 ml flaska
draught|af krana|fatøl|fatöl
bottle|flaska|flaske|flaska
can|dós|boks|burk
salt|Maxica salt og sítróna|Maxica salt og sitron|Maxica salt och citron
strawberry|Maxica jarðarber|Maxica jordbær|Maxica jordgubb
watermelon|Maxica vatnsmelóna|Maxica vannmelon|Maxica vattenmelon
artemi|Artemi karamelluvodki|Artemi karamellvodka|Artemi karamellvodka
fulton|Fulton’s karamelluvodki|Fulton’s karamellvodka|Fulton’s karamellvodka
vanik|Vanik kókos|Vanik kokos|Vanik kokos
`);
const nordicNotes = nordicRows(`
Suðrænt romm með súru ástaraldini, safaríkum ananas og mildum vanillukeim.|Tropisk rom med syrlig pasjonsfrukt, saftig ananas og en myk vaniljeavslutning.|Tropisk rom med syrlig passionsfrukt, saftig ananas och mjuk vaniljavslutning.
Bleik gin-fizz með súrum trönuberjum, sætum hindberjum og ilmandi ylliblómum.|En rosa gin fizz med syrlige tranebær, søte bringebær og blomsterpreg fra hylleblomst.|En rosa gin fizz med syrliga tranbär, söta hallon och blommig fläder.
Safaríkur vodkakokteill með mildri ferskju, appelsínu og súrum trönuberjakeim í lokin.|En saftig vodkadrink med mild fersken, appelsin og syrlige tranebær i avslutningen.|En saftig vodkadrink med len persika, solig apelsin och en syrlig avslutning av tranbär.
Klassískur tekíla- og appelsínukokteill með sætu rauðu lagi af grenadíni.|En klassisk tequila- og appelsindrink med et søtt rødt lag grenadin.|En klassisk tequila- och apelsindrink med ett sött rött lager grenadin.
Freyðandi ananas- og rommkokteill með sítrus og mildum möndlukeim.|En sprudlende ananas- og romdrink med sitrus og en myk mandelavslutning.|En bubblig ananas- och romdrink med citrus och en mjuk mandelton.
Rafblá vodka-fizz með sætri appelsínu og ferskri sítrónu og límónu.|En elektrisk blå vodkafizz med søt appelsin og frisk sitron og lime.|En elektriskt blå vodkafizz med söt apelsin och frisk citron och lime.
Safaríkur mangó- og vodkakokteill með sætum appelsínukeim og ögn af grenadíni.|En saftig mango- og vodkadrink med søte appelsintoner og en stripe grenadin.|En saftig mango- och vodkadrink med söta apelsintoner och en strimma grenadin.
Beisk-sætur suðrænn kokteill með krydduðu rommi, safaríkum ananas og límónukeim.|En bittersøt tropisk cocktail med krydret rom, saftig ananas og et friskt limekick.|En bittersöt tropisk cocktail med kryddad rom, saftig ananas och en frisk kick av lime.
Skærblá fizz með kókos, ananas og fjörugum sítrónu- og límónukeim.|En knallblå kokos- og ananasfizz med frisk sitron og lime i avslutningen.|En klarblå kokos- och ananasfizz med frisk citron och lime i avslutningen.
Ávaxtaríkur vodkaklassíker með sætri ferskju og kröftugum trönuberjakeim.|En fruktig vodkaklassiker med søt fersken og en frisk tranebæravslutning.|En fruktig vodkaklassiker med söt persika och en pigg avslutning av tranbär.
Freyðandi mangó- og vodkakokteill með mildri vanillu og ferskri sítrónu.|En sprudlende mango- og vodkadrink med myk vanilje og frisk sitron.|En bubblig mango- och vodkadrink med mjuk vanilj och frisk citron.
Froðukenndur ananas-sour með dökku krydduðu rommi og ristuðum kaffikeim.|En skummende ananas-sour med mørk krydret rom og smak av brent kaffe i avslutningen.|En skummig ananas-sour med mörk kryddad rom och en ton av rostat kaffe.
Frískandi gin og tónik með ylliblómum og ferskum sítrónukeim.|En frisk gin og tonic med hylleblomst og en lys sitronavslutning.|En frisk gin och tonic med blommig fläder och en pigg avslutning av citron.
Blá suðræn fizz með mildum kókos, súrum ananas og skörpum sítrónukeim.|En blå tropisk fizz med mild kokos, syrlig ananas og en skarp sitronavslutning.|En blå tropisk fizz med len kokos, syrlig ananas och frisk citronskärpa.
Freyðandi ástaraldins- og limoncello-kokteill með súrum sítruskeim.|En sprudlende cocktail med pasjonsfrukt, limoncello og et syrlig sitruskick.|En bubblig cocktail med passionsfrukt, limoncello och en syrlig citruskick.
Hár tekíladrykkur með freyðandi sítrónu og léttsöltu eftirbragði.|En tequila-highball med friske sitronbobler og en lett salt avslutning.|En tequila-highball med pigga citronbubblor och en lätt salt avslutning.
Safaríkur mangó- og tónikkokteill með beisk-sætri appelsínu og ferskri sítrónu.|En saftig mango- og tonicdrink med bittersøt appelsin og frisk sitron.|En saftig mango- och tonicdrink med bittersöt apelsin och frisk citron.
Freyðandi viskíkokteill með safaríkri ferskju, súrum trönuberjum og ferskri sítrónu.|En sprudlende whiskydrink med saftig fersken, syrlige tranebær og frisk sitron.|En bubblig whiskydrink med saftig persika, syrliga tranbär och frisk citron.
Kúbversk romm-fizz með sætum hindberjum og tvöföldum sítrónukeim.|En kubansk romfizz med søte bringebær og dobbel dose sitron.|En kubansk romfizz med söta hallon och en dubbel dos citron.
Buck’s Fizz með gini, safaríkri appelsínu, hindberjum og þurrum bólum.|En Buck’s Fizz med gin, saftig appelsin, bringebær og tørre bobler.|En Buck’s Fizz med gin, saftig apelsin, hallon och torra bubblor.
Froðukenndur ananas-sour með kókos og möndlukeim í anda Bakewell-böku.|En skummende ananas-sour med kokos og en mandelavslutning som minner om Bakewell-terte.|En skummig ananas-sour med kokos och en mandelton som påminner om Bakewellpaj.
Freyðandi jarðarberja- og karamelluvodkakokteill með skörpum sítrónukeim.|En sprudlende drink med jordbær, karamellvodka og en frisk sitronavslutning.|En bubblig drink med jordgubb, karamellvodka och frisk citronskärpa.
Kryddaður kanel- og kóladrykkur með óvæntum keim af ástaraldini og sítrónu.|En krydret kanel- og coladrink med et overraskende innslag av pasjonsfrukt og sitron.|En kryddig kanel- och coladrink med en oväntad touch av passionsfrukt och citron.
Hússpritz með safaríkri appelsínu, beisk-sætum fordrykkjum og ferskum bólum.|Husets spritz med saftig appelsin, bittersøte aperitiffer og friske bobler.|Husets spritz med saftig apelsin, bittersöta aperitifer och friska bubblor.
Klassískur beisk-sætur appelsínuspritz með þurrum bólum og fersku eftirbragði.|Klassisk bittersøt appelsinspritz med tørre bobler og frisk avslutning.|Klassisk bittersöt apelsinspritz med torra bubblor och frisk avslutning.
Safarík útgáfa af klassískum spritz með auknu appelsínubragði og fjörugum bólum.|En saftig vri på klassisk spritz med ekstra appelsinsmak og livlige bobler.|En saftig variant av klassisk spritz med extra apelsinsmak och livliga bubblor.
Suðrænn ástaraldinsspritz með mildri vanillu og þurrum bólum í lokin.|En tropisk pasjonsfruktspritz med myk vanilje og en tørr, perlende avslutning.|En tropisk passionsfruktsspritz med mjuk vanilj och torr, bubblig avslutning.
Léttur ylliblómaspritz með ferskum bólum og hreinu eftirbragði.|En lett, blomsterduftende hylleblomstspritz med friske bobler og ren avslutning.|En lätt, blommig fläderspritz med friska bubblor och ren avslutning.
Frískandi sítrónuspritz með ilmandi sítrussætu og þurrum bólum.|En frisk sitronspritz med aromatisk sitrussødme og tørre bobler.|En frisk citronspritz med aromatisk citrussötma och torra bubblor.
Kröftugur sítrónuspritz með keim af sykruðum sítrus og fjörugum bólum.|En livlig sitronspritz med kandisert sitrus og friske bobler.|En pigg citronspritz med kanderad citrus och livliga bubblor.
Kröftugur, beisk-sætur rauður spritz með appelsínuberki og fersku eftirbragði.|En kraftig, bittersøt rød spritz med appelsinskall og frisk avslutning.|En kraftig, bittersöt röd spritz med apelsinskal och frisk avslutning.
Beisk-sætur berjaspritz með súrum trönuberjum, sætum hindberjum og þurru eftirbragði.|En bittersøt bærspritz med syrlige tranebær, søte bringebær og tørr avslutning.|En bittersöt bärspritz med syrliga tranbär, söta hallon och torr avslutning.
Bleikur hvítvínsspritz með safaríkri ferskju og súru trönuberjaeftirbragði.|En rosatonet hvitvinsspritz med saftig fersken og syrlige tranebær i avslutningen.|En rosatonad vitvinsspritz med saftig persika och en syrlig tranbärsavslutning.
Dökkrauður vínspritz með súrum trönuberjum, mildri berjasætu og þurru eftirbragði.|En dyprød vinspritz med syrlige tranebær, mild bærsødme og tørr avslutning.|En djupröd vinspritz med syrliga tranbär, mild bärsötma och torr avslutning.
Dökkur kaffi- og kólaspritz með ristuðum karamellukeim og þurrum bólum.|En mørk kaffe- og colaspritz med ristet karamellpreg og tørre bobler.|En mörk kaffe- och colaspritz med rostad karamellton och torra bubblor.
Freyðandi jarðarberja- og vanilluspritz sem minnir á ísgos.|En sprudlende jordbær- og vaniljespritz med nostalgisk smak av isbrus.|En bubblig jordgubbs- och vaniljspritz med nostalgisk smak av glassläsk.
Rafblár spritz með sætum appelsínukeim, mildum kókos og fersku eftirbragði.|En elektrisk blå spritz med søt appelsin, mild kokos og en frisk avslutning.|En elektriskt blå spritz med söt apelsin, len kokos och frisk avslutning.
Safaríkur mangóspritz með þurrum bólum og léttsöltum sítrónukeim.|En saftig mangospritz med tørre bobler og en lett salt sitronavslutning.|En saftig mangospritz med torra bubblor och en lätt salt citronavslutning.
`);
