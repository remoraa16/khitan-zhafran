import "../css/style.css";

import "@fontsource/poppins";
import "@fontsource/playfair-display";
import "@fortawesome/fontawesome-free/css/all.min.css";

import hero from "../components/hero";
import about from "../components/about";
import countdown from "../components/countdown";
import event from "../components/event";
import gallery from "../components/gallery";
import footer from "../components/footer";
import cover from "../components/cover";
import musicButton from "../components/musicButton";
import islamic from "../components/islamic";
import gift from "../components/gift";
import guestbook from "../components/guestbook";

import AOS from "aos";
import "aos/dist/aos.css";

import music from "../music/salla-alayka.mp3";

document.querySelector("#app").innerHTML = `
${cover()}
${hero()}
${about()}
${islamic()}
${countdown()}
${event()}
${gallery()}
${gift()}
${guestbook()}
${footer()}
${musicButton()}
`;

AOS.init({
    duration:1000,
    once:true
});

const target = new Date("2026-07-18T12:00:00").getTime();

setInterval(() => {
  const now = new Date().getTime();
  const distance = target - now;

  document.getElementById("days").innerText = Math.floor(distance / (1000 * 60 * 60 * 24));
  document.getElementById("hours").innerText = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  document.getElementById("minutes").innerText = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  document.getElementById("seconds").innerText = Math.floor((distance % (1000 * 60)) / 1000);
}, 1000);

const audio = new Audio(music);

audio.loop = true;
audio.volume = .4;

const openBtn = document.getElementById("openInvitation");

openBtn.addEventListener("click", () => {

    audio.play();

    const cover = document.getElementById("cover");

    cover.classList.add(
        "opacity-0",
        "pointer-events-none"
    );

    setTimeout(() => {
        cover.remove();
    }, 700);

    document.getElementById("about").scrollIntoView({
        behavior: "smooth"
    });

});

const musicBtn = document.getElementById("musicButton");
const musicIcon = document.getElementById("musicIcon");

musicBtn.addEventListener("click", () => {

    if(audio.paused){

        audio.play();

        musicIcon.classList.add("animate-spin-slow");

    }else{

        audio.pause();

        musicIcon.classList.remove("animate-spin-slow");
    }

});

// =======================
// LIGHTBOX
// =======================

const galleryImages = document.querySelectorAll(".gallery-image");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const closeLightbox = document.getElementById("closeLightbox");

galleryImages.forEach(img => {

    img.addEventListener("click", () => {

        lightbox.classList.remove("hidden");
        lightbox.classList.add("flex");

        lightboxImage.src = img.src;

        document.body.style.overflow = "hidden";

    });

});

closeLightbox.addEventListener("click", () => {

    lightbox.classList.add("hidden");
    lightbox.classList.remove("flex");

    document.body.style.overflow = "auto";

});

lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {

        lightbox.classList.add("hidden");
        lightbox.classList.remove("flex");

        document.body.style.overflow = "auto";

    }

});

// =======================
// NAMA TAMU DINAMIS
// =======================

const params = new URLSearchParams(window.location.search);

const guest = params.get("to");

if (guest) {

    document.getElementById("guestName").textContent =
        decodeURIComponent(guest);

}

const copyBtn = document.getElementById("copyRekening");

if (copyBtn) {

    copyBtn.addEventListener("click", () => {

        const rekening =
            document.getElementById("rekening").textContent;

        navigator.clipboard.writeText(rekening);

        copyBtn.innerHTML = "✅ Nomor Rekening Disalin";

        setTimeout(() => {

            copyBtn.innerHTML = "📋 Copy Nomor Rekening";

        }, 2000);

    });

}

// ======================
// GUEST BOOK
// ======================

const wishList = document.getElementById("wishList");

function loadWish(){

    const data = JSON.parse(localStorage.getItem("wish")) || [];

    wishList.innerHTML = "";

    data.reverse().forEach(item=>{

        wishList.innerHTML += `

        <div class="bg-white rounded-2xl p-6 shadow">

            <h4 class="font-bold text-emerald-900 text-lg">
                ${item.name}
            </h4>

            <p class="text-gray-600 mt-3 leading-7">
                ${item.message}
            </p>

        </div>

        `;

    });

}

loadWish();

document.getElementById("sendWish").addEventListener("click",()=>{

    const name=document.getElementById("guestName").value.trim();

    const message=document.getElementById("guestMessage").value.trim();

    if(!name || !message){

        alert("Silakan isi nama dan ucapan.");

        return;

    }

    const data=JSON.parse(localStorage.getItem("wish")) || [];

    data.push({

        name,
        message

    });

    localStorage.setItem("wish",JSON.stringify(data));

    document.getElementById("guestName").value="";

    document.getElementById("guestMessage").value="";

    loadWish();

});