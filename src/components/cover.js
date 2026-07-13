import foto from "../image/zhafran3.jpeg";

export default function cover() {
    return `
<div
id="cover"
class="fixed inset-0 z-50 flex items-center justify-center bg-emerald-950 overflow-hidden">

<img
src="${foto}"
class="absolute inset-0 w-full h-full object-cover opacity-30">

<div class="absolute inset-0 bg-black/60"></div>

<div class="relative text-center px-6">

<p class="uppercase tracking-[6px] text-yellow-300 mb-4">
Walimatul Khitan
</p>

<h1 class="text-5xl md:text-7xl text-white font-bold">
Zhafran
</h1>

<h2 class="text-3xl text-yellow-300 mt-3">
Raditya Athalla BK
</h2>

<p class="text-gray-200 mt-8">
    Kepada Yth.
</p>

<h3
id="guestName"
class="text-white text-2xl md:text-3xl font-semibold mt-3">
    Bapak / Ibu / Saudara/i
</h3>

<button

id="openInvitation"

class="mt-10 bg-yellow-400 hover:bg-yellow-500 text-emerald-950 px-8 py-4 rounded-full font-bold shadow-xl transition"

>

💌 Buka Undangan

</button>

</div>

</div>
`;
}