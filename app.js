const inputEl = document.querySelector("#input");
const btnEl= document.querySelector("#genrateBtn");
const image = document.querySelector(".image");

const qrgenerate= async (text)=>{
    if (text=="") {
        alert("please Enter text");
        return;
    };
    image.innerHTML = "<h3>Loading......</h3>";
    try {
        const img = document.createElement("img");  
        img.src=`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${text}`;
        image.innerHTML="";
        image.appendChild(img);
        console.log("QR code")
    } catch (error) {
       alert(error); 
    }
 
}
inputEl.addEventListener("keyup",()=>{
    if(!inputEl.value.trim()){
        image.innerHTML="";
    }

});
btnEl.addEventListener("click",()=>{
    qrgenerate(inputEl.value)
});
