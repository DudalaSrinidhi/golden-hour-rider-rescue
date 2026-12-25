/** India's 22 scheduled languages plus English, the regions that use them, and the alert wording in each. */

export type LangId =
  | "en"
  | "hi"
  | "te"
  | "ta"
  | "kn"
  | "ml"
  | "mr"
  | "bn"
  | "gu"
  | "pa"
  | "or"
  | "as"
  | "ur"
  | "ne"
  | "kok"
  | "mai"
  | "doi"
  | "sa"
  | "sd"
  | "ks"
  | "brx"
  | "mni"
  | "sat";

export interface Language {
  id: LangId;
  name: string;
  native: string;
  /** Voice tag for reading the guide aloud. */
  speech: string;
  /** Voice tag for microphone recognition, only where browsers offer it. */
  listen?: string;
  /** What the rider says to cancel, shown on the phone. */
  okay?: string;
  rtl?: boolean;
  /** Language shown instead while this one has no checked translation. */
  fallback?: LangId;
}

export const LANGUAGES: Language[] = [
  {
    id: "en",
    name: "English",
    native: "English",
    speech: "en-IN",
    listen: "en-IN",
    okay: "I am okay",
  },
  {
    id: "hi",
    name: "Hindi",
    native: "हिन्दी",
    speech: "hi-IN",
    listen: "hi-IN",
    okay: "मैं ठीक हूँ",
  },
  {
    id: "te",
    name: "Telugu",
    native: "తెలుగు",
    speech: "te-IN",
    listen: "te-IN",
    okay: "నేను బాగున్నాను",
  },
  {
    id: "ta",
    name: "Tamil",
    native: "தமிழ்",
    speech: "ta-IN",
    listen: "ta-IN",
    okay: "நான் நலமாக இருக்கிறேன்",
  },
  {
    id: "kn",
    name: "Kannada",
    native: "ಕನ್ನಡ",
    speech: "kn-IN",
    listen: "kn-IN",
    okay: "ನಾನು ಚೆನ್ನಾಗಿದ್ದೇನೆ",
  },
  {
    id: "ml",
    name: "Malayalam",
    native: "മലയാളം",
    speech: "ml-IN",
    listen: "ml-IN",
    okay: "എനിക്ക് കുഴപ്പമില്ല",
  },
  {
    id: "mr",
    name: "Marathi",
    native: "मराठी",
    speech: "mr-IN",
    listen: "mr-IN",
    okay: "मी ठीक आहे",
  },
  {
    id: "bn",
    name: "Bengali",
    native: "বাংলা",
    speech: "bn-IN",
    listen: "bn-IN",
    okay: "আমি ঠিক আছি",
  },
  {
    id: "gu",
    name: "Gujarati",
    native: "ગુજરાતી",
    speech: "gu-IN",
    listen: "gu-IN",
    okay: "હું ઠીક છું",
  },
  {
    id: "pa",
    name: "Punjabi",
    native: "ਪੰਜਾਬੀ",
    speech: "pa-IN",
    listen: "pa-Guru-IN",
    okay: "ਮੈਂ ਠੀਕ ਹਾਂ",
  },
  { id: "or", name: "Odia", native: "ଓଡ଼ିଆ", speech: "or-IN" },
  { id: "as", name: "Assamese", native: "অসমীয়া", speech: "as-IN" },
  {
    id: "ur",
    name: "Urdu",
    native: "اردو",
    speech: "ur-IN",
    listen: "ur-IN",
    okay: "میں ٹھیک ہوں",
    rtl: true,
  },
  {
    id: "ne",
    name: "Nepali",
    native: "नेपाली",
    speech: "ne-NP",
    listen: "ne-NP",
    okay: "म ठिक छु",
  },
  { id: "kok", name: "Konkani", native: "कोंकणी", speech: "kok-IN" },
  { id: "mai", name: "Maithili", native: "मैथिली", speech: "mai-IN" },
  { id: "doi", name: "Dogri", native: "डोगरी", speech: "doi-IN" },
  { id: "sa", name: "Sanskrit", native: "संस्कृतम्", speech: "sa-IN" },
  { id: "sd", name: "Sindhi", native: "سنڌي", speech: "sd-IN", rtl: true },
  { id: "ks", name: "Kashmiri", native: "کٲشُر", speech: "ks-IN", rtl: true, fallback: "ur" },
  { id: "brx", name: "Bodo", native: "बर'", speech: "brx-IN", fallback: "as" },
  { id: "mni", name: "Manipuri", native: "ꯃꯤꯇꯩꯂꯣꯟ", speech: "mni-IN", fallback: "en" },
  { id: "sat", name: "Santali", native: "ᱥᱟᱱᱛᱟᱲᱤ", speech: "sat-IN", fallback: "hi" },
];

