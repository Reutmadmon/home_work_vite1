import axios from 'axios';
import React, { useEffect, useState } from 'react'
import MovieItem from '../components/MovieItem';

export default function VOD() {
    const [list, setList] = useState([]);
    useEffect(()=>{
        doApi();
    },[])

    const doApi = async () => {
        const url = "https://api.themoviedb.org/3/list/20?api_key=d4bc3c640586e7f90dc68d8b300247ff&language=en-US"
        try{
            const {data} = await axios(url);
            const items = data.items;
            console.log(items);
            if (items[0])
                setList(items)
        }catch (err) {
            console.log(err)
        }
    }
  return (
    <div>
        <h2>VOD Movies:</h2>
        {list.map((item)=>{
            return(
                <MovieItem key={item.id} item = {item}/>
            )
        })}
    </div>
  )
}
