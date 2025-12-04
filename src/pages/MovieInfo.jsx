import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

export default function MovieInfo() {
  const [movie, setMovie] = useState({});
  const [loading, setLoading] = useState(false);

  const nav = useNavigate();
  const params = useParams();
  useEffect(() => {
    doApi();
  }, [])

  const doApi = async () => {
    const url = "https://api.themoviedb.org/3/list/20?api_key=d4bc3c640586e7f90dc68d8b300247ff&language=en-US"
    try {
      setLoading(true);
        const {data} = await axios(url);
        const items = data.items;
        if (items[0]){
            const item = items.find(item => item.id == params.id);
            setMovie(item);
        }
            
      setLoading(false)
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <div className='container mt-3 text-center'>
      { loading ? <h2>Loading ...</h2> :
      <>
        <h2>{movie.title}</h2>
        <img src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`} alt={movie.title} height={180}/>
        <div>{movie.overview}</div>
        <button className='btn btn-info mt-3' onClick={() => {
          // -1 -> כמו ללחוץ בק/אחורה בדפדפן
          nav(-1)
        }}>Back to list</button>
      </>}
    </div>
  )
}
