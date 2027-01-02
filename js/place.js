const content = document.querySelector("#place-content");
const categoryLabels = {
  en: { food: "Food & drink", heritage: "Heritage", outdoors: "Outdoors" },
  hi: { food: "खाना-पीना", heritage: "विरासत", outdoors: "घूमने की जगहें" }
};
const placeHindi = {
  "kishore-sagar":{name:"किशोर सागर तालाब",area:"किशोर सागर, गुमानपुरा",teaser:"कोटा की जानी-पहचानी झील किनारे की जगह। जगमंदिर के नज़ारे, शाम की सैर और पास की KST चौपाटी।"},
  "jagmandir-palace":{name:"जगमंदिर पैलेस",area:"किशोर सागर",teaser:"झील के बीच बना महल, जो किशोर सागर की पहचान है। कोटा के शाही अतीत की एक खूबसूरत झलक।"},
  "garh-palace":{name:"गढ़ पैलेस",area:"पुराना कोटा",teaser:"कोटा के शासकों, कला और खास स्थापत्य से जुड़ा ऐतिहासिक महल परिसर।"},
  "chambal-riverfront":{name:"कोटा रिवरफ्रंट",area:"चंबल नदी",teaser:"चंबल किनारे बने भव्य स्मारकों, नक्काशीदार स्थापत्य और नदी के नज़ारों को करीब से देखें।",story:"चंबल नदी के किनारे बना कोटा रिवरफ्रंट अपनी भव्य वास्तुकला और नदी के किनारे बने रास्तों के लिए जाना जाता है। यहाँ धीरे-धीरे चलते हुए ऊँची संरचनाओं, पत्थर की बारीक कारीगरी, सीढ़ीनुमा किनारों और नदी के खुले नज़ारों को करीब से देखा जा सकता है।"},
  "seven-wonders-park":{name:"सेवन वंडर्स पार्क",area:"किशोर सागर",teaser:"झील किनारे बना पार्क, जहाँ दुनिया की मशहूर इमारतों की छोटी प्रतिकृतियाँ और फोटो लेने लायक नज़ारे मिलते हैं।"},
  "kota-kachori":{name:"कोटा कचौरी ट्रेल",area:"शहर के अलग-अलग हिस्सों में",teaser:"कोटा के स्वाद की एक खोज: स्थानीय कचौरी, उनकी फिलिंग और नाश्ते की पसंदीदा दुकानों की कहानी।"}
};
const placeEditorial = {
  "kishore-sagar": {
    en:{kicker:"THE LAKESIDE EDIT",heading:"A lake at the heart of Kota.",intro:"Kishore Sagar is more than a landmark on the city map. It is a place to slow down beside the water, watch the changing reflections and take in the familiar outline of Jagmandir Palace.",second:"Give the lake a little time. Look across the water towards the island palace, notice how the light changes the scene, and leave space for an unhurried walk and a few photographs. The surrounding Kishore Sagar area makes this a natural starting point for a lakeside outing.",highlights:[["01","The view across the water","Pause and take in the lake with Jagmandir forming its distinctive island silhouette."],["02","A slower city moment","Make the water the focus; watch reflections, light and the everyday rhythm around the lake."],["03","A neighbourhood to explore","Use the lakeside as an anchor for discovering other places in the Kishore Sagar area."]],visitTitle:"Make time for the view",visitText:"Choose a comfortable time for being outdoors and check local access and conditions before travelling. This guide does not list unverified opening hours or fees.",related:["jagmandir-palace","seven-wonders-park"],relatedLabel:"MAKE A LAKESIDE DAY OF IT"},
    hi:{kicker:"झील किनारे कोटा",heading:"शहर के दिल में बसी एक झील।",intro:"किशोर सागर सिर्फ़ शहर के नक्शे पर एक मशहूर जगह नहीं है। यह पानी के किनारे कुछ पल ठहरने, बदलते प्रतिबिंब देखने और जगमंदिर पैलेस की खूबसूरत रूपरेखा निहारने की जगह है।",second:"झील को देखने के लिए थोड़ा समय निकालें। पानी के पार बने द्वीप महल को देखें, रोशनी के साथ बदलते नज़ारे महसूस करें और आराम से टहलने व तस्वीरें लेने का समय रखें।",highlights:[["01","पानी के पार का नज़ारा","ठहरकर झील और उसके बीच दिखते जगमंदिर पैलेस को निहारें।"],["02","शहर की धीमी रफ़्तार","पानी, प्रतिबिंब और झील के आसपास की रोज़मर्रा की हलचल को महसूस करें।"],["03","आसपास की खोज","किशोर सागर को आसपास की दूसरी जगहें देखने की शुरुआत बनाएं।"]],visitTitle:"नज़ारों के लिए समय रखें",visitText:"बाहर घूमने के लिए सुविधाजनक समय चुनें और जाने से पहले स्थानीय प्रवेश व मौजूदा स्थिति की पुष्टि करें। अपुष्ट समय या शुल्क यहाँ नहीं दिए गए हैं।",related:["jagmandir-palace","seven-wonders-park"],relatedLabel:"झील किनारे की सैर को बढ़ाएं"}
  },
  "jagmandir-palace": {
    en:{kicker:"AN ISLAND LANDMARK",heading:"The palace that gives the lake its silhouette.",intro:"Set within Kishore Sagar, Jagmandir Palace is best understood as part of the lake view. Its island setting creates a striking contrast between architecture and water, and makes it one of the most recognisable scenes associated with Kota.",second:"Rather than treating it as a quick photo stop, take a moment to observe the palace from different viewpoints around the lake. Notice its profile against the sky and how the water changes the way the building is framed. Access to the palace itself may differ from the public viewpoints around the lake, so check before planning an entry.",highlights:[["01","An island setting","The water gives the palace a distinct presence within the Kishore Sagar landscape."],["02","A changing frame","Look at the palace from more than one lakeside viewpoint as the light shifts."],["03","Architecture in context","Appreciate the building as part of Kota's historic cityscape, not just as a standalone photograph."]],visitTitle:"Check access before you go",visitText:"Do not assume that a lakeside viewpoint means the palace interior is open. Confirm current entry arrangements, timings and any restrictions locally.",related:["kishore-sagar","seven-wonders-park"],relatedLabel:"EXPLORE THE KISHORE SAGAR AREA"},
    hi:{kicker:"झील के बीच एक पहचान",heading:"वह महल जो झील की पहचान बन गया।",intro:"किशोर सागर के बीच स्थित जगमंदिर पैलेस को झील के पूरे नज़ारे के हिस्से के रूप में देखना बेहतर है। पानी के बीच इसकी स्थिति स्थापत्य और प्रकृति का सुंदर मेल बनाती है और यह कोटा के सबसे पहचाने जाने वाले दृश्यों में शामिल है।",second:"इसे सिर्फ़ तस्वीर लेने की जगह न समझें। झील के अलग-अलग किनारों से महल को देखें, आसमान के सामने इसकी रूपरेखा पर ध्यान दें और बदलती रोशनी के साथ नज़ारे को महसूस करें। झील के सार्वजनिक नज़ारों और महल के अंदर प्रवेश की व्यवस्था अलग हो सकती है।",highlights:[["01","झील के बीच खास जगह","पानी के बीच होने से महल किशोर सागर के दृश्य को अलग पहचान देता है।"],["02","हर कोण से नया नज़ारा","झील किनारे अलग-अलग जगहों से महल को देखें और बदलती रोशनी पर ध्यान दें।"],["03","इतिहास के संदर्भ में","इमारत को कोटा के ऐतिहासिक शहर-दृश्य के हिस्से के रूप में देखें।"]],visitTitle:"जाने से पहले प्रवेश की पुष्टि करें",visitText:"यह न मानें कि झील किनारे से दिखने का मतलब महल के अंदर प्रवेश भी खुला है। प्रवेश, समय और नियमों की ताज़ा जानकारी स्थानीय रूप से पता करें।",related:["kishore-sagar","seven-wonders-park"],relatedLabel:"किशोर सागर के आसपास और देखें"}
  },
  "garh-palace": {
    en:{kicker:"OLD KOTA HERITAGE",heading:"A closer look at Kota's royal past.",intro:"Garh Palace belongs to the historic heart of Kota. Palace complexes like this are not just grand façades: they bring together courtyards, gateways, decorated surfaces and layers of local history. The most rewarding visit is one that leaves room to look closely.",second:"Notice the relationship between the built spaces and the details—arches, painted or carved surfaces and transitions from one courtyard or passage to another. Go with curiosity rather than a checklist, and allow time for the setting to reveal itself. Specific sections, collections and visitor access should be confirmed before your visit.",highlights:[["01","Look beyond the façade","Pay attention to gateways, courtyards and the details that give a historic complex its character."],["02","A sense of place","Explore how the palace sits within the older urban fabric of Kota."],["03","Take it slowly","Architecture and heritage are easier to appreciate when you are not rushing from room to room."]],visitTitle:"Plan around current access",visitText:"Confirm which areas are open to visitors, current timings, photography rules and ticket details before setting out.",related:["kishore-sagar"],relatedLabel:"CONTINUE EXPLORING KOTA"},
    hi:{kicker:"पुराने कोटा की विरासत",heading:"कोटा के शाही अतीत को करीब से जानें।",intro:"गढ़ पैलेस पुराने कोटा के ऐतिहासिक केंद्र का हिस्सा है। ऐसे महल परिसर सिर्फ़ भव्य इमारतें नहीं होते—इनमें आंगन, प्रवेश द्वार, सजावटी सतहें और स्थानीय इतिहास की कई परतें मिलती हैं। यहाँ की यात्रा का आनंद तभी है जब आप ध्यान से देखने का समय निकालें।",second:"मुख्य इमारत के साथ-साथ प्रवेश द्वारों, आंगनों, चित्रकारी या नक्काशी और एक हिस्से से दूसरे हिस्से तक जाने वाले रास्तों पर ध्यान दें। जल्दबाज़ी में सब कुछ देखने के बजाय जिज्ञासा के साथ घूमें।",highlights:[["01","मुख्य इमारत से आगे","प्रवेश द्वारों, आंगनों और उन बारीकियों को देखें जो परिसर को खास बनाती हैं।"],["02","जगह का एहसास","समझें कि यह महल पुराने कोटा के शहरी परिवेश का हिस्सा कैसे है।"],["03","आराम से देखें","विरासत और स्थापत्य को समझने के लिए बिना जल्दबाज़ी के समय दें।"]],visitTitle:"मौजूदा प्रवेश व्यवस्था जानें",visitText:"जाने से पहले पता करें कि कौन-से हिस्से खुले हैं, समय क्या है, फोटोग्राफी के नियम और टिकट की जानकारी क्या है।",related:["kishore-sagar"],relatedLabel:"कोटा की खोज जारी रखें"}
  },
  "chambal-riverfront": {
    en:{kicker:"A RIVERSIDE LANDMARK",heading:"A monumental promenade, shaped around the Chambal.",intro:"Kota’s riverfront turns a 2.75-kilometre stretch of the Chambal, from Kota Barrage to Nayapura Pulia, into an open-air sequence of architecture, sculpture and public space. Across both banks, 26 themed ghats give the river a very different kind of city address: part promenade, part cultural showcase, part place to pause and look out over the water.",second:"The most interesting way to experience it is to notice the contrasts. One moment you are looking at a stepwell or a carved sandstone pavilion; the next, a world-inspired façade or a long, open view of the Chambal. It is an ambitious, deliberately theatrical piece of contemporary public architecture—and the river remains the constant thread tying all those styles together.",highlights:[["01","A city-sized canvas","The 26 themed ghats stretch along both banks, creating a long sequence of distinct spaces beside the river."],["02","Worlds within one walk","At the World Heritage Ghat, architectural interpretations include landmarks such as the Red Fort, a Chinese pagoda and the Louvre Museum."],["03","Details with a story","Look out for the book-inspired Sahitya Ghat, the sculptural Nandi Ghat and the stepwell at Nayapura."]],visitTitle:"Before you go",visitText:"Check current access, opening hours and ticket information before setting out. Visitor rules can change; we have deliberately left unverified timings and fees out of this guide.",features:[
["WORLD HERITAGE GHAT","Architecture with a global frame","Rajasthan Tourism describes nine architectural recreations here, including the Red Fort, a Chinese pagoda and the Louvre Museum. Look at them as interpretations rather than exact replicas."],
["SAHITYA GHAT","A place shaped like a book","The riverfront’s official project site describes a book-shaped embankment that also works as an amphitheatre—a fitting setting for a ghat dedicated to literature and creative expression."],
["GRAND NANDI GHAT","A monumental focal point","The project’s own description highlights a large sandstone Nandi with a Nataraja figure in the backdrop. It is one of the riverfront’s more theatrical, photograph-friendly settings."],
["NAYAPURA BAWDI","A stepwell within the riverfront","The project site describes this stepwell as being built with Bansi Paharpur stone. Its stepped geometry offers a different experience from the open promenade."]
],quickFacts:[["2.75 km","of riverfront"],["26","themed ghats"],["2","river banks"]],related:["kishore-sagar","garh-palace"],relatedLabel:"MAKE MORE OF YOUR KOTA VISIT"},
    hi:{kicker:"चंबल किनारे की खास पहचान",heading:"चंबल के किनारे बना भव्य खुला स्थापत्य।",intro:"कोटा रिवरफ्रंट, कोटा बैराज से नयापुरा पुलिया तक चंबल के लगभग 2.75 किलोमीटर लंबे हिस्से को वास्तुकला, मूर्तिकला और सार्वजनिक जगहों की एक खुली श्रृंखला में बदल देता है। नदी के दोनों किनारों पर बने 26 थीम वाले घाट इसे एक अलग पहचान देते हैं—यहाँ नदी किनारे सैर भी है, स्थापत्य की प्रदर्शनी भी और कुछ पल ठहरकर पानी को देखने की जगह भी।",second:"इसे देखने का मज़ा इसके अलग-अलग रूपों में है। कहीं बावड़ी और नक्काशीदार पत्थर की छतरियाँ दिखती हैं, तो कहीं दुनिया की मशहूर इमारतों से प्रेरित स्थापत्य या चंबल का खुला विस्तार। यह आधुनिक सार्वजनिक स्थापत्य का भव्य और थोड़ा नाटकीय रूप है—और इन सबके बीच चंबल नदी ही इस जगह को एक सूत्र में बाँधती है।",highlights:[["01","नदी किनारे फैला खुला कैनवस","दोनों किनारों पर बने 26 थीम वाले घाट नदी के साथ अलग-अलग अनुभवों की श्रृंखला बनाते हैं।"],["02","एक सैर में दुनिया की झलक","वर्ल्ड हेरिटेज घाट पर लाल किला, चीनी पैगोडा और लौवर संग्रहालय जैसी इमारतों से प्रेरित स्थापत्य रूप देखने को मिलते हैं।"],["03","हर जगह की अपनी कहानी","किताब की आकृति वाले साहित्य घाट, विशाल नंदी घाट और नयापुरा की बावड़ी जैसे हिस्सों को ध्यान से देखें।"]],visitTitle:"जाने से पहले",visitText:"निकलने से पहले प्रवेश, खुलने के समय और टिकट से जुड़ी ताज़ा जानकारी की पुष्टि कर लें। नियम बदल सकते हैं, इसलिए अपुष्ट समय या शुल्क नहीं दिए गए हैं।",features:[
["वर्ल्ड हेरिटेज घाट","दुनिया की स्थापत्य झलक","राजस्थान पर्यटन के अनुसार यहाँ लाल किला, चीनी पैगोडा और लौवर संग्रहालय सहित नौ प्रसिद्ध इमारतों से प्रेरित स्थापत्य रूप बनाए गए हैं। इन्हें मूल इमारतों की हूबहू प्रतिकृति नहीं, बल्कि उनसे प्रेरित रचनाओं की तरह देखें।"],
["साहित्य घाट","किताब की आकृति वाला घाट","रिवरफ्रंट की आधिकारिक परियोजना वेबसाइट के अनुसार यहाँ किताब के आकार का किनारा बनाया गया है, जो एम्फीथिएटर की तरह भी काम करता है। साहित्य और रचनात्मकता को समर्पित इस घाट की यही खासियत है।"],
["ग्रैंड नंदी घाट","भव्य नंदी की पहचान","परियोजना की वेबसाइट यहाँ विशाल बलुआ पत्थर के नंदी और पीछे नटराज की आकृति का उल्लेख करती है। यह रिवरफ्रंट के सबसे नाटकीय और तस्वीरों के लिए आकर्षक हिस्सों में से एक है।"],
["नयापुरा बावड़ी","रिवरफ्रंट के बीच एक बावड़ी","परियोजना की वेबसाइट के अनुसार यह बावड़ी बंसी पहाड़पुर पत्थर से बनाई गई है। इसकी सीढ़ीनुमा बनावट खुले नदी किनारे से बिल्कुल अलग अनुभव देती है।"]
],quickFacts:[["2.75 किमी","रिवरफ्रंट की लंबाई"],["26","थीम वाले घाट"],["2","नदी के किनारे"]],related:["kishore-sagar","garh-palace"],relatedLabel:"कोटा की सैर को आगे बढ़ाएँ"}
  },
  "seven-wonders-park": {
    en:{kicker:"A PLAYFUL LAKESIDE STOP",heading:"A world of landmarks, in one park.",intro:"Seven Wonders Park brings miniature interpretations of famous world landmarks together in a lakeside setting in Kota. The appeal is simple: familiar silhouettes become a playful backdrop for a relaxed outing and photographs.",second:"Give yourself time to look at the models rather than only collecting a quick picture. Compare the different shapes and details, then step back and take in the wider setting. It can be paired with other stops around Kishore Sagar for a fuller lakeside day.",highlights:[["01","Recognisable forms","See how famous architectural silhouettes have been reimagined at a smaller scale."],["02","A photo-friendly pause","Try wider frames that include both the models and their surroundings."],["03","Pair it with the lake","Build a broader outing around the Kishore Sagar area instead of making this the only stop."]],visitTitle:"Check the practical details",visitText:"Confirm current opening hours, entry fee, access and any visitor restrictions before travelling. These details can change.",related:["kishore-sagar","jagmandir-palace"],relatedLabel:"EXPLORE NEARBY LAKESIDE PICKS"},
    hi:{kicker:"झील किनारे एक मज़ेदार पड़ाव",heading:"एक पार्क में दुनिया की मशहूर इमारतें।",intro:"सेवन वंडर्स पार्क में दुनिया की प्रसिद्ध इमारतों की छोटी प्रतिकृतियाँ कोटा के झील किनारे वाले माहौल में देखने को मिलती हैं। इसकी खासियत सरल है—पहचानी जाने वाली इमारतों के छोटे रूप एक आरामदायक सैर और तस्वीरों के लिए मज़ेदार पृष्ठभूमि बनाते हैं।",second:"सिर्फ़ जल्दी से तस्वीर लेकर आगे न बढ़ें। अलग-अलग प्रतिकृतियों के आकार और बारीकियों को देखें, फिर थोड़ा पीछे हटकर पूरे माहौल को महसूस करें। इसे किशोर सागर के आसपास की दूसरी जगहों के साथ जोड़ा जा सकता है।",highlights:[["01","पहचानी जाने वाली आकृतियाँ","मशहूर इमारतों के रूप छोटे आकार में किस तरह दिखते हैं, यह देखें।"],["02","तस्वीरों के लिए अच्छा पड़ाव","ऐसी तस्वीरें लें जिनमें प्रतिकृतियों के साथ आसपास का माहौल भी आए।"],["03","झील के साथ जोड़ें","सिर्फ़ इसी पार्क तक सीमित न रहें; किशोर सागर के आसपास की सैर भी शामिल करें।"]],visitTitle:"जाने से पहले जानकारी लें",visitText:"मौजूदा समय, प्रवेश शुल्क, पहुँच और आगंतुकों के नियमों की पुष्टि करके निकलें। ये जानकारियाँ बदल सकती हैं।",related:["kishore-sagar","jagmandir-palace"],relatedLabel:"झील किनारे की और जगहें देखें"}
  },
  "kota-kachori": {
    en:{kicker:"A LOCAL FOOD QUEST",heading:"Follow the crunch through Kota.",intro:"Kota Kachori Trail is a food story in progress—not a ranking of shops. The idea is to explore the city's kachori culture with an open mind: notice the pastry, the filling, the spice, the chutneys and the way each stop serves its version.",second:"Start with a simple tasting notebook. Record the neighbourhood, what you ordered, the texture, the heat and what made the bite memorable. Ask vendors about their speciality and verify opening times before making a special trip. We will add named stops only after they have been visited and checked.",highlights:[["01","Look for the details","Compare crispness, filling, seasoning and accompaniments—not just appearance."],["02","Ask local questions","Find out what a shop is known for and when its freshest batches are usually available."],["03","Help build the trail","Share a recommendation with its exact location and what makes it worth trying."]],visitTitle:"This trail is being researched",visitText:"We have not yet verified individual shop recommendations, prices or timings. Treat this as a discovery brief, not a list of confirmed outlets.",related:["kishore-sagar"],relatedLabel:"EXPLORE THE CITY BEYOND THE PLATE"},
    hi:{kicker:"स्थानीय स्वाद की खोज",heading:"कोटा के स्वाद के पीछे चलें।",intro:"कोटा कचौरी ट्रेल अभी बन रही एक स्वाद-यात्रा है—यह दुकानों की रैंकिंग नहीं है। मकसद है शहर की कचौरी को ध्यान से समझना: उसकी परत, भरावन, मसाले, चटनी और हर जगह परोसने का अपना अंदाज़।",second:"स्वाद चखते समय छोटी-सी डायरी बनाएं। मोहल्ला, ऑर्डर, कुरकुरापन, तीखापन और वह खास बात लिखें जो स्वाद को यादगार बनाती है। दुकानदार से उनकी खासियत पूछें और खास तौर पर जाने से पहले समय की पुष्टि करें। दुकानों के नाम तभी जोड़ेंगे जब वहाँ जाकर जानकारी जाँची जाएगी।",highlights:[["01","बारीकियों पर ध्यान दें","सिर्फ़ दिखावट नहीं, कुरकुरापन, भरावन, मसाले और साथ मिलने वाली चटनी भी देखें।"],["02","स्थानीय लोगों से पूछें","जानें कि दुकान किस चीज़ के लिए मशहूर है और ताज़ा कचौरी कब मिलती है।"],["03","ट्रेल बनाने में मदद करें","अपनी पसंदीदा जगह का सही पता और वहाँ जाने की वजह साझा करें।"]],visitTitle:"इस ट्रेल पर अभी काम जारी है",visitText:"अलग-अलग दुकानों, कीमतों या समय की जानकारी अभी सत्यापित नहीं है। इसे खोज की शुरुआत समझें, पक्की दुकानों की सूची नहीं।",related:["kishore-sagar"],relatedLabel:"खाने से आगे भी शहर खोजें"}
  }
};
function lang(){ return window.tceLanguage?.() === "hi" ? "hi" : "en"; }
function t(key, fallback){ return window.tceT ? window.tceT(key, fallback) : fallback; }
function localPlace(place, field) { return lang() === "hi" && placeHindi[place.id]?.[field] ? placeHindi[place.id][field] : place[field]; }
function addText(tag, className, value, parent) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = value;
  parent.append(element);
  return element;
}
function addAction(label, href, className, parent, external = false) {
  const link = document.createElement("a");
  link.className = className;
  link.href = href;
  link.textContent = label;
  if (external) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
  parent.append(link);
  return link;
}
function shareUrl(){
  if (window.tceShareUrl) return window.tceShareUrl();
  const url = new URL(window.location.href);
  url.searchParams.set("lang", lang());
  return url.href;
}
function placePath(id) {
  if (["kishore-sagar","jagmandir-palace","garh-palace","seven-wonders-park","kota-kachori"].includes(id)) return "/kota/places/" + id + "/";
  return id === "chambal-riverfront"
    ? "/kota/places/kota-riverfront/"
    : "/place?id=" + encodeURIComponent(id);
}
function placeCanonical(id) {
  return "https://thecityedit.netlify.app" + (id ? placePath(id) : "/place");
}
function renderPlace(place) {
  const language = lang();
  const editorial = placeEditorial[place.id]?.[language] || null;
  const displayName = localPlace(place, "name") || place.name;
  document.title = displayName + " — The City Edit";
  if (window.tceSetSeo) {
    const description = (editorial?.intro || localPlace(place, "teaser") || place.teaser || "Discover this place in Kota with The City Edit.").replace(/\s+/g, " ").slice(0, 155);
    const canonical = placeCanonical(place.id);
    const image = place.images?.cover ? new URL(place.images.cover, window.location.href).href : "https://thecityedit.netlify.app/assets/images/places/kota/chambal-riverfront/cover.jpg";
    window.tceSetSeo({
      title: displayName + " in Kota, Rajasthan — The City Edit",
      description,
      url: canonical,
      image,
      structuredData: {
        "@context": "https://schema.org",
        "@type": "TouristAttraction",
        "name": displayName,
        "description": description,
        "url": canonical,
        "image": image,
        "address": {"@type":"PostalAddress","addressLocality":"Kota","addressRegion":"Rajasthan","addressCountry":"IN"},
        "containedInPlace": {"@type":"City","name":"Kota"}
      }
    });
  }
  const hero = document.createElement("section");
  hero.className = "detail-hero" + (place.id === "chambal-riverfront" ? " detail-hero-riverfront" : "");
  const imageWrap = document.createElement("div");
  imageWrap.className = "detail-cover-wrap";
  if (place.images?.cover) {
    const image = document.createElement("img");
    image.className = "detail-cover";
    image.fetchPriority = "high";
    image.src = place.images.cover;
    image.alt = displayName + " in Kota";
    image.onerror = () => imageWrap.replaceChildren(Object.assign(document.createElement("div"), {className:"detail-cover-placeholder",textContent:"KOTA"}));
    imageWrap.append(image);
  } else {
    addText("div", "detail-cover-placeholder", "THE CITY EDIT", imageWrap);
  }
  const imageLabel = document.createElement("span");
  imageLabel.className = "detail-cover-label";
  imageLabel.textContent = editorial ? editorial.kicker : "THE KOTA EDIT";
  imageWrap.append(imageLabel);

  const heading = document.createElement("div");
  heading.className = "detail-heading";
  addText("p", "eyebrow", categoryLabels[language][place.category] || (language === "hi" ? "स्थानीय जगह" : "A local find"), heading);
  addText("h1", "", displayName, heading);
  addText("p", "detail-area", localPlace(place, "area") || place.area || "Kota, Rajasthan", heading);
  addText("p", "detail-teaser", localPlace(place, "teaser") || place.teaser || "", heading);
  const actions = document.createElement("div");
  actions.className = "detail-actions";
  addAction(t("openMaps", "Open in Google Maps ↗"), place.mapsUrl, "button button-dark", actions, true);
  const share = document.createElement("a");
  share.className = "button button-outline";
  share.textContent = t("sharePlace", "Share on WhatsApp ↗");
  const updateShare = () => {
    const name = localPlace(place, "name") || place.name;
    const message = lang() === "hi"
      ? name + " की खूबसूरती देखिए! इस जगह की कहानी और तस्वीरें The City Edit पर पढ़ें:"
      : "Discover " + name + " in Kota. Explore its story and photos with The City Edit:";
    share.href = "https://wa.me/?text=" + encodeURIComponent(message + " " + shareUrl());
    share.target = "_blank";
    share.rel = "noopener noreferrer";
  };
  updateShare();
  actions.append(share);
  heading.append(actions);
  hero.append(imageWrap, heading);

  // A small section navigator makes longer editorial guides easier to scan.
  const hasGallery = Boolean(place.images?.gallery?.some(Boolean));
  const pageNav = document.createElement("nav");
  pageNav.className = "place-section-nav";
  pageNav.setAttribute("aria-label", language === "hi" ? "इस गाइड में" : "On this page");
  addText("span", "place-section-nav-label", language === "hi" ? "इस गाइड में" : "IN THIS GUIDE", pageNav);
  const navItems = [
    ["place-story", language === "hi" ? "कहानी" : "The story"],
    ...(editorial ? [["place-details", language === "hi" ? "क्या देखें" : "What to notice"]] : []),
    ...(hasGallery ? [["place-photos", language === "hi" ? "तस्वीरें" : "Photo story"]] : []),
    ["place-visit", language === "hi" ? "यात्रा की जानकारी" : "Plan your visit"]
  ];
  navItems.forEach(([target, label]) => {
    const link = document.createElement("a");
    link.href = "#" + target;
    link.textContent = label;
    pageNav.append(link);
  });
  let statStrip = null;
  if (editorial?.quickFacts?.length) {
    statStrip = document.createElement("section");
    statStrip.className = "detail-stat-strip";
    statStrip.setAttribute("aria-label", language === "hi" ? "रिवरफ्रंट के कुछ तथ्य" : "Riverfront at a glance");
    editorial.quickFacts.forEach(([value, label]) => {
      const stat = document.createElement("div");
      stat.className = "detail-stat";
      addText("strong", "", value, stat);
      addText("span", "", label, stat);
      statStrip.append(stat);
    });
  }
  content.replaceChildren(...[hero, statStrip, pageNav].filter(Boolean));

  const body = document.createElement("section");
  body.className = "detail-body";
  const story = document.createElement("article");
  story.className = "detail-story";
  story.id = "place-story";
  addText("p", "eyebrow", editorial ? editorial.kicker : t("closerLook", "A CLOSER LOOK"), story);
  addText("h2", "", editorial?.heading || t("storyTitle", "The story of this place."), story);
  addText("p", "detail-lead", editorial ? editorial.intro : (localPlace(place, "story") || localPlace(place, "teaser") || place.story || place.teaser || ""), story);
  if (editorial) {
    addText("p", "", editorial.second, story);
    const highlights = document.createElement("section");
    highlights.className = "detail-highlights";
    highlights.id = "place-details";
    addText("p", "eyebrow", language === "hi" ? "यहाँ क्या देखें" : "THE DETAILS", highlights);
    const highlightGrid = document.createElement("div");
    highlightGrid.className = "highlight-grid";
    editorial.highlights.forEach(([number,title,description]) => {
      const item = document.createElement("article");
      item.className = "highlight-card";
      addText("span", "highlight-number", number, item);
      addText("h3", "", title, item);
      addText("p", "", description, item);
      highlightGrid.append(item);
    });
    highlights.append(highlightGrid);
    story.append(highlights);
    if (editorial.features?.length) {
      const featureSection = document.createElement("section");
      featureSection.className = "riverfront-feature-section";
      addText("p", "eyebrow", language === "hi" ? "घाटों की अपनी पहचान" : "FOUR DETAILS TO LOOK FOR", featureSection);
      addText("h3", "riverfront-feature-heading", language === "hi" ? "हर घाट का अपना अंदाज़ है।" : "A closer look at four signature stops.", featureSection);
      const featureGrid = document.createElement("div");
      featureGrid.className = "riverfront-feature-grid";
      editorial.features.forEach(([kicker,title,description], index) => {
        const card = document.createElement("article");
        card.className = "riverfront-feature-card";
        addText("span", "riverfront-feature-number", String(index + 1).padStart(2, "0"), card);
        addText("p", "riverfront-feature-kicker", kicker, card);
        addText("h4", "", title, card);
        addText("p", "riverfront-feature-description", description, card);
        featureGrid.append(card);
      });
      featureSection.append(featureGrid);
      story.append(featureSection);
    }
  }
  if (editorial?.related?.length) {
    const relatedSection = document.createElement("section");
    relatedSection.className = "detail-related";
    addText("p", "eyebrow", editorial.relatedLabel, relatedSection);
    const relatedGrid = document.createElement("div");
    relatedGrid.className = "related-grid";
    editorial.related.forEach(relatedId => {
      const relatedPlace = (window.currentTcePlaces || []).find(item => item.id === relatedId);
      if (!relatedPlace) return;
      const card = document.createElement("a");
      card.className = "related-card";
      card.href = placePath(relatedId) + (relatedId === "chambal-riverfront" ? "" : (placePath(relatedId).includes("?") ? "&lang=" : "?lang=") + encodeURIComponent(language));
      addText("span", "related-arrow", "↗", card);
      addText("strong", "", localPlace(relatedPlace, "name") || relatedPlace.name, card);
      addText("small", "", localPlace(relatedPlace, "area") || relatedPlace.area || "Kota", card);
      relatedGrid.append(card);
    });
    relatedSection.append(relatedGrid);
    story.append(relatedSection);
  }

  const galleryPaths = (place.images?.gallery || []).filter(Boolean);
  if (galleryPaths.length) {
    const gallerySection = document.createElement("section");
    gallerySection.className = "detail-photo-section";
    gallerySection.id = "place-photos";
    addText("p", "eyebrow", language === "hi" ? "तस्वीरों में कोटा" : "A CLOSER LOOK IN FRAMES", gallerySection);
    const galleryIntro = document.createElement("div");
    galleryIntro.className = "detail-gallery-intro";
    addText("h3", "", language === "hi" ? "नदी को अलग-अलग नज़रों से देखें।" : "The riverfront, from a few different angles.", galleryIntro);
    addText("p", "", language === "hi" ? "किसी तस्वीर पर टैप करें और उसे बड़े रूप में देखें।" : "A small collection of details, architecture and riverside views. Select any frame to take a closer look.", galleryIntro);
    addText("span", "detail-gallery-count", String(galleryPaths.length).padStart(2, "0") + (language === "hi" ? " तस्वीरें" : " FRAMES"), galleryIntro);
    gallerySection.append(galleryIntro);
    const gallery = document.createElement("div");
    gallery.className = "detail-gallery";
    galleryPaths.forEach((src, index) => {
      const figure = document.createElement("figure");
      figure.className = "detail-gallery-item";
      const trigger = document.createElement("button");
      trigger.className = "detail-gallery-trigger";
      trigger.type = "button";
      trigger.setAttribute("aria-label", (language === "hi" ? "तस्वीर " : "View photo ") + (index + 1) + " " + (language === "hi" ? "बड़े रूप में" : "larger"));
      const image = document.createElement("img");
      image.src = src;
      image.alt = displayName + " — " + (language === "hi" ? "तस्वीर " : "photo ") + (index + 1);
      image.loading = "lazy";
      image.decoding = "async";
      image.onerror = () => figure.remove();
      trigger.append(image);
      const indexLabel = addText("span", "detail-gallery-index", String(index + 1).padStart(2, "0"), trigger);
      indexLabel.setAttribute("aria-hidden", "true");
      trigger.addEventListener("click", () => openPhotoViewer(galleryPaths, index, displayName, language));
      figure.append(trigger);
      gallery.append(figure);
    });
    gallerySection.append(gallery);
    story.append(gallerySection);
  }

  const aside = document.createElement("aside");
  aside.className = "detail-aside";
  aside.id = "place-visit";
  addText("p", "eyebrow", t("planVisit", "PLAN YOUR VISIT"), aside);
  addText("h2", "", t("usefulBits", "The useful bits."), aside);
  if (place.id === "chambal-riverfront") {
    const booking = document.createElement("section");
    booking.className = "riverfront-booking";
    addText("p", "riverfront-booking-kicker", language === "hi" ? "आधिकारिक प्रवेश जानकारी" : "OFFICIAL ENTRY INFORMATION", booking);
    addText("h3", "", language === "hi" ? "जाने से पहले ऑनलाइन बुकिंग करें।" : "Book before you set out.", booking);
    const factsList = document.createElement("ul");
    const bookingFacts = language === "hi"
      ? ["हर आगंतुक के लिए अलग ऑनलाइन बुकिंग ज़रूरी है।","फिलहाल बुकिंग अस्थायी रूप से निःशुल्क बताई गई है।","अभी केवल ईस्टर्न ज़ोन खुला बताया गया है।","प्रवेश: नयापुरा घाट या बैराज गार्डन।","प्रवेश सुबह 10 बजे से रात 8:30 बजे तक; परिसर रात 10 बजे बंद होता है।","सरकारी फोटो पहचान पत्र और अपना QR कोड साथ रखें।"]
      : ["Each visitor needs a separate online booking.","Booking is currently described as temporarily free.","The portal currently lists the Eastern Zone only.","Entry is via Nayapura Ghat or Barrage Garden.","Entry: 10:00 am–8:30 pm; the riverfront closes at 10:00 pm.","Carry a government photo ID and keep your QR code safe."];
    bookingFacts.forEach(fact => addText("li", "", fact, factsList));
    booking.append(factsList);
    const bookingLink = document.createElement("a");
    bookingLink.className = "riverfront-booking-link";
    bookingLink.href = "https://chambalriverfrontkota.in/";
    bookingLink.target = "_blank";
    bookingLink.rel = "noopener noreferrer";
    bookingLink.textContent = language === "hi" ? "आधिकारिक बुकिंग पोर्टल देखें ↗" : "Check official booking & availability ↗";
    booking.append(bookingLink);
    addText("p", "riverfront-booking-note", language === "hi" ? "बुकिंग की उपलब्धता, खुले ज़ोन और नियम बदल सकते हैं। यह जानकारी 16 दिसंबर 2026 को आधिकारिक पोर्टल पर जाँची गई थी। निकलने से पहले पोर्टल दोबारा देखें।" : "Availability, open zones and rules can change. Checked against the official portal on 16 December 2026; confirm again before travelling.", booking);
    aside.append(booking);
  }
  const facts = [
    [t("bestTime", "Best time"), place.bestTime],
    [t("openingHours", "Opening hours"), place.timings],
    [t("entryFee", "Entry fee"), place.entryFee],
    [t("duration", "Time to spend"), place.duration]
  ].filter(([, value]) => value);
  if (facts.length) facts.forEach(([label,value]) => addText("p", "detail-fact", label + ": " + value, aside));
  else addText("p", "detail-pending", t("detailsPending", "Visitor details will be added after verification."), aside);
  if (editorial) {
    const visitCard = document.createElement("div");
    visitCard.className = "visit-card";
    addText("span", "visit-card-mark", "01", visitCard);
    addText("h3", "", editorial.visitTitle, visitCard);
    addText("p", "", editorial.visitText, visitCard);
    aside.append(visitCard);
  }
  addText("div", "detail-note", t("verifiedNote", "We publish practical details only when they have been checked."), aside);
  body.append(story, aside);
  content.append(body);
}

