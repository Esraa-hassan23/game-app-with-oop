import { Details } from "./details.module.js";
import { Ui } from "./ui.module.js";


export class Home {
    constructor() {

        document.querySelectorAll(".nav-link").forEach((link) => {
            link.addEventListener('click', (e) => {
                this.changeActiveLink(e)
                this.changeCategory(e)
            })
        })


        this.ui = new Ui()

        this.loading = document.querySelector('.loader')
        this.home = document.getElementById('home');
        this.details = document.getElementById('details');
        this.btnClose = document.getElementById("btnClose");


        this.runApp();


    }



    async changeActiveLink(e) {
        document.querySelector("nav .navbar-nav .active").classList.remove("active");
        e.target.classList.add('active');

    }

    async changeCategory(e) {

        const data = await this.getGames(e.target.innerHTML);

        this.ui.displayAllGames(data);
        this.gameClicked();
        this.gameUnclicked();

    }

    async getGames(category) {
        this.loading.classList.remove('d-none')
        this.home.classList.add('d-none');
        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-key': 'd4d51ad4e1mshd62894a3f1e3f15p1e9fbejsn358c2bcacc5e',
                'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
            }
        };
        const response = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`, options);
        const responseJson = await response.json();
        this.loading.classList.add('d-none')
        this.home.classList.remove('d-none');


        return responseJson;

    }

    async runApp() {
        this.home.classList.add('d-none');
        const data = await this.getGames('mmorpg');
        this.home.classList.remove('d-none');
        this.ui.displayAllGames(data);
        this.gameClicked();
        this.gameUnclicked();
    }

    gameClicked() {
        document.querySelectorAll('.card').forEach((card) => {
            card.addEventListener('click', () => {
                this.home.classList.add('d-none');
                this.details.classList.remove('d-none');

                this.detailsSec = new Details();
                this.detailsSec.getGamesDetails(card.getAttribute('card-id'))
            }

            )
        })


    }


    gameUnclicked() {
        this.btnClose.addEventListener('click', () => {
            this.home.classList.remove('d-none');
            this.details.classList.add('d-none');
        })
    }



}