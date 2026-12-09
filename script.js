const KONFIGURACJA_STRONY = {
    // 1. DANE PODSTAWOWE JEDNOSTKI
    jednostka: {
        nazwa: "OSP KSRG Cielądz",
        rokZalozenia: 1917,
        adres: "Cielądz 64a, 96-214 Cielądz",
        email: "osp_cieladz@straz.edu.pl",
        facebookUrl: "https://www.facebook.com/ospcieladz",
        uzyjWlasnegoPlikuLogo: true,
        sciezkaWlasnegoLogo: "zdjecia/logo-osp.png"
    },

    // 2. STATYSTYKA WYJAZDÓW
    statystyki: {
        rok: 2026,
        wyjazdyOgolem: 65,
        pozary: 16,
        miejscoweZagrozenia: 42,
        alarmyFalszywe: 7
    },

    // 3. AKTUALNOŚCI
    aktualnosci: [
        {
            id: 1,
            data: "28 listopada 2026",
            kategoria: "Ślub",
            tytul: "ŚLUB KRZYSZTOFA I MARLENY",
            zdjecie: "zdjecia/aktualnosci-KRZYS.jpg",
            skrot: "W ubiegłą sobotę, pomimo bardzo wietrznej i mroźnej aury, nasze serca były przepełnione ciepłem i radością - druh Krzysztof oficjalnie zmienił stan cywilny i powiedział sakramentalne „tak”!",
            tresc: ""
        },
        {
            id: 2,
            data: "16 listopada 2026",
            kategoria: "Nabór do OSP",
            tytul: "Nabór nowych członków do Jednostki Operacyjno-Technicznej",
            zdjecie: "zdjecia/aktualnosci-nabor.png",
            skrot: "Zapraszamy mieszkańców Cielądza i okolicznych miejscowości w nasze szeregi! Pobierz deklarację w zakładce Pliki.",
            tresc: "Zarząd Ochotniczej Straży Pożarnej w Cielądzu ogłasza otwarty nabór dla kandydatów na strażaków-ratowników (od 18. roku życia). Oferujemy bezpłatne szkolenia pożarnicze, badania lekarskie, ubezpieczenie oraz możliwość niesienia realnej pomocy lokalnej społeczności. Deklarację członkowską można pobrać w zakładce 'Pliki'."
        },
        {
            id: 3,
            data: "11 listopada 2026",
            kategoria: "Życie jednostki",
            tytul: "11 LISTOPADA 2026 — Narodowe Święto Niepodległości",
            zdjecie: "zdjecia/aktualnosci-11.jpg",
            skrot: "W tym szczególnym dniu, pełnym refleksji i dumy narodowej, druhowie OSP Cielądz wzięli udział w uroczystościach upamiętniających odzyskanie niepodległości przez Polskę. Wspólnie z mieszkańcami naszej gminy oddaliśmy hołd bohaterom, którzy walczyli o wolność naszej ojczyzny.",
            tresc: ""
        }
    ],

    // 4. POJAZDY BOJOWE I HISTORYCZNE
    pojazdy: [
        {
            nazwa: "GCBA 4,5/30 — Ciężki samochód ratowniczo-gaśniczy",
            oznaczenieOperacyjne: "529[E]12",
            wycofany: false,
            podwozie: "MAN TGM 18.340 4x4",
            rokProdukcji: "2016",
            zbiornikWody: "4 500 litrów",
            zbiornikPiany: "500 litrów",
            wydajnoscAutopompy: "3000 l/min",
            zdjecie: "zdjecia/pojazd-gcba.jpg",
            opis: "Podstawowy pojazd pierwszego wyjazdu jednostki OSP KSRG Cielądz. Przystosowany do działań gaśniczych oraz ratownictwa technicznego i drogowego.",
            wyposazenie: [
                "Zestaw narzędzi hydraulicznych (nożyce, rozpieracz ramieniowy i kolumnowy)",
                "Aparaty ochrony dróg oddechowych (4 kpl.)",
                "Torba medyczna PSP R1 z defibrylatorem AED i deską ortopedyczną",
                "Pilarki spalinowe do drewna oraz piła do betonu i stali",
                "Motopompa szlamowa i pływająca",
                "Kamera termowizyjna oraz detektor wielogazowy"
            ]
        },
        {
            nazwa: "GBM 2,5/8 — Średni samochód ratowniczo-gaśniczy",
            oznaczenieOperacyjne: "529[E]11",
            wycofany: false,
            podwozie: "Star 244 / JZS",
            rokProdukcji: "1987",
            zbiornikWody: "2 500 litrów",
            wydajnoscAutopompy: "800 l/min",
            zdjecie: "zdjecia/pojazd-lekki.jpg",
            opis: "Średni terenowy samochód gaśniczy drugiego wyjazdu jednostki OSP KSRG Cielądz, niezawodny w trudnym terenie leśnym i polnym.",
            wyposazenie: [
                "Odcinki węży ssawnych i tłocznych",
                "Zestaw do usuwania gniazd owadów błonkoskrzydłych",
                "Pilarka spalinowa",
                "Zestaw znaków i pachołków do zabezpieczenia miejsca zdarzenia",
                "Łączność radiowa cyfrowo-analogowa"
            ]
        },
        {
            nazwa: "GLM 8 — Lekki samochód gaśniczy (Pojazd wycofany z podziału)",
            oznaczenieOperacyjne: "POJAZD HISTORYCZNY (F-1671)",
            wycofany: true,
            podwozie: "FSC Żuk A-15",
            rokProdukcji: "1971",
            zbiornikWody: "Brak (motopompa przewoźna)",
            wydajnoscAutopompy: "800 l/min (PO-5)",
            zdjecie: "zdjecia/pojazd-zuk.jpg",
            opis: "Zasłużony pojazd, który przez dziesięciolecia służył druhom z OSP Cielądz podczas akcji gaśniczych i zawodów sportowo-pożarniczych. Obecnie wycofany z podziału bojowego — stanowi cenną pamiątkę historii naszej jednostki.",
            wyposazenie: [
                "Motopompa pożarnicza PO-5 M800",
                "Węże ssawne, smok ssawny i klucz do łączników",
                "Odcinki węży tłocznych W-75 i W-52",
                "Prądownice wodne oraz rozdzielacz kulowy",
                "Drabina nasadkowa "
            ]
        }
    ],

    // 5. GALERIA ZDJĘĆ
    galeria: [
        {
            tytul: "Wyjazd alarmowy zastępu GCBA",
            kategoria: "akcje",
            opisKategorii: "Działania ratownicze",
            data: "2026",
            sciezka: "zdjecia/galeria-1.jpg"
        },
        {
            tytul: "Ćwiczenia z ratownictwa technicznego KSRG",
            kategoria: "cwiczenia",
            opisKategorii: "Ćwiczenia i szkolenia",
            data: "2026",
            sciezka: "zdjecia/galeria-2.jpg"
        },
        {
            tytul: "Uroczystość strażacka przed remizą w Cielądzu",
            kategoria: "jednostka",
            opisKategorii: "Życie jednostki",
            data: "2026",
            sciezka: "zdjecia/galeria-3.jpg"
        },
        {
            tytul: "Działania po przejściu frontu burzowego",
            kategoria: "akcje",
            opisKategorii: "Działania ratownicze",
            data: "2026",
            sciezka: "zdjecia/galeria-4.jpg"
        },
        {
            tytul: "Szkolenie z kwalifikowanej pierwszej pomocy (KPP)",
            kategoria: "cwiczenia",
            opisKategorii: "Ćwiczenia i szkolenia",
            data: "2026",
            sciezka: "zdjecia/galeria-5.jpg"
        },
        {
            tytul: "Pokaz sprzętu pożarniczego dla mieszkańców Gminy Cielądz",
            kategoria: "jednostka",
            opisKategorii: "Życie jednostki",
            data: "2026",
            sciezka: "zdjecia/galeria-6.jpg"
        }
    ],

    // 6. PLIKI DO POBRANIA
    pliki: [
        {
            tytul: "Statut Ochotniczej Straży Pożarnej w Cielądzu",
            opis: "Obowiązujący Statut jednostki OSP Cielądz określający cele, zadania, strukturę organizacyjną oraz prawa i obowiązki członków.",
            sciezkaPliku: "pliki/statut-osp-cieladz.pdf",
            nazwaDoPobrania: "Statut-OSP-Cieladz.pdf",
            rozmiar: "PDF • Dokument urzędowy"
        },
        {
            tytul: "Deklaracja wstąpienia do OSP Cielądz",
            opis: "Formularz zgłoszeniowy dla kandydatów chcących wstąpić w szeregi Ochotniczej Straży Pożarnej w Cielądzu (członek czynny).",
            sciezkaPliku: "pliki/deklaracja-wstapienia-osp-cieladz.pdf",
            nazwaDoPobrania: "Deklaracja-wstapienia-OSP-Cieladz.pdf",
            rozmiar: "PDF • Formularz do druku"
        }
    ]
};

