function mulaiBelajar(){

    alert(
    "Selamat datang di Digital Shield Academy! Mari belajar keamanan digital."
    );

}



function jawaban(benar){


let hasil = document.getElementById("hasil");


if(benar){

    hasil.innerHTML =
    "✅ Benar! Password kuat membantu menjaga keamanan akun.";

}

else{

    hasil.innerHTML =
    "❌ Salah! Gunakan password berbeda dan lebih aman.";

}


}