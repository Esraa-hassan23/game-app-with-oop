async function getGames(params) {
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': 'd4d51ad4e1mshd62894a3f1e3f15p1e9fbejsn358c2bcacc5e',
		'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
	}}

const response=await fetch('https://free-to-play-games-database.p.rapidapi.com/api/games?category=shooter', options);
const data = await response.json();
console.log(data)

}

getGames()