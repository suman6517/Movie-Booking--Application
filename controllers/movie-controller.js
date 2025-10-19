const Movie = require("../model/movie-model.js");

const CreateMovie = async (req,res)=>
{
    try 
    {
        const movie = await Movie.create(req.body);
        res.status(201).json({
            success: true,
            error:{},
            data: movie,
            message:"movie created successfully"
        })
    } 
    catch (error) 
    {
        console.log(error);
        es.status(201).json({
            success: false,
            error:error,
            data: {},
            message:"movie not created successfully"
        })
    }
}
module.exports={
    CreateMovie
}