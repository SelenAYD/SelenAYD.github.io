/* TÜM METİNLER BURADA. Deneyim, projeler, sertifikalar, eğitim pop-up'ları, harita metinleri (TR ve EN).
   Sertifika/fotoğraf yolları CIMG içinde, dosyalar aynı klasörde (klasörsüz sürüm). */

/* ---- Görseller (sertifikalar ve eğitim fotoğrafları) ---- */
const CIMG={
  btk:[["cert-btk-postgis.jpg", "Postgis ile Coğrafi Veri Saklama, Sorgulama ve Analizler"]],
  ai:[["cert-tr-ai-week-2021.jpg", "TR AI WEEK 2021"]],
  abz:[["cert-abz-c-series.jpg", "Expert Training – C-Series"], ["cert-abz-l-series.jpg", "Expert Training – L-Series"], ["cert-abz-m-series.jpg", "Expert Training – M-Series"], ["cert-abz-distributor.jpg", "Distributor Training"], ["cert-abz-service-maintenance.jpg", "Service & Maintenance Training"]],
  hac:[["hacettepe.jpg", "Hacettepe · Ankara"]],
  war:[["warsaw-erasmus.jpg", "Varşova · Erasmus"]],
  igea:[["cert-igea.jpg", "Leadership, Teams and Collaboration"]]
};

