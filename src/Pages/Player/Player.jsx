import React, { useEffect, useState } from 'react'
import './Player.css'
import { ArrowLeft } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
const Player = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    release_date: "",
    type: ""
  });

  const options = {

    method: 'GET',
    headers: {
      'accept': 'application/json',
      'authorization': 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmMGE3ZWVkYmZmMWY2ZDA5YzIzYTVkZWM5MjRkOGEzMyIsIm5iZiI6MTczOTYxMjYzMS45MjksInN1YiI6IjY3YjA2MWQ3ZjJlMDg0YWY3ZjM2MWZmOCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.TAZL8DzN_1Hq7JhD1yOpoq9mjWYky_FlKp-Vee3oFpY'
    }
  }
  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US&page=1`, options)
      .then(response => response.json())
      .then(response => setApiData(response.results[0]))
      .catch(err => console.error(err));
  }, [])



  return (
    <div className='player'>
      <div className="back-btn" onClick={() => { navigate(-1) }}>
        <ArrowLeft size={32} />
      </div>
      <iframe
        src={`https://www.youtube.com/embed/${apiData.key}?autoplay=1&modestbranding=1&rel=0&controls=1&showinfo=0&iv_load_policy=3&fs=1&disablekb=0`}
        title="trailer"
        frameBorder="0"
        allowFullScreen
        allow="autoplay; encrypted-media"
      ></iframe>
      <div className="player_info">
        <p>{apiData.release_date?.slice(0, 10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  )
}

export default Player