/* =====================================================================
   WEKTOROWE LOGO OSP CIELĄDZ + FAVICON W ZAKŁADCE PRZEGLĄDARKI
   ===================================================================== */
const DOMYSLNE_LOGO_SVG = `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Herb OSP KSRG Cielądz 1917">
        <defs>
            <linearGradient id="ospShieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#dc2626"/>
                <stop offset="100%" stop-color="#7f1d1d"/>
            </linearGradient>
            <linearGradient id="ospGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#fde047"/>
                <stop offset="50%" stop-color="#f59e0b"/>
                <stop offset="100%" stop-color="#b45309"/>
            </linearGradient>
        </defs>
        <circle cx="100" cy="100" r="95" fill="#0f172a" stroke="url(#ospGoldGrad)" stroke-width="6"/>
        <circle cx="100" cy="100" r="84" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="6 3"/>
        <path d="M100 22 L118 58 L100 72 L82 58 Z" fill="url(#ospShieldGrad)" stroke="url(#ospGoldGrad)" stroke-width="2"/>
        <path d="M100 178 L118 142 L100 128 L82 142 Z" fill="url(#ospShieldGrad)" stroke="url(#ospGoldGrad)" stroke-width="2"/>
        <path d="M22 100 L58 82 L72 100 L58 118 Z" fill="url(#ospShieldGrad)" stroke="url(#ospGoldGrad)" stroke-width="2"/>
        <path d="M178 100 L142 82 L128 100 L142 118 Z" fill="url(#ospShieldGrad)" stroke="url(#ospGoldGrad)" stroke-width="2"/>
        <circle cx="100" cy="100" r="46" fill="#080d1a" stroke="url(#ospGoldGrad)" stroke-width="4"/>
        <path d="M100 66 C111 79, 116 89, 109 101 C106 96, 102 94, 100 98 C97 92, 92 94, 91 101 C84 89, 89 79, 100 66 Z" fill="#ef4444"/>
        <text x="100" y="118" text-anchor="middle" fill="#ffffff" font-family="Oswald, sans-serif" font-weight="700" font-size="16" letter-spacing="1">OSP</text>
        <text x="100" y="133" text-anchor="middle" fill="#fbbf24" font-family="Inter, sans-serif" font-weight="800" font-size="11" letter-spacing="0.8">CIELĄDZ</text>
        <text x="100" y="167" text-anchor="middle" fill="#e2e8f0" font-family="Inter, sans-serif" font-weight="700" font-size="10" letter-spacing="1.5">1917 • KSRG</text>
    </svg>
`;

