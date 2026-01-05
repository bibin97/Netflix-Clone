import React, { useEffect, useState } from 'react'
import './Home.css'
import Navbar from '../../Components/Navbar/Navbar'
import hero_title from '../../assets/hero_title.png'
import play_icon from '../../assets/play_icon.png'
import info_icon from '../../assets/info_icon.png'
import TitleCard from '../../Components/TitleCards/TitleCard'
import Footer from '../../Components/Footer/Footer'
import { useNavigate } from 'react-router-dom'
import { Play, Info } from 'lucide-react'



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
        <div className="hero-gradient-overlay"></div>

        <div className="hero-caption">
          {heroData.title ? <h1 className="hero-title">{heroData.title}</h1> : <img src={hero_title} alt="hero_title" className='caption-img' />}

          <p className="hero-description">{heroData.overview ? (heroData.overview.length > 150 ? heroData.overview.slice(0, 150) + "..." : heroData.overview) : "Experience the ultimate collection of blockbuster movies and exclusive AURA Originals. Immerse yourself in stories that matter, curated just for you."}</p>

          <div className="hero-btns">
            <button className='btn btn-play' onClick={() => heroData.id && navigate(`/player/${heroData.id}`)}>
              <Play className="btn-icon" fill="currentColor" /> Play Now
            </button>
            <button className='btn btn-info' onClick={() => heroData.id && navigate(`/details/${heroData.id}`)}>
              <Info className="btn-icon" /> More Info
            </button>
          </div>
        </div>
      </div>
      <div className="more-cards">
        < TitleCard title={"Trending Now on AURA"} />
        <div id="movies-section">
          < TitleCard title={'Cinematic Masterpieces'} category={"top_rated"} mediaType="movie" />
        </div>
        <div id="originals-section">
          < TitleCard title={'AURA Originals & Exclusives'} category={"popular"} mediaType="movie" />
        </div>
        <div id="tv-section">
          < TitleCard title={'Binge-Worthy Series'} category={"popular"} mediaType="tv" />
        </div>
        <div id="new-section">
          < TitleCard title={'Premieres & Coming Soon'} category={"upcoming"} mediaType="movie" />
        </div>
        < TitleCard title={'Top Picks This Week'} category={"now_playing"} mediaType="movie" />
        < TitleCard title={'Because You Watched Inception'} category={"top_rated"} mediaType="movie" />
        < TitleCard title={'Curated Specifically For You'} category={"now_playing"} mediaType="movie" />
      </div>
      <Footer />
    </div>
  )
}

export default Home
