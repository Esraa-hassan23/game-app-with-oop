import { Ui } from "./ui.module.js";
export class Details {
    constructor() {
        this.uiSec = new Ui();
        this.loading = document.querySelector('.loader')
        this.details = document.getElementById('details');


    }



    async getGamesDetails(id) {
        this.loading.classList.remove('d-none')
        this.details.classList.add('d-none');


        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-key': 'd4d51ad4e1mshd62894a3f1e3f15p1e9fbejsn358c2bcacc5e',
                'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
            }
        }

        const response = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`, options);
        const responseJson = await response.json();
        this.loading.classList.add('d-none')
        this.details.classList.remove('d-none');


        this.uiSec.displayGameDetails(responseJson)

    }








}