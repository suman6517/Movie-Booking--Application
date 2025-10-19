const MovieController = require("../controllers/movie-controller")
const routes = (app) =>
{
    app.post('/mba/api/vi/movies',MovieController.CreateMovie)
}
module.exports = routes