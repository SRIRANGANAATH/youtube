import React from 'react'
// import logo8 from "../../assets/ICC.jpg"
// import logo9 from "../../assets/Asian.webp"
import Nav from "../components/Nav"
import defaultLogo from "../assets/mrbeast.png"

const Sports = () => {

      const videos = [
    { id: 1, src: 'https://www.youtube.com/embed/VQpTVVsNHQs', title: 'Glenn Maxwell produces one of the greatest ODI knocks of all-time | CWC23', channel: 'ICC', subscribers: '12M subscribers', logo: 'ICC.jpg' },
    { id: 2, src: 'https://www.youtube.com/embed/WQdqgrWvy6g', title: 'Super11 Asia Cup 2023 | Super 4 | Pakistan vs India | Full Match Highlights', channel: 'Asian Cricket Council', subscribers: '5M subscribers', logo: 'Thinkmusic.jpg' },
    { id: 3, src: 'https://www.youtube.com/embed/0j2CV-__V48', title: 'Every unplayable delivery from Cricket World Cup 2023 💫', channel: 'ICC', subscribers: '12M subscribers', logo: 'ICC.jpg' },
    { id: 4, src: 'https://www.youtube.com/embed/F0_aypvtW8Y', title: 'The Best Yorkers of the 2019 CWC! | Unplayable Deliveries | ICC Cricket World Cup 2019', channel: 'ICC', subscribers: '12M subscribers', logo: 'ICC.jpg' },
    { id: 5, src: 'https://www.youtube.com/embed/q4ymqBnJUQI', title: "Vaibha Suryavanshi's 50 Moment | India 'A' vs UAE | DP World Asia Cup Rising Stars 2025", channel: 'Asian Cricket Council', subscribers: '5M subscribers', logo: 'Thinkmusic.jpg' },
    { id: 6, src: 'https://www.youtube.com/embed/vdNrPdeEuYQ', title: 'Super11 Asia Cup 2023 | Final | India vs Sri Lanka | Highlights', channel: 'Asian Cricket Council', subscribers: '5M subscribers', logo: 'Thinkmusic.jpg' },
    
      ]

  return (
    <div className="home-layout">
      <Nav />
      <div className="content-area">
        {videos.map((video) => (
          <div key={video.id} className="video-card">
            <iframe
              src={video.src}
              className="video"
              allowFullScreen
              title={video.title}
            />
            <div className='title'>
              <img src={video.logo ? new URL(../assets/${video.logo}, import.meta.url).href : defaultLogo} alt={video.channel} style={{ width: "40px", height: "35px", borderRadius: "50%" }} />
              <h3>{video.title}</h3>
            </div>
            <b className='channel-info'>{video.channel}</b>
            <span className='channel-info'>{video.subscribers}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Sports