export default function gift() {
    return `
<section
id="gift"
class="py-24 bg-gradient-to-b from-emerald-900 to-emerald-950">

<div class="max-w-5xl mx-auto px-6">

    <div
    class="text-center"
    data-aos="fade-up">

        <p class="uppercase tracking-[6px] text-yellow-300">
            Wedding Gift
        </p>

        <h2 class="title text-5xl text-white mt-4">
            Hadiah & Doa
        </h2>

        <p class="text-gray-300 mt-6 max-w-2xl mx-auto leading-8">

            Kehadiran serta doa restu Bapak/Ibu/Saudara/i
            merupakan hadiah terindah bagi kami.

            Apabila berkenan memberikan tanda kasih,
            dapat melalui rekening berikut.

        </p>

    </div>

    <div
    class="mt-16 bg-white rounded-3xl shadow-2xl p-10 text-center"
    data-aos="zoom-in">

        <i class="fa-solid fa-building-columns text-5xl text-yellow-500"></i>

        <h3 class="text-3xl font-bold text-emerald-900 mt-6">

            Bank Mandiri

        </h3>

        <p
        id="rekening"
        class="text-4xl font-bold mt-6 tracking-widest">

            1080024617327

        </p>

        <p class="text-gray-600 mt-4">

            a.n. Zahra Nur Syakila BK

        </p>

        <button
        id="copyRekening"
        class="mt-8 bg-yellow-400 hover:bg-yellow-500 px-8 py-4 rounded-full font-bold transition">

            📋 Copy Nomor Rekening

        </button>

    </div>

</div>

</section>
`;
}