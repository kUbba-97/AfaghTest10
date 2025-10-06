/*=============== SHOW/HIDE MENU ===============*/
const navMenu  = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose  = document.getElementById('nav-close');

const openMenu = () => {
  if (!navMenu) return;
  navMenu.classList.add('show-menu');
  if (navToggle) navToggle.setAttribute('aria-expanded', 'true');
  navMenu.setAttribute('aria-hidden', 'false');
  // منع تمرير الخلفية (اختياري)
  document.documentElement.style.overflow = 'hidden';
};

const closeMenu = () => {
  if (!navMenu) return;
  navMenu.classList.remove('show-menu');
  if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
  navMenu.setAttribute('aria-hidden', 'true');
  document.documentElement.style.overflow = '';
};

if (navToggle) {
  navToggle.addEventListener('click', openMenu);
}
if (navClose) {
  navClose.addEventListener('click', closeMenu);
}

// إغلاق القائمة عند تغيير الشاشة إلى ديسكتوب
const mql = window.matchMedia('(min-width: 1150px)');
const handleResize = e => { if (e.matches) closeMenu(); };
mql.addEventListener ? mql.addEventListener('change', handleResize)
                     : mql.addListener(handleResize);

// اغلق عند النقر على رابط داخل القائمة (موبايل)
document.addEventListener('click', (e) => {
  const link = e.target.closest('.nav__link');
  if (link && window.innerWidth < 1150) closeMenu();
});





 const tilt = document.getElementById('tilt');
    const img  = document.getElementById('prod');

    function enableTilt(){
      if (window.matchMedia('(max-width: 768px)').matches) { // موبایل
        tilt.onmousemove = null;
        tilt.onmouseleave = null;
        tilt.style.transform = 'none';
        img.style.transform = ''; // يبقى float عبر CSS
        return;
      }
      let rect;
      const setRect = () => rect = tilt.getBoundingClientRect();
      setRect(); addEventListener('resize', setRect);

      tilt.onmousemove = (e) => {
        const x = (e.clientX - rect.left) / rect.width;  // 0..1
        const y = (e.clientY - rect.top) / rect.height;  // 0..1
        const rX = (0.5 - y) * 12;  // up/down
        const rY = (x - 0.5) * 16;  // left/right
        tilt.style.transform = `perspective(1000px) rotateX(${rX}deg) rotateY(${rY}deg)`;
        img.style.transform = `translateY(-6px) rotate(${(x-.5)*4}deg)`;
      };
      tilt.onmouseleave = () => {
        tilt.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        img.style.transform = '';
      };
    }
    enableTilt();
    addEventListener('resize', enableTilt);

    const swiper = new Swiper('.swiper', {
  // الاتجاه
  direction: 'horizontal',
  loop: true,

  // التشغيل التلقائي
  autoplay: {
    delay: 3000, // الوقت بالميلي ثانية (3000 = 3 ثواني)
    disableOnInteraction: false, // يضل يشتغل حتى لو المستخدم تحكم بالـ swiper
  },

  // Pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // Scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },
});



  // Copy to clipboard with micro feedback
  (function(){
    const btn = document.querySelector('.copy');
    if(!btn) return;
    btn.addEventListener('click', async (e)=>{
      const el = e.currentTarget;
      const text = el.getAttribute('data-copy') || '';
      try{
        await navigator.clipboard.writeText(text);
        const old = el.innerHTML;
        el.classList.add('copied');
        el.innerHTML = '✔ تم النسخ';
        setTimeout(()=>{ el.classList.remove('copied'); el.innerHTML = old; }, 1500);
      }catch(err){ console.warn('Copy failed', err); }
    });
  })();

  
    const btn = document.querySelector('.copy66');
  btn?.addEventListener('click', async (e)=>{
    const el = e.currentTarget;
    const text = el.getAttribute('data-copy') || '';
    try{
      await navigator.clipboard.writeText(text);
      const old = el.innerHTML;
      el.classList.add('copied66');
      el.innerHTML = '✔ تم النسخ';
      setTimeout(()=>{ el.classList.remove('copied66'); el.innerHTML = old; }, 1500);
    }catch(err){ console.warn('Copy failed', err); }
  });


  


  document.querySelectorAll(".buy-1").forEach(btn => {
    btn.addEventListener("click", () => {
      Swal.fire({
        title: 'يرجى تسجيل الدخول',
        text: 'سجل دخولك حتى تتمكن من إضافة المنتجات إلى طلبك بسهولة',
        icon: 'warning',    // علامة تعجب
        iconColor: '#0f82f7',  // اللون السماوي
        confirmButtonText: 'تسجيل الدخول',
        cancelButtonText: 'إلغاء',
        showCancelButton: true,
        confirmButtonColor: '#0f1674',
        cancelButtonColor: '#6b7280',
        background: '#f5f7ff',
        color: '#0f172a',
        showClass: {
          popup: 'animate__animated animate__fadeInDown animate__faster'
        },
        hideClass: {
          popup: 'animate__animated animate__fadeOutUp animate__faster'
        }
      }).then((result) => {
        if (result.isConfirmed) {
          window.location.href = "login.html"; // تحويل للصفحة
        }
      });
    });
  });


  document.querySelectorAll("a.shoppingBtn12").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault(); // يمنع فتح الرابط مباشرة
      Swal.fire({
        title: 'تنبيه !',
        text: 'يرجى تسجيل الدخول أولاً للمتابعة',
        icon: 'warning',
        iconColor: '#0f82f7', // لون سماوي
        confirmButtonText: 'موافق',
        confirmButtonColor: 'rgb(15,22,116)', // أزرق غامق
        background: '#f5f7ff',
        color: '#0f172a',
        showCloseButton: true,
        showClass: {
          popup: 'animate__animated animate__fadeInDown animate__faster'
        },
        hideClass: {
          popup: 'animate__animated animate__fadeOutUp animate__faster'
        }
      });
    });
  });


    // فعّل النافذة لأي زر/رابط عنده هذا الكلاس
  document.querySelectorAll(".seachBtn12").forEach(el => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      showSearchModal();
    });
  });

  function showSearchModal(){
    Swal.fire({
      title: 'ابحث هنا',
      html: `
        <div class="sw-search-body">
          <div class="sw-search-field">
            <!-- أيقونة بحث (SVG) بلون سماوي داخل الحقل -->
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <circle cx="11" cy="11" r="7" stroke-width="2"></circle>
              <line x1="16.65" y1="16.65" x2="21" y2="21" stroke-width="2" stroke-linecap="round"></line>
            </svg>
            <input class="sw-search-input" id="swSearchInput" type="text" placeholder="أدخل كلمة البحث">
          </div>
        </div>
      `,
      focusConfirm: false,
      customClass: {
        popup: 'sw-search',
        title: 'sw-search-title',
        htmlContainer: 'sw-search-body'
      },
      showCancelButton: true,
      confirmButtonText: 'بحث',
      cancelButtonText: 'إلغاء',
      confirmButtonColor: 'rgb(15,22,116)',
      cancelButtonColor: '#6b7280',
      background: '#f5f7ff',
      color: '#0f172a',
      showCloseButton: true,
      showClass: { popup: 'animate__animated animate__fadeInDown animate__faster' },
      hideClass: { popup: 'animate__animated animate__fadeOutUp animate__faster' },
      preConfirm: () => {
        const val = document.getElementById('swSearchInput').value.trim();
        if(!val){
          Swal.showValidationMessage('الرجاء إدخال كلمة بحث');
          return false;
        }
        return val;
      },
      didOpen: () => {
        const input = document.getElementById('swSearchInput');
        input.focus();

        // تعبئة بالضغط على الشيبس
        document.querySelectorAll('.sw-chip').forEach(chip=>{
          chip.addEventListener('click', ()=>{
            input.value = chip.getAttribute('data-q');
            input.focus();
          });
        });

        // Enter = تأكيد
        input.addEventListener('keydown', (ev)=>{
          if(ev.key === 'Enter'){
            Swal.clickConfirm();
          }
        });
      }
    }).then((res)=>{
      if(res.isConfirmed){
        const q = encodeURIComponent(res.value);
        // 1) عرض رسالة (للتجربة)
        // Swal.fire({ title:'نتائج البحث', text:`بحثت عن: ${res.value}`, confirmButtonText:'موافق', confirmButtonColor:'rgb(15,22,116)', background:'#f5f7ff', color:'#0f172a' });

        // 2) أو توجيه لصفحة نتائج: فعّل السطر أدناه وعدّل الرابط حسب حاجتك
        // window.location.href = `search.html?q=${q}`;
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
  const popup = document.querySelector('label.popup');
  if (!popup) return;

  const toggle = popup.querySelector('input[type="checkbox"]');  // زر الفتح/الإغلاق
  const panel  = popup.querySelector('.popup-window');           // السكشن الذي تريد إخفاءه

  const HIDE_AFTER_MS = 3000;
  let idleTimer;

  // دالة لإغلاق السكشن فقط بعد 4 ثواني من عدم الاستخدام
  function scheduleHide() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      if (toggle) toggle.checked = false; // يغلق القائمة
      if (panel) panel.style.display = 'none'; // يخفي السكشن فقط
    }, HIDE_AFTER_MS);
  }

  // إعادة إظهار السكشن عند الضغط (فتح القائمة)
  toggle.addEventListener('change', () => {
    if (toggle.checked) {
      panel.style.display = 'block'; // أظهر السكشن عند الفتح
      scheduleHide(); // ابدأ العداد
    } else {
      clearTimeout(idleTimer);
      panel.style.display = 'none'; // أخفِ السكشن عند الإغلاق
    }
  });

  // أي حركة أو تفاعل داخل السكشن يعيد ضبط العداد
  ['click', 'mousemove', 'keydown', 'focusin', 'touchstart'].forEach(evt => {
    panel.addEventListener(evt, scheduleHide, { passive: true });
  });
});