/* ---- Sertifikalar, proje etiketleri, ana metinler (D) ---- */
CIMG.iha=[["cert-iha-pilot.jpg","İnsansız Hava Aracı Ticari Pilot Sertifikası (İHA-0 / İHA-1)"],["cert-iha-radyo.jpg","Radyo ve Haberleşme Eğitim Sertifikası"]];
CIMG.c2=[["cert-mentora-c2.jpg","Mentora College: C2 Language Training"]];
CIMG.aya=[["cert-ankaref-girisimcilik-iot.jpg","Girişimcilik ve IoT Semineri"]];
CIMG.matlab=[["cert-matlab-onramp.jpg","MATLAB Onramp (MathWorks)"]];
CIMG.tgv=[["cert-tgv-oryantasyon.jpg","Toplum Gönüllüleri Vakfı: Toplum Gönüllülüğü Oryantasyonu"]];
CIMG.agile=[["cert-agile-101.jpg","Agile 101 (Pupilica, Softtech)"]];
const CERTS=[
{t:"gis",m:"ABZ",d:"17.07.2026",g:"abz",h:"Expert, Distributor and Service & Maintenance Training",o:"ABZ Innovation",n:{tr:"5 sertifika: C, L ve M serisi İHA’lar, distribütör, servis ve bakım. Budapeşte, Macaristan",en:"5 certificates: C, L and M-Series drones, distributor, service and maintenance. Budapest, Hungary"}},
{t:"gis",m:"İHA",d:"20–25.11.2025",g:"iha",h:"İnsansız Hava Aracı Ticari Pilot Sertifikası (İHA-0 / İHA-1)",o:"Özel SoleilSky İnsansız Hava Aracı (Drone) Pilotu Yetiştirme Kursu",n:{tr:"İHA-0: 4 kg’a, İHA-1: 25 kg’a kadar. Radyo ve Haberleşme Eğitim Sertifikası ile birlikte (2 belge)",en:"UAV-0 up to 4 kg, UAV-1 up to 25 kg. Includes the Radio and Communication Training certificate (2 documents)"}},
{t:"gis",m:"BTK",d:"06.05.2025",g:"btk",h:"Postgis ile Coğrafi Veri Saklama, Sorgulama ve Analizler",o:"BTK Akademi",n:{tr:"Çevrim içi eğitim, katılım sertifikası",en:"Online course, certificate of participation"}},
{t:"gis",m:"MAT",d:"05.02.2025",g:"matlab",h:"MATLAB Onramp",o:"MathWorks Training Services",n:{tr:"Kendi hızında eğitimin %100’ü tamamlandı",en:"100% of the self-paced course completed"}},
{x:1,t:"biz",m:"AGL",d:"04.05.2025",g:"agile",h:"Agile 101",o:"Pupilica, Softtech",n:{tr:"Katılım sertifikası",en:"Certificate of participation"}},
{x:1,t:"biz",m:"IGEA",d:"15–17.08.2022",g:"igea",h:"Leadership, Teams and Collaboration Training",o:"IGEA, YES Training Programme",n:{tr:"Katılım sertifikası, Bursa",en:"Certificate of participation, Bursa"}},
{x:1,t:"biz",m:"TGV",d:"16.04.2022",g:"tgv",h:"Toplum Gönüllülüğü Oryantasyonu",o:"Toplum Gönüllüleri Vakfı",n:{tr:"Katılım belgesi",en:"Certificate of participation"}},
{x:1,t:"biz",m:"AYA",d:"01.03.2022",g:"aya",h:"Girişimcilik ve IoT Semineri",o:"Ankaref Yetenek Akademisi",n:{tr:"Katılım sertifikası",en:"Certificate of participation"}},
{x:1,t:"all",m:"AI",d:"2021",g:"ai",h:"TR AI WEEK 2021: SAP’nin Yapay Zeka Çalışmaları ve Akıllı Süreçler Yaratmak",o:"Türkiye Yapay Zeka İnisiyatifi (TRAI)",n:{tr:"SAP eğitimi, katılım sertifikası",en:"SAP training, certificate of participation"}},
{t:"all",m:"EN",d:"24.03 – 02.06.2018",g:"c2",h:"C2 Language Training",o:"Mentora College, Bursa",n:{tr:"İngilizce dil eğitimi sertifikası",en:"English language training certificate"}}];
const TECH={tr:[["GNSS","ASELSAN"],["Pix4D","Agisoft","DSM / DTM"],["LiDAR","TerraScan","Fotogrametri"],["Arazi ölçümü","Hakediş"],["PostgreSQL","PostGIS","SQL"],["Teklif","Fiyatlandırma"]],en:[["GNSS","ASELSAN"],["Pix4D","Agisoft","DSM / DTM"],["LiDAR","TerraScan","Photogrammetry"],["Field survey","Progress payments"],["PostgreSQL","PostGIS","SQL"],["Proposals","Pricing"]]};
const D={
tr:{
nav:[["exp","Deneyim"],["proj","Projeler"],["world","Harita"],["skills","Yetkinlikler"],["edu","Eğitim"],["cert","Sertifikalar"],["contact","İletişim"]],
title:"Geomatik (Harita) Mühendisi ve Proje Geliştirme Mühendisi",
role:"İHA ile haritalama uçuşları yapar, verileri ortofoto, DSM, DTM ve 3B modele dönüştürürüm. Teknik ve ticari teklifleri hazırlar, Avrupa ve Çin merkezli firmalarla iş ortaklığı süreçlerini yürütürüm.",
sub:"Hacettepe Geomatik Mühendisliği 2025 mezunuyum. Bir yıl İHA ve havacılık alanında hem sahada hem masada çalıştım; şimdi harita, CBS ve proje geliştirme rollerinde yeni bir ekip arıyorum.",
cta1:"Projelere bak",cta2:"İletişime geç",lens:"Bana şuradan bak:",filters:[["all","Hepsi"],["gis","Teknik"],["biz","Ticari"]],
tag:{gis:"Teknik",biz:"Ticari"},more:n=>`Tümünü göster (${n})`,less:"Daha az göster",
stats:[[200,"+","teklif hazırladım"],[2,"","bölgeyle iş ortaklığı: Avrupa ve Çin"],[6,"","ay Erasmus, Varşova"]],
hExp:"Deneyim",hCert:"Sertifikalar",hProj:"Seçili işler",hSkills:"Yetkinlikler",hEdu:"Eğitim",hContact:"İletişim",
pContact:"Birlikte çalışalım. Harita, CBS, İHA veya proje geliştirme rollerine açığım. E-posta en hızlı yol.",copy:"E-postayı kopyala",copied:"Kopyalandı ✓",
exp:[
{t:"all",big:1,when:"11.2025 – 10.2026",h:"Proje Geliştirme Mühendisi",o:"Shaman Havacılık A.Ş. · Bursa",li:[
["gis","İHA ile [[haritalama uçuşları]] yaptım; verilerden [[ortofoto, DSM, DTM ve 3B model]] ürettim."],
["biz","Yaklaşık [[200 teknik ve ticari teklif]] hazırladım; konfigürasyon ve fiyatı müşteriye göre kurguladım."],
["biz","[[Avrupa ve Çin]] merkezli firmalarla [[distribütörlük]], sözleşme ve iş ortaklığı süreçlerini yürüttüm."],
["gis","[[SHGM İHA Takip Sistemi]] entegrasyonunda test takibini ve teknik iletişimi koordine ettim."],
["biz","ABZ Innovation ile teknik ve ticari konularda [[birincil muhatap]] oldum."],
["gis","Yeni İHA sistemlerinin [[kurulumuna ve devreye alınmasına]] katıldım, teknik servis verdim."],
["biz","[[Sipariş, sevkiyat ve lojistiği]] takip ettim; fuarlarda şirketi temsil ettim."]]},
{t:"gis",when:"07.2024",h:"Harita Mühendisliği Stajyeri",o:"Harita Genel Müdürlüğü · Ankara",li:[["gis","[[GNSS ölçümleri]], fotogrametri ve [[ortofoto]] üretimi."],["gis","Kartografya ve [[mekânsal veri analizi]]."]]},
{t:"gis",when:"06.2024",h:"GIS Stajyeri",o:"Globetech · Ankara (gönüllü, 1 ay)",li:[["gis","Bir aylık gönüllü staj kapsamında [[Esri eğitimleri]] aldım."]]},
{t:"gis",when:"08.2023",h:"Stajyer",o:"Ulaştırma ve Altyapı Bakanlığı, Altyapı Yatırımları Genel Müdürlüğü · Ankara",li:[["gis","[[Hava meydanı altyapı]] projeleri ve hakediş süreçleri."],["gis","Arazi ölçümleri ve harita analizleri."]]}],
proj:[
{t:"gis",h:"Su buharı izleme aracı",p:"Bitirme projesi. ASELSAN iş birliğiyle gerçek zamanlı GNSS verisinden yağışa dönüşebilir su buharını izleyen bir araç geliştirdik. Bölüm ikincisi oldu."},
{t:"gis",h:"İHA haritalama hattı",p:"İHA uçuşlarından ortofoto, DSM, DTM ve 3B model üretimi."},
{t:"gis",h:"Varşova: fotogrametri ve LiDAR",p:"Erasmus kapsamında Pix4D ve Agisoft ile fotogrametri, TerraScan ile LiDAR, MATLAB ve Python (OpenCV) ile görüntü işleme."},
{t:"gis",h:"Hava meydanı altyapı projeleri",p:"Ulaştırma ve Altyapı Bakanlığı stajında hakediş süreçleri, arazi ölçümleri ve harita analizleri."},
{t:"gis",h:"PostGIS ile mekânsal veri tabanı",p:"Coğrafi verileri PostgreSQL/PostGIS’te saklama, SQL ile sorgulama ve analiz etme."},
{t:"biz",h:"Teknik ve ticari teklifler",p:"Yaklaşık 200 teklif: ürün konfigürasyonu, fiyatlandırma ve içerik, müşteri ihtiyacına göre."}],
skills:[["gis","Harita ve CBS","ArcGIS Pro, QGIS, PostgreSQL/PostGIS, GNSS, LiDAR, TerraScan, Pix4D, Agisoft"],
["gis","Kod ve veri","Python, OpenCV, MATLAB, SQL, Node.js, HTML/CSS"],
["biz","İş ve proje","Teklif hazırlama, Uluslararası iş ortaklığı, AR-GE koordinasyonu, Paydaş yönetimi, Lojistik"],
["all","Diller ve lisans","Türkçe (ana dil), İngilizce (akıcı, Mentora C2 eğitimi), Almanca (başlangıç), İHA-0/İHA-1 Ticari Pilot"]],
edu:[{when:"2020 – 2025",h:"Harita (Geomatik) Mühendisliği, Lisans",o:"Hacettepe Üniversitesi · %100 İngilizce",li:["Genel not ortalaması [[2,93 / 4,00]]"]},
{when:"2023 – 2024",h:"Jeodezi ve Kartografya, Erasmus (6 ay)",o:"Varşova Teknoloji Üniversitesi",li:["[[Fotogrametri, görüntü işleme ve LiDAR]] veri işleme"]}]},
en:{
nav:[["exp","Experience"],["proj","Projects"],["world","Map"],["skills","Skills"],["edu","Education"],["cert","Certificates"],["contact","Contact"]],
title:"Geomatics Engineer and Project Development Engineer",
role:"I fly UAV mapping missions and turn the data into orthophotos, DSM, DTM and 3D models. I prepare technical and commercial proposals and run partnership processes with companies in Europe and China.",
sub:"Hacettepe geomatics engineering graduate (2025). I spent a year in UAV and aviation, in the field and at the desk, and I’m now looking for mapping, GIS and project development roles.",
cta1:"See projects",cta2:"Get in touch",lens:"Look at me as:",filters:[["all","Everything"],["gis","Technical"],["biz","Commercial"]],
tag:{gis:"Technical",biz:"Commercial"},more:n=>`Show all (${n})`,less:"Show less",
stats:[[200,"+","proposals prepared"],[2,"","regions of partners: Europe and China"],[6,"","months Erasmus, Warsaw"]],
hExp:"Experience",hCert:"Certificates",hProj:"Selected work",hSkills:"Skills",hEdu:"Education",hContact:"Contact",
pContact:"Let’s work together. Open to mapping, GIS, UAV and project development roles. Email is the fastest way.",copy:"Copy email",copied:"Copied ✓",
exp:[
{t:"all",big:1,when:"11.2025 – 10.2026",h:"Project Development Engineer",o:"Shaman Havacılık A.Ş. · Bursa, Türkiye",li:[
["gis","Flew [[UAV mapping missions]] and produced [[orthophotos, DSM, DTM and 3D models]]."],
["biz","Prepared about [[200 technical and commercial proposals]], tailoring configuration and pricing."],
["biz","Led [[distributorship]], contract and partnership processes with [[European and Chinese]] companies."],
["gis","Coordinated testing and technical communication for the [[SHGM UAV Tracking System]] integration."],
["biz","[[Primary contact]] for ABZ Innovation on technical and commercial matters."],
["gis","Took part in [[setup and commissioning]] of new UAV systems and gave technical service."],
["biz","Tracked [[orders, shipments and logistics]]; represented the company at trade fairs."]]},
{t:"gis",when:"07.2024",h:"Geomatics Engineering Intern",o:"General Directorate of Mapping · Ankara",li:[["gis","[[GNSS surveys]], photogrammetry and [[orthophoto]] production."],["gis","Cartography and [[spatial data analysis]]."]]},
{t:"gis",when:"06.2024",h:"GIS Intern",o:"Globetech · Ankara (volunteer, 1 month)",li:[["gis","Took [[Esri trainings]] during a one-month volunteer internship."]]},
{t:"gis",when:"08.2023",h:"Intern",o:"Ministry of Transport and Infrastructure, Infrastructure Investments · Ankara",li:[["gis","[[Airport infrastructure]] projects and progress payments."],["gis","Field surveys and map analysis."]]}],
proj:[
{t:"gis",h:"Water vapour monitoring tool",p:"Capstone project with ASELSAN: a tool that monitors precipitable water vapour from real-time GNSS data. Ranked second in the department."},
{t:"gis",h:"UAV mapping pipeline",p:"Orthophoto, DSM, DTM and 3D model production from UAV flights."},
{t:"gis",h:"Warsaw: photogrammetry and LiDAR",p:"During Erasmus: photogrammetry with Pix4D and Agisoft, LiDAR with TerraScan, image processing with MATLAB and Python (OpenCV)."},
{t:"gis",h:"Airport infrastructure projects",p:"Progress payments, field surveys and map analysis during an internship at the Ministry of Transport and Infrastructure."},
{t:"gis",h:"Spatial database with PostGIS",p:"Storing geographic data in PostgreSQL/PostGIS, querying it with SQL and analysing it."},
{t:"biz",h:"Technical and commercial proposals",p:"About 200 proposals: product configuration, pricing and content tailored to each customer."}],
skills:[["gis","Mapping and GIS","ArcGIS Pro, QGIS, PostgreSQL/PostGIS, GNSS, LiDAR, TerraScan, Pix4D, Agisoft"],
["gis","Code and data","Python, OpenCV, MATLAB, SQL, Node.js, HTML/CSS"],
["biz","Business and project","Proposals, International partnerships, R&D coordination, Stakeholder management, Logistics"],
["all","Languages and licence","Turkish (native), English (fluent, Mentora C2 training), German (beginner), UAV-0/UAV-1 Commercial Pilot"]],
edu:[{when:"2020 – 2025",h:"BSc Geomatics Engineering",o:"Hacettepe University · 100% English",li:["GPA [[2.93 / 4.00]]"]},
{when:"2023 – 2024",h:"Geodesy and Cartography, Erasmus (6 months)",o:"Warsaw University of Technology",li:["[[Photogrammetry, image processing and LiDAR]] processing"]}]}
};

