const chatToggle = document.getElementById("chat-toggle");
const chatWindow = document.getElementById("chat-window");
const chatClose = document.getElementById("chat-close");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatMessages = document.getElementById("chat-messages");
const quickButtons = document.querySelectorAll(".quick-replies button");

chatToggle.addEventListener("click", () => {
  chatWindow.classList.toggle("hidden");
  if (!chatWindow.classList.contains("hidden")) {
    chatInput.focus();
  }
});

chatClose.addEventListener("click", () => {
  chatWindow.classList.add("hidden");
});

function getBotReply(rawMessage) {
  const text = rawMessage.toLocaleLowerCase("tr-TR");

  if (text.includes("merhaba") || text.includes("selam") || text.includes("hi") || text.includes("hello")) {
    return "Merhaba! Ben Osman Esat Gürler'in CV asistanıyım. Eğitim, deneyim, projeler, beceriler, diller veya iletişim bilgileri hakkında soru sorabilirsin.";
  }

  if (text.includes("eğitim") || text.includes("okul") || text.includes("üniversite") || text.includes("boğaziçi") || text.includes("bölüm") || text.includes("education") || text.includes("university") || text.includes("mis")) {
    return "Eylül 2024'ten bu yana Boğaziçi Üniversitesi Yönetim Bilişim Sistemleri (MIS) bölümünde 2. sınıf öğrencisiyim.";
  }

  if (text.includes("deneyim") || text.includes("tecrübe") || text.includes("iş") || text.includes("euram") || text.includes("floransa") || text.includes("italya") || text.includes("experience") || text.includes("work")) {
    return "Haziran 2025'te İtalya'nın Floransa şehrinde düzenlenen uluslararası finans konferansı EURAM'da Etkinlik Salon Görevlisi olarak çalıştım. Çok uluslu katılımcıların yönlendirilmesi, oturum zamanlaması için teknik ekip ve komite koordinasyonu ile kriz yönetiminde görev aldım.";
  }

  if (text.includes("proje") || text.includes("kulüp") || text.includes("topluluk") || text.includes("illüzyon") || text.includes("başkan") || text.includes("kurucu") || text.includes("project") || text.includes("club")) {
    return "Mart 2026'dan beri Boğaziçi Üniversitesi İllüzyon Topluluğu'nun Kurucu ve Kulüp Başkanıyım. Topluluğun sıfırdan kuruluşunu yönettim; etkinlik planlama, bütçe yönetimi ve üye koordinasyonunu sürdürüyorum.";
  }

  if (text.includes("beceri") || text.includes("yetenek") || text.includes("yazılım") || text.includes("python") || text.includes("sql") || text.includes("html") || text.includes("excel") || text.includes("skill")) {
    return "• Programlama/Yazılım: Python, SQL, HTML/CSS\n• Araçlar & Analiz: MS Office (Excel, PowerPoint), veri analizi araçları\n• Sosyal Yetenekler: Takım Çalışması, Etkinlik Yönetimi, Problem Çözme";
  }

  if (text.includes("dil") || text.includes("ingilizce") || text.includes("japonca") || text.includes("türkçe") || text.includes("language") || text.includes("english") || text.includes("japanese")) {
    return "Bildiğim diller:\n• Türkçe (Anadil)\n• İngilizce (İleri düzey / C1)\n• Japonca (Başlangıç / A1)";
  }

  if (text.includes("iletişim") || text.includes("telefon") || text.includes("mail") || text.includes("eposta") || text.includes("konum") || text.includes("levent") || text.includes("contact") || text.includes("email") || text.includes("phone")) {
    return "İletişim bilgilerim:\n• Telefon: +90 (507) 185 77 55\n• E-posta: ogurler11@gmail.com\n• Konum: İstanbul, Levent";
  }

  if (text.includes("hakkında") || text.includes("kim") || text.includes("özet") || text.includes("about") || text.includes("who")) {
    return "Kişilerarası becerilere ve iş ahlakına sahip, deneyim elde etmek isteyen Boğaziçi Üniversitesi YBS 2. sınıf öğrencisiyim. Üstün hizmet sunmaya ve ekip çalışmalarına etkili biçimde katılmaya hevesliyim.";
  }

  return "Bu konuda CV'de doğrudan bir bilgi bulamadım. Eğitim, deneyim (EURAM), projeler (İllüzyon Topluluğu), beceriler, diller veya iletişim bilgileri hakkında sorabilirsin.";
}

function appendMessage(text, className) {
  const div = document.createElement("div");
  div.className = className;
  div.textContent = text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function handleUserMessage(userText) {
  const trimmed = userText.trim();
  if (!trimmed) return;

  appendMessage(trimmed, "user-msg");
  setTimeout(() => {
    appendMessage(getBotReply(trimmed), "bot-msg");
  }, 250);
}

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  handleUserMessage(chatInput.value);
  chatInput.value = "";
});

quickButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    handleUserMessage(btn.dataset.q);
  });
});