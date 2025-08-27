import  { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import Movies from "./components/Movies";
import Banner from "./components/Banner";
import Watchlist from "./components/Watchlist";



export default function App() {
  const [watchList, setWatchList] = useState([]);

  const handleWatchListAdd = (movieObj) => {
    if (!watchList.find((movie) => movie.id === movieObj.id)) {
      setWatchList([...watchList, movieObj]);
      console.log(movieObj);
    }
  };

  const handleWatchListDel = (movieObj) => {
    const filtered = watchList.filter((movie) => movie.id !== movieObj.id);
    setWatchList(filtered);
    console.log(movieObj  )
  };

  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Banner/>
                <Movies
                  handleWatchListAdd={handleWatchListAdd}
                  handleWatchListDel={handleWatchListDel}
                  watchList={watchList}
                />
              </>
            }
          />
          <Route
            path="/watchlist"
            element={
              <Watchlist
                watchList={watchList}
                
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