export interface LocalText {
  /** Uses {dist}, {road} and {blood}. */
  alert: string;
  steps: [string, string, string];
}

export const TEXTS: Partial<Record<LangId, LocalText>> = {
  en: {
    alert:
      "Bike crash {dist} from you on {road}. Rider's blood group is {blood}. 108 ambulance has been informed. Please go now.",
    steps: [
      "DO NOT remove the rider's helmet (risk of spinal paralysis).",
      "Check breathing and apply firm cloth pressure to active bleeding.",
      "Keep crowd back and turn on hazard lights / flashlight to warn oncoming trucks.",
    ],
  },
  hi: {
    alert:
      "आपसे {dist} दूर {road} पर बाइक दुर्घटना हुई है। सवार का ब्लड ग्रुप {blood} है। 108 एम्बुलेंस को सूचना दे दी गई है। कृपया तुरंत पहुँचें।",
    steps: [
      "सवार का हेलमेट न उतारें (रीढ़ की हड्डी को लकवे का खतरा)।",
      "साँस चल रही है या नहीं देखें और बहते खून पर कपड़े से कसकर दबाव डालें।",
      "भीड़ को दूर रखें और आने वाले ट्रकों को चेतावनी देने के लिए हैज़र्ड लाइट / टॉर्च जलाएँ।",
    ],
  },
  te: {
    alert:
      "మీకు {dist} దూరంలో {road} పై బైక్ ప్రమాదం జరిగింది. రైడర్ బ్లడ్ గ్రూప్ {blood}. 108 అంబులెన్స్‌కు సమాచారం ఇచ్చాం. దయచేసి వెంటనే వెళ్ళండి.",
    steps: [
      "రైడర్ హెల్మెట్‌ను తీయవద్దు (వెన్నెముక పక్షవాతం వచ్చే ప్రమాదం ఉంది).",
      "శ్వాస ఆడుతోందో లేదో చూడండి, రక్తం కారుతున్న చోట గుడ్డతో గట్టిగా నొక్కి పట్టండి.",
      "జనాన్ని దూరంగా ఉంచండి, ఎదురుగా వచ్చే లారీలను హెచ్చరించడానికి హజార్డ్ లైట్లు / టార్చ్ వెలిగించండి.",
    ],
  },
  ta: {
    alert:
      "உங்களிடமிருந்து {dist} தொலைவில் {road} சாலையில் பைக் விபத்து நடந்துள்ளது. ஓட்டுநரின் இரத்த வகை {blood}. 108 ஆம்புலன்ஸுக்கு தகவல் அளிக்கப்பட்டுள்ளது. உடனே செல்லுங்கள்.",
    steps: [
      "ஓட்டுநரின் ஹெல்மெட்டை கழற்ற வேண்டாம் (முதுகுத்தண்டு பாதிப்பால் பக்கவாதம் ஏற்படும் அபாயம்).",
      "மூச்சு இருக்கிறதா என்று பாருங்கள்; இரத்தம் வரும் இடத்தில் துணியால் அழுத்திப் பிடியுங்கள்.",
      "கூட்டத்தை விலக்கி வையுங்கள்; எதிரே வரும் லாரிகளை எச்சரிக்க ஹசார்ட் விளக்கு / டார்ச் ஒளிரச் செய்யுங்கள்.",
    ],
  },
  kn: {
    alert:
      "ನಿಮ್ಮಿಂದ {dist} ದೂರದಲ್ಲಿ {road} ರಸ್ತೆಯಲ್ಲಿ ಬೈಕ್ ಅಪಘಾತವಾಗಿದೆ. ಸವಾರನ ರಕ್ತದ ಗುಂಪು {blood}. 108 ಆಂಬ್ಯುಲೆನ್ಸ್‌ಗೆ ಮಾಹಿತಿ ನೀಡಲಾಗಿದೆ. ದಯವಿಟ್ಟು ತಕ್ಷಣ ಹೋಗಿ.",
    steps: [
      "ಸವಾರನ ಹೆಲ್ಮೆಟ್ ತೆಗೆಯಬೇಡಿ (ಬೆನ್ನುಹುರಿಗೆ ಪಾರ್ಶ್ವವಾಯು ಅಪಾಯ).",
      "ಉಸಿರಾಟ ಇದೆಯೇ ನೋಡಿ, ರಕ್ತ ಸುರಿಯುತ್ತಿರುವ ಜಾಗಕ್ಕೆ ಬಟ್ಟೆಯಿಂದ ಗಟ್ಟಿಯಾಗಿ ಒತ್ತಿ ಹಿಡಿಯಿರಿ.",
      "ಜನರನ್ನು ದೂರವಿಡಿ, ಎದುರಿನಿಂದ ಬರುವ ಲಾರಿಗಳಿಗೆ ಎಚ್ಚರಿಕೆ ನೀಡಲು ಹಜಾರ್ಡ್ ಲೈಟ್ / ಟಾರ್ಚ್ ಹಚ್ಚಿ.",
    ],
  },
  ml: {
    alert:
      "നിങ്ങളിൽ നിന്ന് {dist} അകലെ {road}-ൽ ബൈക്ക് അപകടം ഉണ്ടായി. യാത്രക്കാരന്റെ രക്തഗ്രൂപ്പ് {blood}. 108 ആംബുലൻസിനെ അറിയിച്ചിട്ടുണ്ട്. ദയവായി ഉടൻ പോകുക.",
    steps: [
      "യാത്രക്കാരന്റെ ഹെൽമെറ്റ് ഊരരുത് (നട്ടെല്ലിന് ക്ഷതമേറ്റ് തളർച്ച വരാനുള്ള സാധ്യത).",
      "ശ്വാസം ഉണ്ടോ എന്ന് നോക്കുക, രക്തം വരുന്ന ഭാഗത്ത് തുണികൊണ്ട് അമർത്തിപ്പിടിക്കുക.",
      "ആൾക്കൂട്ടത്തെ മാറ്റിനിർത്തുക, വരുന്ന ലോറികൾക്ക് മുന്നറിയിപ്പായി ഹസാർഡ് ലൈറ്റ് / ടോർച്ച് തെളിക്കുക.",
    ],
  },
  mr: {
    alert:
      "तुमच्यापासून {dist} अंतरावर {road} वर दुचाकी अपघात झाला आहे. चालकाचा रक्तगट {blood} आहे. 108 रुग्णवाहिकेला कळवले आहे. कृपया लगेच जा.",
    steps: [
      "चालकाचे हेल्मेट काढू नका (मणक्याला इजा होऊन पक्षाघाताचा धोका).",
      "श्वास चालू आहे का ते पाहा आणि रक्तस्राव होत असलेल्या जागी कापडाने घट्ट दाब द्या.",
      "गर्दीला दूर ठेवा आणि येणाऱ्या ट्रकना सावध करण्यासाठी हॅझर्ड लाइट / टॉर्च लावा.",
    ],
  },
  bn: {
    alert:
      "আপনার থেকে {dist} দূরে {road}-এ বাইক দুর্ঘটনা ঘটেছে। চালকের রক্তের গ্রুপ {blood}। 108 অ্যাম্বুলেন্সকে জানানো হয়েছে। অনুগ্রহ করে এখনই যান।",
    steps: [
      "চালকের হেলমেট খুলবেন না (মেরুদণ্ডে আঘাতে পক্ষাঘাতের ঝুঁকি)।",
      "শ্বাস চলছে কি না দেখুন এবং রক্ত পড়া জায়গায় কাপড় দিয়ে শক্ত করে চেপে ধরুন।",
      "ভিড় দূরে রাখুন এবং আসা ট্রাকগুলোকে সতর্ক করতে হ্যাজার্ড লাইট / টর্চ জ্বালান।",
    ],
  },
  gu: {
    alert:
      "તમારાથી {dist} દૂર {road} પર બાઇક અકસ્માત થયો છે. સવારનું બ્લડ ગ્રુપ {blood} છે. 108 એમ્બ્યુલન્સને જાણ કરી છે. કૃપા કરીને તરત જાઓ.",
    steps: [
      "સવારનું હેલ્મેટ ઉતારશો નહીં (કરોડરજ્જુને ઈજાથી લકવાનું જોખમ).",
      "શ્વાસ ચાલે છે કે નહીં તે જુઓ અને લોહી નીકળતી જગ્યા પર કપડાથી મજબૂત દબાણ આપો.",
      "ભીડને દૂર રાખો અને આવતી ટ્રકોને ચેતવવા હેઝાર્ડ લાઇટ / ટોર્ચ ચાલુ કરો.",
    ],
  },
  pa: {
    alert:
      "ਤੁਹਾਡੇ ਤੋਂ {dist} ਦੂਰ {road} 'ਤੇ ਬਾਈਕ ਹਾਦਸਾ ਹੋਇਆ ਹੈ। ਸਵਾਰ ਦਾ ਬਲੱਡ ਗਰੁੱਪ {blood} ਹੈ। 108 ਐਂਬੂਲੈਂਸ ਨੂੰ ਸੂਚਨਾ ਦੇ ਦਿੱਤੀ ਗਈ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਤੁਰੰਤ ਜਾਓ।",
    steps: [
      "ਸਵਾਰ ਦਾ ਹੈਲਮੇਟ ਨਾ ਉਤਾਰੋ (ਰੀੜ੍ਹ ਦੀ ਹੱਡੀ ਦੇ ਲਕਵੇ ਦਾ ਖ਼ਤਰਾ)।",
      "ਸਾਹ ਚੱਲ ਰਿਹਾ ਹੈ ਜਾਂ ਨਹੀਂ ਵੇਖੋ ਅਤੇ ਵਗਦੇ ਖੂਨ ਉੱਤੇ ਕੱਪੜੇ ਨਾਲ ਜ਼ੋਰ ਨਾਲ ਦਬਾਓ।",
      "ਭੀੜ ਨੂੰ ਦੂਰ ਰੱਖੋ ਅਤੇ ਆ ਰਹੇ ਟਰੱਕਾਂ ਨੂੰ ਚੇਤਾਵਨੀ ਦੇਣ ਲਈ ਹੈਜ਼ਰਡ ਲਾਈਟ / ਟਾਰਚ ਜਗਾਓ।",
    ],
  },
  or: {
    alert:
      "ଆପଣଙ୍କଠାରୁ {dist} ଦୂରରେ {road} ଉପରେ ବାଇକ୍ ଦୁର୍ଘଟଣା ଘଟିଛି। ଚାଳକଙ୍କ ରକ୍ତ ଗ୍ରୁପ୍ {blood}। 108 ଆମ୍ବୁଲାନ୍ସକୁ ଖବର ଦିଆଯାଇଛି। ଦୟାକରି ତୁରନ୍ତ ଯାଆନ୍ତୁ।",
    steps: [
      "ଚାଳକଙ୍କ ହେଲମେଟ୍ ଖୋଲନ୍ତୁ ନାହିଁ (ମେରୁଦଣ୍ଡ ଆଘାତରେ ପକ୍ଷାଘାତର ବିପଦ)।",
      "ନିଶ୍ୱାସ ଚାଲୁଛି କି ନାହିଁ ଦେଖନ୍ତୁ ଏବଂ ରକ୍ତ ବୋହୁଥିବା ଜାଗାରେ କପଡ଼ାରେ ଜୋରରେ ଚାପି ଧରନ୍ତୁ।",
      "ଭିଡ଼କୁ ଦୂରରେ ରଖନ୍ତୁ ଏବଂ ଆସୁଥିବା ଟ୍ରକ୍‌କୁ ସତର୍କ କରିବା ପାଇଁ ହାଜାର୍ଡ ଲାଇଟ୍ / ଟର୍ଚ୍ଚ ଜଳାନ୍ତୁ।",
    ],
  },
  as: {
    alert:
      "আপোনাৰ পৰা {dist} দূৰত {road}-ত বাইক দুৰ্ঘটনা হৈছে। চালকৰ তেজৰ গ্ৰুপ {blood}। 108 এম্বুলেন্সক জনোৱা হৈছে। অনুগ্ৰহ কৰি এতিয়াই যাওক।",
    steps: [
      "চালকৰ হেলমেট নুখুলিব (মেৰুদণ্ডত আঘাত পাই পক্ষাঘাত হোৱাৰ আশংকা)।",
      "উশাহ চলি আছে নে নাই চাওক আৰু তেজ ওলোৱা ঠাইত কাপোৰেৰে জোৰকৈ হেঁচি ধৰক।",
      "ভিৰ আঁতৰাই ৰাখক আৰু আহি থকা ট্ৰাকক সতৰ্ক কৰিবলৈ হেজাৰ্ড লাইট / টৰ্চ জ্বলাওক।",
    ],
  },
  ur: {
    alert:
      "آپ سے {dist} دور {road} پر بائیک حادثہ ہوا ہے۔ سوار کا بلڈ گروپ {blood} ہے۔ 108 ایمبولینس کو اطلاع دے دی گئی ہے۔ براہِ کرم فوراً پہنچیں۔",
    steps: [
      "سوار کا ہیلمٹ نہ اتاریں (ریڑھ کی ہڈی کے فالج کا خطرہ)۔",
      "سانس چل رہی ہے یا نہیں دیکھیں اور بہتے خون پر کپڑے سے مضبوطی سے دباؤ ڈالیں۔",
      "بھیڑ کو دور رکھیں اور آنے والے ٹرکوں کو خبردار کرنے کے لیے ہیزرڈ لائٹ / ٹارچ جلائیں۔",
    ],
  },
  ne: {
    alert:
      "तपाईंबाट {dist} टाढा {road} मा बाइक दुर्घटना भएको छ। चालकको रक्त समूह {blood} हो। 108 एम्बुलेन्सलाई खबर गरिएको छ। कृपया तुरुन्तै जानुहोस्।",
    steps: [
      "चालकको हेलमेट नखोल्नुहोस् (मेरुदण्डमा चोट लागेर पक्षाघात हुने जोखिम)।",
      "सास चलिरहेको छ कि छैन हेर्नुहोस् र रगत बगिरहेको ठाउँमा कपडाले कसेर थिच्नुहोस्।",
      "भीडलाई टाढा राख्नुहोस् र आउँदै गरेका ट्रकलाई सचेत गराउन ह्याजार्ड लाइट / टर्च बाल्नुहोस्।",
    ],
  },
  kok: {
    alert:
      "तुमचे कडल्यान {dist} पयस {road} चेर बायक अपघात जाला. चालकाचो रक्तगट {blood}. 108 रुग्णवाहिकेक कळयलां. उपकार करून रोखडेंच वचात.",
    steps: [
      "चालकाचें हेल्मेट काडूं नाकात (कण्याक मार लागून पक्षाघात जावपाचो धोको).",
      "स्वास चलता काय पळयात आनी रगत व्हांवता थंय कपड्यान घट्ट दामून धरात.",
      "लोकांक पयस दवरात आनी येवपी ट्रकांक शिटकावणी दिवपाक हॅझर्ड लायट / टॉर्च पेटयात.",
    ],
  },
  mai: {
    alert:
      "अहाँसँ {dist} दूर {road} पर बाइक दुर्घटना भेल अछि। सवारक ब्लड ग्रुप {blood} अछि। 108 एम्बुलेंसकेँ सूचना दऽ देल गेल अछि। कृपया तुरंत जाउ।",
    steps: [
      "सवारक हेलमेट नहि उतारू (रीढ़क हड्डीमे चोटसँ लकवाक खतरा)।",
      "साँस चलि रहल अछि कि नहि देखू आ बहैत खून पर कपड़ासँ कसि कऽ दबाउ।",
      "भीड़केँ दूर राखू आ आबैत ट्रककेँ चेताबय लेल हैजर्ड लाइट / टॉर्च जराउ।",
    ],
  },
  doi: {
    alert:
      "तुंदे कोला {dist} दूर {road} उप्पर बाइक हादसा होआ ऐ। सवार दा ब्लड ग्रुप {blood} ऐ। 108 एम्बुलेंस गी खबर देई दित्ती गेई ऐ। किरपा करियै फौरन जाओ।",
    steps: [
      "सवार दा हेलमेट नेईं तुआरो (रीढ़ दी हड्डी दे लकवे दा खतरा)।",
      "साह चला करदा ऐ जां नेईं दिक्खो ते बगदे खून उप्पर कपड़े कन्नै जोरै कन्नै दबाओ।",
      "भीड़ गी दूर रक्खो ते औने आह्ले ट्रकें गी चेतावनी देने आस्तै हैजर्ड लाइट / टॉर्च बालो।",
    ],
  },
  sa: {
    alert:
      "भवतः {dist} दूरे {road} मार्गे द्विचक्रिकादुर्घटना जाता। चालकस्य रक्तवर्गः {blood}। 108 रुग्णवाहिनी सूचिता अस्ति। कृपया शीघ्रं गच्छतु।",
    steps: [
      "चालकस्य शिरस्त्राणं मा अपनयतु (मेरुदण्डस्य पक्षाघातस्य भयम्)।",
      "श्वासः प्रचलति वा इति पश्यतु, रक्तस्रावस्थाने वस्त्रेण दृढं पीडयतु।",
      "जनसम्मर्दं दूरे स्थापयतु, आगच्छतां भारवाहनानां सूचनार्थं सङ्कटदीपं / करदीपं प्रज्वालयतु।",
    ],
  },
  sd: {
    alert:
      "توهان کان {dist} پري {road} تي بائيڪ حادثو ٿيو آهي. سوار جو بلڊ گروپ {blood} آهي. 108 ايمبولينس کي اطلاع ڏنو ويو آهي. مهرباني ڪري فوري وڃو.",
    steps: [
      "سوار جو هيلمٽ نه لاهيو (ڪرنگهي جي هڏي جي فالج جو خطرو).",
      "ساهه هلي ٿو يا نه ڏسو ۽ وهندڙ رت تي ڪپڙي سان زور سان دٻايو.",
      "ميڙ کي پري رکو ۽ ايندڙ ٽرڪن کي خبردار ڪرڻ لاءِ هيزرڊ لائيٽ / ٽارچ ٻاريو.",
    ],
  },
};

