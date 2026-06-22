import {useState} from 'react'

const Card = ({x}) => {
        const [showMore, setShowMore] = useState(false)
return (
    <div className="card items-center bg-base-100 w-96 shadow-sm border-2 border-solid border-yellow-200 pb-5 pt-6">
        
        <span>
            {x.title}
        </span>
        <br/>
        <button className="btn outline-2 outline-offset-2 outline-yellow-700" onClick={() => setShowMore((pre) => !pre)}>
            {showMore? "show less":"show more"}</button>
            {showMore && (
        <div>
            <span> {x.date} </span>
            <img src={x.imageUrl} alt="missing"/>
        </div>
        
    )}
    </div>
)
}

export default Card