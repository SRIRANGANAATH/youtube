import React from 'react'
// import logo1 from "../../assets/Tseries.jpg"
// import logo2 from "../../assets/SunTv.jpg"
import Nav from "../components/Nav"
import defaultLogo from "../assets/mrbeast.png"
import logoTSeries from "../assets/Tseries.jpg"
import logoSun from "../assets/SunTV.jpg"
import "./entertainment.css"

const Entertainment = () => {
   const videos = [
    { id: 1, src: 'https://www.youtube.com/embed/KgpnfT5bgLY?list=RDKgpnfT5bgLY', title: 'Jana Nayagan – Thalapathy Kacheri Lyric Video| Thalapathy Vijay| H Vinoth| Anirudh| Pooja Hegde| KVN', channel: 'T-Series', subscribers: '307M subscribers', logo: logoTSeries },
    { id: 2, src: 'https://www.youtube.com/embed/Po3jStA673E',title: 'LEO - Official Trailer | Thalapathy Vijay | Lokesh Kanagaraj | Anirudh Ravichander', channel: 'Sun-TV', subscribers: '31.7M subscribers', logo: logoSun },
    { id: 3, src: 'https://www.youtube.com/embed/pwjtJnLlVjs', title: 'VARANASI to the WORLD - Mahesh Babu | Priyanka Chopra | Prithviraj | SS Rajamouli |MM Keeravaani', channel: 'T-Series', subscribers: '307M subscribers', logo: logoTSeries },
    { id: 4, src: 'https://www.youtube.com/embed/Y5BeWdODPqo', title: 'JAILER - Official ShowCase | Superstar Rajinikanth | Sun Pictures | Anirudh | Nelson', channel: 'Sun-TV', subscribers: '31.7M subscribers', logo: logoSun },
    { id: 5, src: 'https://www.youtube.com/embed/jxCRlebiebw', title: 'The GOAT (Official Trailer) Tamil: Thalapathy Vijay | Venkat Prabhu | Yuvan Shankar Raja | T-Series', channel: 'T-Series', subscribers: '307M subscribers', logo: logoTSeries },
    { id: 6, src: 'https://www.youtube.com/embed/MJxEQPMh_io', title: 'Anjaan - Official Trailer | Suriya, Samantha | Yuvan Shankar Raja', channel: 'Sun-TV', subscribers: '31.7M subscribers', logo: logoSun }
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
            <span className="channel-info">{video.subscribers}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Entertainment


 /*<div className='.home-layout'>
      <Nav />
       <div className="content-area">
           <label><iframe
             src='https://www.youtube.com/embed/KgpnfT5bgLY?list=RDKgpnfT5bgLY'
             className="video"
             allowFullScreen/><br></br>
             <div className='title'><img src={logo1} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
             <h3>Jana Nayagan – Thalapathy Kacheri Lyric Video| Thalapathy Vijay| H Vinoth| Anirudh| Pooja Hegde| KVN</h3></div>
             <b style={{margin:"40px"}}>T-Series</b><br></br><span style={{margin:"40px"}}>307M subscribers</span></label>
       
           <label><iframe
           src='https://www.youtube.com/embed/Po3jStA673E'
           className='video'
           allowFullScreen/><br></br>
           <div className='title'><img src={logo2} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
           <h3>LEO - Official Trailer | Thalapathy Vijay | Lokesh Kanagaraj | Anirudh Ravichander</h3></div>
           <b style={{margin:"40px"}}>Sun-TV</b><br></br><span style={{margin:"40px"}}>31.7M subscribers</span></label>
           
           <label><iframe
             src='https://www.youtube.com/embed/pwjtJnLlVjs'
             className="video"
             allowFullScreen/><br></br>
             <div className='title'><img src={logo1} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
             <h3>VARANASI to the WORLD - Mahesh Babu | Priyanka Chopra | Prithviraj | SS Rajamouli |MM Keeravaani</h3></div>
             <b style={{margin:"40px"}}>T-Series</b><br></br><span style={{margin:"40px"}}>307M subscribers</span></label>
       
             <label><iframe
           src='https://www.youtube.com/embed/Y5BeWdODPqo'
           className='video'
           allowFullScreen/><br></br>
           <div className='title'><img src={logo2} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
           <h3>JAILER - Official ShowCase | Superstar Rajinikanth | Sun Pictures | Anirudh | Nelson</h3></div>
           <b style={{margin:"40px"}}>Sun-TV</b><br></br><span style={{margin:"40px"}}>31.7M subscribers</span></label>
       
           <label><iframe
             src='https://www.youtube.com/embed/jxCRlebiebw'
             className="video"
             allowFullScreen/><br></br>
             <div className='title'><img src={logo1} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
             <h3>The GOAT (Official Trailer) Tamil: Thalapathy Vijay | Venkat Prabhu | Yuvan Shankar Raja | T-Series</h3></div>
             <b style={{margin:"40px"}}>T-Series</b><br></br><span style={{margin:"40px"}}>307M subscribers</span></label>
       
             <label><iframe
           src='https://www.youtube.com/embed/MJxEQPMh_io'
           className='video'
           allowFullScreen/><br></br>
           <div className='title'><img src={logo2} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
           <h3>Anjaan - Official Trailer | Suriya, Samantha | Yuvan Shankar Raja</h3></div>
           <b style={{margin:"40px"}}>Sun-TV</b><br></br><span style={{margin:"40px"}}>31.7M subscribers</span></label>
         </div>*/