/**************** 0) زر فتح البحث (تفويض الحدث) ****************/
document.addEventListener('click', (e) => {
  const trigger = e.target.closest('.seachBtn12'); // نفس الكلاس عندك
  if (trigger) {
    e.preventDefault();
    // إغلاق المنيو بالموبايل لو موجود
    if (typeof closeMenu === 'function' && window.innerWidth < 1150) closeMenu();
    showSearchModal();
  }
});

/**************** 1) أدوات مساعدة ****************/
const CARD_SELECTOR = '.card11';
const NAME_SELECTOR = '.name11';

function normalizeArabic(str='') {
  return str.toLowerCase()
    .replace(/\s+/g,' ')
    .replace(/[إأآا]/g,'ا')
    .replace(/ة/g,'ه')
    .replace(/ى/g,'ي')
    .trim();
}

function getMalls() {
  const items = [];
  document.querySelectorAll(CARD_SELECTOR).forEach((card, i) => {
    const nameEl = card.querySelector(NAME_SELECTOR);
    const name = (nameEl && nameEl.textContent) ? nameEl.textContent.trim() : `مول ${i+1}`;
    items.push({ name, nameNorm: normalizeArabic(name), el: card });
  });
  return items;
}

function highlightCard(card) {
  if (!document.getElementById('mallHighlightStyle')) {
    const style = document.createElement('style');
    style.id = 'mallHighlightStyle';
    style.textContent = `
      .mall-highlight {
        outline: 3px solid rgba(15,22,116,.85);
        box-shadow: 0 0 0 6px rgba(15,22,116,.16);
        transition: outline 300ms ease, box-shadow 300ms ease;
        border-radius: 16px;
      }
    `;
    document.head.appendChild(style);
  }
  card.classList.add('mall-highlight');
  setTimeout(() => card.classList.remove('mall-highlight'), 2200);
}