const DOMYSLNE_LOGO_DATA_URI = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(DOMYSLNE_LOGO_SVG);

function pobierzHtmlLogo(klasaDodatkowa = "w-full h-full") {
    if (KONFIGURACJA_STRONY.jednostka.uzyjWlasnegoPlikuLogo) {
        return `<img src="${KONFIGURACJA_STRONY.jednostka.sciezkaWlasnegoLogo}" alt="Logo OSP Cielądz" class="${klasaDodatkowa} object-contain rounded-full" onerror="this.onerror=null; this.src='${DOMYSLNE_LOGO_DATA_URI}';">`;
    }
    return DOMYSLNE_LOGO_SVG.replace('<svg ', `<svg class="${klasaDodatkowa}" `);
}

function ustawFaviconZakladki() {
    const faviconLink = document.getElementById("site-favicon");
    if (!faviconLink) return;

    if (!KONFIGURACJA_STRONY.jednostka.uzyjWlasnegoPlikuLogo) {
        faviconLink.type = "image/svg+xml";
        faviconLink.href = DOMYSLNE_LOGO_DATA_URI;
        return;
    }

    const testImg = new Image();
    testImg.onload = () => {
        faviconLink.type = "image/png";
        faviconLink.href = KONFIGURACJA_STRONY.jednostka.sciezkaWlasnegoLogo;
    };
    testImg.onerror = () => {
        faviconLink.type = "image/svg+xml";
        faviconLink.href = DOMYSLNE_LOGO_DATA_URI;
    };
    testImg.src = KONFIGURACJA_STRONY.jednostka.sciezkaWlasnegoLogo;
}

