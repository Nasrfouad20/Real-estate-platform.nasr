document.addEventListener('DOMContentLoaded', () => {
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    const propertyType = document.getElementById('propertyType');
    const searchMessage = document.getElementById('searchMessage');

    // وظيفة معالجة البحث
    searchBtn.addEventListener('click', () => {
        const query = searchInput.value.trim();
        const type = propertyType.value;

        // إخفاء الرسالة أولاً
        searchMessage.classList.add('hidden');
        searchMessage.style.color = '#ffeb3b';

        if (query === '' && type === 'all') {
            searchMessage.textContent = 'الرجاء إدخال كلمة بحث أو اختيار نوع العقار.';
            searchMessage.classList.remove('hidden');
            return;
        }

        // إظهار رسالة نجاح بسيطة
        let typeText = type === 'all' ? 'جميع أنواع العقارات' : (type === 'apartment' ? 'الشقق' : (type === 'villa' ? 'الفلل' : 'الأراضي'));
        
        if (query !== '') {
            searchMessage.textContent = `جاري البحث عن "${query}" ضمن ${typeText}...`;
        } else {
            searchMessage.textContent = `جاري البحث عن ${typeText} في كل المواقع...`;
        }
        
        searchMessage.style.color = '#fff'; // تغيير اللون ليتناسب مع خلفية الهيرو
        searchMessage.classList.remove('hidden');

        // في المشروع الحقيقي، هنا يتم استدعاء API (Fetch Request)
        console.log(`بحث: ${query}, النوع: ${type}`);
    });
});
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('propertyForm');

    form.addEventListener('submit', function(event) {
        event.preventDefault(); // منع الإرسال الافتراضي للصفحة

        const title = document.getElementById('title').value;
        const price = document.getElementById('price').value;
        const images = document.getElementById('images').files.length;
        
        // تحقق مبدئي بسيط
        if (title.length < 10) {
            alert("الرجاء إدخال عنوان إعلان واضح ومفصل (لا يقل عن 10 أحرف).");
            return;
        }

        if (price <= 0) {
            alert("الرجاء إدخال سعر صحيح ومناسب.");
            return;
        }

        if (images === 0) {
            alert("يجب تحميل صورة واحدة على الأقل للعقار.");
            return;
        }

        // في مرحلة التطوير المتقدمة (React/Node.js)
        // سيتم هنا جمع البيانات وإرسالها إلى API:
        
        // 1. جمع البيانات من النموذج (FormData)
        // 2. إرسال طلب (Fetch / Axios) إلى نقطة النهاية (e.g., POST /api/properties)
        // 3. معالجة الرد (نجاح أو فشل)
        
        // إظهار رسالة نجاح للمستخدم الآن
        alert("تم استلام إعلانك بنجاح! سيتم مراجعته ونشره قريباً.");

        // إعادة ضبط النموذج بعد النجاح
        // form.reset(); 
    });
});
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');

    form.addEventListener('submit', function(event) {
        event.preventDefault(); // منع الإرسال الافتراضي

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // تحقق مبدئي من عدم ترك الحقول الرئيسية فارغة
        if (name === '' || email === '' || message === '') {
            alert("الرجاء ملء جميع الحقول المطلوبة.");
            return;
        }

        // تحقق بسيط من تنسيق البريد الإلكتروني (يمكن جعله أكثر تفصيلاً لاحقاً)
        if (!email.includes('@') || !email.includes('.')) {
            alert("الرجاء إدخال بريد إلكتروني صالح.");
            return;
        }

        // في المشروع الحقيقي (Backend Node.js/Express)
        // يتم جمع البيانات هنا وإرسالها عبر API إلى الخادم، 
        // ثم يقوم الخادم بمعالجة الرسالة (مثل إرسالها إلى بريد إلكتروني إداري).

        console.log(`تم إرسال رسالة من: ${name} (${email})`);
        
        // إظهار رسالة نجاح للمستخدم
        alert("شكراً لك! تم استلام رسالتك وسنقوم بالرد عليك في أقرب وقت.");

        // إعادة ضبط النموذج بعد النجاح
        form.reset(); 
    });
});
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');

    loginForm.addEventListener('submit', function(event) {
        event.preventDefault(); // منع الإرسال الافتراضي

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        
        // 1. تحقق مبدئي من الحقول
        if (email === '' || password === '') {
            alert("الرجاء إدخال البريد الإلكتروني وكلمة المرور.");
            return;
        }
        
        // 2. هنا تبدأ عملية الاتصال بالسيرفر (Backend)
        console.log(`محاولة تسجيل دخول للمستخدم: ${email}`);

        // **في مشروعك الفعلي (باستخدام Node.js):**
        // - يتم إرسال بيانات المستخدم (Email/Password) عبر طلب POST إلى API
        // - يقوم السيرفر بالتحقق من البيانات في قاعدة البيانات
        // - في حالة النجاح، يقوم السيرفر بإرسال رمز (Token) مثل JWT
        // - يتم تخزين الرمز (Token) في المتصفح (Local Storage أو Cookies)
        // - يتم توجيه المستخدم إلى لوحة التحكم (Dashboard)
        
        // محاكاة لعملية نجاح بسيطة
        alert("تمت محاولة تسجيل الدخول. (التطوير المستقبلي يتطلب الربط بـ API)");
        
        // يمكنك هنا توجيه المستخدم بعد نجاح تسجيل الدخول (في التطبيق الكامل):
        // window.location.href = '/dashboard.html';
    });
});
document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('registerForm');

    registerForm.addEventListener('submit', function(event) {
        event.preventDefault(); // منع الإرسال الافتراضي

        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const email = document.getElementById('email').value.trim();
        const fullName = document.getElementById('fullName').value.trim();

        // 1. التحقق من تطابق كلمات المرور
        if (password !== confirmPassword) {
            alert("خطأ: كلمة المرور وتأكيد كلمة المرور غير متطابقين.");
            return;
        }

        // 2. التحقق من قوة كلمة المرور (تحقق بسيط)
        if (password.length < 8) {
            alert("خطأ: يجب أن تكون كلمة المرور 8 أحرف على الأقل.");
            return;
        }
        
        // 3. التحقق من البريد والاسم
        if (fullName === '' || email === '') {
             alert("الرجاء ملء حقول الاسم والبريد الإلكتروني.");
             return;
        }

        // **في مشروعك الفعلي (Node.js/Express):**
        // - يتم تشفير كلمة المرور (Bcrypt) قبل إرسالها إلى قاعدة البيانات.
        // - يتم إرسال البيانات عبر طلب POST إلى نقطة النهاية /api/register.
        
        console.log(`محاولة تسجيل حساب جديد: ${email}`);

        // محاكاة لعملية نجاح التسجيل
        alert("تم إنشاء حسابك بنجاح! سيتم توجيهك الآن لتسجيل الدخول.");
        
        // في التطبيق الكامل: التوجيه إلى صفحة تسجيل الدخول أو لوحة التحكم
        // window.location.href = 'login.html';
    });
});
document.addEventListener('DOMContentLoaded', () => {
    const recoveryForm = document.getElementById('recoveryForm');

    recoveryForm.addEventListener('submit', function(event) {
        event.preventDefault(); // منع الإرسال الافتراضي

        const email = document.getElementById('email').value.trim();
        
        // 1. التحقق من الحقل
        if (email === '') {
            alert("الرجاء إدخال البريد الإلكتروني الخاص بك.");
            return;
        }
        
        // 2. هنا يتم إرسال الطلب إلى الخادم عبر API
        console.log(`محاولة استعادة كلمة المرور للبريد: ${email}`);

        // **في مشروعك الفعلي (باستخدام Node.js):**
        // - يتم التحقق من وجود البريد الإلكتروني في قاعدة البيانات.
        // - يتم إنشاء رمز مميز (Token) وتخزينه في قاعدة البيانات (مع تاريخ انتهاء).
        // - يتم استخدام خدمة لإرسال بريد إلكتروني يحتوي على رابط "إعادة تعيين" يضم هذا الرمز.
        
        // محاكاة لعملية نجاح الإرسال
        alert(`إذا كان البريد الإلكتروني ${email} مسجلاً لدينا، فستتلقى رسالة تحتوي على رابط استعادة كلمة المرور خلال دقائق. يرجى التحقق من صندوق الوارد والبريد غير الهام (Junk/Spam).`);
        
        // مسح الحقل بعد الإرسال
        recoveryForm.reset();
    });
});
// نقطة نهاية API التي تجلب البيانات الجديدة (ستقوم ببنائها في Node.js)
const API_ENDPOINT = '/api/properties/latest'; 
const REFRESH_INTERVAL = 30000; // 30 ثانية = 30000 مللي ثانية

