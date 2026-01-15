let myalldiv=document.querySelector('.xox')
let mycarre=myalldiv.querySelectorAll('div')
let mycarre1=document.querySelector(".carre1")
let mycarre2=document.querySelector(".carre2")
let mycarre3=document.querySelector(".carre3")
let mycarre4=document.querySelector(".carre4")
let mycarre5=document.querySelector(".caree5")
let mycarre6=document.querySelector(".caree6")
let mycarre7=document.querySelector(".carre7")
let mycarre8=document.querySelector(".caree8")
let mycarre9=document.querySelector(".caree9")
let mybutton= document.querySelector("button")

let contenu="X"


// mycarre.forEach( carre=>{
//     carre.addEventListener("click",()=>{
   




      
//     if (carre.textContent!== "")  return  //hna bach ila kaan lcarre 3ameer ihbs
//        carre.textContent=contenu
//        carre.style.fontSize="50px"
//        carre.style.display="flex"
//        carre.style.alignItems="center"
//        carre.style.justifyContent="center"
//        carre.style.color="blue"
      

//     if (contenu === "X") {
//   contenu = "O";
// } else {
//   contenu = "X";
// }




// //rbaah

//  if (
//    mycarre1.textContent !== "" &&
//    mycarre1.textContent === mycarre2.textContent &&
//   mycarre2.textContent === mycarre3.textContent
// ) {
  
//   alert("rbeehty")
//   // location.reload()  //methode js ktgoul lbrowser 3awed hmel la page mn jded 
 

// }

// if(mycarre4.textContent !== "" &&
//   mycarre4.textContent === mycarre5.textContent &&
//   mycarre5.textContent === mycarre6.textContent){
//     alert("rhbtyy")
//   // location.reload()
 


// }
// if(mycarre7.textContent !== "" &&
//   mycarre7.textContent === mycarre8.textContent &&
//   mycarre8.textContent === mycarre9.textContent){
//     alert("rhbtyy")
//   // location.reload()
 


// }
// if(mycarre7.textContent !== "" &&
//   mycarre7.textContent === mycarre8.textContent &&
//   mycarre8.textContent === mycarre9.textContent){
//     alert("rhbtyy")
//   // location.reload()
 


// }
// if(mycarre1.textContent !== "" &&
//   mycarre1.textContent === mycarre4.textContent &&
//   mycarre4.textContent === mycarre7.textContent){
//     alert("rhbtyy")
//   // location.reload()
 


// }


// if(mycarre2.textContent !== "" &&
//   mycarre2.textContent === mycarre5.textContent &&
//   mycarre5.textContent === mycarre8.textContent){
//     alert("rhbtyy")
//   // location.reload()
 


// }
// if(mycarre3.textContent !== "" &&
//   mycarre3.textContent === mycarre6.textContent &&
//   mycarre6.textContent === mycarre9.textContent){
//     alert("rhbtyy")
//   // location.reload()
 


// }



// if(mycarre1.textContent !== "" &&
//   mycarre1.textContent === mycarre5.textContent &&
//   mycarre5.textContent === mycarre9.textContent){
//     alert("rhbtyy")
//   // location.reload()
 


// }
  

// if(mycarre3.textContent !== "" &&
//   mycarre3.textContent === mycarre5.textContent &&
//   mycarre5.textContent === mycarre7.textContent){
//     alert("rhbtyy")
//   // location.reload()
 


// }
// if(mycarre2.textContent !== "" &&
//   mycarre2.textContent === mycarre5.textContent &&
//   mycarre5.textContent === mycarre8.textContent){
//     alert("rhbtyy")
//   // location.reload()
 


// }






// mybutton.addEventListener("click" ,()=>{


// location.reload()



// })


        
//     })



   
// }

// )



//methode  robot
 
mycarre.forEach(carre => {
  carre.addEventListener("click",()=>{
    if (carre.textContent!=="") return
    carre.textContent="x"
    
    carre.style.fontSize="50px"
       carre.style.display="flex"
       carre.style.alignItems="center"
       carre.style.justifyContent="center"
       carre.style.color="blue"

    setTimeout(()=>{ robot()},1000)
   
    if (
   mycarre1.textContent !== "" &&
   mycarre1.textContent === mycarre2.textContent &&
  mycarre2.textContent === mycarre3.textContent
) {
  
  alert("rbeehty")
  // location.reload()  //methode js ktgoul lbrowser 3awed hmel la page mn jded 
 

}

if(mycarre4.textContent !== "" &&
  mycarre4.textContent === mycarre5.textContent &&
  mycarre5.textContent === mycarre6.textContent){
    alert("rhbtyy")
  // location.reload()
 


}
if(mycarre7.textContent !== "" &&
  mycarre7.textContent === mycarre8.textContent &&
  mycarre8.textContent === mycarre9.textContent){
    alert("rhbtyy")
  // location.reload()
 


}
if(mycarre7.textContent !== "" &&
  mycarre7.textContent === mycarre8.textContent &&
  mycarre8.textContent === mycarre9.textContent){
    alert("rhbtyy")
  // location.reload()
 


}
if(mycarre1.textContent !== "" &&
  mycarre1.textContent === mycarre4.textContent &&
  mycarre4.textContent === mycarre7.textContent){
    alert("rhbtyy")
  // location.reload()
 


}


if(mycarre2.textContent !== "" &&
  mycarre2.textContent === mycarre5.textContent &&
  mycarre5.textContent === mycarre8.textContent){
    alert("rhbtyy")
  // location.reload()
 


}
if(mycarre3.textContent !== "" &&
  mycarre3.textContent === mycarre6.textContent &&
  mycarre6.textContent === mycarre9.textContent){
    alert("rhbtyy")
  // location.reload()
 


}



if(mycarre1.textContent !== "" &&
  mycarre1.textContent === mycarre5.textContent &&
  mycarre5.textContent === mycarre9.textContent){
    alert("rhbtyy")
  // location.reload()
 


}
  
if(mycarre3.textContent !== "" &&
  mycarre3.textContent === mycarre5.textContent &&
  mycarre5.textContent === mycarre7.textContent){
    alert("rhbtyy")
  // location.reload()
 


}
if(mycarre2.textContent !== "" &&
  mycarre2.textContent === mycarre5.textContent &&
  mycarre5.textContent === mycarre8.textContent){
    alert("rhbtyy")
  // location.reload()
 


}
  })
  
  
});





function robot(){

  let array=[]
  for (let i=0 ; i<mycarre.length   ; i++){
    if( mycarre[i].textContent===""){
      array.push(mycarre[i])
      console.log(array);
      
     

    }
     

  }
    let randomIndex = Math.floor(Math.random() * array.length)
  let choix = array[randomIndex]

  choix.textContent = "o"
   choix.style.fontSize="50px"
       choix.style.display="flex"
       choix.style.alignItems="center"
       choix.style.justifyContent="center"
       choix.style.color="blue"
}


mybutton.addEventListener("click" ,()=>{


location.reload()}
)

