import {useState} from 'react'

const Card = ({x}) => {
        const [showMore, setShowMore] = useState(false)
return (
    <div>
        <div>
                
        </div>
        <span>
            {x.title}
        </span>
        <br/>
        <button className="btn outline-2 outline-offset-2 outline-yellow-700" onClick={() => setShowMore((pre) => !pre)}>
            {showMore? "show less":"show more"}</button>
            {showMore && (
        <div>
            <span> {x.date} </span>
            <img src={x.imageUrl} alt="missing" width={150} height={150}/>
        </div>
        
    )}
    </div>
)
}

export default Card