/**
 * دالة لجلب وتحديث العقارات من الخادم
 */
function fetchAndUpdateProperties() {
    console.log("جاري التحقق من وجود عقارات جديدة...");
    
    // في المشروع الفعلي، هنا يتم استخدام fetch() أو Axios
    fetch(API_ENDPOINT)
        .then(response => response.json())
        .then(data => {
            // تحقق ما إذا كانت هناك بيانات جديدة مختلفة عن المعروضة حالياً
            if (data && data.properties.length > 0) {
                // دالة لتحديث واجهة المستخدم (تحتاج لإنشائها)
                updateUIWithNewProperties(data.properties); 
                console.log(`تم العثور على ${data.properties.length} عقاراً جديداً وتحديث الصفحة.`);
            } else {
                console.log("لا توجد تحديثات جديدة حالياً.");
            }
        })
        .catch(error => console.error('خطأ في جلب البيانات:', error));
}

// تشغيل دالة التحديث التلقائي كل فترة زمنية محددة
document.addEventListener('DOMContentLoaded', () => {
    // تشغيل الدالة لأول مرة عند تحميل الصفحة
    fetchAndUpdateProperties(); 
    
    // ثم تشغيلها تلقائياً كل 30 ثانية
    setInterval(fetchAndUpdateProperties, REFRESH_INTERVAL);
});

// ملاحظة: دالة تحديث الواجهة updateUIWithNewProperties(properties) 
// هي التي ستأخذ البيانات وتعيد رسم بطاقات العقارات في الـ DOM.
