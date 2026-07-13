import foto1 from "../image/zhafran.jpeg";
import foto2 from "../image/zhafran2.jpeg";
import foto3 from "../image/zhafran3.jpeg";
import foto4 from "../image/zhafran4.jpeg";

export default function gallery() {
    return `
<section
id="gallery"
class="py-24 bg-emerald-950">

<div class="max-w-6xl mx-auto px-6">

    <div
    class="text-center mb-14"
    data-aos="fade-up">

        <p class="uppercase tracking-[5px] text-yellow-300">
            Gallery
        </p>

        <h2 class="title text-5xl text-white mt-3">
            Momen Terindah
        </h2>

    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

        <img
            src="${foto1}"
            class="gallery-image rounded-3xl shadow-xl cursor-pointer hover:scale-105 duration-300 object-cover w-full h-[500px]"
            alt="Gallery 1">

        <img
            src="${foto2}"
            class="gallery-image rounded-3xl shadow-xl cursor-pointer hover:scale-105 duration-300 object-cover w-full h-[500px]"
            alt="Gallery 2">

        <img
            src="${foto3}"
            class="gallery-image rounded-3xl shadow-xl cursor-pointer hover:scale-105 duration-300 object-cover w-full h-[500px]"
            alt="Gallery 3">

        <img
            src="${foto4}"
            class="gallery-image rounded-3xl shadow-xl cursor-pointer hover:scale-105 duration-300 object-cover w-full h-[500px]"
            alt="Gallery 4">

    </div>

</div>

</section>

<!-- LIGHTBOX -->

<div
id="lightbox"
class="fixed inset-0 bg-black/90 hidden items-center justify-center z-[999] p-5">

    <button
    id="closeLightbox"
    class="absolute top-5 right-8 text-white text-5xl hover:text-yellow-300">

        &times;

    </button>

    <img
    id="lightboxImage"
    class="max-w-full max-h-full rounded-2xl shadow-2xl">

</div>
`;
}