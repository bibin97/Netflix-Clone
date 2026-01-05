
import React, { useEffect, useState } from 'react';
import './TitleDetails.css';
import { useParams, useNavigate } from 'react-router-dom';
import { Play, Plus, ThumbsUp, ArrowLeft, Check, Heart, X } from 'lucide-react';
import Navbar from '../../Components/Navbar/Navbar';
import { useMyList } from '../../contexts/MyListContext';

const TitleDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [apiData, setApiData] = useState(null);
    const { addToMyList, removeFromMyList, isInMyList } = useMyList();
    const [liked, setLiked] = useState(false);
    const [videoKey, setVideoKey] = useState(null);

    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmMGE3ZWVkYmZmMWY2ZDA5YzIzYTVkZWM5MjRkOGEzMyIsIm5iZiI6MTczOTYxMjYzMS45MjksInN1YiI6IjY3YjA2MWQ3ZjJlMDg0YWY3ZjM2MWZmOCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.TAZL8DzN_1Hq7JhD1yOpoq9mjWYky_FlKp-Vee3oFpY'
        }
    };

    useEffect(() => {
        // Fetch Movie Details
        fetch(`https://api.themoviedb.org/3/movie/${id}?language=en-US`, options)
            .then(res => res.json())
            .then(data => setApiData(data))
            .catch(err => console.error(err));

        // Fetch Video for Trailer
        fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
            .then(res => res.json())
            .then(data => {
                if (data.results && data.results.length > 0) {
                    // Prefer Trailer
                    const trailer = data.results.find(vid => vid.type === "Trailer");
                    setVideoKey(trailer ? trailer.key : data.results[0].key);
                }
            })
            .catch(err => console.error(err));

    }, [id]);

    const handleAddToList = () => {
        if (apiData) {
            if (isInMyList(apiData.id)) {
                removeFromMyList(apiData.id);
            } else {
                addToMyList(apiData);
            }
        }
    };

    if (!apiData) return <div className="loading-screen">Loading...</div>;

    return (
        <div className="title-details-page">
            <Navbar />
            <div className="details-hero">
                <div className="backdrop-overlay"></div>
                <img
                    src={`https://image.tmdb.org/t/p/original${apiData.backdrop_path}`}
                    alt={apiData.title}
                    className="details-backdrop"
                />

                <div className="details-content">
                    <button className="close-btn" onClick={() => navigate(-1)}>
                        <X size={24} />
                    </button>

                    <h1 className="details-title">{apiData.title}</h1>

                    <div className="details-meta">
                        <span className="match-score">98% Match</span>
                        <span className="year">{apiData.release_date?.split('-')[0]}</span>
                        <span className="rating-badge">UA/13+</span>
                        <span className="duration">{Math.floor(apiData.runtime / 60)}h {apiData.runtime % 60}m</span>
                        <span className="quality-badge">HD</span>
                    </div>

                    <p className="details-overview">{apiData.overview}</p>

                    <div className="details-actions">
                        <button className="action-btn play-btn" onClick={() => navigate(`/player/${id}`)}>
                            <Play fill="currentColor" size={24} />
                            <span>Play</span>
                        </button>

                        <button className="action-btn secondary-btn" onClick={() => handleAddToList()}>
                            {isInMyList(apiData.id) ? <Check size={24} /> : <Plus size={24} />}
                            <span>My List</span>
                        </button>

                        <button className="action-btn secondary-btn" onClick={() => setLiked(!liked)}>
                            {liked ? <Heart fill="currentColor" size={24} /> : <ThumbsUp size={24} />}
                            <span>Like</span>
                        </button>
                    </div>

                    {/* Watch Trailer Section (Optional) */}
                    {videoKey && (
                        <div className="trailer-section">
                            <h3>Trailers & More</h3>
                            <div className="trailer-card" onClick={() => navigate(`/player/${id}`)}>
                                <div className="trailer-thumbnail">
                                    <img src={`https://img.youtube.com/vi/${videoKey}/mqdefault.jpg`} alt="Trailer" />
                                    <div className="play-overlay"><Play fill="white" size={32} /></div>
                                </div>
                                <div className="trailer-info">
                                    <h4>{apiData.title} (Trailer)</h4>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* More details could go here */}
        </div>
    );
};

export default TitleDetails;
