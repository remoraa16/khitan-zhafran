import photo from "../image/zhafran3.jpeg";

export default function about(){

return`

<section
id="about"
class="py-24 bg-emerald-950 text-white"
>

<div
class="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center"
>

<div
data-aos="fade-right"
>

<img
src="${photo}"
class="rounded-3xl shadow-2xl w-full"
/>

</div>

<div
data-aos="fade-left"
>

<p class="uppercase tracking-[5px] text-yellow-300 mb-4">

Assalamu'alaikum Wr. Wb.

</p>

<h2
class="title text-5xl text-yellow-300 mb-8"
>

Walimatul Khitan

</h2>

<p class="leading-9 text-gray-300">

Dengan memohon rahmat dan ridho Allah SWT.

Kami bermaksud mengundang
Bapak/Ibu/Saudara/i
untuk menghadiri acara
Khitanan putra kami.

</p>

<h3
class="text-4xl font-bold mt-10"
>

Zhafran Raditya Athalla BK

</h3>

</div>

</div>

</section>

`;

}