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
for(const item of Object.values(window.ATHAR_MEDIA)){item.image="https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(item.file);item.page="https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(item.file.replaceAll(" ","_"));}
