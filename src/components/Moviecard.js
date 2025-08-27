import "../App.css";

export default function Moviecard({
  poster_path,
  name,
  movObj,
  handleWatchListAdd,
  handleWatchListDel,
  watchList 
}) {
  const baseURL = "https://image.tmdb.org/t/p/w500";

  
  const isContained = (movieObj) => {
    for (let i = 0; i < watchList.length; i++) {
      if (watchList[i].id === movieObj.id) {
        return true;
      }
    }
    return false;
  };

  const inwatchList = isContained(movObj);

  const toggleWatchlist = () => {
    if (inwatchList) {
      handleWatchListDel(movObj);
    } else {
      handleWatchListAdd(movObj);
    }
  };

  return (
    
    
    <div className="moviecard">
      <div onClick={toggleWatchlist} className="emoji" role="button" tabIndex={0}>
        {inwatchList ? "❌" : "❤️ "}
      </div>
      <img src={`${baseURL}${poster_path}`} alt={name} />
      <div className="moviename">{name}</div>
    </div>
  );
}
