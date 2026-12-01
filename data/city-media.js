/* صور مخصصة لكل مدينة — ملفات من Wikimedia Commons، راجع صفحة الملف لمعرفة الترخيص والاعتماد */
window.ATHAR_MEDIA={
"القدس":{file:"Jerusalem looking to mt olives 1880.png",caption:"القدس من جهة جبل الزيتون · صورة تاريخية",type:"صورة تاريخية"},
"غزة":{file:"Beacon port Gaza City.jpg",caption:"ميناء غزة والواجهة البحرية",type:"صورة للمدينة"},
"رفح":{file:"Rafah from VelvetArt (2826821634).jpg",caption:"مشهد من رفح",type:"صورة للمدينة"},
"خان يونس":{file:"Khan Yunis panorama.jpg",caption:"مشهد بانورامي لمدينة خان يونس",type:"صورة للمدينة"},
"نابلس":{file:"Nablus panorama-cropped.jpg",caption:"نابلس بين جبلي عيبال وجرزيم",type:"صورة للمدينة"},
"الخليل":{file:"Hebron from the roof of houses.jpg",caption:"مشهد من مدينة الخليل",type:"صورة للمدينة"},
"يافا":{file:"Jaffa Palestine.jpg",caption:"يافا الساحلية",type:"صورة للمدينة"},
"حيفا":{file:"Haifa viewed from the west, 1893.jpg",caption:"حيفا في صورة تاريخية من عام 1893",type:"صورة تاريخية"},
"عكا":{file:"15-25-Acre-1933.jpg",caption:"خريطة عكا ضمن مسح فلسطين عام 1933",type:"خريطة أرشيفية"},
"بيت لحم":{file:"Bethlehem Palestine ca. 1900.jpg",caption:"بيت لحم في صورة تاريخية نحو عام 1900",type:"صورة تاريخية"},
"أريحا":{file:"Jericho cityscape from wall ruins.jpg",caption:"مشهد أريحا من أطلالها الأثرية",type:"صورة للمدينة"},
"رام الله":{file:"16-14-Ramallah-1943.jpg",caption:"خريطة رام الله ضمن مسح فلسطين عام 1943",type:"خريطة أرشيفية"},
"جنين":{file:"General view of Jenin, Holy Land, (i.e., West Bank)-LCCN2002724992.jpg",caption:"مشهد تاريخي عام لمدينة جنين",type:"صورة تاريخية"},
"صفد":{file:"צפת צילום- ליאו קאהן 1912 - i וגנרi btm751.jpeg",caption:"صفد في صورة تاريخية من عام 1912",type:"صورة تاريخية"},
"اللد":{file:"Lydda after Israeli occupation 1948.jpg",caption:"اللد في صورة أرشيفية من عام 1948",type:"صورة تاريخية"},
"الرملة":{file:"Israeli soldiers in Ramle during 1948 Palestine war.webp",caption:"الرملة خلال حرب 1948 · صورة أرشيفية",type:"صورة تاريخية"},
"طولكرم":{file:"15-19-Tulkarm-19XX.jpg",caption:"خريطة طولكرم ضمن مسح فلسطين",type:"خريطة أرشيفية"},
"بئر السبع":{file:"Distribution of Nomad Population of the Beersheba Sub-district, 1947.png",caption:"خريطة سكانية لمنطقة بئر السبع عام 1947",type:"خريطة أرشيفية"},
"صفورية":{file:"Saffuriya 1945 BOA.jpg",caption:"خريطة صفورية ضمن مسح فلسطين عام 1945",type:"خريطة أرشيفية"},
"دير ياسين":{file:"DeirYassin1948.jpg",caption:"صورة أرشيفية مرتبطة بأحداث دير ياسين عام 1948",type:"صورة أرشيفية"},
"سبسطية":{file:"Sebastia (997009325287505171.jpg",caption:"المسرح والآثار في سبسطية · صورة تاريخية",type:"صورة تاريخية"}
};

