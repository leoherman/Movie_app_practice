import { createContext, useState, useEffect, useContext } from "react";

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext)


export const MovieProvider = ({children}) => {
    const [favorite, setFavorites] = useState([])

    useEffect(() => {
        const storedFavorites = localStorage.getItem('favorites')
        if(storedFavorites){
            setFavorites(JSON.parse(storedFavorites))
        }
    },[])

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorite))
    },[favorite])

    const addToFavorites = (movie) => {
        setFavorites(prev => [...prev, movie])
    }

    const removeFromFavorites = (movieId) => {
        setFavorites(prev => prev.filter(movie => movie.id !== movieId))
    }

    const isFavorites = (movieId) => {
        return favorite.some(movie => movie.id === movieId)
    }

    const value = {
        favorite,
        addToFavorites,
        removeFromFavorites,
        isFavorites,
    }

    return <MovieContext.Provider value={value}>
        {children}
    </MovieContext.Provider>
}