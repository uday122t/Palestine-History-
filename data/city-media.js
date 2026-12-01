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
