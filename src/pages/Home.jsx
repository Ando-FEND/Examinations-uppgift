import React from 'react'
import NavigationBtn from '../components/navigationBtn'
import '../styles/home.css'
import HomeCard from '../components/HomeCard'


const Home = () => {
  return (
    <div className='button-container'>
      <HomeCard icon={<span role="img" aria-label="home"><i className="fa-solid fa-earth-americas"></i></span>} text="Explore the world" as="h1" subtext="Discover countries and save your favorites.">
      </HomeCard>
      <HomeCard icon={<span role="img" aria-label="flag"><i className="fa-solid fa-flag"></i></span>} text="Explore countries" subtext="Discover countries by their region" as="h2">
      <NavigationBtn to="/countries">Countries</NavigationBtn>
      </HomeCard>
      <HomeCard icon={<span role="img" aria-label="collection"><i className="fa-solid fa-bookmark"></i></span>} text="Your collection" subtext="Scroll through your saved collection" as="h2">
      <NavigationBtn to="/collection">Your collection</NavigationBtn>
      </HomeCard>
      <HomeCard icon={<span role="img" aria-label="quiz"><i className="fa-solid fa-question"></i></span>} text="Quiz" subtext="Enjoy our quiz" as="h2">
      <NavigationBtn to={null}>Coming soon</NavigationBtn>
      </HomeCard>
      <HomeCard icon={<span role="img" aria-label="leaderboard"><i className="fa-solid fa-chart-line"></i></span>} text="Leaderboard" subtext="Quiz leaderboard" as="h2">
      <NavigationBtn to={null}>Coming soon</NavigationBtn>
      </HomeCard>
      <HomeCard icon={<span role="img" aria-label="Help"><i className="fa-solid fa-user-astronaut"></i></span>} text="Help" as="h1" subtext="If you need any help, please contact support.">
      <a href="https://letmegooglethat.com/?q=How+do+i+fix+this%3F" target="_blank" rel="noopener noreferrer">
      <NavigationBtn to={null}>Support</NavigationBtn>
      </a>
      
      </HomeCard>
    </div>
  )
}

export default Home
