
// recuperer un element par son id : "bouton"
let monBouton = document.getElementById("bouton")
console.log(monBouton)

// on peut modifier le style css à la volée
monBouton.style.backgroundColor = "black"
monBouton.style.color = "white"

//Javascript peut ajouter ou enlever des classes CSS a un element : on aimerait donner la classe CSS "titre" au h1
let titre = document.getElementById("montitre")
console.log(titre)

// ajoute la classe CSS `titre` a mon h1
titre.classList.add("titre")

// on peut enlever une classe CSS a un élément :
titre.classList.remove("titre")

// enlever une classe si l'element l'a deja et la donner si il ne l'a pas :
titre.classList.toggle("titre")

// une autre façon d'aller chercher dans le document :
// on peut utiliser le querySelector ou querySelectorAll
let paragraphes = document.querySelectorAll("p")
console.log(paragraphes)

// Pour chacun des p , je lui donne la classe titre
paragraphes.forEach(p => {
    p.classList.add("titre")
})

// recupere tous les éléments du DOM qui ont la classe titre
let elements = document.querySelectorAll("titre")
console.log(elements)

// on peut changer le contenu d'un element :
titre.innerHTML = "ceci est le titre changé par JS"

// Faire une fonction qui lorsqu'on l'appelle permet de cacher un élément dont l'id est passé en paramètre

// Rôle : cacher un element (en lui donnant une classe CSS)
// Paramètre : id , l'id de l'élément que je veux cacher (string)
// Retour rien, aucun
function hideItem(id) {
    // je vais attraper la balise par son id
    let balise = document.getElementById(id)
    // j'ajoute la classe d-none
    balise.classList.add("d-none")
}

// Rôle : masque un élément si il est affiché et l'affiche si il es masqué
// Paramètres : id, l'id de l'élément en question
// Retour : aucun

function toggleItem(id){
    // va chercher l'element dans le document par son id
    let balise = document.getElementById(id)
    // on lui donne classe d-none si il l'a pas et on l'enlève si il l'a deja
    balise.classList.toggle("d-none")
}


// je vais poser un petit micro sur mon bouton et ecouter le moment ou l'utilisateur va cliquer dessus

//lorsque je clique sur monbouton
 monBouton.addEventListener("click",()=>{
    // j'affiche ou je masque monTitre
    toggleItem("montitre")
})

// Exercice de Sacha :
// 1. crer un bouton spécial ouvrir une popup
// 2. au clic sur le bouton une popup s'ouvre et dit :
//"Attention, derrière toi !"

// je vais chercher le bouton special dans le DOM
let leboutonSpecial = document.getElementById("special")
// je pose un petit micro :
leboutonSpecial.addEventListener("click", ()=>{
    alert("Attention ! Derrière toi !")
})