function openPhotoViewer(paths, startIndex, title, language) {
  let dialog = document.querySelector("#photo-viewer");
  if (!dialog) {
    dialog = document.createElement("dialog");
    dialog.id = "photo-viewer";
    dialog.className = "photo-viewer";
    dialog.setAttribute("aria-label", language === "hi" ? "तस्वीर दर्शक" : "Photo viewer");
    dialog.innerHTML = '<div class="photo-viewer-top"><span class="photo-viewer-title"></span><button class="photo-viewer-close" type="button" aria-label="Close photo viewer">×</button></div><div class="photo-viewer-stage"><button class="photo-viewer-nav photo-viewer-prev" type="button" aria-label="Previous photo">‹</button><img class="photo-viewer-image" alt=""><button class="photo-viewer-nav photo-viewer-next" type="button" aria-label="Next photo">›</button></div><div class="photo-viewer-caption" aria-live="polite"></div>';
    document.body.append(dialog);
    dialog.querySelector(".photo-viewer-close").addEventListener("click", () => dialog.close());
    dialog.querySelector(".photo-viewer-prev").addEventListener("click", () => show(-1));
    dialog.querySelector(".photo-viewer-next").addEventListener("click", () => show(1));
    dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  }
  let current = startIndex;
  const image = dialog.querySelector(".photo-viewer-image");
  const caption = dialog.querySelector(".photo-viewer-caption");
  const show = delta => {
    current = (current + delta + paths.length) % paths.length;
    image.src = paths[current];
    image.alt = title + " — " + (language === "hi" ? "तस्वीर " : "photo ") + (current + 1);
    caption.textContent = String(current + 1).padStart(2, "0") + " / " + String(paths.length).padStart(2, "0");
    dialog.querySelector(".photo-viewer-prev").disabled = paths.length < 2;
    dialog.querySelector(".photo-viewer-next").disabled = paths.length < 2;
  };
  dialog.querySelector(".photo-viewer-title").textContent = title;
  show(0);
  if (!dialog.open) dialog.showModal();
}

