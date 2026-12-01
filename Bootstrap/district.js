const searchInput=document.querySelector('#search-input')
const movieCards=document.querySelectorAll('.movie-card')
console.log(movieCards)
searchInput.addEventListener("input",function()){
    const searchValue=searchInput.value;
    console.log(searchValue)
    movieCards.forEach(function(card){
        const movieName=card.querySelector('.movie-name').textContent;
        if(movieName.toLowerCase().includes(searchValue.toLowerCase())){
            card.style.display="block";
        }else{
            card.style.display="none";
        }
    }
}