/**************** 2) انتقال (Scroll) إلى المول المطلوب فقط ****************/
function scrollToMallByQuery(query) {
  const q = normalizeArabic(query);
  const malls = getMalls();

  // مطابقة: يساوي | يبدأ بـ | يحتوي
  let target =
    malls.find(m => m.nameNorm === q) ||
    malls.find(m => m.nameNorm.startsWith(q)) ||
    malls.find(m => m.nameNorm.includes(q));

  if (!target) {
    Swal.fire({
      title: 'لم يتم العثور',
      text: `ماكو مول مطابق لـ "${query}"`,
      icon: 'info',
      confirmButtonText: 'حسنًا',
      confirmButtonColor: 'rgb(15,22,116)',
      background:'#f5f7ff', color:'#0f172a'
    });
    return;
  }

  // تمرير سلس + هايلايت، بدون أي إخفاء للكروت
  target.el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  highlightCard(target.el);

  // أغلق المنيو بالموبايل إن وُجد
  if (typeof closeMenu === 'function' && window.innerWidth < 1150) closeMenu();
}

/**************** 3) مودال البحث + الاقتراحات (بدون تصفية للكروت) ****************/
function showSearchModal() {
  Swal.fire({
    title: 'ابحث هنا',
    html: `
      <div class="sw-search-body" style="position:relative;">
        <div class="sw-search-field" style="display:flex;align-items:center;gap:.5rem;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" width="20" height="20">
            <circle cx="11" cy="11" r="7" stroke-width="2"></circle>
            <line x1="16.65" y1="16.65" x2="21" y2="21" stroke-width="2" stroke-linecap="round"></line>
          </svg>
          <input class="sw-search-input" id="swSearchInput" type="text"
            placeholder=" ابحث بأسم المول 📍 أو المنتج  ... "
            style="flex:1;border:1px solid #cbd5e1;border-radius:.5rem;padding:.6rem .8rem;outline:none;">
        </div>
        <ul id="swSuggestList" role="listbox"
          style="position:absolute;left:0;right:0;top:58px;background:#fff;border:1px solid #e2e8f0;border-radius:.5rem;max-height:220px;overflow:auto;display:none;z-index:5;margin:0;padding:.25rem;">
        </ul>
        <div id="sw-results-hint" style="margin-top:.5rem;font-size:.9rem;color:#334155;"></div>
      </div>
    `,
    focusConfirm: false,
    customClass: { popup:'sw-search', title:'sw-search-title', htmlContainer:'sw-search-body' },
    showCancelButton: true,
    confirmButtonText: 'بحث',
    cancelButtonText: 'إلغاء',
    confirmButtonColor: 'rgb(15,22,116)',
    cancelButtonColor: '#6b7280',
    background: '#f5f7ff',
    color: '#0f172a',
    showCloseButton: true,
    showClass: { popup:'animate__animated animate__fadeInDown animate__faster' },
    hideClass: { popup:'animate__animated animate__fadeOutUp animate__faster' },
    preConfirm: () => {
      const val = document.getElementById('swSearchInput').value.trim();
      if (!val) {
        Swal.showValidationMessage('الرجاء إدخال كلمة بحث');
        return false;
      }
      return val;
    },
    didOpen: () => {
      const input = document.getElementById('swSearchInput');
      const hint  = document.getElementById('sw-results-hint');
      const list  = document.getElementById('swSuggestList');
      const malls = getMalls();

      let activeIndex = -1;

      const setActive = (idx) => {
        const items = Array.from(list.children);
        items.forEach((el, i) => {
          el.style.background = (i === idx) ? '#e2e8f0' : 'transparent';
        });
        activeIndex = idx;
      };

      const renderSuggestions = (val) => {
        const q = normalizeArabic(val);
        list.innerHTML = '';
        list.style.display = 'none';
        activeIndex = -1;

        if (!q) {
          hint.textContent = `عدد المولات: ${malls.length}`;
          return;
        }

        const matches = malls.filter(m => m.nameNorm.includes(q)).slice(0, 10);
        hint.textContent = `اقتراحات: ${matches.length} / ${malls.length}`;

        if (!matches.length) return;

        matches.forEach((m, i) => {
          const li = document.createElement('li');
          li.setAttribute('role','option');
          li.style.cssText = 'list-style:none;padding:.5rem .6rem;cursor:pointer;border-radius:.4rem;';
          li.textContent = m.name.trim();

          // النقر على اقتراح: انتقال فقط + إغلاق المودال
          li.addEventListener('click', () => {
            const text = m.name.trim();
            // تمهّل لحظة صغيرة لإغلاق المودال ثم اسكرول
            Swal.close();
            setTimeout(() => scrollToMallByQuery(text), 0);
          });

          li.addEventListener('mouseenter', () => setActive(i));
          li.addEventListener('mouseleave', () => setActive(-1));
          list.appendChild(li);
        });
        list.style.display = 'block';
      };

      input.addEventListener('input', () => renderSuggestions(input.value));

      input.addEventListener('keydown', (ev) => {
        const items = Array.from(list.children);
        if (ev.key === 'ArrowDown' && items.length) {
          ev.preventDefault();
          setActive((activeIndex + 1) % items.length);
        } else if (ev.key === 'ArrowUp' && items.length) {
          ev.preventDefault();
          setActive((activeIndex - 1 + items.length) % items.length);
        } else if (ev.key === 'Enter') {
          if (activeIndex >= 0 && items[activeIndex]) {
            ev.preventDefault();
            const text = items[activeIndex].textContent.trim();
            Swal.close();
            setTimeout(() => scrollToMallByQuery(text), 0);
          } else {
            // بدون اقتراح محدد: خليه يروح لتأكيد المودال
            Swal.clickConfirm();
          }
        } else if (ev.key === 'Escape') {
          list.style.display = 'none';
        }
      });

      hint.textContent = `عدد المولات: ${malls.length}`;
      input.focus();
    }
  }).then((res) => {
    if (res.isConfirmed) {
      // زر "بحث": انتقال فقط
      setTimeout(() => scrollToMallByQuery(res.value), 0);
    }
  });
}
// تأكد أن SweetAlert2 مضاف مسبقًا في الصفحة
// <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/sweetalert2@11/dist/sweetalert2.min.css">
// <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>

