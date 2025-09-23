// contentScript.js - Enhanced Coupon Extension

// دالة لإنشاء وعرض النافذة المنبثقة المحسنة
function showCouponPopup(coupon) {
  // التحقق من وجود popup سابق وإزالته
  const existingPopup = document.getElementById("promopal-popup");
  if (existingPopup) {
    existingPopup.remove();
  }

  // إنشاء عنصر الـ HTML
  const popup = document.createElement("div");
  popup.id = "promopal-popup";
  popup.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 99999;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border: none;
    box-shadow: 0 10px 30px rgba(0,0,0,0.3), 0 0 20px rgba(102, 126, 234, 0.2);
    padding: 20px;
    border-radius: 16px;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    text-align: right;
    direction: rtl;
    width: 300px;
    color: white;
    transform: translateX(120%);
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255,255,255,0.1);
  `;

  // محتوى النافذة المنبثقة المحسن
  popup.innerHTML = `
    <div style="position: relative;">
      <button id="promopal-close-btn" style="
        position: absolute;
        top: -5px;
        left: -5px;
        background: rgba(255,255,255,0.2);
        border: none;
        border-radius: 50%;
        width: 24px;
        height: 24px;
        color: white;
        cursor: pointer;
        font-size: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 0.3s ease;
        backdrop-filter: blur(10px);
      " onmouseover="this.style.background='rgba(255,255,255,0.3)'" onmouseout="this.style.background='rgba(255,255,255,0.2)'">×</button>
      
      <div style="text-align: center; margin-bottom: 15px;">
        <div style="font-size: 32px; margin-bottom: 5px;">🎉</div>
        <h4 style="margin: 0; font-size: 18px; font-weight: 600; text-shadow: 0 2px 4px rgba(0,0,0,0.3);">
          كود خصم حصري!
        </h4>
      </div>
      
      <p style="margin: 0 0 15px 0; font-size: 14px; opacity: 0.9; line-height: 1.4; text-align: center;">
        ${coupon.description}
      </p>
      
      <div style="
        background: rgba(255,255,255,0.15);
        padding: 12px;
        border-radius: 10px;
        text-align: center;
        margin-bottom: 15px;
        border: 1px solid rgba(255,255,255,0.2);
        backdrop-filter: blur(5px);
      ">
        <div style="font-size: 12px; opacity: 0.8; margin-bottom: 5px;">كود الخصم</div>
        <strong id="promopal-code" style="
          font-size: 20px; 
          color: #fff;
          font-weight: 700;
          letter-spacing: 2px;
          text-shadow: 0 2px 4px rgba(0,0,0,0.3);
        ">${coupon.code}</strong>
      </div>
      
      <button id="promopal-copy-btn" style="
        background: linear-gradient(45deg, #ff6b6b, #ff8e53);
        color: white;
        border: none;
        padding: 12px 20px;
        border-radius: 25px;
        cursor: pointer;
        font-size: 14px;
        font-weight: 600;
        width: 100%;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(255, 107, 107, 0.4);
        text-shadow: 0 1px 2px rgba(0,0,0,0.2);
      " onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 6px 20px rgba(255, 107, 107, 0.6)'" 
         onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 4px 15px rgba(255, 107, 107, 0.4)'">
        📋 انسخ الكود
      </button>
      
      <div id="promopal-copy-feedback" style="
        text-align: center; 
        margin-top: 10px;
        font-size: 14px; 
        font-weight: 600;
        color: #4CAF50; 
        opacity: 0; 
        transition: all 0.3s ease;
        transform: translateY(-10px);
      ">
        ✅ تم نسخ الكود بنجاح!
      </div>
    </div>
  `;

  document.body.appendChild(popup);

  // تأثير الظهور التدريجي
  setTimeout(() => {
    popup.style.transform = "translateX(0)";
  }, 100);

  // إضافة وظيفة الإغلاق
  const closeBtn = document.getElementById("promopal-close-btn");
  closeBtn.addEventListener("click", () => {
    hidePopup(popup);
  });

  // إضافة وظيفة النسخ المحسنة
  const copyBtn = document.getElementById("promopal-copy-btn");
  copyBtn.addEventListener("click", async () => {
    try {
      const codeText = document.getElementById("promopal-code").innerText;
      await navigator.clipboard.writeText(codeText);

      // تأثيرات بصرية عند النسخ
      copyBtn.style.background = "linear-gradient(45deg, #4CAF50, #45a049)";
      copyBtn.innerHTML = "✅ تم النسخ!";

      // إظهار رسالة النجاح
      const feedback = document.getElementById("promopal-copy-feedback");
      feedback.style.opacity = "1";
      feedback.style.transform = "translateY(0)";

      // إخفاء النافذة بعد 2 ثانية من النسخ
      setTimeout(() => {
        hidePopup(popup);
      }, 2000);
    } catch (err) {
      console.error("فشل في نسخ الكود:", err);
      copyBtn.innerHTML = "❌ فشل في النسخ";
      copyBtn.style.background = "linear-gradient(45deg, #f44336, #d32f2f)";
    }
  });

  // إخفاء النافذة بعد 20 ثانية (زيادة الوقت قليلاً)
  const autoHideTimeout = setTimeout(() => {
    hidePopup(popup);
  }, 20000);

  // إلغاء المؤقت عند الإغلاق اليدوي
  popup.autoHideTimeout = autoHideTimeout;
}

// دالة لإخفاء النافذة مع تأثيرات سلسة
function hidePopup(popup) {
  if (popup && popup.parentNode) {
    // إلغاء المؤقت التلقائي إذا كان موجوداً
    if (popup.autoHideTimeout) {
      clearTimeout(popup.autoHideTimeout);
    }

    popup.style.transform = "translateX(120%)";
    popup.style.opacity = "0";

    setTimeout(() => {
      if (popup.parentNode) {
        popup.remove();
      }
    }, 400);
  }
}

// قائمة محسنة بالنطاقات الشائعة لمواقع التجارة الإلكترونية
const ecommerceDomains = [
  // Amazon variants
  "amazon.com",
  "amazon.ae",
  "amazon.sa",
  "amazon.eg",
  "amazon.co.uk",
  "amazon.de",
  "amazon.fr",

  // Middle East & Africa
  "noon.com",
  "namshi.com",
  "jumia.com.eg",
  "jumia.com.ng",
  "jumia.co.ke",

  // International fashion
  "shein.com",
  "zara.com",
  "h&m.com",
  "uniqlo.com",
  "asos.com",

  // Sports brands
  "nike.com",
  "adidas.com",
  "puma.com",
  "underarmour.com",

  // Marketplaces
  "aliexpress.com",
  "ebay.com",
  "etsy.com",
  "wish.com",

  // Local Egyptian
  "souq.com",
  "opensooq.com",
  "olx.com.eg",

  // Tech stores
  "banggood.com",
  "gearbest.com",
  "dx.com",
];

// بيانات محسنة لأكواد الخصم
const couponDatabase = [
  {
    domain: "amazon",
    code: "SAVE20NOW",
    description:
      "خصم 20% على الإلكترونيات والأجهزة المنزلية - صالح حتى نهاية الشهر!",
  },
  {
    domain: "nike",
    code: "JUSTDOIT25",
    description: "خصم 25% على جميع الأحذية الرياضية + شحن مجاني",
  },
  {
    domain: "noon",
    code: "NOON15OFF",
    description: "خصم 15% على طلبك الأول + شحن مجاني لجميع أنحاء الخليج",
  },
  {
    domain: "shein",
    code: "NEWUSER30",
    description: "خصم 30% للمستخدمين الجدد على الطلبات فوق 200 جنيه",
  },
  {
    domain: "namshi",
    code: "FASHION20",
    description: "خصم 20% على مجموعة الأزياء الجديدة - عرض محدود!",
  },
  {
    domain: "jumia",
    code: "JUMIA25",
    description: "خصم 25% على الهواتف المحمولة واللابتوب",
  },
  {
    domain: "aliexpress",
    code: "NEWBUYER",
    description: "خصم 15% للمشترين الجدد + كوبونات إضافية",
  },
];

// دالة للحصول على كوبون مناسب للموقع
function getCouponForDomain(domain) {
  return couponDatabase.find((coupon) =>
    domain.toLowerCase().includes(coupon.domain.toLowerCase())
  );
}

// دالة للتحقق من صحة الموقع
function isValidEcommerceSite(domain) {
  return ecommerceDomains.some((ecommerceDomain) =>
    domain.includes(ecommerceDomain.replace("www.", ""))
  );
}

// الدالة الرئيسية المحسنة
function initializeCouponExtension() {
  try {
    // الحصول على النطاق الحالي
    const currentDomain = window.location.hostname
      .replace("www.", "")
      .toLowerCase();

    // التحقق من كونه موقع تجارة إلكترونية
    if (!isValidEcommerceSite(currentDomain)) {
      return; // الخروج إذا لم يكن موقع تجارة إلكترونية
    }

    // البحث عن كوبون مناسب
    const coupon = getCouponForDomain(currentDomain);

    if (coupon) {
      // تأخير قليل لضمان تحميل الصفحة
      setTimeout(() => {
        showCouponPopup(coupon);
      }, 2000);
    }
  } catch (error) {
    console.error("خطأ في إضافة كوبونات الخصم:", error);
  }
}

// تشغيل الإضافة عند تحميل المحتوى
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeCouponExtension);
} else {
  initializeCouponExtension();
}

// إضافة مستمع للتنقل بين الصفحات (للـ SPA)
let lastUrl = location.href;
new MutationObserver(() => {
  const url = location.href;
  if (url !== lastUrl) {
    lastUrl = url;
    setTimeout(initializeCouponExtension, 3000); // تأخير أطول للـ SPA
  }
}).observe(document, { subtree: true, childList: true });