const archiveBase="https://fotokaydet.com/en/collections/filistin/";
const archiveAlbums={
"القدس":archiveBase+"kudus","غزة":archiveBase+"gazze","نابلس":archiveBase+"nablus","يافا":archiveBase+"yafa",
"رفح":"https://newlinesmag.com/first-person/could-you-look-and-see-if-my-house-is-still-standing/",
"خان يونس":"https://commons.wikimedia.org/w/index.php?search=Khan+Yunis+Palestine+historic+photographs&title=Special:MediaSearch&type=image",
"الخليل":"https://commons.wikimedia.org/w/index.php?search=Hebron+Palestine+historic+photographs&title=Special:MediaSearch&type=image",
"حيفا":"https://commons.wikimedia.org/w/index.php?search=Haifa+historic+photographs&title=Special:MediaSearch&type=image",
"عكا":"https://commons.wikimedia.org/w/index.php?search=Acre+Akka+historic+photographs&title=Special:MediaSearch&type=image",
"بيت لحم":"https://commons.wikimedia.org/w/index.php?search=Bethlehem+Palestine+historic+photographs&title=Special:MediaSearch&type=image",
"أريحا":"https://commons.wikimedia.org/w/index.php?search=Jericho+Palestine+historic+photographs&title=Special:MediaSearch&type=image",
"رام الله":"https://commons.wikimedia.org/w/index.php?search=Ramallah+historic+photographs&title=Special:MediaSearch&type=image",
"جنين":"https://commons.wikimedia.org/w/index.php?search=Jenin+Palestine+historic+photographs&title=Special:MediaSearch&type=image",
"صفد":"https://commons.wikimedia.org/w/index.php?search=Safed+Palestine+historic+photographs&title=Special:MediaSearch&type=image",
"اللد":"https://commons.wikimedia.org/w/index.php?search=Lydda+Lod+historic+photographs&title=Special:MediaSearch&type=image",
"الرملة":"https://commons.wikimedia.org/w/index.php?search=Ramla+Palestine+historic+photographs&title=Special:MediaSearch&type=image",
"طولكرم":"https://commons.wikimedia.org/w/index.php?search=Tulkarm+historic+photographs&title=Special:MediaSearch&type=image",
"بئر السبع":"https://commons.wikimedia.org/w/index.php?search=Beersheba+historic+photographs&title=Special:MediaSearch&type=image",
"صفورية":"https://commons.wikimedia.org/w/index.php?search=Saffuriyya+historic+photographs&title=Special:MediaSearch&type=image",
"دير ياسين":"https://commons.wikimedia.org/w/index.php?search=Deir+Yassin+historic+photographs&title=Special:MediaSearch&type=image",
"سبسطية":"https://commons.wikimedia.org/w/index.php?search=Sebastia+Samaria+archaeological+photographs&title=Special:MediaSearch&type=image"
};
const rafahGallery=[
{image:"https://www.palqura.com/images/article/1304/photo_2023-11-23_09-09-05.jpg",caption:"دوار النجمة في قلب رفح · مشهد جوي",credit:"موسوعة القرى الفلسطينية",page:"https://www.palqura.com/article/1304/احتلال-القرية"},
{image:"https://newlinesmag.com/wp-content/uploads/photo_2026-08-19-10.36.38-576x1024.jpg",caption:"دوار العودة · أحد أشهر معالم رفح",credit:"Ahed / New Lines Magazine",page:"https://newlinesmag.com/first-person/could-you-look-and-see-if-my-house-is-still-standing/"},
{image:"https://www.palestineremembered.com/GeoPoints/Rafah_1500/Picture124521.jpg",caption:"مدخل محطة قطار رفح · صورة أرشيفية من نحو 1930",credit:"Palestine Remembered",page:"https://www.palestineremembered.com/GeoPoints/Rafah_1500/Picture124521.html"},
{image:"https://newlinesmag.com/wp-content/uploads/photo_2026-08-19-10.36.31-768x1024.jpg",caption:"شارع في حي الجنينة برفح قبل الحرب",credit:"Ahed / New Lines Magazine",page:"https://newlinesmag.com/first-person/could-you-look-and-see-if-my-house-is-still-standing/"}
];
const rafah=window.ATHAR_MEDIA["رفح"];
rafah.image=rafahGallery[0].image;rafah.caption="رفح · دوار النجمة ودوار العودة";rafah.type="معالم المدينة";rafah.heroImages=rafahGallery.slice(0,2);rafah.gallery=rafahGallery;
window.ATHAR_MEDIA["غزة"].gallery=[
{image:"https://fotokaydet.com/seal/v1/media/imports/archive-20260919/8bbc72dc3a1bcdbb5912-full.jpg",caption:"مشهد بانورامي لمدينة غزة · 1911",credit:"Hafıza Atlası",page:"https://fotokaydet.com/en/photo/gazze-gorunumu-1911-8bbc72dc3a"},
{image:"https://fotokaydet.com/seal/v1/media/imports/filistin-20260911/d23d287cf55b351ae534-full.jpg",caption:"الجامع الكبير في غزة من الجهة الشرقية · 1917–1925",credit:"Hafıza Atlası · Public domain",page:"https://fotokaydet.com/en/photo/arsiv-gazze-ulu-cami-d23d287cf5"},
{image:"https://fotokaydet.com/seal/v1/media/imports/archive-20260919/ebaccec2a067409f7aa2-full.jpg",caption:"ترميم جامع السيد هاشم في غزة · نحو 1920",credit:"Hafıza Atlası",page:"https://fotokaydet.com/en/photo/gazze-de-seyyid-hasim-camii-nin-onarimi-ebaccec2a0"}
];
window.ATHAR_MEDIA["القدس"].gallery=[
{image:"https://fotokaydet.com/seal/v1/media/imports/islam-dunyasi-20260919/483b0e79052ebe66c387-full.jpg",caption:"المسجد المعروف بمسجد البراق في القدس · 1940–1946",credit:"Hafıza Atlası",page:"https://fotokaydet.com/en/photo/kuduste-burak-mescidinin-dis-gorunusu-483b0e7905"},
{image:"https://commons.wikimedia.org/wiki/Special:FilePath/Jerusalem%20looking%20to%20mt%20olives%201880.png",caption:"القدس من جهة جبل الزيتون · صورة تاريخية",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/File:Jerusalem_looking_to_mt_olives_1880.png"}
];
window.ATHAR_MEDIA["يافا"].gallery=[
{image:"https://fotokaydet.com/seal/v1/media/imports/archive-20260919/59b60737e9-full.jpg",caption:"توضيب برتقال يافا للتصدير · صورة أرشيفية",credit:"Hafıza Atlası · Public domain",page:"https://fotokaydet.com/en/photo/arsiv-yafa-portakallarin-paketlenmesi-59b60737e9"},
{image:"https://commons.wikimedia.org/wiki/Special:FilePath/Jaffa%20Palestine.jpg",caption:"يافا الساحلية",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/File:Jaffa_Palestine.jpg"}
];
for(const [name,item] of Object.entries(window.ATHAR_MEDIA)){
 if(item.file&&!item.image)item.image="https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(item.file);
 if(item.file&&!item.page)item.page="https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(item.file.replaceAll(" ","_"));
 item.album=archiveAlbums[name]||("https://commons.wikimedia.org/w/index.php?search="+encodeURIComponent(name+" Palestine historic photos")+"&title=Special:MediaSearch&type=image");
 item.gallery=item.gallery||[{image:item.image,caption:item.caption,credit:"أرشيف الصورة",page:item.page}];
 if(!item.image&&item.gallery.length)item.image=item.gallery[0].image;
}

const extraCityPhotos={
"عكا":{image:"https://www.palestineremembered.com/Acre/Acre/Picture3508.jpg",caption:"ميناء عكا التاريخي وأسوارها",credit:"Palestine Remembered",page:"https://www.palestineremembered.com/Acre/Acre/index.html"},
"رام الله":{image:"https://data.arab48.com/data/news/2021/01/23/20210123040250.jpg",caption:"مشهد بانورامي لمدينة رام الله",credit:"عرب 48",page:"https://www.arab48.com/"},
"بئر السبع":{image:"https://data.arab48.com/data/news/2017/12/25/bodyImages/images/20171225062514.jpg",caption:"المسجد الكبير ومبنى السرايا في بئر السبع · صورة تاريخية",credit:"عرب 48",page:"https://www.arab48.com/"},
"صفورية":{image:"https://www.palquest.org/sites/default/files/media/IPS_ARC_ATR_17_42.jpg",caption:"بيادر القمح وأطراف قرية صفورية قبل النكبة",credit:"PalQuest",page:"https://www.palquest.org/en/place/17130/saffuriyya"},
"طولكرم":{image:"https://upload.wikimedia.org/wikipedia/commons/c/cb/Tulkarm_downtown_at_winter.jpg",caption:"وسط مدينة طولكرم في الشتاء",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/File:Tulkarm_downtown_at_winter.jpg"},
"خان يونس":{image:"https://global.unitednations.entermediadb.net/assets/mediadb/services/module/asset/downloads/preset/Collections/Embargoed/28-11-2023-UNRWA-Gaza-Khan-Younis.jpg/image1024x768.jpg",caption:"أطفال في مخيم خان يونس بعد إنشاء المساكن الإسمنتية · 1955",credit:"UNRWA / UN News",page:"https://news.un.org/en/story/2023/11/1144092"}
};
for(const [name,photo] of Object.entries(extraCityPhotos)){
 const item=window.ATHAR_MEDIA[name];if(!item)continue;
 item.image=photo.image;item.caption=photo.caption;item.type="صورة للمدينة";
 item.gallery=[photo,...(item.gallery||[])];
}


// تحديث أغلفة المدن: معالم واضحة ومشاهد معاصرة/سياحية بدل الخرائط والصور الأرشيفية
const ATHAR_MODERN_CITY_PHOTOS={
"نابلس":[
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Nablus%20panorama-cropped%20enhanced.jpg",caption:"نابلس بين جبلي عيبال وجرزيم",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/Category:Nablus"},
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Beauty%20of%20Nablus.jpg",caption:"جمال البلدة القديمة في نابلس",credit:"Wikimedia Commons · Wiki Loves Monuments",page:"https://commons.wikimedia.org/wiki/Category:Old_City_of_Nablus"},
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Jacob%E2%80%99s%20Well%2009.jpg",caption:"كنيسة بئر يعقوب",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/Category:Cultural_heritage_monuments_in_Palestine"}
],
"الخليل":[
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Ibrahimi%20Mosque1.jpg",caption:"الحرم الإبراهيمي الشريف",credit:"Wikimedia Commons · Wiki Loves Monuments",page:"https://commons.wikimedia.org/wiki/Category:Hebron"},
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Hebron%20from%20the%20roof%20of%20houses.jpg",caption:"مشهد بانورامي لمدينة الخليل",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/Category:Hebron"}
],
"يافا":[
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Jaffa%20streets.jpg",caption:"أزقة يافا وعمارتها الساحلية",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/Category:Jaffa"},
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Jaffa%20Palestine.jpg",caption:"يافا وإطلالتها على البحر",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/Category:Jaffa"}
],
"حيفا":[
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Bahai%20Gardens%20Haifa.jpg",caption:"حدائق البهائيين على سفح جبل الكرمل",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/Category:Bah%C3%A1%CA%BC%C3%AD_Gardens,_Haifa"},
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Haifa%20view.jpg",caption:"إطلالة على حيفا وخليجها",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/Category:Haifa"}
],
"عكا":[
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Acre%20old%20city.jpg",caption:"أسوار عكا والمدينة القديمة",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/Category:Old_City_of_Acre"},
 {image:"https://www.palestineremembered.com/Acre/Acre/Picture3508.jpg",caption:"ميناء عكا والواجهة البحرية",credit:"Palestine Remembered",page:"https://www.palestineremembered.com/Acre/Acre/index.html"}
],
"بيت لحم":[
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/General%20view%20of%20the%20city%20of%20Bethlehem%20and%20the%20Church%20of%20the%20Nativity%2C%20Bethlehem.jpg",caption:"بيت لحم وكنيسة المهد في مشهد واحد",credit:"Wikimedia Commons · Wiki Loves Monuments",page:"https://commons.wikimedia.org/wiki/Category:Bethlehem"},
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Bethlehem%20%2C%20Nativity%20church%20inside.jpg",caption:"من داخل كنيسة المهد",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/Category:Bethlehem"}
],
"أريحا":[
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Jericho3.jpg",caption:"مشهد من أريحا وواحتها",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/Category:Jericho"},
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Partial%20view%20of%20Jericho%20from%20ruins.jpg",caption:"أريحا من محيط مواقعها الأثرية",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/Category:Landscapes_of_Palestine"}
],
"رام الله":[
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Rawabi%20city%20Palestine.jpg",caption:"مشهد عمراني حديث من محيط رام الله",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/Category:Ramallah"},
 {image:"https://data.arab48.com/data/news/2021/01/23/20210123040250.jpg",caption:"بانوراما مدينة رام الله",credit:"عرب 48",page:"https://www.arab48.com/"}
],
"جنين":[
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Jenin%20city%20view.jpg",caption:"مشهد لمدينة جنين وتلالها",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/Category:Jenin"},
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Burqin%20Church.jpg",caption:"كنيسة برقين التاريخية في محافظة جنين",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/Category:Jenin"}
],
"صفد":[
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Safed%20panorama.jpg",caption:"صفد على سفوح الجليل",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/Category:Safed"},
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Safed%20old%20city.jpg",caption:"حارات صفد القديمة",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/Category:Safed"}
],
"اللد":[
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Great%20Mosque%20of%20Lod.jpg",caption:"المسجد الكبير في اللد ومئذنته",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/Category:Lod"},
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/St.%20George%27s%20Church%20Lod.jpg",caption:"كنيسة القديس جورج في اللد",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/Category:Lod"}
],
"الرملة":[
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/White%20Tower%20of%20Ramla.jpg",caption:"البرج الأبيض في الرملة",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/Category:Ramla"},
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Pool%20of%20Arches%20Ramla.jpg",caption:"بركة الأقواس في الرملة",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/Category:Ramla"}
],
"طولكرم":[
 {image:"https://upload.wikimedia.org/wikipedia/commons/c/cb/Tulkarm_downtown_at_winter.jpg",caption:"وسط مدينة طولكرم في الشتاء",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/File:Tulkarm_downtown_at_winter.jpg"},
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Tulkarm%20city.jpg",caption:"مشهد من مدينة طولكرم",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/Category:Tulkarm"}
],
"بئر السبع":[
 {image:"https://data.arab48.com/data/news/2017/12/25/bodyImages/images/20171225062514.jpg",caption:"معالم بئر السبع القديمة في مركز المدينة",credit:"عرب 48",page:"https://www.arab48.com/"},
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Beersheba%20old%20city.jpg",caption:"البلدة القديمة في بئر السبع",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/Category:Beersheba"}
],
"صفورية":[
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Sepphoris%20mosaic.jpg",caption:"فسيفساء صفورية الأثرية",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/Category:Sepphoris"},
 {image:"https://www.palquest.org/sites/default/files/media/IPS_ARC_ATR_17_42.jpg",caption:"مشهد من أراضي صفورية وبيادرها",credit:"PalQuest",page:"https://www.palquest.org/en/place/17130/saffuriyya"}
],
"سبسطية":[
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Sebastia%20archaeological%20site.jpg",caption:"الأعمدة الرومانية في موقع سبسطية الأثري",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/Category:Sebastia"},
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Sebastia%20theatre.jpg",caption:"المسرح الأثري في سبسطية",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/wiki/Category:Sebastia"}
],
"خان يونس":[
 {image:"https://commons.wikimedia.org/wiki/Special:FilePath/Khan%20Yunis%20panorama.jpg",caption:"بانوراما مدينة خان يونس",credit:"Wikimedia Commons",page:"https://commons.wikimedia.org/w/index.php?search=Khan+Yunis+Palestine&title=Special:MediaSearch&type=image"},
 {image:"https://global.unitednations.entermediadb.net/assets/mediadb/services/module/asset/downloads/preset/Collections/Embargoed/28-11-2023-UNRWA-Gaza-Khan-Younis.jpg/image1024x768.jpg",caption:"صورة من ذاكرة مخيم خان يونس",credit:"UNRWA / UN News",page:"https://news.un.org/en/story/2023/11/1144092"}
]
};
for(const [city,photos] of Object.entries(ATHAR_MODERN_CITY_PHOTOS)){
 const item=window.ATHAR_MEDIA[city]; if(!item) continue;
 item.image=photos[0].image; item.caption=photos[0].caption; item.type="معلم ومشهد من المدينة";
 item.gallery=photos;
}