function ustawZastepczyObraz(imgElement, tytul, podtytul) {
    imgElement.onerror = null;
    const svgPlaceholder = `
        <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
            <defs>
                <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#0f172a"/>
                    <stop offset="100%" stop-color="#7f1d1d"/>
                </linearGradient>
            </defs>
            <rect width="800" height="500" fill="url(#bg)"/>
            <circle cx="400" cy="195" r="54" fill="#dc2626" fill-opacity="0.25" stroke="#fbbf24" stroke-width="3"/>
            <path d="M400 162 C414 178, 420 192, 411 208 C407 201, 402 199, 400 204 C396 196, 390 199, 389 208 C380 192, 386 178, 400 162 Z" fill="#ef4444"/>
            <text x="400" y="290" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-weight="bold" font-size="24">${tytul}</text>
            <text x="400" y="325" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="15">${podtytul}</text>
        </svg>
    `;
    imgElement.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svgPlaceholder);
}

/* =====================================================================
   NAWIGACJA MIĘDZY PODSTRONAMI I PRZEWIJANIE DO SEKCJI
   ===================================================================== */
let aktualnaPodstrona = "glowna";
let czyTrwaLadowanie = false;

function przewinDoStatystyk() {
    const sekcjaStatystyk = document.getElementById("statystyka-wyjazdow");
    if (!sekcjaStatystyk) return;

    const wykonajPrzewiniecie = () => {
        sekcjaStatystyk.scrollIntoView({ behavior: "smooth", block: "start" });
        animujStatystyki();
    };

    if (aktualnaPodstrona !== "glowna") {
        nawigujDo("glowna", true);
        setTimeout(wykonajPrzewiniecie, 50);
    } else {
        wykonajPrzewiniecie();
    }
}

function nawigujDo(nazwaPodstrony, pominLoader = false) {
    const docelowaSekcja = document.getElementById(`page-${nazwaPodstrony}`);
    if (!docelowaSekcja) return;

    const mobileMenu = document.getElementById("mobile-menu");
    const mobileIcon = document.getElementById("mobile-menu-icon");
    if (!mobileMenu.classList.contains("hidden")) {
        mobileMenu.classList.add("hidden");
        mobileIcon.classList.remove("fa-xmark");
        mobileIcon.classList.add("fa-bars");
    }

    if (czyTrwaLadowanie) return;

    const wykonajZmiane = () => {
        document.querySelectorAll(".page-section").forEach(sekcja => {
            sekcja.classList.add("hidden");
            sekcja.classList.remove("page-transition");
        });

        docelowaSekcja.classList.remove("hidden");
        void docelowaSekcja.offsetWidth;
        docelowaSekcja.classList.add("page-transition");

        aktualizujAktywneMenu(nazwaPodstrony);
        aktualnaPodstrona = nazwaPodstrony;

        history.replaceState(null, "", `#${nazwaPodstrony}`);
        window.scrollTo({ top: 0, behavior: "instant" });

        if (nazwaPodstrony === "glowna") {
            animujStatystyki();
        }
    };

    if (pominLoader) {
        wykonajZmiane();
        return;
    }

    czyTrwaLadowanie = true;
    const loader = document.getElementById("page-loader");
    loader.classList.remove("opacity-0", "pointer-events-none");
    loader.classList.add("opacity-100");

    setTimeout(() => {
        wykonajZmiane();
        setTimeout(() => {
            loader.classList.remove("opacity-100");
            loader.classList.add("opacity-0", "pointer-events-none");
            czyTrwaLadowanie = false;
        }, 260);
    }, 340);
}

function aktualizujAktywneMenu(aktywna) {
    document.querySelectorAll(".nav-btn").forEach(btn => {
        const cel = btn.getAttribute("data-nav");
        if (cel === "kontakt") return;
        if (cel === aktywna) {
            btn.classList.add("bg-ospRed-50", "text-ospRed-700");
            btn.classList.remove("text-slate-700", "hover:bg-slate-100");
        } else {
            btn.classList.remove("bg-ospRed-50", "text-ospRed-700");
            btn.classList.add("text-slate-700", "hover:bg-slate-100");
        }
    });

    document.querySelectorAll(".nav-btn-mobile").forEach(btn => {
        const cel = btn.getAttribute("data-nav");
        if (cel === aktywna) {
            btn.classList.add("bg-ospRed-50", "text-ospRed-700");
            btn.classList.remove("text-slate-700");
        } else {
            btn.classList.remove("bg-ospRed-50", "text-ospRed-700");
            btn.classList.add("text-slate-700");
        }
    });
}