export interface Region {
  id: string;
  name: string;
  lang: LangId;
  lat: number;
  lng: number;
}

const TELANGANA: Region = { id: "TG", name: "Telangana", lang: "te", lat: 17.9, lng: 79.6 };

/** States and union territories with their main local language and an approximate centre. */
export const REGIONS: Region[] = [
  { id: "AN", name: "Andaman & Nicobar Islands", lang: "hi", lat: 11.7, lng: 92.7 },
  { id: "AP", name: "Andhra Pradesh", lang: "te", lat: 15.9, lng: 79.7 },
  { id: "AR", name: "Arunachal Pradesh", lang: "en", lat: 28.2, lng: 94.7 },
  { id: "AS", name: "Assam", lang: "as", lat: 26.2, lng: 92.9 },
  { id: "BR", name: "Bihar", lang: "hi", lat: 25.1, lng: 85.3 },
  { id: "CH", name: "Chandigarh", lang: "hi", lat: 30.7, lng: 76.8 },
  { id: "CG", name: "Chhattisgarh", lang: "hi", lat: 21.3, lng: 81.9 },
  { id: "DN", name: "Dadra & Nagar Haveli and Daman & Diu", lang: "gu", lat: 20.3, lng: 73.0 },
  { id: "DL", name: "Delhi", lang: "hi", lat: 28.6, lng: 77.2 },
  { id: "GA", name: "Goa", lang: "kok", lat: 15.3, lng: 74.1 },
  { id: "GJ", name: "Gujarat", lang: "gu", lat: 22.3, lng: 71.2 },
  { id: "HR", name: "Haryana", lang: "hi", lat: 29.1, lng: 76.1 },
  { id: "HP", name: "Himachal Pradesh", lang: "hi", lat: 31.1, lng: 77.2 },
  { id: "JK", name: "Jammu & Kashmir", lang: "ur", lat: 33.8, lng: 75.0 },
  { id: "JH", name: "Jharkhand", lang: "hi", lat: 23.6, lng: 85.3 },
  { id: "KA", name: "Karnataka", lang: "kn", lat: 15.3, lng: 75.7 },
  { id: "KL", name: "Kerala", lang: "ml", lat: 10.5, lng: 76.3 },
  { id: "LA", name: "Ladakh", lang: "hi", lat: 34.2, lng: 77.6 },
  { id: "LD", name: "Lakshadweep", lang: "ml", lat: 10.6, lng: 72.6 },
  { id: "MP", name: "Madhya Pradesh", lang: "hi", lat: 23.5, lng: 78.5 },
  { id: "MH", name: "Maharashtra", lang: "mr", lat: 19.7, lng: 75.7 },
  { id: "MN", name: "Manipur", lang: "mni", lat: 24.7, lng: 93.9 },
  { id: "ML", name: "Meghalaya", lang: "en", lat: 25.5, lng: 91.3 },
  { id: "MZ", name: "Mizoram", lang: "en", lat: 23.2, lng: 92.9 },
  { id: "NL", name: "Nagaland", lang: "en", lat: 26.1, lng: 94.5 },
  { id: "OD", name: "Odisha", lang: "or", lat: 20.9, lng: 84.2 },
  { id: "PY", name: "Puducherry", lang: "ta", lat: 11.9, lng: 79.8 },
  { id: "PB", name: "Punjab", lang: "pa", lat: 31.1, lng: 75.4 },
  { id: "RJ", name: "Rajasthan", lang: "hi", lat: 27.0, lng: 74.2 },
  { id: "SK", name: "Sikkim", lang: "ne", lat: 27.5, lng: 88.5 },
  { id: "TN", name: "Tamil Nadu", lang: "ta", lat: 11.1, lng: 78.6 },
  TELANGANA,
  { id: "TR", name: "Tripura", lang: "bn", lat: 23.8, lng: 91.3 },
  { id: "UP", name: "Uttar Pradesh", lang: "hi", lat: 27.0, lng: 80.9 },
  { id: "UK", name: "Uttarakhand", lang: "hi", lat: 30.1, lng: 79.2 },
  { id: "WB", name: "West Bengal", lang: "bn", lat: 23.0, lng: 87.9 },
];

