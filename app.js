document.addEventListener('DOMContentLoaded', () => { 

const contact = document.getElementById("whatsapp")

contact.addEventListener('click',()=>{

   const phone = "573008570043"
    const message = "Hola, quiero una asesoría gratuita. Tengo una idea de proyecto y me gustaría que me ayuden a desarrollarla desde cero.";

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url,"_blank");


    console.log('con cariño dev')
})


});
