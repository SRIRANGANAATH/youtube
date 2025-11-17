import React from 'react'
import Nav from "../components/Nav"
import defaultLogo from "../assets/mrbeast.png"
import logoThink from "../assets/Thinkmusic.jpg"
import logoSun from "../assets/SunTV.jpg"
// import logo5 from "../../assets/Thinkmusic.jpg"
// import logo2 from "../../assets/SunTv.jpg"

const Music = () => {
 const videos = [
    // { id: 1, src: 'https://www.youtube.com/embed/VQpTVVsNHQs', title: 'Glenn Maxwell produces one of the greatest ODI knocks of all-time | CWC23', channel: 'ICC', subscribers: '12M subscribers' },
  
    { id: 1, src: 'https://www.youtube.com/embed/4Bsc2uI_LsM?list=RD4Bsc2uI_LsM', title: 'Oorum Blood | Dude | Pradeep Ranganathan, Mamitha | Sai Abhyankkar| Keerthiswaran|Paal Dabba| Mythri', channel: 'Think Music India', subscribers: '21.8M subscribers', logo: logoThink },
    { id: 2, src: 'https://www.youtube.com/embed/7CajfS_iVQM?list=RD7CajfS_iVQM', title: 'Thaai Kelavi - Official Video Song | Thiruchitrambalam | Dhanush | Anirudh | Sun Pictures', channel: 'Sun TV', subscribers: '31.7M subscribers', logo: logoSun },
    { id: 3, src: 'https://www.youtube.com/embed/sWT7S6T0Qzw?list=RDsWT7S6T0Qzw', title: 'Megham Karukatha - Official Video Song | Thiruchitrambalam | Dhanush | Anirudh | Sun Pictures', channel: 'Sun TV', subscribers: '31.7M subscribers', logo: logoSun },
    { id: 4, src: 'https://www.youtube.com/embed/cEWwJxEq9Lg?list=RDcEWwJxEq9Lg', title: 'Pottala Muttaye | Thalaivan Thalaivii | Vijay Sethupathi,Nithya Menen |Pandiraaj |Santhosh Narayanan', channel: 'Think Music India', subscribers: '21.8M subscribers', logo: logoThink },
    { id: 5, src: 'https://www.youtube.com/embed/BAOdoV7jQVo?list=RDBAOdoV7jQVo', title: 'Rise Of Dragon - Video Song | Dragon | Pradeep Ranganathan | Ashwath Marimuthu | Leon James | AGS', channel: 'Think Music India', subscribers: '21.8M subscribers', logo: logoThink },
    { id: 6, src: 'https://www.youtube.com/embed/RgOEKdA2mlw?list=RDRgOEKdA2mlw', title: 'Water Packet - Video Song | RAAYAN | Dhanush | Sun Pictures | A.R. Rahman | Santhosh Narayanan', channel: 'Sun TV', subscribers: '31.7M subscribers', logo: logoSun }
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
              <img src={video.logo || defaultLogo} alt={video.channel} style={{ width: "40px", height: "35px", borderRadius: "50%" }} />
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

export default Music