function przelaczMenuMobilne() {
    const menu = document.getElementById("mobile-menu");
    const ikona = document.getElementById("mobile-menu-icon");
    menu.classList.toggle("hidden");
    if (menu.classList.contains("hidden")) {
        ikona.classList.remove("fa-xmark");
        ikona.classList.add("fa-bars");
    } else {
        ikona.classList.remove("fa-bars");
        ikona.classList.add("fa-xmark");
    }
}

/* =====================================================================
   ANIMACJA LICZNIKÓW STATYSTYK WYJAZDÓW
   ===================================================================== */
function animujStatystyki() {
    const liczniki = document.querySelectorAll(".stat-counter");
    liczniki.forEach(el => {
        const cel = parseInt(el.getAttribute("data-target"), 10) || 0;
        const czasTrwania = 900;
        const start = performance.now();

        function krok(teraz) {
            const postep = Math.min((teraz - start) / czasTrwania, 1);
            const wartosc = Math.floor(postep * cel);
            el.textContent = wartosc;
            if (postep < 1) {
                requestAnimationFrame(krok);
            } else {
                el.textContent = cel;
            }
        }
        requestAnimationFrame(krok);
    });
}

/* =====================================================================
   RENDEROWANIE TREŚCI Z OBIEKTU KONFIGURACJA_STRONY
   ===================================================================== */
function renderujStatystyki() {
    const stat = KONFIGURACJA_STRONY.statystyki;
    document.getElementById("stat-rok").textContent = stat.rok;
    document.getElementById("stat-ogolem").setAttribute("data-target", stat.wyjazdyOgolem);
    document.getElementById("stat-pozary").setAttribute("data-target", stat.pozary);
    document.getElementById("stat-zagrozenia").setAttribute("data-target", stat.miejscoweZagrozenia);
    document.getElementById("stat-inne").setAttribute("data-target", stat.alarmyFalszywe);
    animujStatystyki();
}

function inicjalizujTreśćStrony() {
    const cfg = KONFIGURACJA_STRONY;

    ustawFaviconZakladki();

    const logoHtml = pobierzHtmlLogo();
    document.getElementById("navbar-logo-container").innerHTML = logoHtml;
    document.getElementById("loader-logo-container").innerHTML = logoHtml;
    document.getElementById("footer-logo-container").innerHTML = logoHtml;

    document.getElementById("topbar-address").textContent = cfg.jednostka.adres;
    document.getElementById("hero-address").textContent = `${cfg.jednostka.adres} (woj. łódzkie)`;
    document.getElementById("kontakt-adres").textContent = cfg.jednostka.adres;
    document.getElementById("footer-address").textContent = cfg.jednostka.adres;

    const mailHref = `mailto:${cfg.jednostka.email}`;
    document.getElementById("topbar-email").href = mailHref;
    document.getElementById("topbar-email-text").textContent = cfg.jednostka.email;
    document.getElementById("kontakt-email-link").href = mailHref;
    document.getElementById("kontakt-email-link").textContent = cfg.jednostka.email;
    document.getElementById("footer-email").href = mailHref;
    document.getElementById("footer-email").textContent = cfg.jednostka.email;

    document.getElementById("topbar-fb").href = cfg.jednostka.facebookUrl;
    document.getElementById("hero-fb-btn").href = cfg.jednostka.facebookUrl;
    document.getElementById("kontakt-fb-link").href = cfg.jednostka.facebookUrl;
    document.getElementById("footer-fb").href = cfg.jednostka.facebookUrl;

    renderujStatystyki();
    renderujAktualnosci();
    renderujPojazdy();
    renderujGalerie("wszystkie");
    renderujPliki();
}