async function initialise() {
  const id = new URLSearchParams(window.location.search).get("id");
  if (!id) { showError(); return; }
  if (window.tceSetSeo) window.tceSetSeo({url: placeCanonical(id)});
  try {
    const response = await fetch("data/places/kota.json");
    if (!response.ok) throw new Error("Could not load places (" + response.status + ")");
    const places = await response.json();
    const place = places.find(item => item.id === id);
    if (!place) {
      if (window.tceSetSeo) window.tceSetSeo({url: placeCanonical()});
      showError();
      return;
    }
    if (window.tceTrack) window.tceTrack("place_view", {place_id: place.id, place_name: place.name, language: lang()});
    window.currentTcePlace = place;
    window.currentTcePlaces = places;
    renderPlace(place);
  } catch (error) {
    console.error(error);
    showError("We couldn't load this guide. Please refresh and try again.");
  }
}
function showError(message = "We couldn't find that place.") {
  content.replaceChildren();
  const panel = document.createElement("div");
  panel.className = "detail-error";
  addText("h1", "", "A little detour.", panel);
  addText("p", "", message, panel);
  addAction("Back to the Kota edit →", "index.html#discover", "", panel);
  content.append(panel);
}
document.addEventListener("tce-language-change", () => { if (window.currentTcePlace) renderPlace(window.currentTcePlace); });
initialise();
