import { useState } from 'react';
import Card from './Card.jsx'

const App = () => {
  const [title, setTitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [localData, setLocalData] = useState(JSON.parse(localStorage.getItem("data")) || []);
  const [error, setError] = useState('');
  //const [userInputs, setUserInputs] = useState({title:"", imageUrl:"", date: new Date().toLocaleDateString() });
  //const [showMore, setShowMore] = useState(true)
  const submitToLocal = (e) => { 
    e.preventDefault();
    if (!title || !imageUrl) {
      setError("Dont be lazy get a foto.");
      return;
    }
    const today = new Date ().toLocaleDateString();
    const localArr=JSON.parse(localStorage.getItem("data"))||[]; 
    const alreadySubmitted = localArr.some((entry) => entry.date === today);
    if (alreadySubmitted) {
      setError("Too late, humans are limited to one thought a day!");
      return;
    }
    setError('');
    localArr.push({title: title, imageUrl: imageUrl, date: today });
    localStorage.setItem("data", JSON.stringify(localArr));
    setLocalData(localArr);

//    useEffect(() => {
//    }, []);
  };

  return (
    <div className="bg-yellow-700 container mx-auto p-4">
      <h1 className="font-['Dancing Script'] text-2xl italic font-bold font-stretch-extra-expanded text-yellow-300 tracking-widest">Personal Diary 2026</h1>
      <form>
        <input onChange={(e) => setTitle(e.target.value)} 
          type="text" 
          className="input w-full h-40 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="thoughts...."
        />
        <br />
        <input onChange={(e) => setImageUrl(e.target.value)}
          type="text" 
          className="input w-full h-20 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
          placeholder="image url"
        />
        <br />
        {error && <p className="text-black underline decoration-yellow-300 decoration-double underline-offset-8 mt-2 font-semibold">{error}</p>}
        <button onClick={submitToLocal}
          className="btn mt-4 w-full bg-yellow-500 text-black py-2 px-4 rounded-lg hover:bg-yellow-300">
          Submit
        </button>
      </form>
      <section className='bg-amber-100 rounded-lg '>
        {
          localData?.slice().reverse().map((x, index) => {
            return (
              <Card key={index} x={x}/>
            );
          })
        }
      </section>
    </div>
  );
};

export default App;

