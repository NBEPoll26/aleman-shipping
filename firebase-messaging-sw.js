// عامل الخدمة بتاع إشعارات المتصفح (Firebase Cloud Messaging).
// القيم دي بتتحط وقت البناء من env.json بـ tool/push_web.py. وهي معرّفات عامة، مش أسرار.
// من غيرها الملف مايعملش حاجة وإشعارات الويب مش بتشتغل (باقي الموقع عادي).
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');

const config = {
  apiKey: 'AIzaSyAAS7BpGZ0KEiLZgfeaBywvEyzgQuln8qU',
  projectId: 'ozexpress98',
  messagingSenderId: '1093344206730',
  appId: '1:1093344206730:web:2441ed81eeffd203eb3273',
};

if (!config.apiKey.startsWith('__')) {
  firebase.initializeApp(config);
  // الإشعارات اللي فيها نص بيعرضها المتصفح لوحده، والدوسة عليها بتفتح الرابط اللي السيرفر حدده
  firebase.messaging();
}
