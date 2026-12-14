function getData()
{
    $.getJSON('https://xanderwemmers.nl/api/restaurant/starters', toonVoorgerechten);
    $.getJSON('https://xanderwemmers.nl/api/restaurant/mains', toonHoofdgerechten);
    $.getJSON('https://xanderwemmers.nl/api/restaurant/desserts', toonDesserts);
    $.getJSON('https://xanderwemmers.nl/api/restaurant/drinks', toonDranken);
}

function toonVoorgerechten(data)
{
    toonGerechten(data, 'voorgerechten');
}

function toonHoofdgerechten(data)
{
    toonGerechten(data, 'hoofdgerechten');
}

function toonDesserts(data)
{
    toonGerechten(data, 'desserts');
}

function toonDranken(data)
{
    toonGerechten(data, 'dranken');
}

function toonGerechten(data, id)
{
    console.log(data);

    var elt = document.getElementById(id);

    for (var gerecht of data) {
        elt.innerHTML += '<p class="description">' + gerecht.Description + '</p>';
        elt.innerHTML += '<p class="extra">' + gerecht.Extra + '</p>';
        elt.innerHTML += '<p class="price">&euro; ' + gerecht.Price.toFixed(2) + '</p>';
    }
}
