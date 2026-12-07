// Je vais chercher TOUS les carres dans le document

// je les stocke

let divs = document.querySelectorAll(".carre")
console.log(divs)

// j'attrape les divs une par une :
// pour chaque div :
divs.forEach(div =>{
// *je lui pose un écouteur //d'évènement click
    div.addEventListener("click", () => {
        // si il y en a deja une qui a la classe bg-green:
        let selectionee=document.querySelector(".bg")
        if (selectionee){
        // je lui enlève   
        selectionee.classList.remove("bg") 
        }
        // a cette etape div représente la div sur laquelle j'ai cliqué
        div.classList.toggle("bg")
        console.log(div)
    })  
})
    
    /* au click : je te donne la classe bg-green si tu ne l'a pas et je le l'enlève si tu l'as */