import type { AppLanguage } from '@/types/civic';

export interface TranslationStrings {
  appName: string;
  tagline: string;
  positioningNotice: string;
  tabs: {
    home: string;
    services: string;
    assistant: string;
    issues: string;
    activity: string;
    profile: string;
  };
  common: {
    searchPlaceholder: string;
    officialSource: string;
    generalGuidance: string;
    lastVerified: string;
    continueReading: string;
    back: string;
    save: string;
    cancel: string;
    delete: string;
    retry: string;
    openPortal: string;
    readAloud: string;
    pause: string;
    stop: string;
    offlineReady: string;
    notOfficialSubmission: string;
  };
  home: {
    greeting: string;
    continueTitle: string;
    quickServices: string;
    askAi: string;
    docReadiness: string;
    schemeDiscovery: string;
    reportIssue: string;
    nearbyOffices: string;
    recentGuides: string;
    savedChecklists: string;
    announcements: string;
    development: string;
    awarenessTip: string;
  };
  onboarding: {
    skipGuest: string;
    next: string;
    getStarted: string;
    step1Title: string;
    step1Body: string;
    step2Title: string;
    step2Body: string;
    step3Title: string;
    step3Body: string;
  };
}

export const TRANSLATIONS: Record<AppLanguage, TranslationStrings> = {
  en: {
    appName: 'Gramvia',
    tagline: 'Your Village. Your Rights. Your Digital Guide.',
    positioningNotice:
      'Gramvia is a citizen guidance and assistance platform, not a replacement for official government portals.',
    tabs: {
      home: 'Home',
      services: 'Services',
      assistant: 'AI Guide',
      issues: 'Issues',
      activity: 'Activity',
      profile: 'Profile',
    },
    common: {
      searchPlaceholder: 'Search services, guides, schemes, documents...',
      officialSource: 'Official Source',
      generalGuidance: 'General Guidance',
      lastVerified: 'Last verified',
      continueReading: 'Continue',
      back: 'Back',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      retry: 'Try Again',
      openPortal: 'Open Official Portal',
      readAloud: 'Read Aloud',
      pause: 'Pause',
      stop: 'Stop',
      offlineReady: 'Available Offline',
      notOfficialSubmission: 'Prepared in Gramvia — not officially submitted to government.',
    },
    home: {
      greeting: 'Welcome back',
      continueTitle: 'Continue Where You Left Off',
      quickServices: 'Frequently Used Services',
      askAi: 'Ask Gramvia AI',
      docReadiness: 'Document Readiness',
      schemeDiscovery: 'Discover Schemes',
      reportIssue: 'Report Village Issue',
      nearbyOffices: 'Nearby Offices',
      recentGuides: 'Recent Guides',
      savedChecklists: 'Saved Checklists',
      announcements: 'Verified Notices & Updates',
      development: 'Village Development Highlights',
      awarenessTip: 'Citizen Awareness Tip',
    },
    onboarding: {
      skipGuest: 'Continue as Guest',
      next: 'Next',
      getStarted: 'Start Using Gramvia',
      step1Title: 'Local Government Made Simple',
      step1Body:
        'Understand Panchayat procedures, required documents, government schemes, and Gram Sabha rights in plain language — even offline.',
      step2Title: 'Comfort & Accessibility First',
      step2Body:
        'Choose your preferred language, text size, and display theme. Essential civic guides are always accessible without registration.',
      step3Title: 'Select Your Location',
      step3Body:
        'Pick your state, district, and local body to personalize office guidance and notices. You can continue as a guest anytime.',
    },
  },
  ta: {
    appName: 'கிராம்வியா (Gramvia)',
    tagline: 'உங்கள் கிராமம். உங்கள் உரிமைகள். உங்கள் டிஜிட்டல் வழிகாட்டி.',
    positioningNotice:
      'கிராம்வியா என்பது குடிமக்களுக்கான வழிகாட்டுதல் செயலி மட்டுமே; இது அரசு இணையதளங்களுக்கு மாற்று அல்ல.',
    tabs: {
      home: 'முகப்பு',
      services: 'சேவைகள்',
      assistant: 'AI உதவி',
      issues: 'புகார்கள்',
      activity: 'செயல்பாடு',
      profile: 'சுயவிவரம்',
    },
    common: {
      searchPlaceholder: 'சேவைகள், வழிகாட்டிகள், திட்டங்கள், ஆவணங்களைத் தேடுங்கள்...',
      officialSource: 'அதிகாரப்பூர்வ ஆதாரம்',
      generalGuidance: 'பொது வழிகாட்டல்',
      lastVerified: 'கடைசியாகச் சரிபார்க்கப்பட்டது',
      continueReading: 'தொடரவும்',
      back: 'பின்செல்',
      save: 'சேமி',
      cancel: 'ரத்து செய்',
      delete: 'நீக்கு',
      retry: 'மீண்டும் முயலவும்',
      openPortal: 'அதிகாரப்பூர்வ இணையதளம்',
      readAloud: 'வாசித்துக் காட்டு',
      pause: 'இடைநிறுத்து',
      stop: 'நிறுத்து',
      offlineReady: 'ஆஃப்லைனில் கிடைக்கும்',
      notOfficialSubmission:
        'கிராம்வியாவில் தயாரிக்கப்பட்டது — அரசிடம் அதிகாரப்பூர்வமாக சமர்ப்பிக்கப்படவில்லை.',
    },
    home: {
      greeting: 'வணக்கம்',
      continueTitle: 'நீங்கள் விட்ட இடத்திலிருந்து தொடரவும்',
      quickServices: 'அடிக்கடி பயன்படுத்தும் சேவைகள்',
      askAi: 'கிராம்வியா AI-யிடம் கேளுங்கள்',
      docReadiness: 'ஆவணத் தயார்நிலை',
      schemeDiscovery: 'திட்டங்களைக் கண்டறியுங்கள்',
      reportIssue: 'கிராமப் பிரச்சனை தெரிவிக்க',
      nearbyOffices: 'அருகிலுள்ள அலுவலகங்கள்',
      recentGuides: 'சமீபத்திய வழிகாட்டிகள்',
      savedChecklists: 'சேமித்த பட்டியல்கள்',
      announcements: 'சரிபார்க்கப்பட்ட அறிவிப்புகள்',
      development: 'கிராம வளர்ச்சித் தகவல்கள்',
      awarenessTip: 'குடிமக்கள் விழிப்புணர்வு குறிப்பு',
    },
    onboarding: {
      skipGuest: 'விருந்தினராகத் தொடரவும்',
      next: 'அடுத்து',
      getStarted: 'கிராம்வியாவைத் தொடங்கவும்',
      step1Title: 'உள்ளாட்சிச் சேவைகள் எளிதாக',
      step1Body:
        'ஊராட்சி நடைமுறைகள், தேவையான ஆவணங்கள், அரசுத் திட்டங்கள் மற்றும் கிராம சபை உரிமைகளை எளிய தமிழில் புரிந்து கொள்ளுங்கள்.',
      step2Title: 'வசதியான பார்வை & மொழி',
      step2Body:
        'உங்கள் மொழி, எழுத்து அளவு மற்றும் தீமைத் தேர்ந்தெடுக்கவும். முக்கிய வழிகாட்டிகளுக்குப் பதிவு அவசியம் இல்லை.',
      step3Title: 'உங்கள் இடத்தைத் தேர்ந்தெடுக்கவும்',
      step3Body:
        'மாநிலம், மாவட்டம் மற்றும் உள்ளாட்சி அமைப்பைத் தேர்ந்தெடுத்து வழிகாட்டலைத் தனிப்பயனாக்குங்கள்.',
    },
  },
  hi: {
    appName: 'ग्रामविया (Gramvia)',
    tagline: 'आपका गाँव। आपके अधिकार। आपका डिजिटल मार्गदर्शक।',
    positioningNotice:
      'ग्रामविया एक नागरिक मार्गदर्शन और सहायता मंच है, यह आधिकारिक सरकारी पोर्टलों का विकल्प नहीं है।',
    tabs: {
      home: 'होम',
      services: 'सेवाएँ',
      assistant: 'AI गाइड',
      issues: 'समस्याएँ',
      activity: 'गतिविधि',
      profile: 'प्रोफ़ाइल',
    },
    common: {
      searchPlaceholder: 'सेवाएँ, गाइड, योजनाएँ, दस्तावेज़ खोजें...',
      officialSource: 'आधिकारिक स्रोत',
      generalGuidance: 'सामान्य मार्गदर्शन',
      lastVerified: 'अंतिम सत्यापन',
      continueReading: 'जारी रखें',
      back: 'वापस',
      save: 'सहेजें',
      cancel: 'रद्द करें',
      delete: 'हटाएँ',
      retry: 'पुनः प्रयास करें',
      openPortal: 'आधिकारिक पोर्टल खोलें',
      readAloud: 'पढ़कर सुनाएँ',
      pause: 'रोकें',
      stop: 'बंद करें',
      offlineReady: 'ऑफ़लाइन उपलब्ध',
      notOfficialSubmission:
        'ग्रामविया में तैयार — यह सरकारी कार्यालय में आधिकारिक रूप से जमा नहीं हुआ है।',
    },
    home: {
      greeting: 'नमस्ते',
      continueTitle: 'जहाँ आपने छोड़ा था वहीं से जारी रखें',
      quickServices: 'प्रमुख सरकारी सेवाएँ',
      askAi: 'ग्रामविया AI से पूछें',
      docReadiness: 'दस्तावेज़ तैयारी',
      schemeDiscovery: 'योजनाएँ खोजें',
      reportIssue: 'गाँव की समस्या दर्ज करें',
      nearbyOffices: 'निकटतम कार्यालय',
      recentGuides: 'हाल की गाइड',
      savedChecklists: 'सहेजी गई सूचियाँ',
      announcements: 'सत्यापित सूचनाएँ',
      development: 'ग्राम विकास झलकियाँ',
      awarenessTip: 'नागरिक जागरूकता सुझाव',
    },
    onboarding: {
      skipGuest: 'अतिथि के रूप में जारी रखें',
      next: 'आगे',
      getStarted: 'ग्रामविया शुरू करें',
      step1Title: 'स्थानीय शासन अब सरल',
      step1Body:
        'पंचायत प्रक्रियाएँ, आवश्यक दस्तावेज़, सरकारी योजनाएँ और ग्राम सभा अधिकार आसान भाषा में समझें — ऑफ़लाइन भी।',
      step2Title: 'सुविधा और सुगमता पहले',
      step2Body:
        'अपनी भाषा, अक्षर का आकार और थीम चुनें। आवश्यक जानकारी बिना पंजीकरण के उपलब्ध है।',
      step3Title: 'अपना स्थान चुनें',
      step3Body: 'मार्गदर्शन को बेहतर बनाने के लिए राज्य, ज़िला और स्थानीय निकाय चुनें।',
    },
  },
};

export const LANGUAGE_OPTIONS: readonly { code: AppLanguage; label: string; native: string }[] = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
] as const;

