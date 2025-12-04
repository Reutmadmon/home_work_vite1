import React from 'react'
import { Link } from 'react-router-dom'

export default function MovieItem({item}) {
  return (
    <div className='col-md-6 border p-2'>
        <img src={`https://image.tmdb.org/t/p/w500${item.poster_path}`} alt={item.title} height={80} className='float-start me-2' />
        <h4>{item.title}</h4>
        <div>release date:{item.release_date}</div>
        <Link to={"/vod/info/"+item.id}>More info</Link>
    </div>
  )
}
