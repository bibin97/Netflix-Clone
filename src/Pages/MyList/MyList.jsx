import React from 'react'
import './MyList.css'
import Navbar from '../../Components/Navbar/Navbar'
import Footer from '../../Components/Footer/Footer'
import { useMyList } from '../../contexts/MyListContext'
import { useNavigate } from 'react-router-dom'
import { Play, X } from 'lucide-react'

const MyList = () => {
    const { myList, removeFromMyList } = useMyList();
    const navigate = useNavigate();

    return (
        <div className='my-list-page'>
            <Navbar />
            <div className="my-list-content">
                <h1>My List</h1>
                {myList.length === 0 ? (
                    <div className="empty-list">
                        <p>You haven't added any titles to your list yet.</p>
                    </div>
                ) : (
                    <div className="my-list-grid">
                        {myList.map((card, index) => (
                            <div className="card" key={card.id || index}>
                                {/* Fallback image if backdrop_path is missing */}
                                <img
                                    src={card.backdrop_path ? `https://image.tmdb.org/t/p/w500${card.backdrop_path}` : 'https://placehold.co/500x281?text=No+Image'}
                                    alt={card.title || card.name}
                                />
                                <div className="my-list-card-overlay">
                                    <button className="btn-play" onClick={() => navigate(`/player/${card.id}`)}>
                                        <Play size={16} fill="black" /> Play
                                    </button>
                                    <button className="btn-remove" onClick={() => removeFromMyList(card.id)}>
                                        <X size={16} /> Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <Footer />
        </div>
    )
}

export default MyList
