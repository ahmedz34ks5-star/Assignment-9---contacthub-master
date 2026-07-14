//--------------variables-------------------
var themeToggle = document.getElementById("theme-toggle-button");
var navLinks = document.querySelectorAll(".nav-links a");
var navTabs = document.getElementById("portfolio");
var filters = document.querySelectorAll(".portfolio-filter");
var items = document.querySelectorAll(".portfolio-item");
let settingsSidebar = document.getElementById("settings-sidebar");
let settingsToggle = document.getElementById("settings-toggle");
let closeSettings = document.getElementById("close-settings");
let themeColorsGrid = document.getElementById("theme-colors-grid");
let colors = [
    { primary: "#38BDF8", secondary: "#06B6D4" },
    { primary: "#34D399", secondary: "#10B981" },
    { primary: "#FF5F6D", secondary: "#F97316" },
    { primary: "#8B5CF6", secondary: "#6366F1" },
    { primary: "#F59E0B", secondary: "#F97316" },
    { primary: "#F43F5E", secondary: "#EF4444" }
];
let defaultTheme = {
    primary: "#6366f1",
    secondary: "#8b5cf6",
    accent: "#ec4899"
};
let carousel = document.getElementById("testimonials-carousel");
let cards = Array.from(document.querySelectorAll(".testimonial-card"));
let nextBtn = document.getElementById("next-testimonial");
let prevBtn = document.getElementById("prev-testimonial");
let currentIndex = 0;
const fontButtons = document.querySelectorAll(".font-option");

//----------------functions-------------------------

function toggleTheme() {
    document.documentElement.classList.toggle("dark");

    if (document.documentElement.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");
    } else {

        localStorage.setItem("theme", "light");
    }
}

function changeColorOfActiveLink() {
    var currentSection = "";

    for (var i = 0; i < navLinks.length; i++) {

        var link = navLinks[i];
        var section = document.querySelector(link.getAttribute("href"));

        if (!section) continue;

        var sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop) {
            currentSection = link.getAttribute("href").replace("#", "");
        }
    }

    for (var j = 0; j < navLinks.length; j++) {

        var link2 = navLinks[j];

        link2.style.color = "";
        if (link2.getAttribute("href") === `#${currentSection}`) {

            const primaryColor = getComputedStyle(
                document.documentElement
            ).getPropertyValue("--color-primary");

            link2.style.color = primaryColor;
        }
    }
}

function chooseWhichNavTabs() {

    for (var i = 0; i < filters.length; i++) {
        var btn = filters[i];

        btn.addEventListener("click", function () {

            var filter = this.getAttribute("data-filter");

            for (var j = 0; j < filters.length; j++) {

                filters[j].classList.remove(
                    "active",
                    "bg-linear-to-r",
                    "from-primary",
                    "to-secondary",
                    "text-white"
                );

                filters[j].classList.add(
                    "bg-white",
                    "dark:bg-slate-800",
                    "text-slate-600",
                    "dark:text-slate-300"
                );

                filters[j].setAttribute("aria-pressed", "false");
            }
            this.classList.add("active");
            this.setAttribute("aria-pressed", "true");
            this.classList.remove(
                "bg-white",
                "dark:bg-slate-800",
                "text-slate-600",
                "dark:text-slate-300"
            );

            this.classList.add(
                "bg-linear-to-r",
                "from-primary",
                "to-secondary",
                "text-white"
            );

            for (var k = 0; k < items.length; k++) {
                var item = items[k];
                var category = item.getAttribute("data-category");
                if (filter === "all" || filter === category) {
                    item.style.display = "block";
                } else {
                    item.style.display = "none";
                }
            }
        });
    }
}

function sidebarSetting() {

    const isOpen =
        !settingsSidebar.classList.contains("translate-x-full");

    if (isOpen) {

        settingsSidebar.classList.add("translate-x-full");
        settingsSidebar.setAttribute("aria-hidden", "true");
        settingsToggle.setAttribute("aria-expanded", "false");

        settingsToggle.style.right = "0";

    } else {

        settingsSidebar.classList.remove("translate-x-full");
        settingsSidebar.setAttribute("aria-hidden", "false");
        settingsToggle.setAttribute("aria-expanded", "true");

        settingsToggle.style.right = "20rem";
    }
}

function chooseColorTheme() {

    themeColorsGrid.innerHTML = "";

    for (let i = 0; i < colors.length; i++) {

        const button = document.createElement("button");

        button.className =
            "w-12 h-12 rounded-full border-2 border-slate-200 shadow cursor-pointer transition-transform hover:scale-110";

        button.style.background = `
            linear-gradient(
                135deg,
                ${colors[i].primary},
                ${colors[i].secondary}
            )
        `;

        button.addEventListener("click", function () {

            document.documentElement.style.setProperty(
                "--color-primary",
                colors[i].primary
            );

            document.documentElement.style.setProperty(
                "--color-secondary",
                colors[i].secondary
            );

            document.documentElement.style.setProperty(
                "--color-accent",
                colors[i].primary
            );

        });

        themeColorsGrid.appendChild(button);
    }
}

function updateCarousel() {

    const cardWidth = cards[0].offsetWidth;

    carousel.style.transform =
        `translateX(${currentIndex * cardWidth}px)`;
}

nextBtn.addEventListener("click", function () {

    if (currentIndex < cards.length - 3) {
        currentIndex++;
    } else {
        currentIndex = 0;
    }

    updateCarousel();
});

prevBtn.addEventListener("click", function () {

    if (currentIndex > 0) {
        currentIndex--;
    } else {
        currentIndex = cards.length - 3;
    }

    updateCarousel();
});

window.addEventListener("resize", updateCarousel);

function resetSettings() {


    document.getElementById("reset-settings")
        .addEventListener("click", function () {

            document.documentElement.style.setProperty(
                "--color-primary",
                defaultTheme.primary
            );

            document.documentElement.style.setProperty(
                "--color-secondary",
                defaultTheme.secondary
            );

            document.documentElement.style.setProperty(
                "--color-accent",
                defaultTheme.accent
            );

        });
}

function fontOptions() {
    for (let i = 0; i < fontButtons.length; i++) {

        fontButtons[i].addEventListener("click", function () {

            const selectedFont = this.dataset.font;

            document.body.classList.remove(
                "font-tajawal",
                "font-cairo",
                "font-alexandria"
            );

            if (selectedFont === "alexandria") {
                document.body.classList.add("font-alexandria");
            }

            else if (selectedFont === "tajawal") {
                document.body.classList.add("font-tajawal");
            }

            else if (selectedFont === "cairo") {
                document.body.classList.add("font-cairo");
            }

        });

    }
}
function scrollToTop() {

    const scrollToTopBtn = document.getElementById("scroll-to-top");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {

            scrollToTopBtn.classList.remove(
                "opacity-0",
                "invisible"
            );

            scrollToTopBtn.classList.add(
                "opacity-100",
                "visible"
            );

        } else {

            scrollToTopBtn.classList.add(
                "opacity-0",
                "invisible"
            );

            scrollToTopBtn.classList.remove(
                "opacity-100",
                "visible"
            );
        }
    });

    scrollToTopBtn.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });
}
//-------------------- callingFunctions--------------------------------------

themeToggle.addEventListener("click", toggleTheme);
window.addEventListener("scroll", changeColorOfActiveLink);
closeSettings.addEventListener("click", sidebarSetting);
chooseWhichNavTabs();
chooseColorTheme();
updateCarousel();
resetSettings();
fontOptions();
scrollToTop();
