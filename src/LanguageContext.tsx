import { createContext, useContext, useState, useEffect } from 'react';
import i18n from 'i18next';
import { initReactI18next, I18nextProvider, useTranslation as useReactI18next } from 'react-i18next';

export type Language = 'en' | 'es' | 'hi' | 'te' | 'ta' | 'bn' | 'kn' | 'mr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {},
  hi: {
    // Navbar / Common
    "Home": "होम",
    "Solutions": "समाधान",
    "Products": "उत्पाद",
    "Case Studies": "केस स्टडीज",
    "Corporate": "कॉर्पोरेट",
    "Monitoring Active": "सक्रिय निगरानी",
    "Connected": "कनेक्टेड",
    "Connected Coordinates": "कनेक्टेड निर्देशांक",
    "Network Status": "नेटवर्क स्थिति",
    "UTC Clock": "यूटीसी घड़ी",
    "Uptime SLA": "अपटाइम एसएलए",
    "Contact Engineering Team": "इंजीनियरिंग टीम",
    "Contact Support": "सहायता",
    "About Sentra & FAQ": "सेन्त्रा के बारे में",
    "Structural Solutions Portfolio": "संरचनात्मक समाधान",
    "Sensors & Gateways": "सेंसर और गेटवे",
    "Infrastructure Case Studies": "बुनियादी ढांचा केस स्टडीज",
    "A Clove Technologies Platform": "क्लोव टेक्नोलॉजीज प्लेटफॉर्म",
    "ACTIVE": "सक्रिय",
    "Navigation Menu": "नेविगेशन मेनू",
    "Core Solutions": "प्रमुख समाधान",
    "PORTFOLIO": "पोर्टफोलियो",
    "ACTIVE_STUDIES": "सक्रिय_अध्ययन",

    // Home / Hero / Global Data
    "Smart. Secure. Scalable.": "स्मार्ट। सुरक्षित। स्केलेबल।",
    "Connecting the world, one smart solution at a time. Watch how we transform ideas into reality that leave a lasting impact.": "एक समय में एक स्मार्ट समाधान के साथ दुनिया को जोड़ना। देखें कि हम विचारों को वास्तविकता में कैसे बदलते हैं जो स्थायी प्रभाव छोड़ते हैं।",
    "Interactive Coverage Map": "इंटरएक्टिव कवरेज मैप",
    "Our National Project Footprint": "हमारा राष्ट्रीय परियोजना पदचिह्न",
    "Explore the nationwide network of bridges, highways, and flyovers monitored by Sentra safety systems across India.": "सेन्त्रा सुरक्षा प्रणालियों द्वारा पूरे भारत में मॉनिटर किए जाने वाले पुलों, राजमार्गों और फ्लाईओवर के देशव्यापी नेटवर्क का अन्वेषण करें।",
    "MISSION STATEMENT": "मिशन वक्तव्य",
    "SCROLL TO REVEAL FULL TARGET NODE": "पूरा नोड देखने के लिए स्क्रॉल करें",
    "Securing the future of global infrastructure, one telemetry node at a time.": "वैश्विक बुनियादी ढांचे के भविष्य को सुरक्षित करना, एक समय में एक टेलीमेट्री नोड।",
    "Engineering Infrastructure which is": "इंजीनियरिंग इन्फ्रास्ट्रक्चर जो है",
    "INTELLIGENT": "बुद्धिमान",
    "SECURE": "सुरक्षित",
    "SCALABLE": "स्केलेबल",
    "ACCURATE": "सटीक",
    "RESILIENT": "लचीला",
    
    // Solutions Navigation
    "Structural Health Monitoring (SHM)": "संरचनात्मक स्वास्थ्य निगरानी (SHM)",
    "Advanced Non-Destructive Testing (NDT)": "उन्नत गैर-विनाशकारी परीक्षण (NDT)",
    "Bridge Inspection & Assessment": "पुल निरीक्षण और मूल्यांकन",
    "Asset Monitoring Solutions": "परिसंपत्ति निगरानी समाधान",
    "Geotechnical & Foundation": "भू-तकनीकी और नींव",
    "Fatigue & Life Assessment": "थकान और जीवन मूल्यांकन",
    "Digital Engineering & BIM": "डिजिटल इंजीनियरिंग और BIM",

    // Products
    "Wireless Data Acquisition": "वायरलेस डेटा अधिग्रहण",
    "Analog, Digital & PicoNode Data Loggers": "एनालॉग, डिजिटल और पिको नोड डेटा लॉगर्स",
    "Wireless Sensors": "वायरलेस सेंसर",
    "Tilt, Laser & Vibration Meters": "झुकाव, लेजर और कंपन मीटर",
    "Core Communications": "मुख्य संचार",
    "4G Gateways, Repeaters & Broadband Nodes": "4G गेटवे, रिपीटर्स और ब्रॉडबैंड नोड्स",
    "Wired Sensors": "वायर्ड सेंसर",
    "Strain Gauges & Accelerometers": "स्ट्रेन गेज और एक्सेलेरोमीटर",

    // Case Studies
    "BridgePulse Drone System": "ब्रिजपल्स ड्रोन सिस्टम",
    "Drone-powered photogrammetry and mesh data tracking absolute crack depth, width, and rust overlays.": "ड्रोन-संचालित फोटोग्रामेट्री और मेश डेटा ट्रैकिंग दरारों की गहराई और जंग की परत का विश्लेषण करती है।",
    "Railway IoT Integrations": "रेलवे IoT एकीकरण",
    "24/7 continuous monitoring, load deflection tracing, and instant alert setups deployed on active rail bridge networks.": "सक्रिय रेल पुल नेटवर्क पर तैनात 24/7 निरंतर निगरानी, ​​लोड विक्षेपण और तत्काल अलर्ट सेटअप।",

    // General CTAs
    "Explore Systems": "प्रणालियों का अन्वेषण करें",
    "Connect Live": "लाइव कनेक्ट करें",
    "Learn More": "अधिक जानें",
    "Get in Touch": "संपर्क करें",
    "Explore Products": "उत्पादों का अन्वेषण करें",
    "Read Case Studies": "केस स्टडीज पढ़ें",
    "About Us": "हमारे बारे में",
    "Contact Us": "हमसे संपर्क करें"
  },
  te: {
    // Navbar / Common
    "Home": "హోమ్",
    "Solutions": "పరిష్కారాలు",
    "Products": "ఉత్పత్తులు",
    "Case Studies": "కేస్ స్టడీస్",
    "Corporate": "కార్పొరేట్",
    "Monitoring Active": "పర్యవేక్షణ యాక్టివ్",
    "Connected": "కనెక్ట్ చేయబడింది",
    "Connected Coordinates": "కనెక్ట్ చేయబడిన కోఆర్డినేట్స్",
    "Network Status": "నెట్‌వర్క్ స్థితి",
    "UTC Clock": "UTC గడియారం",
    "Uptime SLA": "అప్‌టైమ్ SLA",
    "Contact Engineering Team": "ఇంజనీరింగ్ బృందం",
    "Contact Support": "మద్దతు",
    "About Sentra & FAQ": "సెంట్రా గురించి & FAQ",
    "Structural Solutions Portfolio": "నిర్మాణ పరిష్కారాల పోర్ట్‌ఫోలియో",
    "Sensors & Gateways": "సెన్సార్లు & గేట్‌వేలు",
    "Infrastructure Case Studies": "ఇన్ఫ్రాస్ట్రక్చర్ కేస్ స్టడీస్",
    "A Clove Technologies Platform": "క్లోవ్ టెక్నాలజీస్ ప్లాట్‌ఫారమ్",
    "ACTIVE": "యాక్టివ్",
    "Navigation Menu": "నావిగేషన్ మెనూ",
    "Core Solutions": "కోర్ పరిష్కారాలు",
    "PORTFOLIO": "పోర్ట్‌ఫోలియో",
    "ACTIVE_STUDIES": "యాక్టివ్_స్టడీస్",

    // Home / Hero / Global Data
    "Smart. Secure. Scalable.": "స్మార్ట్. సురక్షితం. స్కేలబుల్.",
    "Connecting the world, one smart solution at a time. Watch how we transform ideas into reality that leave a lasting impact.": "మెరుగైన ప్రపంచాన్ని అనుసంధానించడం. ఆలోచనలను శాశ్వత ప్రభావం చూపే నిజరూపాలుగా మేము ఎలా మారుస్తామో చూడండి.",
    "Interactive Coverage Map": "ఇంటరాక్టివ్ కవరేజ్ మ్యాప్",
    "Our National Project Footprint": "మా జాతీయ ప్రాజెక్ట్ ముద్ర",
    "Explore the nationwide network of bridges, highways, and flyovers monitored by Sentra safety systems across India.": "భారతదేశం అంతటా సెంట్రా సేఫ్టీ సిస్టమ్స్ ద్వారా పర్యవేక్షించబడుతున్న వంతెనలు, రహదారులు మరియు ఫ్లైఓవర్ల నెట్‌ವರ್క్‌ను అన్వేషించండి.",
    "MISSION STATEMENT": "మిషన్ స్టేట్‌మెంట్",
    "SCROLL TO REVEAL FULL TARGET NODE": "పూర్తి నోడ్ చూడటానికి స్క్రోల్ చేయండి",
    "Securing the future of global infrastructure, one telemetry node at a time.": "గ్లోబల్ ఇన్ఫ్రాస్ట్రక్చర్ భవిష్యత్తును సురక్షితం చేయడం.",
    "Engineering Infrastructure which is": "ఇన్ఫ్రాస్ట్రಕ್చర్ ఇంజనీరింగ్",
    "INTELLIGENT": "ఇంటెలిజెంట్",
    "SECURE": "సెక్యూర్",
    "SCALABLE": "స్కేలబుల్",
    "ACCURATE": "అక్యురేట్",
    "RESILIENT": "రెసిలెంట్",

    "Explore Systems": "వ్యవస్థలను అన్వేషించండి",
    "Connect Live": "లైవ్ కనెక్ట్ అవ్వండి",
    "Learn More": "మరింత తెలుసుకోండి",
    "Get in Touch": "సంప్రదించండి",
    "Explore Products": "ఉత్పత్తులను అನ್ವೇಷించండి",
    "Read Case Studies": "కేస్ స్టడీస్ చదవండి",
    "About Us": "మా గురించి",
    "Contact Us": "మమ్మల్ని సంప్రదించండి"
  },
  ta: {
    // Navbar / Common
    "Home": "முகப்பு",
    "Solutions": "தீர்வுகள்",
    "Products": "தயாரிப்புகள்",
    "Case Studies": "வழக்கு ஆய்வுகள்",
    "Corporate": "கார்ப்பரேட்",
    "Monitoring Active": "செயலில் உள்ள கண்காணிப்பு",
    "Connected": "இணைக்கப்பட்டுள்ளது",
    "Connected Coordinates": "இணைக்கப்பட்ட ஒருங்கிணைப்புகள்",
    "Network Status": "பிணைய நிலை",
    "UTC Clock": "UTC கடிகாரம்",
    "Uptime SLA": "இயக்க நேர SLA",
    "Contact Engineering Team": "பொறியியல் குழு",
    "Contact Support": "ஆதரவு",
    "About Sentra & FAQ": "சென்ட்ரா பற்றி",
    "Structural Solutions Portfolio": "கட்டமைப்பு தீர்வுகள் போர்ட்ஃபோலியோ",
    "Sensors & Gateways": "சென்சார்கள் & கேட்வேகள்",
    "Infrastructure Case Studies": "உள்கட்டமைப்பு வழக்கு ஆய்வுகள்",
    "A Clove Technologies Platform": "குளோவ் டெக்னாலஜிஸ் தளம்",
    "ACTIVE": "செயலில்",
    "Navigation Menu": "வழிசெலுத்தல் மெனு",
    "Core Solutions": "முக்கிய தீர்வுகள்",
    "PORTFOLIO": "போர்ட்ஃபோலியோ",
    "ACTIVE_STUDIES": "செயலில்_ஆய்வுகள்",

    "Smart. Secure. Scalable.": "ஸ்மார்ட். பாதுகாப்பான. அளவிடக்கூடிய.",
    "Connecting the world, one smart solution at a time. Watch how we transform ideas into reality that leave a lasting impact.": "உலகை இணைப்போம், ஒரு நேரத்தில் ஒரு சிறந்த தீர்வு. நீடித்த தாக்கத்தை ஏற்படுத்தும் கருத்துக்களை எவ்வாறு உண்மையாக மாற்றுகிறோம் என்பதைப் பாருங்கள்.",
    "Interactive Coverage Map": "ஊடாடும் வரைபடம்",
    "Our National Project Footprint": "எங்கள் தேசிய திட்ட தடம்",
    "Explore the nationwide network of bridges, highways, and flyovers monitored by Sentra safety systems across India.": "இந்தியா முழுவதும் சென்ட்ரா விபத்து தடுப்பு அமைப்புகளால் கண்காணிக்கப்படும் மேம்பாலங்கள் மற்றும் நெடுஞ்சாலைகளின் வரைபடத்தை ஆராயுங்கள்.",
    "MISSION STATEMENT": "நோக்க அறிக்கை",
    "SCROLL TO REVEAL FULL TARGET NODE": "முழு முனையை வெளிப்படுத்த உருட்டவும்",
    "Securing the future of global infrastructure, one telemetry node at a time.": "உள்கட்டமைப்பின் எதிர்காலத்தைப் பாதுகாப்பது.",
    "Engineering Infrastructure which is": "உள்கட்டமைப்பு பொறியியல்",
    "INTELLIGENT": "அறிவார்ந்த",
    "SECURE": "பாதுகாப்பான",
    "SCALABLE": "அளவிடக்கூடிய",
    "ACCURATE": "துல்லியமான",
    "RESILIENT": "மீள்தன்மை",

    "Explore Systems": "முறைகளை ஆராயுங்கள்",
    "Connect Live": "நேரலையில் இணையுங்கள்",
    "Learn More": "மேலும் அறிய",
    "Get in Touch": "தொடர்பு கொள்ள",
    "Explore Products": "தயாரிப்புகளை ஆராயுங்கள்",
    "Read Case Studies": "வழக்கு ஆய்வுகளைப் படிக்க",
    "About Us": "எங்களைப் பற்றி",
    "Contact Us": "எங்களைத் தொடர்பு கொள்ள"
  },
  bn: {
    // Navbar / Common
    "Home": "হোম",
    "Solutions": "সমাধান",
    "Products": "পণ্যসমূহ",
    "Case Studies": "কেস স্টাডিজ",
    "Corporate": "কর্পোরেট",
    "Monitoring Active": "সক্রিয় পর্যবেক্ষণ",
    "Connected": "সংযুক্ত",
    "Connected Coordinates": "সংযুক্ত স্থানাঙ্ক",
    "Network Status": "নেটওয়ার্ক স্থিতি",
    "UTC Clock": "UTC ঘড়ি",
    "Uptime SLA": "আপটাইম SLA",
    "Contact Engineering Team": "ইঞ্জিনিয়ারিং টিম",
    "Contact Support": "সহায়তা",
    "About Sentra & FAQ": "সেন্ট্রা সম্পর্কে ও প্রশ্নোত্তর",
    "Structural Solutions Portfolio": "স্ট্রাকচারাল সমাধান পোর্টফোলিও",
    "Sensors & Gateways": "সেন্সর ও গেটওয়ে",
    "Infrastructure Case Studies": "অবকাঠামো কেস স্টাডিজ",
    "A Clove Technologies Platform": "ক্লোভ টেকনোলজিসের প্ল্যাটফর্ম",
    "ACTIVE": "সক্রিয়",
    "Navigation Menu": "মেনু",
    "Core Solutions": "প্রধান সমাধান",
    "PORTFOLIO": "পোর্টফোলিও",
    "ACTIVE_STUDIES": "সক্রিয়_গবেষণা",

    "Smart. Secure. Scalable.": "স্মার্ট। সুরক্ষিত। স্কেলেবল।",
    "Connecting the world, one smart solution at a time. Watch how we transform ideas into reality that leave a lasting impact.": "বিশ্বকে সংযুক্ত করছি, এক সময়ে একটি স্মার্ট সমাধান। দেখুন কীভাবে আমরা ধারণাকে বাস্তবে রূপান্তর করি যা দীর্ঘস্থায়ী প্রভাব ফেলে।",
    "Interactive Coverage Map": "ইন্টারেক্টিভ কভারেজ মানচিত্র",
    "Our National Project Footprint": "আমাদের জাতীয় প্রকল্পের পদচিহ্ন",
    "Explore the nationwide network of bridges, highways, and flyovers monitored by Sentra safety systems across India.": "সেন্ট্রা সুরক্ষা ব্যবস্থার মাধ্যমে সমগ্র ভারত জুড়ে পর্যবেক্ষণকৃত ব্রিজ, হাইওয়ে এবং ফ্লাইওভারগুলির দেশব্যাপী নেটওয়ার্ক অন্বেষণ করুন।",
    "MISSION STATEMENT": "মিশন স্টেটমেন্ট",
    "SCROLL TO REVEAL FULL TARGET NODE": "সম্পূর্ণ নোড দেখতে স্ক্রোল করুন",
    "Securing the future of global infrastructure, one telemetry node at a time.": "বৈশ্বিক অবকাঠামোর ভবিষ্যৎ সুরক্ষিত করা।",
    "Engineering Infrastructure which is": "ইঞ্জিনিয়ারিং অবকাঠামো যা",
    "INTELLIGENT": "বুদ্ধিমান",
    "SECURE": "সুরক্ষিত",
    "SCALABLE": "স্কেলেবল",
    "ACCURATE": "সঠিক",
    "RESILIENT": "স্থিতিস্থাপক",

    "Explore Systems": "সিস্টেম অন্বেষণ করুন",
    "Connect Live": "লাইভ সংযুক্ত হন",
    "Learn More": "আরও জানুন",
    "Get in Touch": "যোগাযোগ করুন",
    "Explore Products": "পণ্য অন্বেষণ করুন",
    "Read Case Studies": "কেস স্টাডিজ পড়ুন",
    "About Us": "আমাদের সম্পর্কে",
    "Contact Us": "যোগাযোগ করুন"
  },
  kn: {
    // Navbar / Common
    "Home": "ಹೋಮ್",
    "Solutions": "ಪರಿಹಾರಗಳು",
    "Products": "ಉತ್ಪನ್ನಗಳು",
    "Case Studies": "ಕೇಸ್ ಸ್ಟಡೀಸ್",
    "Corporate": "ಕಾರ್ಪೊರೇಟ್",
    "Monitoring Active": "ಸಕ್ರಿಯ ಮೇಲ್ವಿಚಾರಣೆ",
    "Connected": "ಸಂಪರ್ಕಿತವಾಗಿದೆ",
    "Connected Coordinates": "ಸಂಪರ್ಕಿತ ನಿರ್ದೇಶಾಂಕಗಳು",
    "Network Status": "ನೆಟ್‌ವರ್ಕ್ ಸ್ಥಿತಿ",
    "UTC Clock": "UTC ಗಡಿಯಾರ",
    "Uptime SLA": "ಅಪ್‌ಟೈಮ್ SLA",
    "Contact Engineering Team": "ಇಂಜಿನಿಯರಿಂಗ್ ತಂಡ",
    "Contact Support": "ಬೆಂಬಲ",
    "About Sentra & FAQ": "ಸೆಂಟ್ರಾ ಬಗ್ಗೆ ಮತ್ತು FAQ",
    "Structural Solutions Portfolio": "ರಚನಾತ್ಮಕ ಪರಿಹಾರಗಳ ಪೋರ್ಟ್ಫೋಲಿಯೋ",
    "Sensors & Gateways": "ಸಂವೇದಕಗಳು ಮತ್ತು ಗೇಟ್‌ವೇಗಳು",
    "Infrastructure Case Studies": "ಮೂಲಸೌಕರ್ಯ ಕೇಸ್ ಸ್ಟಡೀಸ್",
    "A Clove Technologies Platform": "ಕ್ಲೋವ್ ಟೆಕ್ನಾಲಜೀಸ್ ಪ್ಲಾಟ್‌ಫಾರಂ",
    "ACTIVE": "ಸಕ್ರಿಯ",
    "Navigation Menu": "ನ್ಯಾವಿಗೇಷನ್ ಮೆನು",
    "Core Solutions": "ಕೋರ್ ಪರಿಹಾರಗಳು",
    "PORTFOLIO": "ಪೋರ್ಟ್ಫೋಲಿಯೋ",
    "ACTIVE_STUDIES": "ಸಕ್ರಿಯ_ಅಧ್ಯಯನಗಳು",

    "Smart. Secure. Scalable.": "ಸ್ಮಾರ್ಟ್. ಸುರಕ್ಷಿತ. ಸ್ಕೇಲೆಬಲ್.",
    "Connecting the world, one smart solution at a time. Watch how we transform ideas into reality that leave a lasting impact.": "ಜಗತ್ತನ್ನು ಸಂಪರ್ಕಿಸುತ್ತಿದ್ದೇವೆ, ಒಂದು ಸಮಯದಲ್ಲಿ ಒಂದು ಸ್ಮಾರ್ಟ್ ಪರಿಹಾರದೊಂದಿಗೆ. ಶಾಶ್ವತ ಪರಿಣಾಮ ಬೀರುವ ಆಲೋಚನೆಗಳನ್ನು ನಾವು ಹೇಗೆ ಸಾಕಾರಗೊಳಿಸುತ್ತೇವೆ ಎಂದು ನೋಡಿ.",
    "Interactive Coverage Map": "ಸಂವಾದಾತ್ಮಕ ಕವರೇಜ್ ನಕ್ಷೆ",
    "Our National Project Footprint": "ನಮ್ಮ ರಾಷ್ಟ್ರೀಯ ಪ್ರಾಜೆಕ್ಟ್ ಹೆಜ್ಜೆಗುರುತು",
    "Explore the nationwide network of bridges, highways, and flyovers monitored by Sentra safety systems across India.": "ಭಾರತದಾದ್ಯಂತ ಸೆಂಟ್ರಾ ಸುರಕ್ಷತಾ ವ್ಯವಸ್ಥೆಗಳಿಂದ ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡಲ್ಪಡುವ ಸೇತುವೆಗಳು, ಹೆದ್ದಾರಿಗಳು ಮತ್ತು ಫ್ಲೈಓವರ್‌ಗಳ ರಾಷ್ಟ್ರವ್ಯಾಪಿ ನೆಟ್‌ವರ್ಕ್ ಅನ್ನು ಅನ್ವೇಷಿಸಿ.",
    "MISSION STATEMENT": "ಧ್ಯೇಯ ಹೇಳಿಕೆ",
    "SCROLL TO REVEAL FULL TARGET NODE": "ಪೂರ್ಣ ನೋಡ್ ನೋಡಲು ಸ್ಕ್ರಾಲ್ ಮಾಡಿ",
    "Securing the future of global infrastructure, one telemetry node at a time.": "ಮೂಲಸೌಕರ್ಯದ ಭವಿಷ್ಯವನ್ನು ಸುರಕ್ಷಿತಗೊಳಿಸುವುದು.",
    "Engineering Infrastructure which is": "ಮೂಲಸೌಕರ್ಯ ಇಂಜಿನಿಯರಿಂಗ್",
    "INTELLIGENT": "ಬುದ್ಧಿವಂತ",
    "SECURE": "ಸುರಕ್ಷಿತ",
    "SCALABLE": "ಸ್ಕೇಲೆಬಲ್",
    "ACCURATE": "ನಿಖರ",
    "RESILIENT": "ಸ್ಥಿತಿಸ್ಥಾಪಕ",

    "Explore Systems": "ಸಿಸ್ಟಂಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
    "Connect Live": "ಲೈವ್ ಸಂಪರ್ಕಿಸಿ",
    "Learn More": "ಹೆಚ್ಚು ತಿಳಿಯಿರಿ",
    "Get in Touch": "ಸಂಪರ್ಕಿಸಿ",
    "Explore Products": "ಉತ್ಪನ್ನಗಳು ಅನ್ವೇಷಿಸಿ",
    "Read Case Studies": "ಕೇಸ್ ಸ್ಟಡೀಸ್ ಓದಿ",
    "About Us": "ನಮ್ಮ ಬಗ್ಗೆ",
    "Contact Us": "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ"
  },
  mr: {
    // Navbar / Common
    "Home": "मुख्यपृष्ठ",
    "Solutions": "उपाय",
    "Products": "उत्पादने",
    "Case Studies": "केस स्टडीज",
    "Corporate": "कॉर्पोरेट",
    "Monitoring Active": "सक्रिय मॉनिटरिंग",
    "Connected": "कनेक्ट केलेले",
    "Connected Coordinates": "कनेक्ट केलेले निर्देशक",
    "Network Status": "नेटवर्क स्थिती",
    "UTC Clock": "UTC घड्याळ",
    "Uptime SLA": "अपटाइम SLA",
    "Contact Engineering Team": "अभियांत्रिकी संघ",
    "Contact Support": "मदत व सपोर्ट",
    "About Sentra & FAQ": "सेंट्रा बद्दल आणि FAQ",
    "Structural Solutions Portfolio": "सोल्युशन पोर्टफोलिओ",
    "Sensors & Gateways": "सेन्सर्स आणि गेटवे",
    "Infrastructure Case Studies": "इन्फ्रास्ट्रक्चर केस स्टडीज",
    "A Clove Technologies Platform": "क्लोव्ह टेक्नॉलॉजीजचे एक व्यासपीठ",
    "ACTIVE": "सक्रिय",
    "Navigation Menu": "नेव्हिगेशन मेनू",
    "Core Solutions": "मुख्य उपाय",
    "PORTFOLIO": "पोर्टफोलिओ",
    "ACTIVE_STUDIES": "सक्रिय_अभ्यास",

    "Smart. Secure. Scalable.": "स्मार्ट. सुरक्षित. स्केलेबल.",
    "Connecting the world, one smart solution at a time. Watch how we transform ideas into reality that leave a lasting impact.": "जगाला जोडत आहोत, एका वेळी एक स्मार्ट उपाय. आम्ही संकल्पनांना दीर्घकालीन प्रभाव पाडणाऱ्या वास्तवात कसे बदलतो ते पहा.",
    "Interactive Coverage Map": "परस्पर संवादात्मक कव्हरेज मॅप",
    "Our National Project Footprint": "आमचा राष्ट्रीय प्रकल्प पदचिन्ह",
    "Explore the nationwide network of bridges, highways, and flyovers monitored by Sentra safety systems across India.": "सेंट्रा सुरक्षा यंत्रणेद्वारे संपूर्ण भारतात निरीक्षण केलेल्या पूल, महामार्ग आणि फ्लायओव्हर्सच्या देशव्यापी नेटवर्कचा शोध घ्या.",
    "MISSION STATEMENT": "ध्येय विधान",
    "SCROLL TO REVEAL FULL TARGET NODE": "पूर्ण नोड पाहण्यासाठी स्क्रोल करा",
    "Securing the future of global infrastructure, one telemetry node at a time.": "पायाभूत सुविधांचे भविष्य सुरक्षित करणे.",
    "Engineering Infrastructure which is": "पायाभूत सुविधा ज्या आहेत",
    "INTELLIGENT": "बुद्धिमान",
    "SECURE": "सुरक्षित",
    "SCALABLE": "स्केलेबल",
    "ACCURATE": "अचूक",
    "RESILIENT": "लवचिक",

    "Explore Systems": "सिस्टीम एक्सप्लोर करा",
    "Connect Live": "थेट कनेक्ट व्हा",
    "Learn More": "अधिक जाणून घ्या",
    "Get in Touch": "संपर्क साधा",
    "Explore Products": "उत्पादने एक्सप्लोर करा",
    "Read Case Studies": "केस स्टडीज वाचा",
    "About Us": "आमच्याबद्दल",
    "Contact Us": "आमच्याशी संपर्क साधा"
  },
  es: {
    // Navbar / Common
    "Home": "Inicio",
    "Solutions": "Soluciones",
    "Products": "Productos",
    "Case Studies": "Casos de Estudio",
    "Corporate": "Corporativo",
    "Monitoring Active": "Monitoreo Activo",
    "Connected": "Conectado",
    "Connected Coordinates": "Coordenadas Conectadas",
    "Network Status": "Estado de la Red",
    "UTC Clock": "Reloj UTC",
    "Uptime SLA": "Tiempo de Actividad SLA",
    "Contact Engineering Team": "Contactar al Equipo",
    "Contact Support": "Soporte de Contacto",
    "About Sentra & FAQ": "Acerca de Sentra y Preguntas Frecuentes",
    "Structural Solutions Portfolio": "Portafolio de Soluciones Estructurales",
    "Sensors & Gateways": "Sensores y Puertas de Enlace",
    "Infrastructure Case Studies": "Casos de Estudio de Infraestructura",
    "A Clove Technologies Platform": "Una Plataforma de Clove Technologies",
    "ACTIVE": "ACTIVO",
    "Navigation Menu": "Menú de Navegación",
    "Core Solutions": "Soluciones Principales",
    "PORTFOLIO": "PORTAFOLIO",
    "ACTIVE_STUDIES": "ESTUDIOS_ACTIVOS",

    // Home / Hero / Global Data
    "Smart. Secure. Scalable.": "Inteligente. Seguro. Escalable.",
    "Connecting the world, one smart solution at a time. Watch how we transform ideas into reality that leave a lasting impact.": "Conectando al mundo, una solución inteligente a la vez. Observe cómo transformamos ideas en realidades de impacto duradero.",
    "Interactive Coverage Map": "Mapa de Cobertura Interactivo",
    "Our National Project Footprint": "Nuestra Huella de Proyectos Nacionales",
    "Explore the nationwide network of bridges, highways, and flyovers monitored by Sentra safety systems across India.": "Explore la red nacional de puentes, autopistas y pasos elevados monitoreados por los sistemas de seguridad Sentra en toda la India.",
    "MISSION STATEMENT": "DECLARACIÓN DE LA MISIÓN",
    "SCROLL TO REVEAL FULL TARGET NODE": "DESPLACE PARA REVELAR EL NODO RECEPTOR COMPLETO",
    "Securing the future of global infrastructure, one telemetry node at a time.": "Asegurando el futuro de la infraestructura global, un nodo de telemetría a la vez.",
    "Engineering Infrastructure which is": "Ingeniería de Infraestructura que es",
    "INTELLIGENT": "INTELIGENTE",
    "SECURE": "SEGURO",
    "SCALABLE": "ESCALABLE",
    "ACCURATE": "PRECISA",
    "RESILIENT": "RESILIENTE",
    
    // Solutions Navigation
    "Structural Health Monitoring (SHM)": "Monitoreo de Salud Estructural (SHM)",
    "Advanced Non-Destructive Testing (NDT)": "Pruebas No Destructivas Avanzadas (NDT)",
    "Bridge Inspection & Assessment": "Inspección y Evaluación de Puentes",
    "Asset Monitoring Solutions": "Soluciones de Monitoreo de Activos",
    "Geotechnical & Foundation": "Geotecnia y Cimentación",
    "Fatigue & Life Assessment": "Evaluación de Fatiga y Vida Útil",
    "Digital Engineering & BIM": "Ingeniería Digital y BIM",

    // Products dropdown
    "Wireless Data Acquisition": "Adquisición de Datos Inalámbrica",
    "Analog, Digital & PicoNode Data Loggers": "Registradores de datos analógicos, digitales y PicoNode",
    "Wireless Sensors": "Sensores Inalámbricos",
    "Tilt, Laser & Vibration Meters": "Medidores de inclinación, láser y vibración",
    "Core Communications": "Comunicaciones Centrales",
    "4G Gateways, Repeaters & Broadband Nodes": "Puertas de enlace 4G, repetidores y nodos de banda ancha",
    "Wired Sensors": "Sensores Cableados",
    "Strain Gauges & Accelerometers": "Galgas extensométricas y acelerómetros",

    // Case Studies dropdown
    "BridgePulse Drone System": "Sistema de Drones BridgePulse",
    "Drone-powered photogrammetry and mesh data tracking absolute crack depth, width, and rust overlays.": "Fotogrametría impulsada por drones y seguimiento de datos de malla sobre profundidad absoluta de grietas, ancho y óxido.",
    "Railway IoT Integrations": "Integraciones de IoT Ferroviario",
    "24/7 continuous monitoring, load deflection tracing, and instant alert setups deployed on active rail bridge networks.": "Monitoreo continuo 24/7, trazado de deflexión de carga y sistemas de alerta instantánea en redes activas de puentes ferroviarios.",

    // Footer
    "Copyright & Disclaimers": "Derechos de Autor y Descargos",
    "Secure Socket Handshake": "Apretón de Manos de Socket Seguro",
    "Platform Status": "Estado de la Plataforma",
    "Core Network Operations": "Operaciones de Red Central",
    "Uptime SLA Guarantee": "Garantía de Tiempo de Actividad SLA",
    "Corporate Headquarters": "Sede Corporativa",
    "Direct Inquiries": "Consultas Directas",
    "Authorized Terminal Connection Node": "Nodo de Conexión de Terminal Autorizado",
    "IT SEZ, Hill no.2, Rushikonda, Visakhapatnam, Andhra Pradesh 530045": "IT SEZ, Hill no.2, Rushikonda, Visakhapatnam, Andhra Pradesh 530045, India",
    "All rights reserved.": "Todos los derechos reservados.",
    "A Clove Technologies Platform. All Rights Reserved.": "Una Plataforma de Clove Technologies. Todos los derechos reservados.",

    // General CTAs
    "Explore Systems": "Explorar Sistemas",
    "Connect Live": "Conectarse en Vivo",
    "Learn More": "Saber Más",
    "Get in Touch": "Ponerse en Contacto",
    "Explore Products": "Explorar Productos",
    "Read Case Studies": "Leer Casos de Estudio",
    "About Us": "Sobre Nosotros",
    "Contact Us": "Contáctenos",
    "Submit Application": "Enviar Solicitud",

    // HomeView / workflow data
    "Initial Analysis & Feasibility Check": "Análisis Inicial y Verificación de Viabilidad",
    "We inspect and review the physical structure, analyzing layout, stress loads, weathering, and movement limits to calibrate our monitoring system properly.": "Inspeccionamos y revisamos la estructura física, analizando la disposición, las cargas de tensión, el clima y los límites de movimiento para calibrar nuestro sistema correctamente.",
    "Durable Sensor Installation": "Instalación de Sensores Duraderos",
    "We place high-precision vibration sensors, inclinometers, and load gauges directly on key supportive spans, joints, and pillars.": "Colocamos sensores de vibración de alta precisión, inclinómetros y medidores de carga directamente en vanos de apoyo clave, juntas y pilares.",
    "Secure Real-Time Wire Transmissions": "Transmisiones Inalámbricas Seguras en Tiempo Real",
    "Our sensors transmit accurate safety measurements continuously back to the gateway using encrypted wireless networks.": "Nuestros sensores transmiten mediciones de seguridad precisas continuamente de regreso a la puerta de enlace utilizando redes inalámbricas encriptadas.",
    "Simplified Safety Insights Dashboard": "Tablero de Control de Seguridad Simplificado",
    "Our central dashboard converts raw data into simple warning charts to predict maintenance issues and avoid damage.": "Nuestro panel central convierte datos sin procesar en gráficos simples de advertencia para predecir problemas de mantenimiento y evitar daños.",
    "Smart Infrastructure Engineering": "Ingeniería de Infraestructura Inteligente",
    "At Sentra, we design intelligent structural monitoring systems that help bridge project managers, cities, and engineering firms protect public traffic and prolong asset lifespans.": "En Sentra, diseñamos sistemas inteligentes de monitoreo estructural que ayudan a los gerentes de proyectos de puentes, ciudades y firmas de ingeniería a proteger el tráfico público y prolongar la vida útil de los activos.",

    // HomeView / metrics
    "Active Project Deployments across India": "Implementaciones de Proyectos Activos en India",
    "Telemetry Carrier Uptime SLA Guaranteed": "Tiempo de Actividad Garantizado del SLA de Telemetría",
    "High-Vibration Girders Real-time Tracking": "Seguimiento en Tiempo Real de Vigas de Alta Vibración",

    // CinematicSolutionsGrid
    "ACTIVE DIVISION REGISTRY": "REGISTRO DE DIVISIÓN ACTIVO",
    "Explore the specialized structural telemetry and non-destructive material diagnostic methodologies built to safeguard modern civil architecture.": "Explore las metodologías especializadas de telemetría estructural y diagnóstico de materiales no destructivos diseñadas para salvaguardar la arquitectura civil moderna.",
    "REAL-TIME MECHANICAL TELEMETRY": "TELEMETRÍA MECÁNICA EN TIEMPO REAL",
    "INTERNAL INTRUSIVE RADAR SCANNING": "ESCANEO DE RADAR INTERNO INTRUSIVO",
    "MULTISPECTRAL VISUAL CAPTURE": "CAPTURA VISUAL MULTIESPECTRAL",
    "FLEET & CORRIDOR INTEGRITY HUBS": "CUBOS DE INTEGRIDAD DE FLOTA Y CORREDOR",
    "SOIL STRUCTURE INTERACTIONS": "INTERACCIONES DE LA ESTRUCTURA DEL SUELO",
    "MATRIC RESIDUAL LIFE ESTIMATIONS": "ESTIMACIONES MATRICIALES DE VIDA RESIDUAL",
    "IMMERSIVE DATA TWINNING": "GEMELADO DE DATOS INMERSIVOS",
    "Durable sensors measuring real-time stress load, vehicle deflection, high-frequency vibration, and thermal shifts on spans automatically.": "Sensores duraderos que miden automáticamente la carga de tensión en tiempo real, la deflexión de vehículos, la vibración de alta frecuencia y los cambios térmicos en luces.",
    "Locating internal crack depths, reinforcement rebar mapping, concrete material voids, and metal fatigue without damaging materials.": "Localización de profundidades internas de grietas, mapeo de barras de refuerzo, vacíos de concreto y fatiga de metales sin dañar materiales.",
    "Remote drone inspection of high-elevation steel joints paired with autonomous sonar scanning of deep underwater supportive towers.": "Inspección remota con drones de juntas de acero en elevación junto con escaneo de sonar autónomo de torres de soporte sumergidas.",
    "Consolidating scattered regional transport bridges, highways, and tunnels into a unified command dashboard with immediate overload warnings.": "Consolidación de puentes de transporte local, autopistas y túneles en un tablero de comando unificado con alertas inmediatas de sobrecarga.",
    "At Sentra, we help infrastructure owners, contractors, and operators monitor the health of structures through purpose-built IoT systems. From deploying GNSS meters and tilt sensors to running edge AI for instant anomaly detection and feeding digital twin dashboards, we deliver an end-to-end service tailored to your asset type and risk profile. Whether you need short-term construction monitoring or permanent asset surveillance, our solutions scale from single-structure deployments to city-wide sensor networks.": "En Sentra, ayudamos a los propietarios, contratistas y operadores de infraestructura a monitorear la salud de las estructuras a través de sistemas IoT diseñados para tal fin. Desde la implementación de medidores GNSS y sensores de inclinación hasta la ejecución de IA perimetral para la detección instantánea de anomalías y la alimentación de tableros de gemelos digitales, brindamos un servicio integral adaptado a su tipo de activo y perfil de riesgo. Ya sea que necesite un monitoreo de construcción a corto plazo o una vigilancia permanente de los activos, nuestras soluciones se escalan desde implementaciones en una sola estructura hasta redes de sensores en toda la ciudad.",
    "Piezometer water volume trackers, borehole shear instruments, and deep pressure monitoring at base support piles.": "Localizadores de volumen de agua por piezómetro, instrumentos de corte en pozos y monitoreo de presión profunda en pilotes de soporte base.",
    "Advanced strain-cycle math and fatigue calculators predicting active steel and concrete lifespans before structural failures can trigger.": "Cálculo avanzado de ciclos de tensión y fatiga para predecir la vida útil del acero y concreto activos antes de fallas estructurales.",
    "Linking physical sensor nodes directly with digital 3D model twins for intuitive engineering visual status updates.": "Vinculación directa de nodos sensores físicos con gemelos de modelos 3D digitales para actualizaciones visuales intuitivas.",
    "EXPLORE SYSTEM NODE": "EXPLORAR EL NODO DEL SISTEMA",

    // CinematicScrollStack
    "AXIS XD OPERATIONAL PIPELINE": "PIPELINE OPERATIVA AXIS XD",
    "System Core Architecture": "Arquitectura Central del Sistema",
    "Follow the journey of bridge physical data, tracked automatically, analyzed dynamically, and visualized via immersive spatial rendering.": "Siga el viaje de los datos físicos del puente, rastreados automáticamente, analizados dinámicamente y visualizados a través de renderizado espacial inmersivo.",
    "AXIS XD OPERATIONAL BLOCK": "BLOQUE OPERATIVO AXIS XD",
    "LIVE NODE ONTIME": "NODO EN VIVO EN TIEMPO REAL",
    "STREAM TELEMETRY GATEWAY": "PUERTA DE ENLACE DE TELEMETRÍA DE TRANSMISIÓN",
    "SYSTEM ONLINE": "SISTEMA EN LÍNEA",
    "KEEP SCROLLING FOR MORE ARCHITECTURAL BLOCKS": "SIGA DESPLAZÁNDOSE PARA VER MÁS BLOQUES ARQUITECTÓNICOS",
    "Edge Hardware Integration": "Integración de Hardware de Borde",
    "AXIS XD BASE STATION": "ESTACIÓN BASE AXIS XD",
    "Deploying military-grade dynamic structural hardware strain nodes with multi-decade battery lifetimes, multi-channel high-frequency Analog-to-Digital Converters (ADCs), and extreme climate-shielded enclosures designed to capture micro-stresses on steel structures continuously.": "Implementación de nodos de tensión de hardware estructural dinámico de grado militar con vidas útiles de batería de varias décadas, convertidores de analógico a digital (ADC) de alta frecuencia y múltiples canales, y gabinetes protegidos para climas extremos diseñados para capturar micro tensiones en estructuras de acero continuamente.",
    "DEPLOYMENT STATUS": "ESTADO DE LA IMPLEMENTACIÓN",
    "COMPLETED (SLA 100%)": "COMPLETADO (SLA 100%)",
    "Spatial Telemetry Capture": "Captura de Telemetría Espacial",
    "COGNITIVE FREQUENCY LOGS": "REGISTROS COGNITIVOS DE FRECUENCIA",
    "Unicast high-frequency streaming of bridge deflection parameters, concrete mass internal pressure fluctuations, and wind velocity impacts into a secure global telemetry platform. Fully protected against transmission dropouts using local non-volatile cache arrays.": "Transmisión de alta frecuencia unicast de parámetros de deflexión del puente, fluctuaciones de presión interna de la masa del concreto e impactos de velocidad del viento en una plataforma de telemetría global segura. Totalmente protegida contra interrupciones de transmisión mediante arreglos de caché local no volátiles.",
    "TELEMETRY CARRIER": "PORTADOR DE TELEMETRÍA",
    "8,250 NODES ACTIVE": "8,250 NODOS ACTIVOS",
    "Real-Time Digital Twin Rendering": "Renderizado del Gemelo Digital en Tiempo Real",
    "IMMERSIVE SPATIAL 3D DESK": "ESCRITORIO ESPACIAL 3D INMERSIVO",
    "Dynamically mapping high-frequency real-time scalar sensor values right onto highly detailed interactive 3D structures (BIM Models). Utilizing custom shader layers to render intuitive color stresses on specific beams dynamically.": "Mapeo dinámico de valores de sensores escalares de alta frecuencia en tiempo real directamente en estructuras 3D interactivas muy detalladas (modelos BIM). Utilización de capas de sombreado personalizadas para renderizar tensiones de color intuitivas en vigas específicas de manera dinámica.",
    "VIRTUAL TWIN MODEL": "MODELO DE GEMELO VIRTUAL",
    "HIGH FEED RATIO (1:1)": "ALTA RELACIÓN FEED (1:1)",
    "Predictive AI Diagnostics": "Diagnóstico Predictivo de IA",
    "Custom deep neural network pipelines processing multi-year seismic trends, historical load stresses, and micro-fissure expansion rates. Delivering highly accurate predictive alerts to forecast structural maintenance cycles up to 180 days before failures materialize.": "Pipelines personalizados de redes neuronales profundas que procesan tendencias sísmicas de varios años, tensiones de carga históricas y tasas de expansión de microfisuras. Entrega de alertas predictivas altamente precisas para pronosticar ciclos de mantenimiento estructural hasta 180 días antes de que se materialicen las fallas.",
    "FORECAST INTEGRAL": "CÁLCULO DEL PRONÓSTICO",
    "CONFIDENCE RATE 99.4%": "TASA DE CONFIANZA 99.4%",

    // CinematicPhotoStack & new Section in Corporate
    "RECENT DEPLOYMENTS & EVENTS": "EVENTOS Y DESPLIEGUES RECIENTES",
    "On-Field Record Deck": "Baraja de Registro de Campo",
    "Sentra is actively present at critical forums, engineering institutions, and on-field diagnostics across India. Grab, swipe, or drag cards in the interactive photo stack here to cycle through and verify our secure field-testing operations.": "Sentra está presente de forma activa en foros críticos, instituciones de ingeniería y diagnósticos en el campo en toda la India. Agarre, deslice o arrastre tarjetas en la baraja de fotos interactiva aquí para recorrer y verificar nuestras operaciones seguras de prueba de campo.",
    "DRAG OR SWIPE CARDS TO CYCLE DECK": "ARRASTRE O DESLICE TARJETAS PARA ROTAR LA BARAJA",
    "GEO Business 2026 - Executive Registration & Floor Showcase": "GEO Business 2026 - Registro Ejecutivo y Exhibición de Piso",
    "APDTS Summit 2026 - Digital Twin & Scan-to-BIM Implementations": "Cumbre APDTS 2026 - Implementaciones de Gemelo Digital y Scan-to-BIM",
    "JNTUK Kakinada - FEA/FLA Technical Presentation & Slide Management": "JNTUK Kakinada - Presentación Técnica FEA/FLA y Gestión de Diapositivas",
    "Internal Training - Scan-to-CAD Workflow Sessions": "Capacitación Interna - Sesiones de Flujo de Trabajo de Scan-to-CAD",
    "CONFERENCE": "CONFERENCIA",
    "SUMMIT": "CUMBRE",
    "ACADEMIC": "ACADÉMICO",
    "TRAINING": "CAPACITACIÓN",
    "SENTRA ARCHIVE NODE": "NODO DE ARCHIVO SENTRA",
    "SENTRA_HQ_FIELD_DOC": "DOC_CAMPO_SEDE_SENTRA",
    "VERIFIED SYSTEM RECORD": "REGISTRO DE SISTEMA VERIFICADO",

    // PartnershipsView Localizations
    "CLIENTS & ALLIANCES": "CLIENTES Y ALIANZAS",
    "Strong Partnerships,": "Alianzas Sólidas,",
    "Proven Success": "Éxito Demostrado",
    "Empowering businesses with IoT-driven telemetry insights and innovative hardware-software solutions. Together, let’s shape a smarter and more resilient future.": "Empoderando a las empresas con información de telemetría impulsada por IoT y soluciones innovadoras de hardware y software. ¡Juntos, demos forma a un futuro más inteligente y resistente!",
    "REIMAGINE WHAT’S POSSIBLE": "REIMAGINA LO QUE EL IMPOSIBLE",
    "See How We Build a Family": "Vea Cómo Construimos una Familia",
    "At Sentra, collaboration is the bedrock of engineering safety. Our partnerships are not mere contracts—they are shared missions to secure global tunnels, railways, deep foundations, and highways.": "En Sentra, la colaboración es la base de la seguridad de la ingeniería. Nuestras alianzas no son meros contratos; son misiones compartidas para asegurar túneles, ferrocarriles, cimientos profundos y autopistas a nivel global.",
    "Edge-Linked Integrations": "Integraciones Vinculadas Perimetrales",
    "Native compatibility with major industry digital twins, spatial simulation engines, and raw database clusters.": "Compatibilidad nativa con los principales gemelos digitales de la industria, motores de simulación espacial y clústeres de bases de datos sin procesar.",
    "Telemetry SLA Guarantees": "Garantías de SLA de Telemetría",
    "Enterprise connectivity agreements with fully encrypted Sub-GHz links, cellular secondary handshakes, and instant fallbacks.": "Acuerdos de conectividad empresarial con enlaces Sub-GHz completamente encriptados, sincronizaciones secundarias celulares y respaldos instantáneos.",
    "TAP CARD MODULES TO CYCLICALLY SWAP CORES": "TOQUE LOS MÓDULOS DE TARJETAS PARA INTERCAMBIAR NÚCLEOS",
    "GLOBAL INTEGRATIONS": "INTEGRACIONES GLOBALES",
    "OUR CONNECTED ECOSYSTEM TECHNOLOGY STACK": "NUESTRA PILA TECNOLÓGICA DE ECOSISTEMA CONECTADO",
    "Global Partnerships": "Alianzas Globales",
    "RETURN TO HUB": "VOLVER AL CENTRO",

    // AboutUsView Localizations
    "WHO WE ARE": "QUIÉNES SOMOS",
    "WHO WE ARE &": "QUIÉNES SOMOS Y",
    "WHAT DRIVES US": "QUÉ NOS IMPULSA",
    "At Sentra, we engineer intelligent monitoring solutions that empower infrastructure owners, engineers, and decision-makers to build safer, smarter, and more resilient assets. From bridges and tunnels to railways and high-rise structures, we turn complex data into clear insights that drive timely action and long-term reliability.": "En Sentra, diseñamos soluciones de monitoreo inteligente que empoderan a los propietarios de infraestructura, ingenieros y tomadores de decisiones para construir activos más seguros, inteligentes y resistentes. Desde puentes y túneles hasta ferrocarriles y estructuras de gran altura, convertimos datos complejos en conocimientos claros que impulsan la acción oportuna y la confiabilidad a largo plazo.",
    "INTERACTIVE FLOWING SYSTEMS HUB": "CENTRO DE SISTEMAS DE FLUJO INTERACTIVOS",
    "DISCOVER THE THINKING BEHIND OUR WORK": "DESCUBRA EL PENSAMIENTO DETRÁS DE NUESTRO TRABAJO",
    "Hover dynamically across our core operational layers to reveal interactive data nodes and preview live parameters in real-time.": "Desplácese dinámicamente por nuestras capas operativas principales para revelar nodos de datos interactivos y previsualizar parámetros en tiempo real.",
    "Who We Are & What Drives Us": "Quiénes Somos y Qué Nos Impulsa",
    "At Sentra, we aim to redefine how infrastructure health is understood and maintained. Every project we deliver reflects our commitment to accuracy, dependability, and impact. Driven by innovation and precision, our systems interpret, predict, and protect.": "En Sentra, nuestro objetivo es redefinir cómo se entiende y mantiene la salud de la infraestructura. Cada proyecto que entregamos refleja nuestro compromiso con la precisión, la confiabilidad y el impacto. Impulsados por la innovación y la precisión, nuestros sistemas interpretan, predicen y protegen.",
    "The Principles That Define Us": "Los Principios Que Nos Definen",
    "In today’s rapidly evolving infrastructure landscape, precision and reliability are non-negotiable. At Sentra, our values guide every solution we build — from sensor design to system deployment. We stand for accuracy, transparency, and long-term trust, ensuring every project contributes to safer, smarter, and more sustainable infrastructure.": "En el panorama de infraestructura actual de rápida evolución, la precisión y la confiabilidad no son negociables. En Sentra, nuestros valores guían cada solución que construimos, desde el diseño del sensor hasta el despliegue del sistema. Defendemos la precisión, la transparencia y la confianza a largo plazo, garantizando que cada proyecto contribuya a una infraestructura más segura, inteligente y sostenible.",
    "The Future of Smart Infrastructure": "El Futuro de la Infraestructura Inteligente",
    "Driving Global Telemetry Standards": "Impulsando Estándares Globales de Telemetría",
    "Our leadership team brings together expertise in structural engineering, IoT technology, and real-time analytics to design systems that go beyond measurement.": "Nuestro equipo de liderazgo reúne experiencia en ingeniería estructural, tecnología IoT y análisis en tiempo real para diseñar sistemas que van más allá de la medición.",
    "Years of Experience on Digital Engineering": "Años de Experiencia en Ingeniería Digital",
    "Partnered with Clove Technologies to protect high-impact global structures.": "Asociado con Clove Technologies para proteger estructuras globales de alto impacto.",
    "Satisfied Global Clients": "Clientes Globales Satisfechos",
    "Future Proof System Cores": "Núcleos de Sistema a Prueba del Futuro",
    "Scalability Optimization Rating": "Calificación de Optimización de Escalabilidad",
    "JOIN THE NETWORK": "ÚNETE A LA RED",
    "PARTNER WITH US TO BUILD SMARTER INFRASTRUCTURE": "ASÓCIATE CON NOSOTROS PARA CONSTRUIR INFRAESTRUCTURA MÁS INTELIGENTE",
    "Join our technology and engineering alliance to deploy high-vibration sensor telemetry and analytical maps globally.": "Únase a nuestra alianza de tecnología e ingeniería para implementar telemetría de sensores de alta vibración y mapas analíticos a nivel mundial.",
    "BECOME A PARTNER": "CONVIÉRTETE EN SOCIO"
  }
};

