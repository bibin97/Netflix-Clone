import React, { useRef, useState, useEffect } from "react";
import "./TitleCard.css";

import { useNavigate } from "react-router-dom";
import { Play, Plus, ThumbsUp, ChevronDown, Check, Heart, Info, ThumbsDown, Share2, Download } from "lucide-react";

import { useMyList } from "../../contexts/MyListContext";

const options = {
  method: 'GET',
  headers: {
    'accept': 'application/json',
    'authorization': 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmMGE3ZWVkYmZmMWY2ZDA5YzIzYTVkZWM5MjRkOGEzMyIsIm5iZiI6MTczOTYxMjYzMS45MjksInN1YiI6IjY3YjA2MWQ3ZjJlMDg0YWY3ZjM2MWZmOCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.TAZL8DzN_1Hq7JhD1yOpoq9mjWYky_FlKp-Vee3oFpY'
  }
}

const TitleCard = ({ title, category, mediaType = "movie" }) => {

  const [apiData, setApiData] = useState([]);
  const CardsRef = useRef();
  const navigate = useNavigate();
  const [openMenuIndex, setOpenMenuIndex] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const { addToMyList, removeFromMyList, isInMyList } = useMyList();
  const [likedItems, setLikedItems] = useState(new Set());
  const [ratings, setRatings] = useState(new Map());
  useEffect(() => {
    console.log("Current Ratings:", ratings);
  }, [ratings]);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const handlewheel = React.useCallback((event) => {
    event.preventDefault();
    CardsRef.current.scrollLeft += event.deltaY;
  }, []);

  const handleAddToList = (card) => {
    if (isInMyList(card.id)) {
      removeFromMyList(card.id);
    } else {
      addToMyList(card);
    }
  };

  const handleToggleLike = (id) => {
    setLikedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleDropdownClose = (index) => {
    setOpenMenuIndex(null);
    setTimeout(() => {
      if (hoveredCard !== index) {
        setHoveredCard(null);
      }
    }, 100);
  };

  const handleDownload = (card) => {
    // Simulate download functionality
    const downloadData = {
      title: card.title || card.name,
      id: card.id,
      image: `https://image.tmdb.org/t/p/w500${card.backdrop_path}`,
      timestamp: new Date().toISOString()
    };

    // Store download info in localStorage
    const downloads = JSON.parse(localStorage.getItem('netflix_downloads') || '[]');
    downloads.push(downloadData);
    localStorage.setItem('netflix_downloads', JSON.stringify(downloads));

    alert(`"${card.title || card.name}" has been added to your downloads!`);
  };

  const handleRateMovie = (card) => {
    setSelectedMovie(card);
    setShowRatingModal(true);
    setOpenMenuIndex(null);
  };

  const handleRatingSubmit = (rating) => {
    if (selectedMovie) {
      setRatings(prev => new Map(prev.set(selectedMovie.id, rating)));
      alert(`You rated "${selectedMovie.title || selectedMovie.name}" ${rating}/5 stars!`);
      setShowRatingModal(false);
      setSelectedMovie(null);
    }
  };

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/${mediaType}/${category ? category : "now_playing"}?language=en-US&page=1`, options)
      .then(response => response.json())
      .then(response => setApiData(response.results || []))
      .catch(err => console.error(err));

    const cardList = CardsRef.current;
    cardList.addEventListener("wheel", handlewheel);

    return () => {
      cardList.removeEventListener("wheel", handlewheel);
    };
  }, [category, mediaType, handlewheel]);

  return (
    <div className="title-cards">
      <h2>{title ? title : 'Popular on AURA'}</h2>
      <div className="card-list" ref={CardsRef}>
        {apiData.map((card, index) => {
          const titleText = card.title || card.name;
          const isHovered = hoveredCard === index;
          // const isInMyList = myList.has(card.id); // Removed to use context function
          const isLiked = likedItems.has(card.id);
          const isDropdownOpen = openMenuIndex === index;

          return (
            <div
              className="card"
              key={index}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => {
                if (!isDropdownOpen) {
                  setHoveredCard(null);
                }
              }}
            >
              <img src={`https://image.tmdb.org/t/p/w500` + card.backdrop_path} alt="card" />

              {/* Hover Overlay */}
              {(isHovered || isDropdownOpen) && (
                <div className="card-overlay">
                  <div className="card-title">{titleText}</div>
                  <div className="card-actions">
                    <button className="play" onClick={() => navigate(`/player/${card.id}`)}>
                      <Play className="icon" />
                    </button>
                    <button
                      className={`add ${isInMyList(card.id) ? 'added' : ''}`}
                      onClick={() => handleAddToList(card)}
                    >
                      {isInMyList(card.id) ? <Check className="icon" /> : <Plus className="icon" />}
                    </button>
                    <button
                      className={`like ${isLiked ? 'liked' : ''}`}
                      onClick={() => handleToggleLike(card.id)}
                    >
                      {isLiked ? <Heart className="icon" /> : <ThumbsUp className="icon" />}
                    </button>
                    <button
                      className="more"
                      onClick={() => setOpenMenuIndex(openMenuIndex === index ? null : index)}
                    >
                      <ChevronDown className="icon" />
                    </button>
                  </div>
                  <div className="progress">77% Match</div>

                  {isDropdownOpen && (
                    <div className="card-menu">

                      <div className="menu-item" onClick={() => { navigate(`/details/${card.id}`); handleDropdownClose(index); }}>
                        <Info size={14} style={{ marginRight: '8px' }} /> More Info
                      </div>
                      <div className="menu-item" onClick={() => {
                        const shareUrl = window.location.origin + `/player/${card.id}`;
                        if (navigator.share) {
                          navigator.share({ title: titleText, url: shareUrl });
                        } else {
                          navigator.clipboard.writeText(shareUrl);
                          alert('Link copied to clipboard');
                        }
                        handleDropdownClose(index);
                      }}>
                        <Share2 size={14} style={{ marginRight: '8px' }} /> Share
                      </div>
                      <div className="menu-item" onClick={() => { handleDownload(card); handleDropdownClose(index); }}>
                        <Download size={14} style={{ marginRight: '8px' }} /> Download
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Rating Modal */}
      {showRatingModal && selectedMovie && (
        <div className="rating-modal-overlay" onClick={() => setShowRatingModal(false)}>
          <div className="rating-modal" onClick={(e) => e.stopPropagation()}>
            <h3>Rate "{selectedMovie.title || selectedMovie.name}"</h3>
            <div className="rating-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  className="star-button"
                  onClick={() => handleRatingSubmit(star)}
                >
                  ⭐
                </button>
              ))}
            </div>
            <div className="rating-actions">
              <button className="cancel-btn" onClick={() => setShowRatingModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TitleCard;
