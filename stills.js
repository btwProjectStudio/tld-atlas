'use strict';
// Authentic screenshots. Web requests are opt-in. The portable copy also accepts an offline gallery.
const captures={
 l181:[["https://media.invisioncic.com/g266965/monthly_2018_10/5bb972a0a3e1b_viewofthelarder.png.f2274d0697f9e234504202de610d41f9.png","https://hinterlandforums.com/forums/topic/21368-setting-up-shop-at-camp-office/","Hinterland Forums","Вид сверху","From upstairs"],["https://media.invisioncic.com/g266965/monthly_2025_10/IMG_8680.jpeg.221f1d41d3eaa0b16be3ee8e7056ae9c.jpeg","https://hinterlandforums.com/forums/topic/47617-520-days-in-home-at-the-mystery-lake-cabin/","Hinterland Forums","Первый этаж","Ground floor"],["https://d1lss44hh2trtw.cloudfront.net/assets/article/2020/05/19/the-long-dark-fearless-navigator-update_feature.jpg","https://softpoo.weebly.com/blog/how-to-update-map-in-the-long-dark","Shacknews","У озера","By the lake"],["https://steamuserimages-a.akamaihd.net/ugc/89343955956261625/27C553CB04794EFDE16C2C9CF5144360F541987E/","https://steamcommunity.com/sharedfiles/filedetails/?id=826476326","Steam Community","Крыльцо","Porch"],["https://media.invisioncic.com/g266965/monthly_2018_10/5bb96c3f6b478_campoffice%2832%29.thumb.png.f4d36d7b550db5a255b0354c92b487f1.png","https://hinterlandforums.com/forums/topic/21368-setting-up-shop-at-camp-office/","Hinterland Forums","Наверху","Upstairs"]],
 l130:[["https://media.invisioncic.com/g266965/monthly_2019_06/screen_758a39cb-74cc-412f-8635-0ebdabc36fc0_hi.png.0c7f97845a373a88784994b94698d87b.png","https://hinterlandforums.com/forums/topic/23168-battery/","Hinterland Forums","Въезд","Approach"]],
 l192:[["https://media.invisioncic.com/g266965/monthly_2015_07/trapper-01.jpg.f80cd3c7e553427b35dee5ee25ec5a1d.jpg","https://hinterlandforums.com/forums/topic/5854-hole-outside-trappers-homestead/","Hinterland Forums","У дома","Exterior"],["https://media.invisioncic.com/g266965/monthly_2017_09/screen_a0e1fc05-0006-4808-8ac9-82ab027c9c10_hi.png.45c212e02974f7ad6d42b6b89b3754a2.png","https://hinterlandforums.com/forums/topic/17298-trappers-cabin-fever-500-days-stalker-mode/","Hinterland Forums","Верстак и сейф","Workbench and safe"]],
 l196:[["https://media.invisioncic.com/g266965/monthly_2015_07/trapper-01.jpg.f80cd3c7e553427b35dee5ee25ec5a1d.jpg","https://hinterlandforums.com/forums/topic/5854-hole-outside-trappers-homestead/","Hinterland Forums","У хижины","Exterior"],["https://media.invisioncic.com/g266965/monthly_2017_09/screen_a0e1fc05-0006-4808-8ac9-82ab027c9c10_hi.png.45c212e02974f7ad6d42b6b89b3754a2.png","https://hinterlandforums.com/forums/topic/17298-trappers-cabin-fever-500-days-stalker-mode/","Hinterland Forums","Верстак и сейф","Workbench and safe"]],
 l118:[["https://steamuserimages-a.akamaihd.net/ugc/844841864859719292/3CF711875E2A45162DE6074AC3CC926F37E82F87/","https://steamcommunity.com/sharedfiles/filedetails/?id=1103704788","Steam Community","Вход","Entrance"],["https://castlepeak.ru/castlecellar/uploads/Zdanie-s-kljuchem.jpg","https://castlepeak.ru/guides/the-long-dark/kak-otkryt-bank-254/","CastlePeak","Банк с улицы","Street view"]],
 l166:[["https://media.invisioncic.com/g266965/monthly_2021_09/screen_7eb116d4-5c7f-4e44-9339-87aa5fae8f16_hi.png.a254563468042ee8369fa9ef95055c79.png","https://hinterlandforums.com/forums/topic/40333-where-iswas-carter-hydro-dams-reservoir/","Hinterland Forums","Плотина","Dam"],["https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/305620/ss_adc8044af21a0496d3f454762213f6acfa05d24e.1920x1080.jpg?t=1740091378","https://store.steampowered.com/app/305620/The_Long_Dark/","Hinterland Studio · Steam","Машинный зал","Turbine hall"],["https://media.invisioncic.com/g266965/monthly_2018_12/screen_d2d61177-8e80-49cd-80e3-28537bcc0749_hi.thumb.png.f705f28052afefe85d84411da1c27af2.png","https://hinterlandforums.com/forums/topic/21894-carter-hydro-and-environs-questions-about-how-dams-work/","Hinterland Forums","Коридор","Passage"]],
 l229:[["https://media.invisioncic.com/g266965/monthly_2019_12/screen_a97cbf80-1c9c-4c17-8dd1-79a538f6120a_hi.png.229c4988cacb9ffbe8c510131ea586b7.png","https://hinterlandforums.com/forums/topic/36024-bleak-inlet-the-locked-workshop-at-the-cannery-pier/","Hinterland Forums","Вид на завод","Cannery"]],
 l288:[["https://images.steamusercontent.com/ugc/314494334753997211/B7E7338703E8A3F9500596B7B782D0C46891D571/?ima=fit&imcolor=%23000000&imh=640&impolicy=Letterbox&imw=1024&letterbox=true","https://steamcommunity.com/sharedfiles/filedetails/?id=630567056","Steam Community","У озера","By the lake"]],
 l324:[["https://images.steamusercontent.com/ugc/112983518037795963/C6B8F45736EEE4A82C8630912015DA290678E331/?ima=fit&imcolor=%23000000&imh=576&impolicy=Letterbox&imw=1024&letterbox=true","https://steamcommunity.com/sharedfiles/filedetails/?id=805135199","Steam Community","Вид на ферму","Farmstead"],["https://media.invisioncic.com/g266965/monthly_2021_11/screen_902c23d8-0465-40de-8766-5b2c35861c25_hi.png.00ef175cf1bdc8ee428a67bf318c5f9c.png","https://hinterlandforums.com/forums/topic/37491-pleasant-valley-farmstead-something-is-wrong/","Hinterland Forums","Кухня","Kitchen"]],
 l390:[["https://unmappedworlds.com/assets/images/the-long-dark-desolation-point-processing-plant.jpg","https://unmappedworlds.com/posts/the-long-dark-interloper-death-march/","Unmapped Worlds","Внутри цеха","Inside the plant"]],
 l394:[["https://media.invisioncic.com/g266965/monthly_2020_12/screen_d418029a-567a-4c66-9923-497785b50fe0_hi.png.0ee620d34aa64c8f3e7ede9222e255f2.png","https://hinterlandforums.com/forums/topic/38690-the-rikendid-something-escape/","Hinterland Forums","Судно","Ship"]],
 l152:[["https://media.invisioncic.com/g266965/monthly_2021_11/1698841667_reclusivefallsenterance.png.d18162cb2fad988dc3ac24d961fd235c.png","https://hinterlandforums.com/forums/topic/40747-hrv-ice-cave-illumination-project-ii/","Hinterland Forums","Вход за водопадом","Cave entrance"]],
 l110:[["https://i0.wp.com/cliqist.com/wp-content/uploads/2017/02/TheLongDark_6.jpg?ssl=1&w=1918","https://cliqist.com/2017/02/27/surviving-long-darks-forlorn-muskeg/","Cliqist","Снаружи","Outside"]],
 l22:[["https://www.thelongdark.com/img/tld-tftft-part5-003-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Дом снаружи","Exterior"],["https://www.thelongdark.com/img/tld-tftft-part5-007-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Внутри","Inside"]],
 l5:[["https://www.thelongdark.com/img/tld-tftft-part5-006-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Станция","Station"],["https://www.thelongdark.com/img/tld-tftft-part5-005-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Под куполом","Inside the dome"],["https://www.thelongdark.com/img/tld-tftft-part5-004-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Сияние","Aurora"]],
 l21:[["https://www.thelongdark.com/img/tld-tftft-part5-008-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Замёрзший водопад","Frozen waterfall"]],
 l68:[["https://www.thelongdark.com/img/01-TLD_TFTFT_forsaken-airfield-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Башня","Tower"],["https://www.thelongdark.com/img/05-TLD_TFTFT_ControlTowerVista-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Диспетчерская","Control room"]],
 l71:[["https://www.thelongdark.com/img/06-TLD_TFTFT_CamberAviation-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Ангар","Hangar"],["https://www.thelongdark.com/img/07-TLD_TFTFT_HangarInterior-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Внутри","Inside"]],
 l32:[["https://www.thelongdark.com/img/02-tld-tftft-buried-echoes-foggy-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Комплекс","Mine complex"],["https://www.thelongdark.com/img/07-tld-tftft-buried-echoes-mine-access-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Вход","Entrance"],["https://www.thelongdark.com/img/09-tld-tftft-buried-echoes-pov-interior-lantern-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Внутри","Inside"]],
 l338:[["https://images.steamusercontent.com/ugc/1003683443039176861/CADD920B1E4A57E71E5AF8DE37C4014937863C17/","https://steamcommunity.com/sharedfiles/filedetails/?id=2072587986","Steam Community","Вход со стороны улицы","Street entrance"]],
 l165:[["https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/305620/ss_adc8044af21a0496d3f454762213f6acfa05d24e.1920x1080.jpg?t=1740091378","https://store.steampowered.com/app/305620/The_Long_Dark/","Hinterland Studio · Steam","Машинный зал","Turbine hall"],["https://media.invisioncic.com/g266965/monthly_2018_12/screen_d2d61177-8e80-49cd-80e3-28537bcc0749_hi.thumb.png.f705f28052afefe85d84411da1c27af2.png","https://hinterlandforums.com/forums/topic/21894-carter-hydro-and-environs-questions-about-how-dams-work/","Hinterland Forums","Коридор","Passage"]],
 l329:[["https://images.steamusercontent.com/ugc/112983518037795963/C6B8F45736EEE4A82C8630912015DA290678E331/?ima=fit&imcolor=%23000000&imh=576&impolicy=Letterbox&imw=1024&letterbox=true","https://steamcommunity.com/sharedfiles/filedetails/?id=805135199","Steam Community","Вид на ферму","Farmstead"],["https://media.invisioncic.com/g266965/monthly_2021_11/screen_902c23d8-0465-40de-8766-5b2c35861c25_hi.png.00ef175cf1bdc8ee428a67bf318c5f9c.png","https://hinterlandforums.com/forums/topic/37491-pleasant-valley-farmstead-something-is-wrong/","Hinterland Forums","Кухня","Kitchen"]],
 l124:[["https://cdn.mos.cms.futurecdn.net/B4M9kyyMMnYHVCCQsK9rv5.jpg","https://www.pcgamer.com/the-long-dark-story-mode-release-date-set/","PC Gamer","Въезд в город","Town entrance"]],
 l292:[["https://content.invisioncic.com/g266965/monthly_2020_12/20201208214903_1.jpg.2ba0de2cc4952652adf75d51685bef55.jpg","https://hinterlandforums.com/forums/topic/38550-exploring-ash-canyon-thoughtspics/","Hinterland Forums","Технический рюкзак","Technical backpack"]],
 l437:[["https://images.steamusercontent.com/ugc/15019006487694709388/61FB705BA49719C4E672BDD85CDA40C3760BFD90/?ima=fit&imcolor=%23000000&impolicy=Letterbox&imw=1024&letterbox=false","https://steamcommunity.com/app/305620","Steam Community","Периметр","Perimeter"],["https://images.steamusercontent.com/ugc/4119096730515674313/949A2326F40BB49B71CE5115CEB728E154029783/","https://steamcommunity.com/sharedfiles/filedetails/?id=2625595887&l=italian","Steam Community","Двор","Yard"]],
 l187:[["https://images.steamusercontent.com/ugc/831325531948486904/7FADAE08D64E46B400F2E234BA6D24532DE37990/","https://steamcommunity.com/sharedfiles/filedetails/?id=937442672","Steam Community","Развилка · подписи игрока","Junction · player annotations"]],
 l198:[["https://images.steamusercontent.com/ugc/831325531948486904/7FADAE08D64E46B400F2E234BA6D24532DE37990/","https://steamcommunity.com/sharedfiles/filedetails/?id=937442672","Steam Community","Развилка · подписи игрока","Junction · player annotations"]]
};