// أغلفة محسّنة: معالم معروفة ومشاهد واضحة للمدينة بدل الخرائط والصور القديمة
// روابط الصور من ملفات محددة في Wikimedia Commons، مع الإبقاء على صور غزة والقدس ورفح كما هي.
const ATHAR_LANDMARKS = {
 "نابلس":[
  ["Nablus panorama.jpg","بانوراما نابلس بين جبلي جرزيم وعيبال"],
  ["Beauty of Nablus.jpg","جمال البلدة القديمة في نابلس"],
  ["Jacob's Well 09.jpg","بئر يعقوب في نابلس"]
 ],
 "الخليل":[
  ["Hebron Citadel and Ibrahimi Mosque.jpg","الحرم الإبراهيمي وحارة القلعة"],
  ["The Old City of Hebron.jpg","البلدة القديمة ومئذنة الحرم الإبراهيمي"]
 ],
 "يافا":[
  ["Old City (Jaffa) (1).jpg","أزقة يافا القديمة"],
  ["ISR-2013-Aerial-Jaffa-Port of Jaffa.jpg","ميناء يافا وإطلالتها البحرية"]
 ],
 "حيفا":[
  ["Bahai Garden in Haifa Israel.jpg","حدائق البهائيين وضريح الباب على جبل الكرمل"],
  ["Haifa from the Bahá'í Gardens.jpg","إطلالة بانورامية على حيفا والخليج"]
 ],
 "عكا":[
  ["Acre old city.jpg","أسوار عكا والمدينة القديمة"],
  ["15-25-Acre-1933.jpg",""]
 ],
 "بيت لحم":[
  ["General view of the city of Bethlehem and the Church of the Nativity, Bethlehem.jpg","بيت لحم وكنيسة المهد"],
  ["Bethlehem , Nativity church inside.jpg","كنيسة المهد من الداخل"]
 ],
 "أريحا":[
  ["Jericho - Hisham's Palace mosaic1.jpg","فسيفساء قصر هشام في أريحا"],
  ["Jericho - Hisham's Palace mosaic2.jpg","تفاصيل فسيفساء قصر هشام"]
 ],
 "رام الله":[
  ["Ramallahskyline.jpg","أفق رام الله ومشهدها العمراني"],
  ["Ramallah city.jpg","مشهد من مدينة رام الله"]
 ],
 "جنين":[
  ["جنين Jenin.jpg","مشهد حديث لمدينة جنين وتلالها"],
  ["Jenin city view.jpg","إطلالة على مدينة جنين"]
 ],
 "صفد":[
  ["Safed old city view.jpg","مشهد من البلدة القديمة في صفد"],
  ["Safed panorama.jpg","صفد على سفوح الجليل"]
 ],
 "اللد":[
  ["St. George Church and the great Mosque in Lod.jpg","كنيسة القديس جورج والمسجد الكبير في اللد"],
  ["Church of Saint George, Lod.jpg","كنيسة القديس جورج في اللد"]
 ],
 "الرملة":[
  ["Tower of Ramla or White Tower.jpg","البرج الأبيض في الرملة"],
  ["Pool of Arches Ramla.jpg","بركة الأقواس التاريخية في الرملة"]
 ],
 "طولكرم":[
  ["Tulkarem Center.JPG","وسط مدينة طولكرم"],
  ["Tulkarm downtown at winter.jpg","مشهد من طولكرم في الشتاء"]
 ],
 "بئر السبع":[
  ["Beersheva mosque.jpg","المسجد الكبير في بئر السبع"],
  ["Beersheba old city.jpg","البلدة القديمة في بئر السبع"]
 ],
 "صفورية":[
  ["Sepphoris mosaic.jpg","فسيفساء صفورية الأثرية"],
  ["Saffuriya 1945 BOA.jpg",""]
 ],
 "دير ياسين":[
  ["Deir Yassin memorial.jpg","موقع الذاكرة والنصب التذكاري لدير ياسين"],
  ["Deir Yassin memorial monument.jpg","النصب التذكاري في موقع دير ياسين"]
 ],
 "سبسطية":[
  ["Sebastia-2-016.jpg","الأعمدة والآثار الرومانية في سبسطية"],
  ["The Roman Colonnaded street - panoramio.jpg","الشارع المعمّد في سبسطية"]
 ],
 "خان يونس":[
  ["Khan Yunis panorama.jpg","بانوراما خان يونس قبل الحرب"],
  ["Khan Yunis beach.jpg","شاطئ خان يونس"]
 ]
};
for (const [city, files] of Object.entries(ATHAR_LANDMARKS)) {
 const item=window.ATHAR_MEDIA[city];
 if(!item) continue;
 const photos=files.filter(([file,caption])=>caption).map(([file,caption])=>({
  image:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(file),
  caption, credit:"Wikimedia Commons",
  page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(file.replaceAll(" ","_"))
 }));
 if(!photos.length) continue;
 item.image=photos[0].image;
 item.caption=photos[0].caption;
 item.type="معلم بارز ومشهد من المدينة";
 item.gallery=photos;
}