/* ---- Harita metinleri ---- */
const WT={
tr:{h:"Haritada ben",p:"Okuduğum, çalıştığım ve iş yaptığım yerler. Bir şehre dokun, haritada oraya uçalım. Kaydırarak yakınlaştır, sürükleyerek gez.",views:[["world","Dünya"],["europe","Avrupa"],["turkey","Türkiye"]],play:"Rotaları oynat",hint:"Bir şehre dokun, detayını göstereyim.",lg:["Yaşadığım ve çalıştığım yerler","Gittiğim yerler"],hi:"Merhaba! 👋",
pins:{bursa:["Bursa","Yaşadığım şehir. İHA haritalama ve proje geliştirme yaptım.",[["11.2025 – 10.2026","Shaman Havacılık A.Ş."]]],ankara:["Ankara","Üniversite yıllarım ve üç stajım.",[["2020 – 2025","Hacettepe Üniversitesi, lisans"],["08.2023","Ulaştırma ve Altyapı Bakanlığı, staj"],["06.2024","Globetech, GIS stajı (gönüllü, 1 ay)"],["07.2024","Harita Genel Müdürlüğü, staj"]]],warsaw:["Varşova","Fotogrametri, görüntü işleme ve LiDAR çalışmaları.",[["2023 – 2024","Erasmus, Varşova Teknoloji Üniversitesi (6 ay)"]]],hungary:["Budapeşte","İHA uzman eğitimi: servis, bakım ve distribütörlük.",[["07.2026","ABZ Innovation, 5 günlük eğitim, Macaristan"]]]}},
en:{h:"Me on the map",p:"Places where I studied, worked and did business. Tap a city and we’ll fly there. Scroll to zoom, drag to pan.",views:[["world","World"],["europe","Europe"],["turkey","Türkiye"]],play:"Play routes",hint:"Tap a city and I’ll show the details.",lg:["Where I live and work","Where I’ve been"],hi:"Hi! 👋",
pins:{bursa:["Bursa","My home city. UAV mapping and project development.",[["11.2025 – 10.2026","Shaman Havacılık A.Ş."]]],ankara:["Ankara","My university years and three internships.",[["2020 – 2025","Hacettepe University, BSc"],["08.2023","Ministry of Transport and Infrastructure, internship"],["06.2024","Globetech, GIS internship (volunteer, 1 month)"],["07.2024","General Directorate of Mapping, internship"]]],warsaw:["Warsaw","Photogrammetry, image processing and LiDAR work.",[["2023 – 2024","Erasmus, Warsaw University of Technology (6 months)"]]],hungary:["Budapest","UAV expert training: service, maintenance and distribution.",[["07.2026","ABZ Innovation, 5-day training, Hungary"]]]}}};

