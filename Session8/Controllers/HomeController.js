function HomeReponse (req, res) {
    // send - res.write and res.end
    res.status(200).send("Hello world welcome to the home page express $^$^$#^");
}

function AboutReponse (req, res)  {
    res.send("this website is about fitness company express ");
}


function ContactReponse (req, res) {
    res.send("Contact us at contact@fitnesscompany.com express");
}

module.exports = {
    HomeReponse,
    AboutReponse,
    ContactReponse
}