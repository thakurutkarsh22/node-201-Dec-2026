function register(req, res) {
    res.send("User registered");
}

function login(req, res) {
    res.send("User logged in");
}

module.exports = {
    register,
    login,
}