const ENGLISH: Language = {
  id: "en",
  name: "English",
  native: "English",
  speech: "en-IN",
  listen: "en-IN",
  okay: "I am okay",
};

export function languageById(id: string): Language {
  return LANGUAGES.find((l) => l.id === id) ?? ENGLISH;
}

export function regionById(id: string): Region {
  return REGIONS.find((r) => r.id === id) ?? TELANGANA;
}

/** Identifies the region from GPS: the state or union territory whose centre is closest. */
export function regionForCoords(lat: number, lng: number): Region {
  let best = TELANGANA;
  let bestDist = Infinity;
  for (const r of REGIONS) {
    const dLat = r.lat - lat;
    const dLng = (r.lng - lng) * Math.cos((lat * Math.PI) / 180);
    const d = dLat * dLat + dLng * dLng;
    if (d < bestDist) {
      best = r;
      bestDist = d;
    }
  }
  return best;
}

/** The wording to show for a language, falling back where no translation exists yet. */
export function localText(id: LangId): { requested: Language; shown: Language; text: LocalText } {
  const requested = languageById(id);
  let shown = requested;
  let text = TEXTS[shown.id];
  if (!text && requested.fallback) {
    shown = languageById(requested.fallback);
    text = TEXTS[shown.id];
  }
  const english = TEXTS.en;
  if (!text) shown = ENGLISH;
  return { requested, shown, text: text ?? english ?? { alert: "", steps: ["", "", ""] } };
}

/** The language the microphone listens in: the local one where browsers recognise it, else English. */
export function listenLanguage(id: LangId): Language {
  const lang = languageById(id);
  if (lang.listen) return lang;
  const fallback = lang.fallback ? languageById(lang.fallback) : undefined;
  return fallback?.listen ? fallback : ENGLISH;
}

export function fillAlert(
  template: string,
  vars: { dist: string; road: string; blood: string },
): string {
  return template
    .replace("{dist}", vars.dist)
    .replace("{road}", vars.road)
    .replace("{blood}", vars.blood);
}
