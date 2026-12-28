document.addEventListener("DOMContentLoaded", function () {
    // 1. A³ (A-Küp) Parçalanma + İsim & İmza + Perde Açılışı
    const cubeWrap = document.getElementById("cubeWrap");
    const introName = document.getElementById("introName");
    const preloader = document.getElementById("preloader");

    if (cubeWrap && introName && preloader) {
        setTimeout(() => cubeWrap.classList.add("shatter"), 1200);
        setTimeout(() => introName.classList.add("show"), 1450);
        setTimeout(() => {
            preloader.classList.add("hidden");
            document.body.classList.add("loaded");
        }, 4100);
    } else {
        document.body.classList.add("loaded");
    }

    // 2. Üst Kaydırma İlerleme Çubuğu
    const scrollBar = document.getElementById("scrollBar");
    if (scrollBar) {
        window.addEventListener("scroll", function () {
            const top = document.documentElement.scrollTop || document.body.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            scrollBar.style.width = (height > 0 ? (top / height) * 100 : 0) + "%";
        });
    }

    // 3. Karadelik (Black Hole) Scroll Geçiş Observer
    const bhObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                bhObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.22 });
    document.querySelectorAll(".blackhole-section").forEach((sec) => bhObserver.observe(sec));

    // 4. Karanlık / Aydınlık Tema Geçişi
    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");
    const html = document.documentElement;
    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            const isDark = html.getAttribute("data-theme") === "dark";
            html.setAttribute("data-theme", isDark ? "light" : "dark");
            themeIcon.textContent = isDark ? "🌙" : "☀️";
        });
    }

    // 5. Daktilo Efekti
    const typewriterEl = document.getElementById("typewriter");
    const phrases = [
        "Bilgisayar Mühendisliği Öğrencisi",
        "Geleceğin Siber Güvenlik Uzmanı",
        "C Programlama & Algoritma Meraklısı"
    ];
    let pIdx = 0, cIdx = 0, deleting = false;
    function typeLoop() {
        if (!typewriterEl) return;
        const current = phrases[pIdx];
        if (!deleting) {
            typewriterEl.textContent = current.substring(0, cIdx + 1);
            cIdx++;
            if (cIdx === current.length) {
                deleting = true;
                setTimeout(typeLoop, 1500);
                return;
            }
        } else {
            typewriterEl.textContent = current.substring(0, cIdx - 1);
            cIdx--;
            if (cIdx === 0) {
                deleting = false;
                pIdx = (pIdx + 1) % phrases.length;
            }
        }
        setTimeout(typeLoop, deleting ? 45 : 85);
    }
    typeLoop();

    // 6. C Kodu Modal Penceresi
    const codes = {
        fibonacci: {
            title: "fibonacci.c — Dev-C++",
            body: `#include <stdio.h>

int main() {
    int n, i;
    unsigned long long t1 = 0, t2 = 1, sonrakiTerim;

    printf("Terim sayisini giriniz: ");
    scanf("%d", &n);

    printf("Fibonacci Dizisi: ");

    for (i = 1; i <= n; ++i) {
        printf("%llu ", t1);
        sonrakiTerim = t1 + t2;
        t1 = t2;
        t2 = sonrakiTerim;
    }

    return 0;
}`
        },
        vki: {
            title: "ideal_kilo_vki.c — Dev-C++",
            body: `#include <stdio.h>

int main(void) {
    double kilo, boy, vki;

    printf("Kilonuzu girin (kg): ");
    if (scanf("%lf", &kilo) != 1 || kilo <= 0) {
        printf("Gecersiz kilo degeri.\\n");
        return 1;
    }

    printf("Boyunuzu girin (metre cinsinden, ornegin 1.75): ");
    if (scanf("%lf", &boy) != 1 || boy <= 0) {
        printf("Gecersiz boy degeri.\\n");
        return 1;
    }

    vki = kilo / (boy * boy);
    printf("VKI: %.2f\\n", vki);

    if (vki < 18.5) {
        printf("Durum: Zayif\\n");
    } else if (vki < 25.0) {
        printf("Durum: Normal\\n");
    } else if (vki < 30.0) {
        printf("Durum: Fazla kilolu\\n");
    } else if (vki < 35.0) {
        printf("Durum: Obez (Sinif I)\\n");
    } else {
        printf("Durum: Asiri obez (Sinif II/III)\\n");
    }

    return 0;
}`
        }
    };

    const modal = document.getElementById("codeModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalCode = document.getElementById("modalCode");
    const copyCodeBtn = document.getElementById("copyCodeBtn");
    const closeModal = document.getElementById("closeModal");

    document.querySelectorAll(".open-code").forEach((btn) => {
        btn.addEventListener("click", () => {
            const item = codes[btn.getAttribute("data-target")];
            if (item && modal) {
                modalTitle.textContent = item.title;
                modalCode.textContent = item.body;
                modal.classList.add("open");
            }
        });
    });

    if (closeModal) closeModal.addEventListener("click", () => modal.classList.remove("open"));
    if (modal) modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
    if (copyCodeBtn) {
        copyCodeBtn.addEventListener("click", () => {
            navigator.clipboard.writeText(modalCode.textContent).then(() => {
                copyCodeBtn.textContent = "Kopyalandı!";
                setTimeout(() => copyCodeBtn.textContent = "Kopyala", 1500);
            });
        });
    }

    // 7. İletişim Formu
    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");
    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();
            formMessage.className = "form-message";
            if (!name || !email || !message) {
                formMessage.textContent = "Lütfen tüm alanları doldurun.";
                formMessage.classList.add("error");
                return;
            }
            formMessage.textContent = "Teşekkürler " + name + ", mesajın başarıyla iletildi!";
            formMessage.classList.add("success");
            contactForm.reset();
        });
    }
});