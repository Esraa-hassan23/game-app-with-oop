

export class Ui {
    constructor() {

        this.gameDescrip = document.getElementById('game-descrip')
    }

    displayAllGames(data) {
        let container = ``;

        for (let i = 0; i < data.length; i++) {
            container += `
       <div card-id="${data[i].id}" class="card col-12 col-sm-6 col-md-4 col-lg-3 text-white mb-5">
 
   <div class="card-head ">
    <div class="image">
    <img class="w-100" src="${data[i].thumbnail}" alt="">
  </div>
  <div class="game-title d-flex justify-content-between align-items-center pt-3">
    <div class="name">${data[i].title}</div>
    <button class="free-btn">Free</button>
  </div>
  <div class="description text-center pt-1">
    <p>d${data[i].short_description}</p>
  </div>
  </div>

  <div class="card-footer ">
    <div class="card-btn d-flex justify-content-between align-items-center  ">
    <button>${data[i].genre}</button>
    <button>${data[i].platform}</button>
  </div>
 </div>

</div>
        `
        }

        document.getElementById('allGames').innerHTML = container;
    }

    displayGameDetails(data) {
        let container = `
    <div class="game-img"><img class="me-5 pb-3" src="${data.thumbnail}" alt=""></div>
    <div class="game-cont">
      <h2 class="pb-3">Title :${data.title}</h2>
      <h4 class="fs-6 pb-3">Category: <span class="span-btn">${data.genre}</span></h4>
      <h4 class="fs-6 pb-3">Platform: <span class="span-btn">${data.platform}</span></h4>
      <h4 class="fs-6 pb-3">Status: <span class="span-btn">${data.status}</span></h4>
      <p>${data.description}</p>
      <button class="show-btn mb-5">Show Game</button>
    </div>
`

        this.gameDescrip.innerHTML = container;


    }
}