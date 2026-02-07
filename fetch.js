const URL = "https://catfact.ninja/fact";
const factpara = document.getElementById("fact");
const factbtn = document.querySelector("#btn");



const getfacts = async () =>{
    console.log("getting data....");
    let response = await fetch(URL);
    console.log(response);
    let data = await response.json();
   factpara.innerText = data.fact;
};






factbtn.addEventListener("click",getfacts);

