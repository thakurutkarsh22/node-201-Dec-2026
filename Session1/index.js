const httpModule = require('http'); // CommonJS Syntax
const PORT = 8089;
// import httpmodule from "http"; - ES6 Syntax

const server = httpModule.createServer((req, res) => {
    console.log("hello request received");

    const url = req.url;
    console.log(url, "url");

    if(url === '/'){
        res.end("Hello world welcome to the home page");
    } else if (url === '/about'){
        res.write("this website is about fitness company ");
        
        // res.end is the only imp thing
        res.end("wassup");
    } else if (url === '/contact'){
        res.write("<h1>Contact us</h1>");
        res.write("<p>Contact us at contact@fitnesscompany.com</p>");
        res.write("<p>Contact us at 9876543210</p>");
        res.write("<p>Contact us at 123, Main Street, Anytown, USA</p>");
        res.write("<p>Contact us at 123, Main Street, Anytown, USA</p>");

        res.end();
    } else if (url === '/fitness'){
        const payload = {
            name: "utkarsh",
            age: 20,
            email: "utkarsh@gmail.com",
            address: {
                street: "123, Main Street",
                city: "Anytown",
                state: "CA",
                zip: "12345"
            },
            shouldSleepEightHours: true,
            hobbies: ["coding", "reading", "gaming"],
        }

        // res.end(payload); // this will not work
        // like in frontend we do json.stringify(payload) to send the data to the backend
        // in fetch call 
        
        
        const jsonPayload = JSON.stringify(payload);

        res.setHeader('Content-Type', 'application/json');
        res.end(jsonPayload) // this will work

        // as a backend we have to tell the frontend that this payload is JSON object 
        // so treat it as a JSON object not sting 
        // we can do this by seting metadata (data about the  ACTUAL DATA (payload))

    }
});


server.listen(PORT, () => {
    console.log(`Thumbs up Server is running on port ${PORT}`);
});