function renderujAktualnosci() {
    const lista = KONFIGURACJA_STRONY.aktualnosci;
    const kontenerPelny = document.getElementById("aktualnosci-lista");
    const kontenerHome = document.getElementById("home-news-preview");

    const generujKarte = (wpis) => `
        <article class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col">
            <div class="relative h-56 sm:h-60 bg-ospNavy-950 overflow-hidden flex items-center justify-center">
                <img src="${wpis.zdjecie}" alt="${wpis.tytul}" class="osp-photo-fit hover:scale-105 transition-transform duration-500" onerror="ustawZastepczyObraz(this, 'AKTUALNOŚCI OSP CIELĄDZ', '${wpis.zdjecie}')">
                <span class="absolute top-3 left-3 px-3 py-1 bg-ospRed-600 text-white text-xs font-bold rounded-lg shadow">
                    ${wpis.kategoria}
                </span>
            </div>
            <div class="p-6 flex-grow flex flex-col justify-between">
                <div>
                    <div class="text-xs text-slate-400 font-medium mb-2 flex items-center">
                        <i class="fa-regular fa-calendar mr-1.5 text-ospRed-500"></i> ${wpis.data}
                    </div>
                    <h3 class="font-display text-xl font-bold text-ospNavy-900 leading-snug mb-2">
                        ${wpis.tytul}
                    </h3>
                    <p class="text-slate-600 text-sm line-clamp-3">
                        ${wpis.skrot}
                    </p>
                </div>
                <div class="pt-5 mt-4 border-t border-slate-100">
                    <button onclick="otworzArtykulModal(${wpis.id})" class="text-sm font-semibold text-ospRed-600 hover:text-ospRed-700 inline-flex items-center">
                        Czytaj więcej <i class="fa-solid fa-arrow-right ml-1.5 text-xs"></i>
                    </button>
                </div>
            </div>
        </article>
    `;

    kontenerPelny.innerHTML = lista.map(generujKarte).join("");
    kontenerHome.innerHTML = lista.slice(0, 3).map(generujKarte).join("");
}

function otworzArtykulModal(id) {
    const wpis = KONFIGURACJA_STRONY.aktualnosci.find(a => a.id === id);
    if (!wpis) return;

    const modalContent = document.getElementById("modal-content");
    modalContent.innerHTML = `
        <div class="bg-ospNavy-950 flex items-center justify-center">
            <img src="${wpis.zdjecie}" alt="${wpis.tytul}" class="osp-photo-modal-fit" onerror="ustawZastepczyObraz(this, 'OSP KSRG CIELĄDZ', '${wpis.zdjecie}')">
        </div>
        <div class="p-6 sm:p-8 space-y-4">
            <div class="flex items-center space-x-3 text-xs">
                <span class="px-2.5 py-1 bg-ospRed-600 text-white font-bold rounded-md">${wpis.kategoria}</span>
                <span class="text-slate-500 font-medium"><i class="fa-regular fa-calendar mr-1"></i> ${wpis.data}</span>
            </div>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-ospNavy-900">${wpis.tytul}</h2>
            <p class="text-slate-700 leading-relaxed text-sm sm:text-base whitespace-pre-line">${wpis.tresc || wpis.skrot}</p>
        </div>
    `;
    pokazModal();
}

