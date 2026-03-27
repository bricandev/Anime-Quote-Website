import {useState} from "react"

const QuotesApp = () => {
    const [quote, setQuote] = useState({
        text: "If you don't take risks, you can't create a future.",
        character: "Monkey D. Luffy",
        anime: "One Piece"
})

const [favorites, setFavorites] = useState([])
const [showFavorites, setShowFavorites] = useState(false)

const [loading, setLoading] = useState(false)

const fetchNewQuote = async () => {
    try {
        setLoading(true)

        const response = await fetch("https://api.animechan.io/v1/quotes/random")
        const data = await response.json()
        console.log(data)

        if (data.data) {
            setQuote({
                text: data.data.content,
                character: data.data.character.name,
                anime: data.data.anime.name
            })
        } else {
            setQuote ({
                text: data.quote,
                character: data.character,
                anime: data.anime
            })
        }     
    }    
 catch (error) {
    console.error("Error fetching quote", error)
 } finally {
    setLoading(false)
 }
}

const toggleFavorites = () => {
    setShowFavorites(!showFavorites)
}

const addToFavorites = () => {
    const isAlreadyInFavorites = favorites.some(
        (fav) => fav.text === quote.text && fav.character === quote.character,)

    if (!isAlreadyInFavorites) {
        setFavorites([...favorites, quote])
    }
    
}
    

  return (
    <div className="container">
        <div className="anime-quotes-app">
            <h1 className="app-heading">Anime Quotes</h1>
            <i className="bx bxs-heart fav-icon"onClick={toggleFavorites}></i>
            <div className="quote">
                <i className="bx bxs-quote-alt-left left-quote"></i>
                <p className="quote-text">{loading ? "Loading..." : quote.text}</p>
                <p className="quote-author">{quote.character}</p>
                <div className="quote-anime">{quote.anime}</div>
                <i className="bx bxs-quote-alt-right right-quote"></i>
            </div>
            <div className="circles">
                <div className="circle-1"></div>
                <div className="circle-2"></div>
                <div className="circle-3"></div>
                <div className="circle-4"></div>
            </div>
            <div className="buttons">
                <button className="btn btn-new" onClick={fetchNewQuote} disabled={loading}>{loading ? "Fetching..." : "New Quote"}</button>
                <button className="btn btn-fav" onClick={addToFavorites}>Add to Favorites</button>
            </div>
            {showFavorites && (<div className="favorites">
                <button className="btn-close" onClick={toggleFavorites}>
                    <i className="bx bx-x"></i>
                </button>
                {favorites.map((favQuote, index) => (
                    <div className="fav-quote" key={index}>
                    <div className="fav-quote-delete">
                        <i 
                        className="bx bx-x-circle" 
                        onClick={() => {
                            const updatedFavorites = favorites.filter((item, i) => i !== index)
                            setFavorites(updatedFavorites)
                        }}></i>
                    </div>
                    <div className="fav-quote-content">
                        <div className="fav-quote-text">{favQuote.text}</div>
                        <div className="fav-quote-character">{favQuote.character}</div>
                        <div className="fav-quote-anime">{favQuote.anime}</div>
                    </div>
                </div>
                ))}
                
            </div>)}
            
        </div>
    </div>
  )

}

export default QuotesApp