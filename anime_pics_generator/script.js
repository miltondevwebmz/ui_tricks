
const btnEle = document.getElementById("btn")
const animeContEle = document.querySelector(".anime-container")
const animeIMG = document.querySelector(".anime-img")
const animeName = document.querySelector(".anime-name")

btnEle.addEventListener('click', async function(){
    try {
        btnEle.disabled = true
        btnEle.innerText = "Carregando..."
        animeName.innerText = "Actualisando..."
        animeIMG.src = "spinner.svg"
        const response = await fetch("https://api.catboys.com/img")
        const dados = await response.json();

        btnEle.disabled = false
        btnEle.innerText = "Obter animes"

        animeContEle.style.display = "block";

        animeIMG.src = dados.url
        animeName.innerHTML = dados.artist
    } catch (error) {
        console.log(error)
        btnEle.disabled = false
        btnEle.innerText = "Obter animes"
        animeName.innerText = "Ocorreu um erro. Tente novamente!"
    }
})