// Initialize i18next synchronously so it is instantly available across the full viewport
const initialLanguage = (localStorage.getItem('sentra-lang') as Language) || 'en';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: TRANSLATIONS.en },
      es: { translation: TRANSLATIONS.es },
      hi: { translation: TRANSLATIONS.hi },
      te: { translation: TRANSLATIONS.te },
      ta: { translation: TRANSLATIONS.ta },
      bn: { translation: TRANSLATIONS.bn },
      kn: { translation: TRANSLATIONS.kn },
      mr: { translation: TRANSLATIONS.mr },
    },
    lng: initialLanguage,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // React already escapes values
    },
  });

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('sentra-lang') as Language;
    const validLanguages: Language[] = ['en', 'es', 'hi', 'te', 'ta', 'bn', 'kn', 'mr'];
    if (saved && validLanguages.includes(saved)) return saved;
    return 'en';
  });

  const { i18n: i18nInstance } = useReactI18next();

  useEffect(() => {
    i18nInstance.changeLanguage(language);
  }, [language, i18nInstance]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('sentra-lang', lang);
  };

  const t = (key: string): string => {
    return i18nInstance.t(key);
  };

  return (
    <I18nextProvider i18n={i18n}>
      <LanguageContext.Provider value={{ language, setLanguage, t }}>
        {children}
      </LanguageContext.Provider>
    </I18nextProvider>
  );
}

export function useTranslation() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return context;
}

