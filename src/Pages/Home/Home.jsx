import React, { useEffect, useState } from 'react'
import './Home.css'
import Navbar from '../../Components/Navbar/Navbar'
import hero_title from '../../assets/hero_title.png'
import play_icon from '../../assets/play_icon.png'
import info_icon from '../../assets/info_icon.png'
import TitleCard from '../../Components/TitleCards/TitleCard'
import Footer from '../../Components/Footer/Footer'
import { useNavigate } from 'react-router-dom'



const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmMGE3ZWVkYmZmMWY2ZDA5YzIzYTVkZWM5MjRkOGEzMyIsIm5iZiI6MTczOTYxMjYzMS45MjksInN1YiI6IjY3YjA2MWQ3ZjJlMDg0YWY3ZjM2MWZmOCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.TAZL8DzN_1Hq7JhD1yOpoq9mjWYky_FlKp-Vee3oFpY'
  }
};

const Home = () => {
  const [heroData, setHeroData] = useState({
    backdrop_path: '',
    title: '',
    overview: '',
    id: null
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetch('https://api.themoviedb.org/3/movie/popular?language=en-US&page=1', options)
      .then(response => response.json())
      .then(data => {
        if (data.results && data.results.length > 0) {
          const randomMovie = data.results[Math.floor(Math.random() * data.results.length)];
          setHeroData(randomMovie);
        }
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div className='home'>
      < Navbar />
      <div className="hero">
        <img
          src={heroData.backdrop_path ? `https://image.tmdb.org/t/p/original${heroData.backdrop_path}` : "https://image.tmdb.org/t/p/original/nMKdUUepR0i5cvH86h90LWclToq.jpg"}
          alt="hero_banner"
          className='banner-img'
        />
        <div className="hero-caption">
          {/* Using text title if no image title available, or keeping static title for aesthetic if preferred. 
              Real Netflix uses image titles (logos), but we don't have those easily from standard TMDB API without extra calls.
              We will use the text title for now to be dynamic. 
          */}
          {heroData.title ? <h1 className="hero-title-text" style={{ fontSize: '50px', marginBottom: '20px', fontWeight: 'bold' }}>{heroData.title}</h1> : <img src={hero_title} alt="hero_title" className='caption-img' />}

          <p>{heroData.overview ? (heroData.overview.length > 150 ? heroData.overview.slice(0, 150) + "..." : heroData.overview) : "Discovering his ties to a secret ancient order, a young man living in modern Istanbul embark on a quest to save the city from an imortal enyme."}</p>
          <div className="hero-btns">
            <button className='btn' onClick={() => heroData.id && navigate(`/player/${heroData.id}`)}>
              <img src={play_icon} alt="play_icon" />Play
            </button>
            <button className='btn dark-btn'>
              <img src={info_icon} alt="info_icon" /> More Info
            </button>
          </div>
        </div>
      </div>
      <div className="more-cards">
        < TitleCard title={"Popular on Netflix"} />
        <div id="movies-section">
          < TitleCard title={'Blockbuster Movies'} category={"top_rated"} mediaType="movie" />
        </div>
        < TitleCard title={'Only on Netflix'} category={"popular"} mediaType="movie" />
        <div id="tv-section">
          < TitleCard title={'TV Shows'} category={"popular"} mediaType="tv" />
        </div>
        <div id="new-section">
          < TitleCard title={'Upcoming'} category={"upcoming"} mediaType="movie" />
        </div>
        < TitleCard title={'Top Picks For You'} category={"now_playing"} mediaType="movie" />
      </div>
      <Footer />
    </div>
  )
}

export default Home
