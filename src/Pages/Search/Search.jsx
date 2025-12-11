import React, { useEffect, useState } from 'react';
import './Search.css';
import Navbar from '../../Components/Navbar/Navbar';
import Footer from '../../Components/Footer/Footer';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Play } from 'lucide-react';
import TitleCard from '../../Components/TitleCards/TitleCard';

const options = {
    method: 'GET',
    headers: {
        accept: 'application/json',
        authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmMGE3ZWVkYmZmMWY2ZDA5YzIzYTVkZWM5MjRkOGEzMyIsIm5iZiI6MTczOTYxMjYzMS45MjksInN1YiI6IjY3YjA2MWQ3ZjJlMDg0YWY3ZjM2MWZmOCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.TAZL8DzN_1Hq7JhD1yOpoq9mjWYky_FlKp-Vee3oFpY'
    }
};

const Search = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q');
    const [results, setResults] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        if (query) {
            fetch(`https://api.themoviedb.org/3/search/movie?query=${query}&include_adult=false&language=en-US&page=1`, options)
                .then(response => response.json())
                .then(response => setResults(response.results || []))
                .catch(err => console.error(err));
        }
    }, [query]);

    return (
        <div className='search-page'>
            <Navbar />
            <div className='search-content'>
                <h1>Results for "{query}"</h1>

                {results.length > 0 ? (
                    <div className="search-grid">
                        {results.map((card, index) => (
                            card.backdrop_path && (
                                <div
                                    className="card"
                                    key={card.id || index}
                                    onClick={() => navigate(`/player/${card.id}`)}
                                >
                                    <img
                                        src={`https://image.tmdb.org/t/p/w500${card.backdrop_path}`}
                                        alt={card.title || card.name}
                                    />
                                    <div className="card-info">
                                        <p>{card.title || card.name}</p>
                                    </div>
                                </div>
                            )
                        ))}
                    </div>
                ) : (
                    <div className="no-results">
                        <p>Your search for "{query}" did not have any matches.</p>
                        <p>Suggestions:</p>
                        <ul>
                            <li>Try different keywords</li>
                            <li>Looking for a movie or TV show?</li>
                            <li>Try using a movie, TV show title, or an actor.</li>
                        </ul>
                    </div>
                )}
            </div>
            <Footer />
        </div>
    );
};

export default Search;