function renderujPojazdy() {
    const kontener = document.getElementById("pojazdy-lista");
    kontener.innerHTML = KONFIGURACJA_STRONY.pojazdy.map(woz => `
        <div class="bg-white rounded-2xl border ${woz.wycofany ? 'border-amber-300/90 bg-amber-50/15' : 'border-slate-200'} overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12">
            <div class="lg:col-span-5 bg-ospNavy-950 relative h-64 sm:h-80 lg:h-auto min-h-[260px] flex items-center justify-center">
                <img src="${woz.zdjecie}" alt="${woz.nazwa}" class="osp-photo-fit ${woz.wycofany ? 'sepia-[.15]' : ''}" onerror="ustawZastepczyObraz(this, '${woz.podwozie}', 'Dodaj zdjęcie: ${woz.zdjecie}')">
                <div class="absolute top-4 left-4 ${woz.wycofany ? 'bg-amber-600' : 'bg-ospRed-600'} text-white font-display font-bold px-3.5 py-1.5 rounded-xl text-sm shadow-lg tracking-wider inline-flex items-center">
                    ${woz.wycofany ? '<i class="fa-solid fa-clock-rotate-left mr-2"></i>' : ''}
                    ${woz.oznaczenieOperacyjne}
                </div>
            </div>
            <div class="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                <div>
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <h2 class="font-display text-2xl font-bold text-ospNavy-900 uppercase">${woz.nazwa}</h2>
                        ${woz.wycofany ? '<span class="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">Wycofany z podziału bojowego</span>' : '<span class="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">W podziale bojowym</span>'}
                    </div>
                    <p class="text-slate-600 text-sm mt-2 leading-relaxed">${woz.opis}</p>
                    
                    <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-5">
                        <div class="bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                            <span class="block text-[11px] uppercase text-slate-400 font-bold">Podwozie</span>
                            <span class="text-xs sm:text-sm font-bold text-slate-800">${woz.podwozie}</span>
                        </div>
                        <div class="bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                            <span class="block text-[11px] uppercase text-slate-400 font-bold">Rok produkcji</span>
                            <span class="text-xs sm:text-sm font-bold text-slate-800">${woz.rokProdukcji} r.</span>
                        </div>
                        <div class="bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                            <span class="block text-[11px] uppercase text-slate-400 font-bold">Zbiornik wody</span>
                            <span class="text-xs sm:text-sm font-bold text-blue-700">${woz.zbiornikWody}</span>
                        </div>
                        ${woz.zbiornikPiany ? `
                        <div class="bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                            <span class="block text-[11px] uppercase text-slate-400 font-bold">Zbiornik piany</span>
                            <span class="text-xs sm:text-sm font-bold text-amber-700">${woz.zbiornikPiany}</span>
                        </div>` : ''}
                        <div class="bg-slate-50 p-3 rounded-xl border border-slate-200/80 ${woz.zbiornikPiany ? 'col-span-2' : 'col-span-2 sm:col-span-3'}">
                            <span class="block text-[11px] uppercase text-slate-400 font-bold">Wydajność autopompy / pompy</span>
                            <span class="text-xs sm:text-sm font-bold text-slate-800">${woz.wydajnoscAutopompy}</span>
                        </div>
                    </div>
                </div>

                <div class="pt-4 border-t border-slate-100">
                    <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                        ${woz.wycofany ? 'Historyczne wyposażenie pojazdu:' : 'Wybrane wyposażenie na pojeździe:'}
                    </h3>
                    <ul class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700">
                        ${woz.wyposazenie.map(item => `
                            <li class="flex items-start space-x-2">
                                <i class="fa-solid fa-check ${woz.wycofany ? 'text-amber-600' : 'text-ospRed-600'} mt-0.5"></i>
                                <span>${item}</span>
                            </li>
                        `).join("")}
                    </ul>
                </div>
            </div>
        </div>
    `).join("");
}

function renderujGalerie(kategoria) {
    const siatka = document.getElementById("galeria-siatka");
    const zdjecia = KONFIGURACJA_STRONY.galeria
        .map((z, oryginalnyIndex) => ({ ...z, oryginalnyIndex }))
        .filter(z => kategoria === "wszystkie" || z.kategoria === kategoria);

    siatka.innerHTML = zdjecia.map(foto => `
        <div onclick="otworzZdjecieModal(${foto.oryginalnyIndex})" class="group relative bg-ospNavy-950 rounded-2xl overflow-hidden shadow-sm border border-slate-200 h-64 sm:h-72 cursor-pointer flex items-center justify-center">
            <img src="${foto.sciezka}" alt="${foto.tytul}" class="osp-photo-fit group-hover:scale-105 transition-transform duration-500" onerror="ustawZastepczyObraz(this, '${foto.tytul}', 'Plik: ${foto.sciezka}')">
            <div class="absolute inset-0 bg-gradient-to-t from-ospNavy-950/90 via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-5 pointer-events-none">
                <span class="text-[11px] font-bold uppercase tracking-wider text-ospGold-400">${foto.opisKategorii}</span>
                <h3 class="text-white font-semibold text-base mt-0.5">${foto.tytul}</h3>
            </div>
            <div class="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <i class="fa-solid fa-magnifying-glass-plus text-sm"></i>
            </div>
        </div>
    `).join("");
}

function filtrujGalerie(kategoria) {
    document.querySelectorAll(".gal-filter-btn").forEach(btn => {
        if (btn.getAttribute("data-cat") === kategoria) {
            btn.classList.add("bg-ospRed-600", "text-white", "shadow-sm");
            btn.classList.remove("bg-white", "text-slate-700", "border", "border-slate-200");
        } else {
            btn.classList.remove("bg-ospRed-600", "text-white", "shadow-sm");
            btn.classList.add("bg-white", "text-slate-700", "border", "border-slate-200");
        }
    });
    renderujGalerie(kategoria);
}

