// background.js

// هذا هو مصدر البيانات الوهمي
// في النسخة النهائية، ستقوم بجلب هذه البيانات من API شبكة تسويق بالعمولة.
const couponData = [
  { domain: "amazon.com", code: "PROMOAMZ", description: "خصم 10% على الإلكترونيات." },
  { domain: "nike.com", code: "JUSTDOIT", description: "خصم 20% على الأحذية الرياضية." },
  { domain: "zara.com", code: "ZARASAVE", description: "شحن مجاني عند الطلب الأول." }
];

// تخزين البيانات محلياً عند بدء تشغيل الإضافة
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ coupons: couponData }, () => {
    console.log("PromoPal: تم تحميل أكواد الخصم بنجاح.");
  });
});