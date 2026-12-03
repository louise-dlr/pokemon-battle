async function fetchData(pokemon){
    try{
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon.value}`);
        const errors = document.getElementById("errors");
        if (!response.ok) {
            info = document.createElement("p");
            info.innerHTML = `No Pokemon named ${pokemon.value}`;
            errors.appendChild(info);
        }
        else if (pokemon.value == "") {
            info = document.createElement("p");
            info.innerHTML = "Cannot have empty value";
            errors.appendChild(info);
        }
        const data = await response.json();
        const len_stat = data.stats.length;
        const len_type = data.types.length
        let total_stat = 0
        const type_list = []
        const img = data.sprites.other.home.front_default
        for (let i = 0;i<len_stat;i++){
            total_stat = total_stat + data.stats[i].base_stat;
        }
        for (let i = 0;i<len_type;i++){
            type_list.push(data.types[i].type.name)
        }
        let types = type_list.map(type => `${type}`).join(",");
        return {name:data.name, types:types, total:total_stat, img:img};
    }catch (error){
        console.error(error);
    }
}
async function addBattle(battle){
    try{
        const all = document.getElementById("all-PokemonBattle");
        const pokemon1 = await fetchData(document.querySelector('#Pokemon1'));
        const pokemon2 = await fetchData(document.querySelector('#Pokemon2'));
        const errors = document.getElementById("errors");
        if (pokemon1.name == pokemon2.name) {
            error = document.createElement("p");
            error.innerHTML = `Cannot have two of ${pokemon1.name}`;
            errors.appendChild(error);
            throw error;
            
        }
        fight = document.createElement("div");
        fight.id = "battle";
        info1 = document.createElement("section");
        info1.id = "pokemon1";
        info2 = document.createElement("section");
        info2.id = "pokemon2";
        if (pokemon1.total>pokemon2.total){
            battle.innerHTML = `<h1>${pokemon1.name} wins!</h1$>`;
            info1.innerHTML = `
            <img src=${pokemon1.img} alt="${pokemon1.name} default">
            <div id="info"><h2 style="color:green;">${pokemon1.name}</h2>
            <p>${pokemon1.types}</p>
            <p>Total stats:${pokemon1.total}</p></div>`;
            info2.innerHTML = `
            <img src=${pokemon2.img} alt="${pokemon2.name} default">
            <div id="info">
            <h2>${pokemon2.name}</h2>
            <p>${pokemon2.types}</p>
            <p>Total stats: ${pokemon2.total}</p>
            </div>`; 

        }
        else if (pokemon1.total<pokemon2.total){
            battle.innerHTML = `<h1>${pokemon2.name} wins!</h1>`;
            info1.innerHTML = `
            <img src=${pokemon1.img} alt="${pokemon1.name} default">
            <div id="info">
            <h2>${pokemon1.name}</h2>
            <p>${pokemon1.types}</p>
            <p>Total stats:${pokemon1.total}</p>
            </div>`;
            info2.innerHTML = `
            <img src=${pokemon2.img} alt="${pokemon2.name} default">
            <div id="info">
            <h2 style="color:green;">${pokemon2.name}</h2>
            <p>${pokemon2.types}</p>
            <p>Total stats: ${pokemon2.total}</p>
            </div>`; 
        }
        else{
            battle.innerHTML = `<h1>It's a tie!</h1>`
            info1.innerHTML = `
            <img src=${pokemon1.img} alt="${pokemon1.name} default">
            <div id="info">
            <h2>${pokemon1.name}</h2>
            <p>${pokemon1.types}</p>
            <p>Total stats:${pokemon1.total}</p>
            </div>>`;
            info2.innerHTML = `
            <img src=${pokemon2.img} alt="${pokemon2.name} default">
            <div id="info">
            <h2>${pokemon2.name}</h2>
            <p>${pokemon2.types}</p>
            <p>Total stats: ${pokemon2.total}</p>
            </div>`; 
        }
        fight.appendChild(info1);
        fight.appendChild(info2);
        battle.appendChild(fight);
        remove = document.createElement("button");
        remove.setAttribute("id","remove");
        remove.innerHTML = "Remove";
        battle.appendChild(remove);
        all.appendChild(battle);
        updateBattle();
    }catch(error) {
        console.error(error);
    }
}
async function updateBattle(){
    const articleCount = document.querySelectorAll("article").length;
    const count = document.getElementById("count");
    console.log(articleCount);
    count.innerHTML = `${articleCount} battle(s)`;
    console.log(count)
}   
updateBattle();
const form_battle= document.getElementById("battlesend");
form_battle.addEventListener("submit",(event) => {
    event.preventDefault();
    addBattle(document.createElement("article"));
    
});
const battle = document.getElementById("all-PokemonBattle");
battle.addEventListener('click', (event)=>{
    event.preventDefault();
    if (event.target.id == "remove"){
        event.target.closest("article").remove();
        updateBattle();
    }
    if(event.target.id == "clear-all"){
        const articles = battle.querySelectorAll("article");
        articles.forEach(article => article.remove());
        updateBattle();
    }
});

