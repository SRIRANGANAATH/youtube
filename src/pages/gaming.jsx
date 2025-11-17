import React from 'react'
// import logo3 from "../../assets/glogo1.jpg"
// import logo4 from "../../assets/glogo2.jpg"
import Nav from "../components/Nav"
import defaultLogo from "../assets/mrbeast.png"
import "./sports.css"

const Gaming = () => {
  const videos = [
    // { id: 1, src: 'https://www.youtube.com/embed/VQpTVVsNHQs', title: 'Glenn Maxwell produces one of the greatest ODI knocks of all-time | CWC23', channel: 'ICC', subscribers: '12M subscribers' },
  
    { id: 1, src: 'https://www.youtube.com/embed/ga7vHbE4YiI', title: '😜யாரு சாமி இவன்??🤔|Free Fire Attacking Squad Ranked GamePlay Tamil|Ranked | Tips&TRicks Tamil', channel: 'Gaming Tamilan', subscribers: '300M subscribers', logo: 'glogo1.jpg' },
    { id: 2, src: 'https://www.youtube.com/embed/JJTRUrc531o', title: '💥 Facecam Video 1vs1 Warloop vs Hariscar 💥 // Most Awaited Match // FreeFire', channel: 'Harish Scar', subscribers: '287M subscribers', logo: 'glogo2.jpg' },
    { id: 3, src: 'https://www.youtube.com/embed/8Sc27BGlWAk', title: 'Tharamana Sambavam🔥|Free Fire Attacking Squad Ranked GamePlay Tamil | Ranked |Tips&TRicks Tamil', channel: 'Gaming Tamilan', subscribers: '300M subscribers', logo: 'glogo1.jpg' },
    { id: 4, src: 'https://www.youtube.com/embed/ca2NB1syuxI', title: '💥 Gaming Tamizhan 1 vs 1 Hari scar 💥 Onetap Challenge All Gun // FreeFire ❤ Advance Happy Pongal ❤', channel: 'Harish Scar', subscribers: '287M subscribers', logo: 'glogo2.jpg' },
    { id: 5, src: 'https://www.youtube.com/embed/OQ4excS3cCY', title: '😜யாரு சாமி இவன்??🤔|Free Fire Attacking Squad Ranked GamePlay Tamil|Ranked | Tips&TRicks Tamil', channel: 'Gaming Tamilan', subscribers: '300M subscribers', logo: 'glogo1.jpg' },
    { id: 6, src: 'https://www.youtube.com/embed/UyaZVT5GXVI', title: '💥 New Tips And Tricks 3 Step Only Handcam Onetap💥 // FreeFire', channel: 'Harish Scar', subscribers: '287M subscribers', logo: 'glogo2.jpg' }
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

export default Gaming