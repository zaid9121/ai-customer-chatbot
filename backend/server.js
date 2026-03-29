const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ 
    message: '🤖 Bilingual AI Chatbot Backend ✅',
    status: 'Arabic + English Smart Responses!',
    chat: 'POST /api/chat { "message": "hello or مرحبا" }'
  });
});

// Bilingual Smart AI Responses
app.post('/api/chat', (req, res) => {
  const { message } = req.body;
  const msg = message.toLowerCase().trim();
  
  // English + Arabic Responses
  const responses = {
    // Greetings / التحيات
    'hello': 'Hello! How can I assist you today? 😊 / مرحباً! كيف يمكنني مساعدتك اليوم؟',
    'مرحبا': 'Hello! How can I assist you today? 😊 / أهلاً وسهلاً! ماذا تريد معرفته؟',
    'hi': 'Hi! How can I help? / هاي! شو بدك؟',
    
    // Hours / ساعات العمل
    'hours': 'We\'re open 9AM-6PM, 7 days a week 📅 / نحن مفتوحون 9 صباحاً - 6 مساءً يومياً',
    'ساعات': 'We\'re open 9AM-6PM, 7 days a week 📅 / نحن مفتوحون 9 صباحاً - 6 مساءً يومياً',
    
    // Shipping / شحن
    'shipping': 'Free shipping over $100. Track in your account 📦 / شحن مجاني فوق 100$. التتبع في حسابك',
    'شحن': 'Free shipping over $100. Track in your account 📦 / شحن مجاني فوق 100$. التتبع في حسابك',
    'track': 'Enter order number in your account 📱 / أدخل رقم الطلب في حسابك',
    'تتبع': 'Enter order number in your account 📱 / أدخل رقم الطلب في حسابك',
    
    // Returns / إرجاع
    'return': 'Free returns within 30 days with receipt 💳 / إرجاع مجاني خلال 30 يوم مع الفاتورة',
    'إرجاع': 'Free returns within 30 days with receipt 💳 / إرجاع مجاني خلال 30 يوم مع الفاتورة',
    
    // Price / أسعار
    'price': 'All prices include tax + daily offers 🛒 / الأسعار شاملة الضريبة + عروض يومية',
    'سعر': 'All prices include tax + daily offers 🛒 / الأسعار شاملة الضريبة + عروض يومية',
    
    // Weather / طقس
    'weather': 'Sorry, use AccuWeather app 📡 / آسف، استخدم تطبيق AccuWeather',
    'طقس': 'Sorry, use AccuWeather app 📡 / آسف، استخدم تطبيق AccuWeather',
    
    // Orders / طلبات
    'order': 'Check order status in your account #12345 ✅ / تحقق من حالة الطلب في حسابك',
    'طلب': 'Check order status in your account #12345 ✅ / تحقق من حالة الطلب في حسابك',
    
    // Account / حساب
    'account': 'Login: yoursite.com/login 👤 / تسجيل الدخول: yoursite.com/login',
    'حساب': 'Login: yoursite.com/login 👤 / تسجيل الدخول: yoursite.com/login',
    
    // Help / مساعدة
    'help': 'How can I assist you today? 🆘 / كيف أساعدك اليوم؟',
    'مساعدة': 'How can I assist you today? 🆘 / كيف أساعدك اليوم؟',
    
    // Thanks / شكراً
    'thanks': 'You\'re welcome! Happy to help 😊 / العفو! سعيد بمساعدتك',
    'شكرا': 'You\'re welcome! Happy to help 😊 / العفو! سعيد بمساعدتك',
    
    // Default
    'default': 'Thank you for contacting us! How can I help? 📞 / شكراً لتواصلك! ما الذي تريد معرفته؟'
  };

  let response = responses.default;
  for (let key in responses) {
    if (msg.includes(key)) {
      response = responses[key];
      break;
    }
  }

  console.log('👤', message);
  console.log('🤖', response);
  res.json({ response });
});

app.listen(5000, () => {
  console.log('\n🚀 Bilingual Server: http://localhost:5000');
  console.log('📱 Frontend: http://localhost:3000');
  console.log('✅ Test: "hello" or "مرحبا" or "shipping" or "شحن"');
  console.log('================================\n');
});