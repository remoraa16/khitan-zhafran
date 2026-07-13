import heroImage from "../image/zhafran.jpeg";

export default function hero() {
    return `
<section
id="hero"
class="relative min-h-screen flex items-center justify-center overflow-hidden">

    <img
        src="${heroImage}"
        class="absolute inset-0 w-full h-full object-cover scale-110">

    <div
        class="absolute inset-0 bg-gradient-to-b from-black/70 via-emerald-950/60 to-emerald-950">
    </div>

    <div
        class="relative z-10 max-w-4xl text-center px-6"
        data-aos="fade-up">

        <p class="uppercase tracking-[8px] text-yellow-300 text-sm">

            Walimatul Khitan

        </p>

        <div class="w-24 h-1 bg-yellow-300 mx-auto my-8 rounded-full"></div>

        <h1 class="title text-6xl md:text-8xl text-white">

            Zhafran

        </h1>

        <h2 class="title text-4xl md:text-6xl text-yellow-300 mt-3">

            Raditya Athalla BK

        </h2>

        <p class="mt-10 text-gray-200 text-lg">

            Putra Kesayangan dari

        </p>

        <p class="text-white text-2xl leading-10 mt-4">

            <strong>Ibu Rury Siska</strong>

            <br>

            &

            <br>

            <strong>Bapak Eri Juanda Rudi BK</strong>

        </p>

        <div
            class="mt-12 inline-block border border-yellow-300 rounded-full px-8 py-4">

            <span class="text-yellow-300">

                Sabtu, 18 Juli 2026

            </span>

        </div>

    </div>

</section>
`;
}