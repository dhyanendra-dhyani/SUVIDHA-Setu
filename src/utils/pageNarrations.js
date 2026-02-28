/* ─── Full page narrations for Blind Mode (all 17+ routes) ─── */
const narrations = {
    '/attract': {
        hi: 'सुविधा सेतु कियोस्क में आपका स्वागत है। स्क्रीन को छूएं या कुछ भी बोलें।',
        en: 'Welcome to SUVIDHA Setu Kiosk. Touch the screen or say anything to begin.',
    },
    '/language': {
        hi: 'भाषा चयन पृष्ठ। कृपया अपनी भाषा चुनें। विकल्प 1: अंग्रेज़ी। विकल्प 2: हिन्दी। विकल्प 3: मराठी। 1 से 3 के बीच कोई नंबर बोलें।',
        en: 'Language selection page. Please choose your language. Option 1: English. Option 2: Hindi. Option 3: Marathi. Say a number between 1 and 3.',
    },
    '/interaction-mode': {
        hi: 'बातचीत का तरीका चुनें। विकल्प 1: आवाज़ से चलाएं। विकल्प 2: टच स्क्रीन से चलाएं। 1 या 2 बोलें।',
        en: 'Choose interaction mode. Option 1: Voice mode. Option 2: Touch mode. Say 1 or 2.',
    },
    '/home': {
        hi: 'मुख्य मेन्यू। 6 सेवाएं उपलब्ध हैं। विकल्प 1: बिजली सेवाएं। विकल्प 2: पानी और स्वच्छता। विकल्प 3: गैस वितरण। विकल्प 4: नगर निगम सेवाएं। विकल्प 5: नया कनेक्शन। विकल्प 6: शिकायत दर्ज करें। 1 से 6 के बीच कोई नंबर बोलें।',
        en: 'Main menu. 6 services available. Option 1: Electricity Services. Option 2: Water and Sanitation. Option 3: Gas Distribution. Option 4: Municipal Services. Option 5: New Connections. Option 6: Complaints and Grievances. Say a number between 1 and 6.',
    },
    '/auth': {
        hi: 'लॉगिन पृष्ठ। विकल्प 1: आधार कार्ड से लॉगिन। विकल्प 2: मोबाइल OTP से लॉगिन। विकल्प 3: उपभोक्ता आई.डी. से लॉगिन। विकल्प 4: बिना लॉगिन बिल भरें। 1 से 4 नंबर बोलें।',
        en: 'Login page. Option 1: Login with Aadhaar card. Option 2: Login with Mobile OTP. Option 3: Login with Consumer ID. Option 4: Pay bill without login. Say a number from 1 to 4.',
    },
    '/auth/aadhaar': {
        hi: 'आधार प्रमाणीकरण। कृपया अपना 12 अंकों का आधार नंबर बोलें। मैं एक-एक अंक दोहराऊंगा।',
        en: 'Aadhaar authentication. Please say your 12 digit Aadhaar number. I will repeat each digit.',
    },
    '/auth/mobile': {
        hi: 'मोबाइल OTP लॉगिन। कृपया अपना 10 अंकों का मोबाइल नंबर बोलें।',
        en: 'Mobile OTP login. Please say your 10 digit mobile number.',
    },
    '/auth/consumer': {
        hi: 'उपभोक्ता आई.डी. लॉगिन। कृपया अपनी उपभोक्ता आई.डी. बोलें।',
        en: 'Consumer ID login. Please say your Consumer ID.',
    },
    '/dashboard': {
        hi: 'आपका डैशबोर्ड। विकल्प 1: बिल देखें। विकल्प 2: कनेक्शन। विकल्प 3: दस्तावेज़। विकल्प 4: शिकायतें। विकल्प 5: योजनाएं। नंबर बोलें या विकल्प का नाम बोलें।',
        en: 'Your dashboard. Option 1: View Bills. Option 2: Connections. Option 3: Documents. Option 4: Complaints. Option 5: Schemes. Say a number or option name.',
    },
    '/bill-pay-guest': {
        hi: 'बिल भुगतान पृष्ठ। लॉगिन ज़रूरी नहीं। कृपया अपना बिल नंबर या उपभोक्ता नंबर बोलें। मैं बिल विवरण खोजूंगा।',
        en: 'Bill payment page. No login required. Please say your bill number or consumer number. I will fetch your bill details.',
    },
    '/payment': {
        hi: 'भुगतान पृष्ठ। 3 भुगतान विकल्प हैं। विकल्प 1: UPI भुगतान QR कोड स्कैन करके। विकल्प 2: डेबिट या क्रेडिट कार्ड से। विकल्प 3: नकद भुगतान कैश स्लॉट में। 1, 2 या 3 बोलें।',
        en: 'Payment page. 3 payment options available. Option 1: UPI payment by scanning QR code. Option 2: Debit or credit card. Option 3: Cash payment at cash slot. Say 1, 2, or 3.',
    },
    '/payment/success': {
        hi: 'भुगतान सफल! आपकी रसीद तैयार है। विकल्प 1: रसीद डाउनलोड करें। विकल्प 2: होम पर जाएं। विकल्प 3: सत्र समाप्त करें।',
        en: 'Payment successful! Your receipt is ready. Option 1: Download receipt. Option 2: Go to home. Option 3: End session.',
    },
    '/new-connection': {
        hi: 'नया कनेक्शन आवेदन। मैं आपको चरण-दर-चरण मार्गदर्शन करूंगा। पहले, कृपया अपना पूरा नाम बोलें।',
        en: 'New connection application. I will guide you step by step. First, please say your full name.',
    },
    '/grievance': {
        hi: 'शिकायत दर्ज करें। 9 श्रेणियां उपलब्ध हैं। विकल्प 1: बिजली। विकल्प 2: पानी। विकल्प 3: सीवर। विकल्प 4: सड़क। विकल्प 5: कचरा। विकल्प 6: स्ट्रीट लाइट। विकल्प 7: संपत्ति कर। विकल्प 8: प्रदूषण। विकल्प 9: अन्य। नंबर बोलें।',
        en: 'File a complaint. 9 categories available. Option 1: Electricity. Option 2: Water. Option 3: Sewerage. Option 4: Road. Option 5: Garbage. Option 6: Street Light. Option 7: Property Tax. Option 8: Pollution. Option 9: Other. Say a number.',
    },
    '/status': {
        hi: 'स्थिति ट्रैकर। कृपया अपनी शिकायत आई.डी. या आवेदन संख्या बोलें। मैं स्थिति खोजूंगा।',
        en: 'Status tracker. Please say your complaint ID or application number. I will find the status.',
    },
    '/schemes': {
        hi: 'सरकारी योजनाएं। विकल्प 1: PM-KISAN। विकल्प 2: आयुष्मान भारत। विकल्प 3: उज्ज्वला योजना। विकल्प 4: जल जीवन मिशन। योजना का नंबर बोलें या नाम बोलें।',
        en: 'Government schemes. Option 1: PM-KISAN. Option 2: Ayushman Bharat. Option 3: Ujjwala Yojana. Option 4: Jal Jeevan Mission. Say a scheme number or name.',
    },
    '/queue': {
        hi: 'कतार टोकन प्रणाली। विकल्प 1: सामान्य सेवा। विकल्प 2: वरिष्ठ नागरिक। विकल्प 3: दिव्यांग। विकल्प 4: महिला वरीयता। नंबर बोलें।',
        en: 'Queue token system. Option 1: General service. Option 2: Senior citizen. Option 3: Divyang. Option 4: Women priority. Say a number.',
    },
};

export function getNarration(path, lang = 'hi') {
    const n = narrations[path];
    if (!n) return null;
    return n[lang] || n.hi || n.en;
}

export default narrations;
