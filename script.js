// ----- PAGE 1 -----
const validerAnnee=document.getElementById("validerAnnee");
validerAnnee?.addEventListener("click",()=>{
    const annee=document.getElementById("annee").value;
    if(!annee){alert("Choisis une année"); return;}
    localStorage.setItem("annee",annee);
    location.href="matiere.html";
});

// ----- PAGE 2 -----
const titreAnnee=document.getElementById("titreAnnee");
if(titreAnnee){titreAnnee.textContent="Année : "+localStorage.getItem("annee");}

const validerMatiere=document.getElementById("validerMatiere");
validerMatiere?.addEventListener("click",()=>{
    const matiere=document.getElementById("matiere").value;
    if(!matiere){alert("Choisis une matière"); return;}
    localStorage.setItem("matiere",matiere);
    location.href="fiches.html";
});

function retourAnnee(){location.href="index.html";}

// ----- PAGE 3 -----
let fiches=[], indexEdit=null;
const titrePage=document.getElementById("titrePage");
const liste=document.getElementById("listeFiches");
const recherche=document.getElementById("recherche");
const nbFiches=document.getElementById("nbFiches");
const lectureContainer=document.getElementById("lectureContainer");
const lectureMemo=document.getElementById("lectureMemo");

function key(){return "fiches-"+localStorage.getItem("annee")+"-"+localStorage.getItem("matiere");}

function charger(){
    if(!titrePage) return;
    titrePage.textContent=localStorage.getItem("matiere")+" - "+localStorage.getItem("annee");
    fiches=JSON.parse(localStorage.getItem(key()))||[];
    afficher();
}

function afficher(){
    liste.innerHTML="";
    const filtre=recherche?.value.toLowerCase()||"";
    fiches.sort((a,b)=>a.titre.localeCompare(b.titre)).forEach((f,i)=>{
        if(f.titre.toLowerCase().includes(filtre) || f.contenu.toLowerCase().includes(filtre)){
            const div=document.createElement("div");
            div.className="card";
            div.innerHTML=`
                <strong>${f.titre}</strong>
                <p>${f.contenu.substring(0,100)}${f.contenu.length>100?"...":""}</p>
                <button class="lire" onclick="lire(${i})">Lire</button>
                <button class="modifier" onclick="edit(${i})">Modifier</button>
                <button class="supprimer" onclick="supprimer(${i})">Supprimer</button>
            `;
            liste.appendChild(div);
        }
    });
    nbFiches.textContent="Nombre de fiches : "+fiches.length;
}

function sauvegarder(){localStorage.setItem(key(),JSON.stringify(fiches));}

// Ajouter ou modifier une fiche
document.getElementById("ajouterFiche")?.addEventListener("click",()=>{
    const titre=document.getElementById("titreFiche").value.trim();
    const contenu=document.getElementById("contenuFiche").value.trim();
    if(!titre || !contenu){alert("Champs manquants"); return;}
    if(indexEdit!==null){fiches[indexEdit]={titre,contenu}; indexEdit=null;}
    else{fiches.push({titre,contenu});}
    document.getElementById("titreFiche").value="";
    document.getElementById("contenuFiche").value="";
    sauvegarder(); afficher();
});

// Modifier une fiche
function edit(i){
    document.getElementById("titreFiche").value=fiches[i].titre;
    document.getElementById("contenuFiche").value=fiches[i].contenu;
    indexEdit=i;
}

// Supprimer une fiche avec confirmation
function supprimer(i){
    // créer popup confirmation
    const confDiv=document.createElement("div");
    confDiv.style.background="rgba(0,0,0,0.5)";
    confDiv.style.position="fixed";
    confDiv.style.top="0"; confDiv.style.left="0"; confDiv.style.width="100%"; confDiv.style.height="100%";
    confDiv.style.display="flex"; confDiv.style.justifyContent="center"; confDiv.style.alignItems="center";
    confDiv.style.zIndex="1000";

    const box=document.createElement("div");
    box.style.background="#fff"; box.style.padding="20px"; box.style.borderRadius="10px"; box.style.textAlign="center"; box.style.width="300px";
    box.innerHTML=`<p>Voulez-vous vraiment supprimer ce mémo ?</p>
        <button id="validerSup">Valider</button>
        <button id="annulerSup">Annuler</button>`;
    confDiv.appendChild(box);
    document.body.appendChild(confDiv);

    document.getElementById("validerSup").onclick=()=>{
        fiches.splice(i,1);
        sauvegarder();
        afficher();
        document.body.removeChild(confDiv);
    }
    document.getElementById("annulerSup").onclick=()=>{
        document.body.removeChild(confDiv);
    }
}

// Lire un mémo
function lire(i){
    lectureContainer.style.display="block";
    liste.style.display="none";
    document.getElementById("titreFiche").style.display="none";
    document.getElementById("contenuFiche").style.display="none";
    document.getElementById("ajouterFiche").style.display="none";
    document.getElementById("recherche").style.display="none";
    lectureMemo.value = fiches[i].titre + "\n\n" + fiches[i].contenu;
}

// Retour à la liste depuis lecture
document.getElementById("retourLecture")?.addEventListener("click",()=>{
    lectureContainer.style.display="none";
    liste.style.display="block";
    document.getElementById("titreFiche").style.display="block";
    document.getElementById("contenuFiche").style.display="block";
    document.getElementById("ajouterFiche").style.display="block";
    document.getElementById("recherche").style.display="block";
})

recherche?.addEventListener("input",afficher);
function retourMatiere(){location.href="matiere.html";}
charger();
