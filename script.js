// objetivo --> mudar o tema da pagina
//       |----> guardar no local storage

const body = document.body
const temaKey = "tema-salvo"

//carregar o tema setado pelo local storage
const salvo = localStorage.getItem(temaKey)
if (salvo) {
    body.classList.add(`${salvo}-theme`)
}

document.getElementById("container-btn").addEventListener("click", (evento) => {
    if(evento.target.id === "light") {
        console.log("botao do tema  claro clicado")
        body.classList.remove("dark-theme")
        body.classList.add("light-theme")
        localStorage.setItem(temaKey,"light")
        
        
    }else if(evento.target.id ==="dark") {
        console.log("botao tema escuro clicado")
        body.classList.remove("light-theme")
        body.classList.add("dark-theme")
        localStorage.setItem(temaKey,"dark")
    }
        
})