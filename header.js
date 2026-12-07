// je vais récupérer le header dans le document
let header = document.querySelector("header")
// je vais avoir besoin de recuperer la banière
let ban = document.querySelector(".hero")
// j'écoute l'utilisateur qui est en train de scroller
window.addEventListener("scroll",()=>{
//console.log("j'ai scrollé")
//si tu as scrollé au dela de la hauteur de la banière (en dessous du hero)
if(windows.scrolly > ban.clientHeight){ 
    // je rajoute une classe de bg au header
    header.classlist.addEventListener("header-color")
}else{
    //SINON je retire la classe qui colore le header
    header.classlist.removeEventListener("header-color")
}