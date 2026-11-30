// حطه في صفحة contact.html قبل </body>:
// <script src="nexus-orders.js"></script>
(function () {
  const SUPABASE_URL = "https://etcimrwczmowllhwhnjo.supabase.co";
  const SUPABASE_ANON_KEY = "sb_publishable_-3ge0ukpMN7hUrQUzyKuGw_Bi_UDAHo";

  const form = document.querySelector("#contactForm") || document.querySelector("form");
  if (!form) return;

  const pick = (data, keys) => {
    for (const k of Object.keys(data)) {
      if (keys.some(w => k.toLowerCase().includes(w))) return data[k];
    }
    return null;
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = form.querySelector("[type=submit], button:not([type])");
    const oldText = btn ? btn.textContent : "";
    if (btn) { btn.disabled = true; btn.textContent = "جاري الإرسال..."; }

    // نجمع كل الحقول بالاسم / id / placeholder
    const data = {};
    form.querySelectorAll("input, select, textarea").forEach((el, i) => {
      if (el.type === "submit" || el.type === "button") return;
      const key = el.name || el.id || el.placeholder || el.type + i;
      data[key] = el.value;
    });

    const row = {
      name: pick(data, ["name", "اسم"]),
      email: pick(data, ["email", "mail", "ايميل", "بريد"]),
      phone: pick(data, ["phone", "tel", "mobile", "هاتف", "موبايل", "جوال"]),
      service: pick(data, ["service", "خدمة"]),
      message: pick(data, ["message", "msg", "رسالة", "تفاصيل"]),
      extra: data
    };

    try {
      const res = await fetch(SUPABASE_URL + "/rest/v1/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_ANON_KEY,
          Prefer: "return=minimal"
        },
        body: JSON.stringify(row)
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      alert("تم استلام طلبك بنجاح، هنتواصل معاك قريبا ✅");
    } catch (err) {
      alert("حصلت مشكلة في الإرسال، حاول تاني.");
      console.error(err);
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = oldText; }
    }
  });
})();