(function () {
  const MAIN_BLUE = 'rgb(15,22,116)'; // لون الشركة
  const SKY = '#38bdf8';              // أزرق سماوي
  const INTERVAL = 10 * 60 * 1000;    // كل 10 دقائق

  function showAfaqAlert() {
    if (typeof Swal === 'undefined' || Swal.isVisible()) return;

    Swal.fire({
      html: `
        <div dir="rtl" style="text-align:right;">

          <!-- دائرة أزرق سماوي أنيقة -->
          <div style="display:flex; justify-content:center; align-items:center; margin-bottom:12px;">
            <div class="soft-circle" style="
              width:85px; height:85px;
              border-radius:50%;
              border:5px solid ${SKY};
              display:flex; align-items:center; justify-content:center;
              animation: floaty 2.2s infinite ease-in-out;">
              <span style="
                color:${SKY};
                font-size:46px;
                font-weight:400;">!</span>
            </div>
          </div>

          <h2 style="margin:0 0 8px; text-align:center; color:${MAIN_BLUE}; font-weight:800; font-size:22px;">
             تنبيه من شركة آفاق الديار
          </h2>
          

          <div style="font-size:16px; line-height:1.9; color:#0f172a; text-align:justify;">
            <p>نودّ إعلام زبائننا الكرام بوجود منتجات مقلّدة تحمل أسماء مشابهة لمنتجاتنا.</p>
            <p>🛡️ الأصلي يحمل شعار الشركة واضحًا وعبوة ذات جودة عالية.</p>
          </div>

        </div>

        <style>
          @keyframes floaty {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-6px); }
          }
        </style>
      `,
      showConfirmButton: true,
      confirmButtonText: 'مفهوم ✓',
      confirmButtonColor: MAIN_BLUE,
      showCloseButton: true,
      backdrop: true,
      padding: '1.25rem',
      width: 600,
      customClass: { popup: 'afaq-popup' }
    });
  }

  // أول ما يفتح الموقع
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', showAfaqAlert);
  } else {
    showAfaqAlert();
  }

  // تكرار كل 10 دقائق
  setInterval(showAfaqAlert, INTERVAL);
})();