// اعتماد ملفات جرى العثور على صفحاتها الفعلية في Wikimedia Commons؛ لا نستبدل صور المدن التي لم يتوفر لها ملف موثّق مناسب.
const ATHAR_VERIFIED_LANDMARKS = {
 "نابلس":[["Nablus panorama.jpg","بانوراما نابلس بين جبلي جرزيم وعيبال"],["Beauty of Nablus.jpg","البلدة القديمة في نابلس"]],
 "الخليل":[["Hebron Citadel and Ibrahimi Mosque.jpg","الحرم الإبراهيمي وحارة القلعة"],["The Old City of Hebron.jpg","البلدة القديمة ومئذنة الحرم الإبراهيمي"]],
 "يافا":[["Old City (Jaffa) (1).jpg","أزقة يافا القديمة"],["ISR-2013-Aerial-Jaffa-Port of Jaffa.jpg","ميناء يافا وإطلالتها البحرية"]],
 "حيفا":[["Bahai Garden in Haifa Israel.jpg","حدائق البهائيين وضريح الباب على جبل الكرمل"],["Haifa from the Bahá'í Gardens.jpg","إطلالة بانورامية على حيفا والخليج"]],
 "بيت لحم":[["General view of the city of Bethlehem and the Church of the Nativity, Bethlehem.jpg","بيت لحم وكنيسة المهد"],["Bethlehem , Nativity church inside.jpg","كنيسة المهد من الداخل"]],
 "أريحا":[["Jericho - Hisham's Palace mosaic1.jpg","فسيفساء قصر هشام في أريحا"],["Jericho - Hisham's Palace mosaic2.jpg","تفاصيل فسيفساء قصر هشام"]],
 "رام الله":[["Ramallahskyline.jpg","أفق رام الله ومشهدها العمراني"],["Ramallah city.jpg","مشهد من مدينة رام الله"]],
 "جنين":[["جنين Jenin.jpg","مشهد حديث لمدينة جنين"]],
 "صفد":[["Safed old city view.jpg","مشهد من البلدة القديمة في صفد"]],
 "اللد":[["St. George Church and the great Mosque in Lod.jpg","كنيسة القديس جورج والمسجد الكبير في اللد"],["Church of Saint George, Lod.jpg","كنيسة القديس جورج في اللد"]],
 "الرملة":[["Tower of Ramla or White Tower.jpg","البرج الأبيض في الرملة"]],
 "طولكرم":[["Tulkarem Center.JPG","وسط مدينة طولكرم"],["Tulkarm downtown at winter.jpg","مشهد من طولكرم في الشتاء"]],
 "سبسطية":[["Sebastia-2-016.jpg","الأعمدة والآثار الرومانية في سبسطية"]],
 "خان يونس":[["Khan Yunis panorama.jpg","بانوراما خان يونس قبل الحرب"],["Khan Yunis beach.jpg","شاطئ خان يونس"]]
};
for (const [city,files] of Object.entries(ATHAR_VERIFIED_LANDMARKS)) {
 const item=window.ATHAR_MEDIA[city]; if(!item) continue;
 const photos=files.map(([file,caption])=>({
  image:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(file),
  caption,credit:"Wikimedia Commons",
  page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(file.replaceAll(" ","_"))
 }));
 item.image=photos[0].image; item.caption=photos[0].caption;
 item.type="معلم بارز ومشهد من المدينة"; item.gallery=photos;
}
