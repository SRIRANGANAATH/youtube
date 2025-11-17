import React, { useState, useMemo } from 'react'
import defaultLogo from "../assets/mrbeast.png"
import "./home.css"
import Nav from "../components/Nav"

const Home = () => {
  const videos = useMemo(() => [
    { id: 1, src: 'https://www.youtube.com/embed/VQpTVVsNHQs', title: 'Glenn Maxwell produces one of the greatest ODI knocks of all-time | CWC23', channel: 'ICC', subscribers: '12M subscribers', logo: 'ICC.jpg' },
    { id: 2, src: 'https://www.youtube.com/embed/WQdqgrWvy6g', title: 'Super11 Asia Cup 2023 | Super 4 | Pakistan vs India | Full Match Highlights', channel: 'Asian Cricket Council', subscribers: '5M subscribers', logo: 'Thinkmusic.jpg' },
    { id: 3, src: 'https://www.youtube.com/embed/0j2CV-__V48', title: 'Every unplayable delivery from Cricket World Cup 2023 💫', channel: 'ICC', subscribers: '12M subscribers', logo: 'ICC.jpg' },
    { id: 4, src: 'https://www.youtube.com/embed/F0_aypvtW8Y', title: 'The Best Yorkers of the 2019 CWC! | Unplayable Deliveries | ICC Cricket World Cup 2019', channel: 'ICC', subscribers: '12M subscribers', logo: 'ICC.jpg' },
    { id: 5, src: 'https://www.youtube.com/embed/q4ymqBnJUQI', title: "Vaibha Suryavanshi's 50 Moment | India 'A' vs UAE | DP World Asia Cup Rising Stars 2025", channel: 'Asian Cricket Council', subscribers: '5M subscribers', logo: 'Thinkmusic.jpg' },
    { id: 6, src: 'https://www.youtube.com/embed/vdNrPdeEuYQ', title: 'Super11 Asia Cup 2023 | Final | India vs Sri Lanka | Highlights', channel: 'Asian Cricket Council', subscribers: '5M subscribers', logo: 'Thinkmusic.jpg' },
    { id: 7, src: 'https://www.youtube.com/embed/KgpnfT5bgLY?list=RDKgpnfT5bgLY', title: 'Jana Nayagan – Thalapathy Kacheri Lyric Video| Thalapathy Vijay| H Vinoth| Anirudh| Pooja Hegde| KVN', channel: 'T-Series', subscribers: '307M subscribers', logo: 'Tseries.jpg' },
    { id: 8, src: 'https://www.youtube.com/embed/Po3jStA673E', title: 'LEO - Official Trailer | Thalapathy Vijay | Lokesh Kanagaraj | Anirudh Ravichander', channel: 'Sun-TV', subscribers: '31.7M subscribers', logo: 'SunTV.jpg' },
    { id: 9, src: 'https://www.youtube.com/embed/pwjtJnLlVjs', title: 'VARANASI to the WORLD - Mahesh Babu | Priyanka Chopra | Prithviraj | SS Rajamouli |MM Keeravaani', channel: 'T-Series', subscribers: '307M subscribers', logo: 'Tseries.jpg' },
    { id: 10, src: 'https://www.youtube.com/embed/Y5BeWdODPqo', title: 'JAILER - Official ShowCase | Superstar Rajinikanth | Sun Pictures | Anirudh | Nelson', channel: 'Sun-TV', subscribers: '31.7M subscribers', logo: 'SunTV.jpg' },
    { id: 11, src: 'https://www.youtube.com/embed/RgOEKdA2mlw?list=RDRgOEKdA2mlw', title: 'Water Packet - Video Song | RAAYAN | Dhanush | Sun Pictures | A.R. Rahman | Santhosh Narayanan', channel: 'Sun TV', subscribers: '31.7M subscribers', logo: 'SunTV.jpg' },
    { id: 12, src: 'https://www.youtube.com/embed/AP4_9C-_oac?list=RDNSAP4_9C-_oac', title: 'Russia-Ukraine War: Thermal Power Plant In Kyiv, Kharkiv, Donetsk Oblast Damaged | WION', channel: 'WION', subscribers: '10.2M subscribers', logo: 'WION.jpg' },
    { id: 13, src: 'https://www.youtube.com/embed/Ck2HRx-2CmA', title: "'Kyiv's Military Power Centre Bombed': Russian Blitz 'Kills 8,200+ Ukrainian Soldiers In Just…", channel: 'Times Of India', subscribers: '5.66M subscribers', logo: 'TOI.jpg' },
    { id: 14, src: 'https://www.youtube.com/embed/IAECT14kH5o?list=RDNSIAECT14kH5o', title: 'Russia-Ukraine War: Putin Unleashes 150,000 Troops on Pokrovsk | WORLD DNA', channel: 'WION', subscribers: '10.2M subscribers', logo: 'WION.jpg' },
    { id: 15, src: 'https://www.youtube.com/embed/Ygf0Z0thwk0', title: "'History Won't Judge...': Top Foreign Affairs Expert Slams Trump Over Tariffs, Shares Advice To Modi", channel: 'Times Of India', subscribers: '5.66M subscribers', logo: 'TOI.jpg' },
    { id: 16, src: 'https://www.youtube.com/embed/omBBtIM1zsE', title: 'Israel-Hamas War: Biden Will Keep Pressing Diplomatic Efforts In Gaza, Lebanon | WION World DNA', channel: 'WION', subscribers: '10.2M subscribers', logo: 'WION.jpg' },
    { id: 17, src: 'https://www.youtube.com/embed/N3xDYtHmQnk', title: "'Trump Tariffs May Backfire': Ex-US Trade Official Issues Stark Warning For U.S Inflation, Economy", channel: 'Times Of India', subscribers: '5.66M subscribers', logo: 'TOI.jpg' },
    { id: 18, src: 'https://www.youtube.com/embed/ga7vHbE4YiI', title: '😜யாரு சாமி இவன்??🤔|Free Fire Attacking Squad Ranked GamePlay Tamil|Ranked | Tips&TRicks Tamil', channel: 'Gaming Tamilan', subscribers: '300M subscribers', logo: 'isane.jpg' },
    { id: 19, src: 'https://www.youtube.com/embed/JJTRUrc531o', title: '💥 Facecam Video 1vs1 Warloop vs Hariscar 💥 // Most Awaited Match // FreeFire', channel: 'Harish Scar', subscribers: '287M subscribers', logo: 'isane.jpg' },
    { id: 20, src: 'https://www.youtube.com/embed/8Sc27BGlWAk', title: 'Tharamana Sambavam🔥|Free Fire Attacking Squad Ranked GamePlay Tamil | Ranked |Tips&TRicks Tamil', channel: 'Gaming Tamilan', subscribers: '300M subscribers', logo: 'isane.jpg' },
    { id: 21, src: 'https://www.youtube.com/embed/ca2NB1syuxI', title: '💥 Gaming Tamizhan 1 vs 1 Hari scar 💥 Onetap Challenge All Gun // FreeFire ❤ Advance Happy Pongal ❤', channel: 'Harish Scar', subscribers: '287M subscribers', logo: 'isane.jpg' },
    { id: 22, src: 'https://www.youtube.com/embed/OQ4excS3cCY', title: '😜யாரு சாமி இவன்??🤔|Free Fire Attacking Squad Ranked GamePlay Tamil|Ranked | Tips&TRicks Tamil', channel: 'Gaming Tamilan', subscribers: '300M subscribers', logo: 'isane.jpg' },
    { id: 23, src: 'https://www.youtube.com/embed/UyaZVT5GXVI', title: '💥 New Tips And Tricks 3 Step Only Handcam Onetap💥 // FreeFire', channel: 'Harish Scar', subscribers: '287M subscribers', logo: 'isane.jpg' },
    { id: 24, src: 'https://www.youtube.com/embed/EiOSRml50FE', title: 'The Most Advanced Space Probes For Interstellar Travel', channel: 'Insane Curiosity', subscribers: '613K subscribers', logo: 'isane.jpg' },
    { id: 25, src: 'https://www.youtube.com/embed/Zu-GEGWKLZQ', title: 'We Are Not SAFE?! 😨 | Madan Gowri | MG Squad 🖖🏻', channel: 'Madan Gowri', subscribers: '8.45M subscribers', logo: 'Madan.jpg' },
    { id: 26, src: 'https://www.youtube.com/embed/w5XJIrNxwXs', title: 'How Long Would It Take Us To Reach The Andromeda Galaxy?', channel: 'Insane Curiosity', subscribers: '613k subscribers', logo: 'isane.jpg' },
    { id: 27, src: 'https://www.youtube.com/embed/sQPYGs9uC7s', title: 'மனிதனை மிஞ்சும் AI | Madan Gowri Clips', channel: 'Madan Gowri', subscribers: '8.45M subscribers', logo: 'Madan.jpg' },
    { id: 28, src: 'https://www.youtube.com/embed/Oa9aWdcCC4o', title: 'The World in 2050: Future Technology', channel: 'Insane Curiosity', subscribers: '613k subscribers', logo: 'isane.jpg' },
    { id: 29, src: 'https://www.youtube.com/embed/Pn1u5fGQy-M', title: "World's First AI Baby Born 🤯 Explained! | Madan Gowri | Tamil | MG Squad 🖖🏻", channel: 'Madan Gowri', subscribers: '8.45M subscribers', logo: 'Madan.jpg' }
  ], [])

  const [query, setQuery] = useState('')

  const filteredVideos = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return videos
    return videos.filter(
      (v) =>
        v.title.toLowerCase().includes(q) ||
        v.channel.toLowerCase().includes(q)
    )
  }, [query, videos])

  return (
    <div className="home-layout">
      <Nav />
      <div className="search-wrap" style={{ padding: '12px 40px' }}>
        <input
          className="search-input"
          placeholder="Search videos or channels..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="content-area">
        {filteredVideos.map((video) => (
          <div key={video.id} className="video-card">
            <iframe
              src={video.src}
              className="video"
              allowFullScreen
              title={video.title}
              loading="lazy"   // optional optimization
            />
            <div className="title">
              <img
                src={video.logo ? new URL(../assets/${video.logo}, import.meta.url).href : defaultLogo}
                alt={video.channel}
                style={{ width: "40px", height: "35px", borderRadius: "50%" }}
              />
              <h3>{video.title}</h3>
            </div>
            <b className="channel-info">{video.channel}</b>
            <span className="channel-info">{video.subscribers}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home