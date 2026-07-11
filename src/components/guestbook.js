export default function guestbook() {
    return `
<section id="guestbook" class="py-24 bg-emerald-900">

    <div class="max-w-5xl mx-auto px-6">

        <div class="text-center mb-12">

            <p
                class="uppercase tracking-[5px] text-yellow-300"
                data-aos="fade-up">

                Ucapan Terbaik

            </p>

            <h2
                class="text-5xl font-bold text-white mt-3"
                data-aos="fade-up">

                Ucapan & Doa

            </h2>

            <p
                class="text-gray-300 mt-5"
                data-aos="fade-up">

                Tinggalkan doa terbaik untuk Zhafran.

            </p>

        </div>

        <div
            class="bg-white rounded-3xl shadow-xl p-8"
            data-aos="zoom-in">

            <input
                id="guestName"
                type="text"
                placeholder="Nama"
                class="w-full border rounded-xl px-5 py-4 mb-4 outline-none">

            <textarea
                id="guestMessage"
                rows="5"
                placeholder="Tulis ucapan dan doa..."
                class="w-full border rounded-xl px-5 py-4 outline-none"></textarea>

            <button
                id="sendWish"
                class="mt-5 w-full bg-yellow-400 hover:bg-yellow-500 text-emerald-900 font-bold py-4 rounded-xl transition">

                Kirim Ucapan

            </button>

        </div>

        <div
            id="wishList"
            class="mt-10 space-y-5">

        </div>

    </div>

</section>
`;
}