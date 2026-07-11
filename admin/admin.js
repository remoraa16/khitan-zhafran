const guestInput = document.getElementById("guestName");

const generateBtn = document.getElementById("generateBtn");

const result = document.getElementById("result");

const copyBtn = document.getElementById("copyBtn");

generateBtn.addEventListener("click",()=>{

    const name = guestInput.value.trim();

    if(name===""){

        alert("Isi nama tamu dulu!");

        return;

    }

    const url =
`https://khitan-zhafran.vercel.app/?to=${encodeURIComponent(name)}`;

    result.value = url;

});

copyBtn.addEventListener("click",()=>{

    if(result.value===""){

        alert("Belum ada link.");

        return;

    }

    navigator.clipboard.writeText(result.value);

    alert("Link berhasil dicopy!");

});