for(const [id,list] of Object.entries({
 "l372": [
  [
   "https://vignette.wikia.nocookie.net/intothelongdark/images/1/16/Garage_2019.jpg/revision/latest?cb=20190514033646",
   "https://thelongdark.fandom.com/wiki/Quonset_Garage",
   "The Long Dark Wiki",
   "Въезд и вывеска",
   "Driveway and sign"
  ],
  [
   "https://getwallpapers.com/wallpaper/full/b/5/2/90840.jpg",
   "https://getwallpapers.com/collection/the-long-dark-wallpaper",
   "Hinterland · GetWallpapers",
   "Мастерская",
   "Workshop"
  ]
 ],
 "l166": [
  [
   "https://images.steamusercontent.com/ugc/10685376110365892239/DD03F691A6B3B605E6A9557ABB7EFFFA6CDE507B/?ima=fit&imcolor=%23000000&impolicy=Letterbox&imw=1024&letterbox=false",
   "https://steamcommunity.com/app/305620/screenshots/",
   "Steam Community",
   "Ворота со стороны путей",
   "Gates from the railway"
  ]
 ],
 "l168": [
  [
   "https://assets.st-note.com/img/1746138216-gIrziDb08ae5LApXWwq2JmCl.jpg?fit=bounds&height=2000&quality=85&width=2000",
   "https://note.com/chaoyang/n/n9e088f1540d0",
   "chaoyang · note",
   "Площадка и вагончики",
   "Yard and trailers"
  ]
 ],
 "l174": [
  [
   "https://gaming-cdn.com/images/products/14235/screenshot/the-long-dark-survival-edition-survival-edition-pc-mac-juego-steam-wallpaper-3.jpg?v=1734100668",
   "https://www.instant-gaming.com/es/14235-comprar-the-long-dark-survival-edition-survival-edition-pc-mac-juego-steam/",
   "Hinterland · Instant Gaming",
   "Лесная вышка на закате",
   "Lookout at sunset"
  ]
 ],
 "l344": [
  [
   "https://cdn.gamekult.com/optim/images/news/30/3050863443/the-long-dark-l-episode-5-sera-absolument-gigantesque-selon-les-developpeurs-19ec33e2__1920_1080__0-390-1920-1010.jpg",
   "https://www.gamekult.com/actualite/the-long-dark-l-episode-5-sera-absolument-gigantesque-selon-les-developpeurs-3050863443.html",
   "Gamekult · WINTERMUTE",
   "Подход с улицы",
   "From the street"
  ],
  [
   "https://media.invisioncic.com/g266965/monthly_2020_03/screen_1ca0a7bd-c860-4e7f-8737-e08a865ea672.png.8348be52fd2fa29390870d94b6e4ea45.png",
   "https://hinterlandforums.com/forums/topic/36615-spoilers-episode-3-from-a-rusted-veteran-pov/",
   "Hinterland Forums · WINTERMUTE",
   "Вход в метель",
   "Entrance in a blizzard"
  ]
 ],
 "l391": [
  [
   "https://steamuserimages-a.akamaihd.net/ugc/990134371121579865/86B8960B3F35619A224BB0F2046AA28F04197E79/",
   "https://steamcommunity.com/sharedfiles/filedetails/?id=1466232572",
   "Steam Community",
   "Фасад и ограда",
   "Front and fence"
  ]
 ],
 "l398": [
  [
   "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/305620/ss_5206ba0a02650e836367caf7e1e7e55a3058564b.1920x1080.jpg?t=1745525398",
   "https://store.steampowered.com/app/305620/The_Long_Dark/",
   "Hinterland · Steam",
   "Вид с берега",
   "From the shore"
  ],
  [
   "https://miro.medium.com/v2/resize%3Afit%3A2000/1%2A3fet0HCYw4W6CBOX12BhLQ.jpeg",
   "https://medium.com/%40jhomewood/my-hiking-holiday-in-the-long-dark-part-4-c4aba5b34b1e",
   "J. Homewood · Medium",
   "Внутри у лестницы",
   "Inside near the stairs"
  ]
 ],
 "l93": [
  [
   "https://vignette.wikia.nocookie.net/intothelongdark/images/6/65/Hunting_lodge.jpg/revision/latest?cb=20170805144910",
   "https://thelongdark.fandom.com/wiki/Hunting_Lodge",
   "The Long Dark Wiki",
   "Подъезд к дому",
   "Approach to lodge"
  ]
 ],
 "l96": [
  [
   "https://miro.medium.com/v2/resize%3Afit%3A2000/1%2AYkoIoSMIHycpcLcY5nUOgw.jpeg",
   "https://medium.com/%40jhomewood/a-mountaineering-holiday-in-the-long-dark-part-1-05b7c6493ffd",
   "J. Homewood · Medium",
   "Мастерская со двора",
   "Shed from the yard"
  ]
 ]
})){
 captures[id]=[...(captures[id]||[]),...list];
}
const exampleGroups={
 cabins:[177,186,189,195,197,357,359,360,369,371,207,225,294,299,301,306,76,623],
 huts:[188,...Array.from({length:21},(_,i)=>495+i)],
 caches:cacheIDs, bunkers:[205,323,158,72],
 blinds:[67,602,603,604,664,665,666,667,668,669,670,671]
};
const galleryAdditions=[
["288",["https://vignette.wikia.nocookie.net/thelongdark/images/3/31/Mountaineer%27s_Hut.png/revision/latest?cb=20200120122229&path-prefix=fr","https://thelongdark.fandom.com/fr/wiki/Cabane_du_montagnard","The Long Dark Wiki","По склону к хижине","Hillside approach"]],["32,38",["https://www.thelongdark.com/img/03-tld-tftft-buried-echoes-vista-foggy-night-comp.jpg","https://www.thelongdark.com/expansion/","thelongdark.com","Промзона в тумане","Site in the fog"]],["181",["https://www.pcgameshardware.de/screenshots/970x546/2025/04/The-Long-Dark-2-pc-games.jpg","https://www.pcgameshardware.de/The-Long-Dark-Spiel-55538/News/Episode-5-Finale-Release-Story-Update-1524198/","pcgameshardware.de","Со стороны озера","Lakeside approach"]],["cabins",["https://miro.medium.com/v2/resize%3Afit%3A2000/1%2Am3BzbAshL5aH8jx3t2MrAg.jpeg","https://medium.com/%40jhomewood/a-hiking-holiday-in-the-long-dark-part-1-3049563c7400","medium.com","Пример · спальные места","Example · bunks"]],["cabins",["https://cdn.mos.cms.futurecdn.net/8H2zCauR6YdPMdGBGm6MWQ.jpg","https://www.pcgamer.com/why-i-love-the-beautiful-isolation-of-the-long-dark/","PC Gamer","Пример · подход из леса","Example · woodland approach"]],["176",["https://igrozor.org/uploads/media/topic/2022/09/13/14/9fa420de8f4ab2a2645c.jpg","https://igrozor.org/the-long-dark-prohozhdenie-2-epizoda-gayd-1727","igrozor.org","Красные вагоны · сюжет","Red cars · story"]],["188",["https://media.invisioncic.com/g266965/monthly_2017_09/road_to_500.png.b33d58c359641136dacb16d032112cfd.png","https://hinterlandforums.com/forums/topic/17113-the-road-to-500/","Hinterland Forums","Пример · в тумане","Example · fog"]],
["119",["https://vignette.wikia.nocookie.net/intothelongdark/images/f/f2/Greymotherhouse.jpg/revision/latest?cb=20170809140651","https://thelongdark.fandom.com/wiki/Milton_House","The Long Dark Wiki","Подход со стороны улицы","Street approach"]],
["130",["https://landofgames.ru/uploads/posts/2017-08/1502037399_12.jpg","https://landofgames.ru/articles/guides/3731-raspolozhenie-klyuchey-ot-bankovskih-yacheek-v-miltone-v-the-long-dark.html","landofgames.ru","Колонки и магазин","Pumps and store"]],
["huts",["https://shacknews-ugc.s3.us-east-2.amazonaws.com/user/10194967/article-inline/2021-03/the-long-dark-ice-fishing.jpg?versionId=a8b2JO1wjVlC.i.74pxlTudtnvpMv_l.","https://www.shacknews.com/cortex/article/806/screenshot-dump-the-long-dark","Shacknews","Пример · печь и полки","Example · stove and shelves"]],
["huts",["https://media.invisioncic.com/g266965/monthly_2021_01/CH.Vacation_home.jpg.d4aaecac8bb2980f41edd45787a35f41.jpg","https://hinterlandforums.com/forums/topic/38824-what-is-your-favorite-homebase/page/2/","Hinterland Forums","Пример · со льда","Example · from the ice"]],
["huts",["https://media.invisioncic.com/g266965/monthly_2020_07/305620_screenshots_20181017181738_1.jpg.db652f062bac015dfd7bc9ffe7f4094c.jpg","https://hinterlandforums.com/forums/topic/37649-can-wolf-get-in-a-fishing-cabin/","Hinterland Forums","Пример · вход и лунка","Example · doorway and hole"]],
["209",["https://vignette.wikia.nocookie.net/intothelongdark/images/a/a9/Screen_8fe81024-1225-4d19-8ee2-cab3a9a3a50c_hi.jpg/revision/latest?cb=20191212203144","https://thelongdark.fandom.com/wiki/Pensive_Lookout","The Long Dark Wiki","Вид снизу","From below"]],
["224,228",["https://www.pockettactics.com/wp-content/uploads/2020/09/the-long-dark-review.jpg","https://www.pockettactics.com/the-long-dark/switch-review","pockettactics.com","Склады на сваях","Waterside warehouses"]],
["229",["https://images2.imgbox.com/63/0f/n8ZTp98E_o.jpg","https://www.reddit.com/r/thelongdark/comments/1hlnwg6/first_ive_ever_seen_of_this_a_wolf_inside_the/","reddit.com","Дверь мастерской","Workshop door"]],
["248",["https://www.yekbot.com/wp-content/uploads/2025/02/1099693320_preview_The-Power-Plant-Puzzle-12.webp","https://www.yekbot.com/the-long-dark-the-power-plant-walkthrough/","yekbot.com","Стальные двери · сюжет","Steel doors · story"]],
["249",["https://images.steamusercontent.com/ugc/1744574283303849037/DF26AB99D17FE1CACCD69DD4B2635C7466992E79/","https://steamcommunity.com/sharedfiles/filedetails/?id=2629399032","Steam Community","Вентиль · сюжет","Valve · story"]],
["272,672",["https://cdn.mos.cms.futurecdn.net/9e66b62e77cdbd1a6d641757a464789f.png","https://www.pcgamer.com/the-long-dark-climbing-timberwolf-mountain/","PC Gamer","Вид на разлом","Broken fuselage"]],
["272,672",["https://cdn.mos.cms.futurecdn.net/c24d5fd8b2972f2cdf619fa270882fa7.png","https://www.pcgamer.com/the-long-dark-climbing-timberwolf-mountain/","PC Gamer","У обломков","Beside the wreck"]],
["391",["https://media.invisioncic.com/g266965/monthly_2025_07/StoneChurch.png.dff6c230731c27d81f8be025d633d44b.png","https://hinterlandforums.com/forums/topic/47394-tld-wallpapers-project/","Hinterland Forums","У стен в сумерках","Walls at dusk"]],
["55",["https://media.invisioncic.com/g266965/monthly_2024_10/DiftIslandCabin.webp.9b02bb7422b2d83b34373fb4dda8c5c6.webp","https://hinterlandforums.com/forums/topic/45548-favorite-small-cabin/","Hinterland Forums","Фасад с крыльцом","Front porch"]],
["blinds",["https://miro.medium.com/1%2A9vPnCTVW-cTw3EJJiypc8g%402x.jpeg","https://medium.com/%40sam.morgan134/nobody-survives-in-the-long-dark-af5b117cf017","medium.com","Пример · охотничья вышка","Example · hunting blind"]],
["82",["https://d1lss44hh2trtw.cloudfront.net/resize?sign=GYCf4auCxu7jUs0djVfgNDwayePUvS4zx2p7_PVKBh8&type=webp&url=https%3A%2F%2Fshacknews-www.s3.amazonaws.com%2Fassets%2Feditorial%2F2022%2F12%2Fthe-long-dark-transfer-pass-vacant-depot.jpg&width=986","https://www.shacknews.com/article/133507/the-long-dark-tales-from-the-far-territory-impressions","Shacknews","У камина","By the fireplace"]],
["373",["https://vignette.wikia.nocookie.net/intothelongdark/images/5/54/Jackrabbit_Island.jpg/revision/latest?cb=20151207111542","https://thelongdark.fandom.com/wiki/Jackrabbit_Island","The Long Dark Wiki","Остров со льда","Island from the ice"]],
["189,197",["https://media.invisioncic.com/g266965/monthly_2022_12/20221205191859_1.jpg.132a96a8f15405143a6021e807f3f014.jpg","https://hinterlandforums.com/forums/topic/42401-revisiting-mystery-lake/","Hinterland Forums","Вид с веранды · пример","Example · porch view"]],
["364,374,376",["https://media.invisioncic.com/g266965/monthly_2024_10/CabinontheoutskirtsoftheCoastalTownsite.thumb.webp.23c97bb500200463b1652f54e5c327bf.webp","https://hinterlandforums.com/forums/topic/45548-favorite-small-cabin/","Hinterland Forums","Пример · дом у дороги","Example · roadside house"]],
["437",["https://techraptor.net/sites/default/files/2021-09/The%20Long%20Dark%20Episode%204%20Release%20Date%20cover.jpg","https://techraptor.net/gaming/news/long-dark-episode-4-release-date-arrives-next-month","techraptor.net","Главные ворота · сюжет","Main gate · story"]],
["224,228",["https://media.invisioncic.com/g266965/monthly_2019_12/screen_df5190b9-7ab9-40e8-824b-20d01a746845_hi.png.be42f937645c2fed2a3a5bdfe2174e48.png","https://hinterlandforums.com/forums/topic/36091-bleak-inlet-cannery-workshop-find-the-fabled-shortcut/page/4/","Hinterland Forums","Переход между цехами","Walkway between buildings"]],
["105",["https://media.invisioncic.com/g266965/monthly_2019_12/413499504_Poacherstree2.png.4808542a43d3180b7f0be3f152fa9c38.png","https://hinterlandforums.com/forums/topic/35962-forlorn-muskeg-poachers-camp-tree-change/","Hinterland Forums","Красный вагон","Red railcar"]],
["123",["https://cdn.mos.cms.futurecdn.net/Lumvh37PHf8YNruH5byPuc.png","https://www.pcgamer.com/the-long-dark-review/","PC Gamer","Фасад и ограда","Front and fence"]],
["caches",["https://media.invisioncic.com/g266965/monthly_2018_08/5b84ac17936e0_FirstImpressons.png.7ab70a3c8a0cb27a7f91e5136096e41a.png","https://hinterlandforums.com/forums/topic/21115-prepper-cache-post-apocalyptic-style-living-quarters/","Hinterland Forums","Пример · обжитой бункер","Example · furnished cache"]],
["caches",["https://media.invisioncic.com/g266965/monthly_2018_08/5b84acf61c248_Utilitiesstorage.png.7f400c2a6bb86182490e350f1502c347.png","https://hinterlandforums.com/forums/topic/21115-prepper-cache-post-apocalyptic-style-living-quarters/","Hinterland Forums","Пример · запасы игрока","Example · player supplies"]],
["caches",["https://media.invisioncic.com/g266965/monthly_2018_08/5b84acc085e2c_longviewladder.png.d6e4c42132b20389616f810ae6ef188f.png","https://hinterlandforums.com/forums/topic/21115-prepper-cache-post-apocalyptic-style-living-quarters/","Hinterland Forums","Пример · вид на лестницу","Example · ladder"]],
["342",["https://www.thelongdark.com/wp-content/uploads/JuneDevDiary4_768x432-comp.jpg","https://www.thelongdark.com/news/dev-diary-june-2019/","thelongdark.com","Въезд в посёлок","Town approach"]],
["288",["https://media.invisioncic.com/g266965/monthly_2019_02/5c71f5a19fcc1_afterslept5hours.jpg.e63f7b257315888df2186dba012a92e7.jpg","https://hinterlandforums.com/forums/topic/22457-just-a-foot-a-very-small-journal-in-timberwolf-mountain/","Hinterland Forums","Камин и кровать","Fireplace and bed"]],
["318",["https://vignette.wikia.nocookie.net/intothelongdark/images/1/15/SS-PV-3strike-001.jpg/revision/latest/scale-to-width-down/2000?cb=20200112220209","https://thelongdark.fandom.com/wiki/Three_Strikes_Farmstead","The Long Dark Wiki","Сарай и навес","Barn and shelter"]],
["huts",["https://media.invisioncic.com/g266965/monthly_2019_03/1299413910_screen_%28972151467%29_f0b04f7c-b112-4b0f-a839-050318c78db0.png.5b4dd9a20a196dc395067927b7822e1f.png","https://hinterlandforums.com/forums/topic/22652-heat-from-stove-in-fishing-hut/","Hinterland Forums","Пример · печь вблизи","Example · stove detail"]],
["174",["https://media.invisioncic.com/g266965/monthly_2016_03/20160310202550_1.jpg.5985f7b1a08aad16773984eb7e32713d.jpg","https://hinterlandforums.com/forums/topic/10080-living-in-the-forestry-lookout/","Hinterland Forums","Вид с площадки","From the platform"]],
["181",["https://vignette.wikia.nocookie.net/intothelongdark/images/b/bc/Camp_Office_Railroad_Side.jpg/revision/latest?cb=20151117215627","https://thelongdark.fandom.com/wiki/Camp_Office","The Long Dark Wiki","Фасад и вывеска","Facade and sign"]],
["110",["https://vignette.wikia.nocookie.net/thelongdark/images/2/2e/Old_Spence_Family_Homestead.png/revision/latest?cb=20200121111118&path-prefix=fr","https://thelongdark.fandom.com/fr/wiki/Propri%C3%A9t%C3%A9_de_la_Famille_Old_Spence","The Long Dark Wiki","Постройки фермы","Farm buildings"]],
["71",["https://media.iwillplay.ru/screens/the-long-dark-tales-from-the-far-territory-screen-10-full.jpg","https://iwillplay.ru/game/the-long-dark-tales-from-the-far-territory","iwillplay.ru","Вертолёт в ангаре","Helicopter inside"]],
["398",["https://miro.medium.com/v2/resize%3Afit%3A2000/1%2AKj_Lqwu6eil9ZYoX6pL_Zg.jpeg","https://medium.com/%40jhomewood/my-hiking-holiday-in-the-long-dark-part-4-c4aba5b34b1e","medium.com","Подход с мостков","Bridge approach"]],
["398",["https://cdn.bsky.app/img/feed_thumbnail/plain/did%3Aplc%3A5ofwofud44dslmh7ceiwrqmc/bafkreifnmvlahpwd63ais53gmjqnt3rje46wnpnrohwplwbkdjalw6gnxq","https://bsky.app/profile/thelongdark.bsky.social","bsky.app","Во время сияния","During an aurora"]],
["bunkers",["https://www.hinterland.com/_next/image?q=100&url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fezejho6o%2Fproduction%2F05a207fc3c7a3f889e043a0658f55a638017a2cc-1360x566.webp%3Frect%3D177%2C0%2C1007%2C566%26w%3D1100%26h%3D618%26q%3D100%26fit%3Dcrop%26auto%3Dformat&w=3840","https://www.hinterland.com/latest/the-long-dark","Hinterland","Пример · вход с приёмником","Example · receiver at entrance"]],
["bunkers",["https://xboxwire.thesourcemediaassets.com/sites/2/2023/03/Dev-Diary-Screenshots_0000s_0002_Bunker-2A-2-443e86ddbd39a47bfe91.jpg","https://news.xbox.com/en-us/2023/03/30/the-long-dark-tales-from-the-far-territory-on-xbox/","news.xbox.com","Пример · тёмный коридор","Example · dark passage"]],
["224,228",["https://media.invisioncic.com/g266965/monthly_2019_12/screen_2b687f4e-7c58-4412-bef8-5157613b9d64_hi.png.f0d69786cd31c01d28ebafcd216d7eb8.png","https://hinterlandforums.com/forums/topic/36091-bleak-inlet-cannery-workshop-find-the-fabled-shortcut/page/4/","Hinterland Forums","Вид от берега","View from shore"]],
["241",["https://www.yekbot.com/wp-content/uploads/2025/02/1099693320_preview_The-Detonators-1.webp","https://www.yekbot.com/the-long-dark-the-detonators-walkthrough/","yekbot.com","Ворота у шахты · сюжет","Mine gate · story"]],
["68",["https://d1lss44hh2trtw.cloudfront.net/resize?sign=xHrE63aTh32iVDdPagwYBkLIShQvXUdFxUAYJ4bvpnA&type=webp&url=https%3A%2F%2Fshacknews-www.s3.amazonaws.com%2Fassets%2Feditorial%2F2022%2F12%2Fthe-long-dark-tales-from-the-far-territory-atc.jpg&width=986","https://www.shacknews.com/article/133344/the-long-dark-tales-from-the-far-territory-interview","Shacknews","Башня ночью","Tower at night"]],
["5",["https://cs15.pikabu.ru/post_img/big/2024/12/11/3/1733884068155267920.png","https://pikabu.ru/story/the_long_dark_gde_vzyat_stolyarnyie_instrumentyi_i_fotoapparat__12122378","pikabu.ru","Здания у купола","Dome buildings"]],
["192,196",["https://media.invisioncic.com/g266965/monthly_2017_09/screen_0292e347-32c1-42f1-ab9d-0602079af878_hi.png.368232a4c9fe117137f3303f897bcee2.png","https://hinterlandforums.com/forums/topic/17298-trappers-cabin-fever-500-days-stalker-mode/","Hinterland Forums","У печи","By the stove"]]];
for(const [target,frame] of galleryAdditions){
 for(const n of exampleGroups[target]||target.split(',')){
  const list=captures['l'+n]??=[];
  if(!list.some(rec=>rec[0]===frame[0]))list.push(frame);
 }
}
for(const k of K)for(const p of sites[k]){
 if(p.j===17||p.j===19&&p.id!=='m5-399')captures[p.id]=captures[p.j===17?'l188':'l194'];
}
// Reuse a credited frame for the same place or an explicitly marked example.
for(const [id,index,targets,ru,en] of [
 [168,0,[167,172],'Вагончики лагеря','Camp trailers'],
 [96,0,[95],'Ремонтный двор','Maintenance yard'],
 [22,0,[453,535,542],'Пример хижины на перевале','Example · pass refuge'],
 [229,0,[224,228],'Завод со стороны залива','View across the inlet']
]){
 for(const n of targets){
  const frames=captures['l'+n]??=[];
  if(!frames.some(q=>q[0]===captures['l'+id][index][0]))frames.push([...captures['l'+id][index].slice(0,3),ru,en]);
 }
}
// Matched areas and views. Keep explicit examples distinct from floor documentation.
for(const [id,index,zone] of [
 [181,1,'lower'],[181,4,'upper'],[166,1,'machine'],[165,0,'machine'],[68,1,'radio'],
 [71,1,'hangar'],[71,2,'hangar'],[372,1,'garage'],[22,1,'main'],[224,1,'pier'],
 [192,1,'main'],[192,2,'main'],[196,1,'main'],[196,2,'main'],[390,0,'site']
]){const k='l'+id;captures[k][index]=[...captures[k][index].slice(0,5),zone]}
for(const k of ['l324','l329']){
 const shot=captures[k][1];
 captures[k][1]=[...shot.slice(0,3),'Холл у лестницы наверху','Upstairs landing','upper'];
}
for(const [ids,photo] of [
 ["620", ["https://media.invisioncic.com/g266965/monthly_2025_03/screen_78a0a4ac-1253-44d5-9d0e-3c84c5b7abf2_hi.jpg.cb8594f6e46495104254b1c342921171.jpg", "https://hinterlandforums.com/forums/topic/46945-discovering-ash-canyon-blind/", "Hinterland Forums", "Хижина в каньоне ночью", "Canyon cabin at night", "area"]],
 ["620", ["https://media.invisioncic.com/g266965/monthly_2020_12/screen_69e63165-f6e0-4933-a48f-9710c94a92fc_hi.png.ca3a57303f118dcccf3788d3974caa1b.png", "https://hinterlandforums.com/forums/topic/38550-exploring-ash-canyon-thoughtspics/", "Hinterland Forums", "Бочка в каньоне · ориентир", "Burn barrel in the canyon", "area"]],
 ["296,298,304", ["https://media.invisioncic.com/g266965/monthly_2025_04/cablelift.jpg.8778762f8e31244006e056e1682eef5c.jpg", "https://hinterlandforums.com/forums/topic/46945-discovering-ash-canyon-blind/", "Hinterland Forums", "Высоты каньона · панорама", "Upper canyon panorama", "area"]],
 ["116", ["https://images.steamusercontent.com/ugc/1003683443039176861/CADD920B1E4A57E71E5AF8DE37C4014937863C17/", "https://steamcommunity.com/sharedfiles/filedetails/?id=2072587986", "Steam", "Церковь и кладбище", "Church and graveyard", "area"]],
 ["322", ["https://vignette.wikia.nocookie.net/intothelongdark/images/f/f3/Draft_Dodger%27s_Cabin.jpg/revision/latest?cb=20151009085212", "https://thelongdark.fandom.com/wiki/Draft_Dodger%27s_Cabin", "The Long Dark Wiki", "Вид на крыльцо из леса", "Porch from the woods", "area"]],
 ["343", ["https://www.thelongdark.com/wp-content/uploads/JuneDevDiary4_768x432-comp.jpg", "https://www.thelongdark.com/news/dev-diary-june-2019/", "Hinterland", "Въезд в посёлок", "Approach to town", "area"]],
 ["56", ["https://media.invisioncic.com/g266965/monthly_2023_04/image.png.67795dfe1134bbd371c6b5460f531b68.png", "https://hinterlandforums.com/forums/topic/43159-quite-hidden-forsaken-airfield/", "Hinterland Forums", "Лестница снизу", "Base of the stairs", "main"]],
 ["56", ["https://media.invisioncic.com/g266965/monthly_2023_04/image.png.63473926535392d01f232ab11a9068e8.png", "https://hinterlandforums.com/forums/topic/43159-quite-hidden-forsaken-airfield/", "Hinterland Forums", "Доска под ступенями", "Board below the stairs", "main"]],
 ["192,196", ["https://www.thelongdark.com/img/tld-dev-diary-oct-2024-support-assets-safehouse-custom-before-comp.jpg", "https://www.thelongdark.com/news/dev-diary-october-2024/", "Hinterland", "Пример · до обустройства", "Example · before decorating", "example"]],
 ["192,196", ["https://clan.akamai.steamstatic.com/images/6767060/af4403ce16bf86fce300d2feda901a1b2cb591f0.jpg", "https://steamcommunity.com/games/305620/announcements/detail/4527898322544301002", "Hinterland", "Пример · после обустройства", "Example · after decorating", "example"]],
 ["32,33,38", ["https://media.invisioncic.com/g266965/monthly_2023_11/screen_d5b623bf-acb8-4b9d-aa5f-5d809220d8a2_hi.png.b35843c59b6459c5ad0edbd706981991.png", "https://hinterlandforums.com/forums/topic/44291-part-4-langston-minezone-of-contamination-zc-how-to-get-there/", "Hinterland Forums", "Указатель к шахте", "Sign to the mine", "area"]],
 ["68", ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2091330/ss_b0cff4a326a18a6fb4cdbf0112892ef929e8c0b8.1920x1080.jpg?t=1745525196", "https://www.keymailer.co/g/games/efd63681", "Keymailer", "Из окна на полосу", "View down the runway", "radio"]],
 ["192,196", ["https://pbs.twimg.com/media/ElHt6ODXEAQJEE_.jpg", "https://x.com/HinterlandGames/status/1320097758255157249", "Hinterland", "Пример · печка на рассвете", "Example · stove at dawn", "example"]],
 ["174", ["https://media.invisioncic.com/g266965/monthly_2016_03/20160315213434_1.jpg.9c20d18d64d260335c0bdcaece994c4b.jpg", "https://hinterlandforums.com/forums/topic/10080-living-in-the-forestry-lookout/", "Hinterland Forums", "С балкона над озером", "Balcony overlooking the lake", "area"]],
 ["181", ["https://media.invisioncic.com/g266965/monthly_2025_10/20251006135522_1.jpg.c221903da522bd866fc2b5444332f687.jpg", "https://hinterlandforums.com/forums/topic/47552-suggestions-for-improving-a-camp-office-replica/", "Hinterland Forums", "Подход от вывески", "Approach from the sign", "area"]],
 ["189", ["https://media.invisioncic.com/g266965/monthly_2024_10/Lone_Lake_Cabin.thumb.webp.6a039613f0522945ec239c02f3e28d1b.webp", "https://hinterlandforums.com/forums/topic/45548-favorite-small-cabin/", "Hinterland Forums", "Одинокий домик у причала", "Lone cabin by the dock", "area"]],
 ["224,228,229", ["https://media.invisioncic.com/g266965/monthly_2023_08/image.jpeg.1672869bf7c6535a5be76f43ff42efac.jpeg", "https://hinterlandforums.com/forums/topic/43923-region-lock-challenge-bleak-inlet/", "Hinterland Forums", "Цеха и проходы сверху", "Factory and walkways from above", "area"]],
 ["324,329", ["https://vignette.wikia.nocookie.net/thelongdark/images/f/f8/Pleasant_valley_farmstead.png/revision/latest?cb=20200123123848&path-prefix=fr", "https://thelongdark.fandom.com/fr/wiki/Ferme_de_la_Vall%C3%A9e_Charmante", "The Long Dark Wiki", "Дом со стороны силосной башни", "Farmhouse from the silo", "area"]],
 ["327", ["https://vignette.wikia.nocookie.net/intothelongdark/images/1/19/Lonely_Homestead.jpg/revision/latest?cb=20180129011156", "https://thelongdark.fandom.com/wiki/Lonely_Homestead", "The Long Dark Wiki", "Обгоревшие стены", "Charred walls", "yard"]],
 ["328", ["https://images.steamusercontent.com/ugc/112983518037795963/C6B8F45736EEE4A82C8630912015DA290678E331/?ima=fit&imcolor=%23000000&imh=576&impolicy=Letterbox&imw=1024&letterbox=true", "https://steamcommunity.com/sharedfiles/filedetails/?id=805135199", "Steam", "Амбар в долине · общий вид", "Valley barn from the field", "area"]],
 ["334,336", ["https://media.invisioncic.com/g266965/monthly_2018_05/5ae888170ed3a_screen_%281928202624%29_bd0ed569-ccfc-4c28-a1d8-2e1eb8920fe5.png.d5321d4b2a050adecb255816c8c3a022.png", "https://hinterlandforums.com/forums/topic/19389-graphic-issue-objects-flickering-or-appearing-suddenly/", "Hinterland Forums", "Здание у подножия мачты", "Building below the tower", "area"]],
 ["334,336", ["https://steamuserimages-a.akamaihd.net/ugc/1649971635815077214/DFB7097CB41558F4C4C85CF059F942B7C9DADB53/", "https://steamcommunity.com/sharedfiles/filedetails/?id=2067179613", "Steam", "Мачта на фоне неба", "Tower on the skyline", "area"]],
 ["173", ["https://vignette.wikia.nocookie.net/intothelongdark/images/b/b4/Destroyed_lookout.jpg/revision/latest?cb=20170801004353", "https://thelongdark.fandom.com/wiki/Destroyed_Lookout", "The Long Dark Wiki", "Обломки вышки", "Lookout wreckage", "site"]],
 ["390", ["https://images.steamusercontent.com/ugc/860610549949118312/0536A4A00AB6D084EABE715F0BA9F22059C2DC97/?ima=fit&imcolor=%23000000&imh=576&impolicy=Letterbox&imw=1024&letterbox=true", "https://steamcommunity.com/sharedfiles/filedetails/?id=1170005223", "Steam", "Внутри цеха · пример находки", "Inside the plant · example find", "area"]],
 ["333", ["https://media.invisioncic.com/g266965/monthly_2021_12/MollysBarn.jpg.fcd76755b276660da5fe86b6fc520b41.jpg", "https://hinterlandforums.com/forums/topic/40839-loft-in-mollys-barn/", "Hinterland Forums", "Доски, ведущие на сеновал", "Boards leading to the hayloft", "main"]],
 ["192,196", ["https://simhost.org/uploads/posts/2017-08/1501807915_the-long-dark-trappers-cabin.jpg", "https://simhost.org/articles/7214-gayd-the-long-dark-luchshie-mesta-dlya-ubezhischa-ili-doma.html", "Simhost", "Верстак крупным планом", "Workbench close-up", "main"]],
 ["437", ["https://www.yekbot.com/wp-content/uploads/2025/02/1099693320_preview_Blackrock-Blues-7.webp", "https://www.yekbot.com/the-long-dark-blackrock-blues-walkthrough/", "Yekbot", "Вход в тюрьму · сюжет", "Prison entrance · story", "area"]],
 ["621,620", ["https://media.invisioncic.com/g266965/monthly_2025_03/Ashstart.jpg.dfa28f43953428f85c8afa3e1d7b5d3e.jpg", "https://hinterlandforums.com/forums/topic/46945-discovering-ash-canyon-blind/", "Hinterland Forums", "Пепелище · нижний каньон", "Burned forest · lower canyon", "area"]],
 ["394", ["https://steamuserimages-a.akamaihd.net/ugc/794237560595613428/8CF72E9D4D51D3634F80DA7B20EB80CD54F70284/", "https://steamcommunity.com/sharedfiles/filedetails/?id=1771105034", "Steam", "Пример · горн изнутри", "Example · close-up of a forge", "example"]],
 ["357,359,371", ["https://media.invisioncic.com/g266965/monthly_2022_10/screen_179b66e4-6a55-4d7a-9175-ba50a98eb42d_hi.png.55ce576465a63597ceb4967caa08088d.png", "https://hinterlandforums.com/forums/topic/42212-unofficial-location-names/", "Hinterland Forums", "Пример · хижина на Прибрежном шоссе", "Example · Coastal Highway cabin", "example"]],
 ["118", ["https://www.yekbot.com/wp-content/uploads/2025/05/1099693320_preview_Deposit-Boxes-1.webp", "https://www.yekbot.com/the-long-dark-milton-deposit-box-keys-walkthrough/", "Yekbot", "Стойка банка · сюжет", "Bank counter · story", "office"]],
 ["118", ["https://www.yekbot.com/wp-content/uploads/2025/05/1099693320_preview_Deposit-Boxes-4.webp", "https://www.yekbot.com/the-long-dark-milton-deposit-box-keys-walkthrough/", "Yekbot", "Диск на двери · сюжет", "Combination dial · story", "vault"]],
 ["130", ["https://vignette.wikia.nocookie.net/thelongdark/images/e/e5/Orca_Gas_Station1.jpg/revision/latest/scale-to-width-down/2000?cb=20200412103851&path-prefix=fr", "https://thelongdark.fandom.com/fr/wiki/Station_Essence_Orca", "The Long Dark Wiki", "Заправка у дороги", "Gas station from the road", "area"]],
 ["173", ["https://images.steamusercontent.com/ugc/767147583908078075/AC44E5CFFE83043356007E89C23F9141A3D81736/", "https://steamcommunity.com/sharedfiles/filedetails/?id=314178187&l=danish", "Steam", "Руины на закате", "Ruins at sunset", "site"]],
 ["173", ["https://images.steamusercontent.com/ugc/831325531948807638/B2091D66DC9EE74A480A435CDC920685590BC0C0/", "https://steamcommunity.com/sharedfiles/filedetails/?id=937442672&l=polish", "Steam", "Вышка в метель", "Lookout in a blizzard", "site"]],
 ["344", ["https://steamuserimages-a.akamaihd.net/ugc/775115016202879965/0B914D72934F524B770DDD1F2E2C04C8116882CF/", "https://steamcommunity.com/sharedfiles/filedetails/?id=1948554440", "Steam", "Главный зал · сюжет", "Main hall · story", "hall"]],
 ["344", ["https://media.invisioncic.com/g266965/monthly_2022_05/image.png.c3ba65fa565c0a225f67ead1d826b017.png", "https://hinterlandforums.com/forums/topic/41851-where-are-all-the-people-from-thomsons-crossing-in-ep3/", "Hinterland Forums", "Спальные места · сюжет", "Bedding · story", "hall"]],
 ["398", ["https://www.trueachievements.com/customimages/048309.png", "https://www.trueachievements.com/n22681/the-long-dark-hands-on-preview", "TrueAchievements", "Подход к маяку", "Approaching the lighthouse", "area"]],
 ["288", ["https://cdn.mos.cms.futurecdn.net/501f28f2e984cc0bd11cdb55a4e907da.png", "https://www.pcgamer.com/the-long-dark-climbing-timberwolf-mountain/", "PC Gamer", "Подход со стороны озера", "Approach from the lake", "area"]],
 ["288", ["https://media.invisioncic.com/g266965/monthly_2024_05/screen_e159cdfe-86b8-441c-9d85-33bfc667d25d_hi.thumb.png.4443a64d34ac6fc2bc249a8c6a3a80f5.png", "https://hinterlandforums.com/forums/topic/44979-update-on-the-horders-hut-aka-mountaineers-hut/", "Hinterland Forums", "У камина · обжитая хижина", "Hearth in a furnished hut", "main"]],
 ["272", ["https://i.imgur.com/96dcEsI.jpg", "https://hinterlandforums.com/forums/topic/8583-game-breaking-bug-stuck-in-tail-section/", "Hinterland Forums", "Внутри хвоста самолёта", "Inside the tail section", "site"]],
 ["224,228,229", ["https://cdn.cgmagonline.com/wp-content/uploads/2020/10/the-long-dark-switch-screenshot05.jpg", "https://www.cgmagonline.com/review/game/the-long-dark-nintendo-switch-review/", "CGMagazine", "Промзона у берега", "Cannery from the shore", "area"]],
 ["68,69,71", ["https://images.hive.blog/0x0/https%3A/files.peakd.com/file/peakd-hive/wayward-dreams/23xyNd2hhL1d9FGHpvNnhChNo5kWqHJ4cHuaWzzpuUABxNLx6TewAhaH98j2yKJgY3jG7.jpg", "https://peakd.com/hive-140217/%40wayward-dreams/the-long-dark-far-territory-dlc-and-how-it-almost-killed-me", "PeakD", "Вид через лётное поле", "Across the airfield", "area"]],
 ["96", ["https://media.invisioncic.com/g266965/monthly_2022_11/12.png.6121e92e95cf6ea62c1d5e7f79c622f4.png", "https://hinterlandforums.com/forums/topic/42314-maintenance-yard-%C2%BFbest-interloper-base/", "Hinterland Forums", "Запасы у верстака · пример", "Workbench supplies · example", "shop"]]
]){
 for(const n of ids.split(',')){
  const frames=captures['l'+n]??=[];
  if(!frames.some(q=>q[0]===photo[0]))frames.push(photo);
 }
}
function matchingFrame(p,zone){
 const list=captures[p.id]||[];
 const i=list.findIndex(a=>a[5]===zone);
 if(i>=0)return i;
 const candidates=list.findIndex(a=>a[5]==='area'||(!a[5]&&!/пример/i.test(a[3])));
 return Math.max(0,candidates);
}
function photoCard(p){
 const list=captures[p.id];if(!list)return '';
 return `<details id="photos" class="photos"><summary>
 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 6h4l2-3h6l2 3h4q1 0 1 1v12q0 1-1 1H3q-1 0-1-1V7q0-1 1-1Z"/><circle cx="12" cy="13" r="4.25"/></svg>
 ${list.every(a=>/пример/i.test(a[3]))?t('Пример из игры','In-game example'):t('Кадры из игры','Game screenshots')} · ${list.length}<span>${window.offlinePictures?t('Встроено','Included'):'↗'}</span></summary>
 <div id="shotBody"></div></details>`;
}
async function showCapture(p,i){
 const list=captures[p.id],host=$('shotBody');
 if(!host||p.id!==viewing?.id||!list?.[i])return;
 const [url,source,credit,ru,en,area]=list[i];
 const scope=p.id==='l620'&&area==='area'?t('Окрестности хижины','Cabin surroundings'):area==='example'||/пример/i.test(ru)?t('Пример','Example'):zones[area]?.[lang]||t('Объект и окрестности','Site and surroundings');
 const caption=t(ru,en);
 const link=(target,txt)=>`<a href="${esc(target)}" target="_blank" rel="noopener noreferrer">${esc(txt)} ↗</a>`;
 host.innerHTML=`${list.length>1?'<div class="segments stations">'+list.map((v,j)=>chips('still:'+j,v[lang+3].replace(/^(Пример|Example) · /,''),j===i)).join('')+'</div>':''}
 <small class="photoScope">${scope} · ${esc(caption)}</small>
 <div class="photoFrame"><p role="status">${t('Загружаю кадр…','Loading screenshot…')}</p></div>
 <div class="split">${link(source,credit)}${link(url,t('Полный размер','Full size'))}</div>`;
 const frame=host.querySelector('.photoFrame'),status=frame.querySelector('p');
 const picture=new Image();picture.decoding='async';picture.referrerPolicy='no-referrer';picture.alt=label(p)+' · '+caption;
 const lost=()=>{status.textContent=t('Кадр недоступен. Проверьте подключение или откройте источник.','Image unavailable. Check your connection or visit the source.')};
 if(!navigator.onLine&&!window.offlinePictures){
   try{if(!supported()||!(await knownPictures()).has(url)){lost();return}}catch{lost();return}
 }
 picture.onload=()=>{
  if(!frame.isConnected)return;
  const a=document.createElement('button');a.type='button';a.className='shotExpand';
  a.onclick=()=>lightbox(p,i,picture.src,caption);
  a.append(picture);frame.replaceChildren(a);
 };
 picture.onerror=lost;
 picture.src=window.offlinePictures?.[url]||url;
}
function enablePhotos(p){
 const target=$('photos');if(!target)return;
 target.ontoggle=()=>{
  if(target.open&&!target.querySelector('.photoFrame')){
   showCapture(p,matchingFrame(p,currentZone().key));
  }
 };
}


// Photos use a separate opt-in cache. A failed image can never cancel the atlas update.
const photoStore='bps-captures:'+new URL('./',location.href).pathname;
const photoURLs=[...new Set(Object.values(captures).flat().map(x=>x[0]))];
let storingPhotos=false;
function photographControls(){
 if(window.offlinePictures)return note('✓ '+t('В файл встроены кадры из игры','Includes game screenshots')+' · '+photoURLs.length);
 if(!supported())return note(t('Для просмотра кадров требуется интернет.','The screenshot gallery needs internet access.'));
 return title(t('Кадры из игры','Game screenshots'))+
 note(t('По желанию сохраните кадры с внешних сайтов. Галерея занимает дополнительное место. Скачивание можно продолжить позже.','Optionally save the screenshots from their original hosts. The gallery uses extra space. You can resume later.'))+
 `<div id="shotStatus" role="status" class="note"></div>${btn('cachePhotos','offline',t('Сохранить кадры','Save screenshots'),'secondary',storingPhotos?'disabled':'')}`;
}
function shotMessage(n,bad=0){
 const target=$('shotStatus');
 if(target)target.textContent=t('На устройстве','On device')+' · '+n+' / '+photoURLs.length+(bad?' · '+t('Недоступно','Unavailable')+' '+bad:'');
 const b=document.querySelector('[data-a="cachePhotos"]');
 if(b){b.disabled=storingPhotos||n===photoURLs.length;b.hidden=n===photoURLs.length}
}
async function knownPictures(){
 const cache=await caches.open(photoStore);
 return new Set((await cache.keys()).map(v=>v.url).filter(u=>photoURLs.includes(u)));
}
async function cachePhotographs(){
 if(!supported()||storingPhotos)return;
 if(!navigator.serviceWorker.controller||!navigator.onLine){$('shotStatus').textContent=t('Дождитесь загрузки карты и проверьте сеть.','Wait for the map download and check your connection.');return}
 storingPhotos=true;
 let saved=0,miss=0,full=false;
 try{
  const cache=await caches.open(photoStore),known=await knownPictures();
  const queue=photoURLs.filter(url=>!known.has(url));
  saved=known.size;shotMessage(saved);
  const worker=async()=>{
   while(queue.length){
    const url=queue.shift(),ctl=new AbortController(),timeout=setTimeout(()=>ctl.abort(),16000);
    try{
     const opts={referrerPolicy:'no-referrer',credentials:'omit',signal:ctl.signal};
     let response;
     // Prefer a readable image. Browsers can charge many megabytes of
     // quota for even a tiny opaque response from a third-party host.
     try{response=await fetch(url,opts)}
     catch(e){
      if(ctl.signal.aborted||full)throw e;
      response=await fetch(url,{...opts,mode:'no-cors'});
     }
     if(!response.ok&&response.type!=='opaque')throw Error('photo unavailable');
     await cache.put(url,response);
     const shot=new Image();
     shot.referrerPolicy='no-referrer';shot.src=url;
     await Promise.race([shot.decode(),new Promise((_,fail)=>ctl.signal.addEventListener('abort',()=>fail(Error('timeout')),{once:true}))]);
     if(!shot.naturalWidth)throw Error('invalid image');
     saved++;
    }catch(e){
     if(e.name==='QuotaExceededError')full=true;
     await cache.delete(url);miss++;
    }finally{clearTimeout(timeout)}
    shotMessage(saved,miss);
   }
  };
  await Promise.all([worker(),worker()]);
 }catch{miss=photoURLs.length-saved}finally{
  storingPhotos=false;shotMessage(saved,miss);
  if(full&&$('shotStatus'))$('shotStatus').textContent+=t(' · Лимит хранилища браузера. Все кадры есть в отдельном HTML.',' · Browser quota reached. The standalone HTML contains the complete gallery.');
 }
}

function lightbox(p,i,src,caption){
 const d=document.createElement('dialog'),list=captures[p.id];d.className='lightbox';document.body.append(d);
 d.innerHTML=`<div class="split"><strong></strong><div class="split">${list.length<2?'':`<button type="button" data-step="-1" aria-label="${t('Назад','Previous')}">‹</button><button type="button" data-step="1" aria-label="${t('Далее','Next')}">›</button>`}<button type="button" aria-label="${t('Закрыть','Close')}">${ico('close')}</button></div></div>`;
 const img=new Image();img.referrerPolicy='no-referrer';d.append(img);
 function slide(step){
  i=(i+step+list.length)%list.length;
  const item=list[i];
  img.alt=item[lang+3];
  img.src=window.offlinePictures?.[item[0]]||item[0];
  d.querySelector('strong').textContent=(i+1)+' / '+list.length+' · '+label(p)+' · '+img.alt;
 }
 d.onclick=e=>{
  const b=e.target.closest('button');
  if(b?.dataset.step)slide(+b.dataset.step);
  else if(e.target===d||b)d.close();
 };
 d.onkeydown=e=>{
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();slide(e.key==='ArrowRight'?1:-1)}
 };
 d.onclose=()=>{d.remove();if(viewing?.id===p.id&&$('shotBody'))showCapture(p,i)};
 slide(0);d.showModal();
}
