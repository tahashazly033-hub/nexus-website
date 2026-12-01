// حطه في contact.html قبل </body>:
// <script src="nexus-orders.js"></script>
(function () {
  const SUPABASE_URL = "https://etcimrwczmowllhwhnjo.supabase.co";
  const SUPABASE_ANON_KEY = "sb_publishable_-3ge0ukpMN7hUrQUzyKuGw_Bi_UDAHo";

  const pick = (data, keys) => {
    for (const k of Object.keys(data)) {
      if (keys.some(w => k.toLowerCase().includes(w))) return data[k];
    }
    return null;
  };

  // capture = true عشان نقرأ البيانات قبل ما أي سكريبت تاني يمسح الفورم
  document.addEventListener("submit", function (e) {
    const form = e.target;
    if (!(form instanceof HTMLFormElement)) return;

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
      service: pick(data, ["service", "type", "خدمة", "نوع"]),
      message: pick(data, ["message", "msg", "رسالة", "تفاصيل"]),
      extra: data
    };

    fetch(SUPABASE_URL + "/rest/v1/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_ANON_KEY,
        Prefer: "return=minimal"
      },
      body: JSON.stringify(row)
    }).then(res => {
      if (!res.ok) throw new Error(res.status);
    }).catch(err => {
      console.error("Order send failed:", err);
      alert("حصلت مشكلة في إرسال الطلب، حاول تاني.");
    });
  }, true);
})();
