import React, { useRef, useState, useEffect } from "react";
import "./TitleCard.css";
import Cards_data from "../../assets/cards/Cards_data.js";
import { useNavigate } from "react-router-dom";

const TitleCard = ({ title, category, mediaType = "movie" }) => {

  const [apiData, setApiData] = useState([]);
  const CardsRef = useRef();
  const navigate = useNavigate();
  const [openMenuIndex, setOpenMenuIndex] = useState(null);

  const options ={ 

    method  : 'GET',
    headers : {
      'accept': 'application/json',
      'authorization' : 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmMGE3ZWVkYmZmMWY2ZDA5YzIzYTVkZWM5MjRkOGEzMyIsIm5iZiI6MTczOTYxMjYzMS45MjksInN1YiI6IjY3YjA2MWQ3ZjJlMDg0YWY3ZjM2MWZmOCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.TAZL8DzN_1Hq7JhD1yOpoq9mjWYky_FlKp-Vee3oFpY'
    }
  }

  const handlewheel = (event) => {
    event.preventDefault();
    CardsRef.current.scrollLeft += event.deltaY;
  };

  useEffect(() => {

fetch(`https://api.themoviedb.org/3/${mediaType}/${category?category:"now_playing"}?language=en-US&page=1`,options)
.then(response => response.json())
.then(response => setApiData(response.results || []))
.catch(err => console.error(err));

    CardsRef.current.addEventListener("wheel", handlewheel);
  }, []);

  return (
    <div className="title-cards">
      <h2>{title ? title :'Popular on Netflix'}</h2>
      <div className="card-list" ref={CardsRef}>
        {apiData.map((card, index) => {
          const titleText = card.title || card.name;
          return (
            <div className="card" key={index}>
              <img src={`https://image.tmdb.org/t/p/w500` + card.backdrop_path} alt="card" />
              <p>{titleText}</p>
              <div className="card-actions">
                <button className="play" onClick={() => navigate(`/player/${card.id}`)}>▶</button>
                <button className="add" onClick={() => alert('Added to My List')}>＋</button>
                <button className="like" onClick={() => alert('Thanks for rating!')}>👍</button>
                <button className="more" onClick={() => setOpenMenuIndex(openMenuIndex === index ? null : index)}>▾</button>
              </div>
              {openMenuIndex === index && (
                <div className="card-menu">
                  <div className="menu-item" onClick={() => { alert('Rate this movie'); setOpenMenuIndex(null); }}>Rate this movie</div>
                  <div className="menu-item" onClick={() => { alert('Downloading...'); setOpenMenuIndex(null); }}>Download</div>
                  <div className="menu-item" onClick={() => { const shareUrl = window.location.origin + `/player/${card.id}`; if (navigator.share) { navigator.share({ title: titleText, url: shareUrl }); } else { navigator.clipboard.writeText(shareUrl); alert('Link copied'); } setOpenMenuIndex(null); }}>Share</div>
                  <div className="menu-item" onClick={() => { navigate(`/player/${card.id}`); setOpenMenuIndex(null); }}>More info</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TitleCard;