function otworzZdjecieModal(index) {
    const foto = KONFIGURACJA_STRONY.galeria[index];
    if (!foto) return;

    const modalContent = document.getElementById("modal-content");
    modalContent.innerHTML = `
        <div class="bg-ospNavy-950 flex items-center justify-center">
            <img src="${foto.sciezka}" alt="${foto.tytul}" class="osp-photo-modal-fit" onerror="ustawZastepczyObraz(this, '${foto.tytul}', 'Wstaw zdjęcie do folderu: ${foto.sciezka}')">
        </div>
        <div class="p-5 bg-white flex items-center justify-between">
            <div>
                <span class="text-xs font-bold uppercase text-ospRed-600">${foto.opisKategorii}</span>
                <h3 class="font-display text-xl font-bold text-ospNavy-900">${foto.tytul}</h3>
            </div>
        </div>
    `;
    pokazModal();
}

function renderujPliki() {
    const kontener = document.getElementById("pliki-lista");
    kontener.innerHTML = KONFIGURACJA_STRONY.pliki.map(plik => `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm hover:border-ospRed-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="flex items-start space-x-4">
                <div class="w-12 h-12 rounded-xl bg-red-50 text-ospRed-600 flex items-center justify-center flex-shrink-0 text-2xl border border-red-100">
                    <i class="fa-solid fa-file-pdf"></i>
                </div>
                <div>
                    <h3 class="font-display text-lg sm:text-xl font-bold text-ospNavy-900">${plik.tytul}</h3>
                    <p class="text-slate-600 text-sm mt-1 leading-relaxed">${plik.opis}</p>
                    <div class="flex items-center space-x-3 mt-2 text-xs text-slate-400 font-medium">
                        <span>${plik.rozmiar}</span>
                        <span>•</span>
                        <span class="font-mono text-slate-500">${plik.sciezkaPliku}</span>
                    </div>
                </div>
            </div>
            <div class="flex-shrink-0">
                <a href="${plik.sciezkaPliku}" download="${plik.nazwaDoPobrania}" class="w-full sm:w-auto px-5 py-3 bg-ospRed-600 hover:bg-ospRed-700 text-white font-semibold rounded-xl text-sm inline-flex items-center justify-center shadow-sm transition-colors">
                    <i class="fa-solid fa-download mr-2"></i> Pobierz PDF
                </a>
            </div>
        </div>
    `).join("");
}

/* =====================================================================
   OBSŁUGA MODALA I FORMULARZA KONTAKTOWEGO
   ===================================================================== */
function pokazModal() {
    const modal = document.getElementById("custom-modal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
}

function ukryjModal() {
    const modal = document.getElementById("custom-modal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}

function zamknijModal(event) {
    if (event.target.id === "custom-modal") {
        ukryjModal();
    }
}

function wyslijFormularzKontaktowy(event) {
    event.preventDefault();
    const imie = document.getElementById("cf-name").value.trim();
    const kontakt = document.getElementById("cf-email").value.trim();
    const temat = document.getElementById("cf-topic").value;
    const wiadomosc = document.getElementById("cf-message").value.trim();

    const odbiorca = KONFIGURACJA_STRONY.jednostka.email;
    const subject = encodeURIComponent(`[Strona OSP Cielądz] ${temat} - ${imie}`);
    const body = encodeURIComponent(
        `Nadawca: ${imie}\nKontakt zwrotny: ${kontakt}\nTemat: ${temat}\n\nTreść wiadomości:\n${wiadomosc}`
    );

    const feedback = document.getElementById("cf-feedback");
    feedback.classList.remove("hidden");

    window.location.href = `mailto:${odbiorca}?subject=${subject}&body=${body}`;
}

/* =====================================================================
   START APLIKACJI PO ZAŁADOWANIU STRONY
   ===================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("footer-year").textContent = new Date().getFullYear();
    inicjalizujTreśćStrony();

    const hash = window.location.hash.replace("#", "");
    const dozwolonePodstrony = ["glowna", "aktualnosci", "pojazdy", "galeria", "pliki", "kontakt"];
    if (dozwolonePodstrony.includes(hash)) {
        nawigujDo(hash, true);
    } else {
        nawigujDo("glowna", true);
    }
});