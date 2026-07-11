export default function countdown() {
    return `
<section
id="countdown"
class="py-24 bg-gradient-to-b from-emerald-900 to-emerald-950">

<div class="max-w-6xl mx-auto px-6">

    <div
        class="text-center mb-14"
        data-aos="fade-up">

        <p class="uppercase tracking-[6px] text-yellow-300">
            Menuju Hari Bahagia
        </p>

        <h2 class="title text-5xl text-white mt-4">
            Countdown
        </h2>

    </div>

    <div
        class="grid grid-cols-2 md:grid-cols-4 gap-6">

        <div class="count-card">

            <h3 id="days" class="count-number">0</h3>

            <p class="count-text">
                Hari
            </p>

        </div>

        <div class="count-card">

            <h3 id="hours" class="count-number">0</h3>

            <p class="count-text">
                Jam
            </p>

        </div>

        <div class="count-card">

            <h3 id="minutes" class="count-number">0</h3>

            <p class="count-text">
                Menit
            </p>

        </div>

        <div class="count-card">

            <h3 id="seconds" class="count-number">0</h3>

            <p class="count-text">
                Detik
            </p>

        </div>

    </div>

</div>

</section>
`;
}