import React from 'react'
import './Home.css'
import Navbar from '../../Components/Navbar/Navbar'
import hero_banner from '../../Assets/hero_banner.jpg'
import hero_title from '../../Assets/hero_title.png'
import play_icon from '../../Assets/play_icon.png'
import info_icon from '../../Assets/info_icon.png'
import TitleCard from '../../Components/TitleCards/TitleCard'
import Footer from '../../Components/Footer/Footer'
const Home = () => {
  return (
    <div className='home'>
      < Navbar />
      <div className="hero">
        <img src= {hero_banner} alt="hero_banner" className='banner-img' />
        <div className="hero-caption">
          <img src= {hero_title} alt="hero_title" className='caption-img' />
          <p>Discovering his ties to a secret ancient order, a young man living in modern Istanbul embark on a quest
            to save the city from an imortal enyme. </p>
            <div className="hero-btns">
              <button className='btn'> <img src= {play_icon} alt="play_icon" />Play</button>
              <button className='btn dark-btn'><img src= {info_icon} alt="info_icon" />  More Info</button>
            </div>
            < TitleCard />
        </div>
      </div>
      <div className="more-cards">
        <div id="movies-section">
          < TitleCard title={'Blockbuster Movies'} category={"top_rated"} mediaType="movie"/>
        </div>
        <div id="tv-section">
          < TitleCard title={'TV Shows'} category={"popular"} mediaType="tv"/>
        </div>
        <div id="new-section">
          < TitleCard title={'Upcoming'} category={"upcoming"} mediaType="movie"/>
        </div>
        < TitleCard title={'Top Picks For You'} category={"now_playing"} mediaType="movie"/>
      </div>
      <Footer />
    </div>
  )
}

export default Home