/* ---- Eğitim pop-up'ları ---- */
const EDUPOP={
tr:[{sub:"Harita (Geomatik) Mühendisliği, 2020 – 2025",secs:[
{h:"Bitirme projesi (2024–2025)",p:"ASELSAN iş birliğiyle, gerçek zamanlı GNSS gözlem ve ürünlerinden yağışa dönüşebilir su buharı izleme aracının geliştirilmesine katkı sağladım. Proje bölüm ikincisi oldu ve fakülte genelindeki yarışmada bölümün girişleri arasında birinci oldu."},
{h:"Seçmeli dersler",chips:["Sinyal İşleme","Mekânsal Analiz","Uydu Görüntü İşleme","Lazer Tarama Temelleri","Uydu Jeodezisine Giriş","Web CBS","Mikrodalga Algılama Sistemleri","Yükseklik Sistemleri","Fiziksel Jeodezi","GNSS ile Yörünge Belirleme","Arazi Bilgi Yönetimi"]},
{h:"Topluluk",p:"Genel Sekreter, Konumsal Bilgi Topluluğu (Geospatial Information Society), 10.2022 – 02.2023"}]},
{sub:"Jeodezi ve Kartografya, Erasmus+, 6 ay",secs:[
{h:"Erasmus+ değişim programı",p:"Jeodezi ve Kartografya Fakültesi’nde Erasmus+ değişim öğrencisi olarak okudum. Not: 2,95."},
{h:"Kullandığım araçlar",items:["Fotogrametrik analiz: Pix4D ve Agisoft","LiDAR veri işleme: TerraScan","Görüntü işleme: MATLAB ve Python (OpenCV)"]}]}],
en:[{sub:"Geomatics Engineering, 2020 – 2025",secs:[
{h:"Capstone project (2024–2025)",p:"Contributed to a tool that monitors precipitable water vapour from real-time GNSS observations and products, in collaboration with ASELSAN. The project ranked second in the department and first among the department’s entries in a faculty-wide competition."},
{h:"Elective courses",chips:["Signal Processing","Spatial Analysis","Satellite Image Processing","Fundamentals of Laser Scanning","Introduction to Satellite Geodesy","Web GIS","Microwave Sensing Systems","Height Systems","Physical Geodesy","Orbit Determination Using GNSS","Land Information Management"]},
{h:"Student society",p:"Secretary General, Konumsal Bilgi Topluluğu (Geospatial Information Society), 10.2022 – 02.2023"}]},
{sub:"Geodesy and Cartography, Erasmus+, 6 months",secs:[
{h:"Erasmus+ exchange",p:"Studied at the Faculty of Geodesy and Cartography as an Erasmus+ exchange student. Grade: 2.95."},
{h:"Tools I used",items:["Photogrammetric analysis: Pix4D and Agisoft","LiDAR data processing: TerraScan","Image processing: MATLAB and Python (OpenCV)"]}]}]};
