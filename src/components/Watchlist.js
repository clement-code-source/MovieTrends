export default function Watchlist({ watchList }) {
  return (
    <div>
      <h2 className="watchelistheading">Watchlist</h2>
      <div className="tables">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Ratings</th>
              <th>Popular</th>
              <th>Genre</th>
            </tr>
          </thead>
          <tbody>
            {watchList.map((movieObj) => (
              <tr key={movieObj.id}>
                <td>
                  <img
                    src={`https://image.tmdb.org/t/p/w500/${movieObj.poster_path}`}
                    alt={movieObj.title || "Movie Poster"}
                  />
                  <h4>{movieObj.title}</h4>
                </td>
                <td>8.9</td>
                <td>9</td>
                <td>Action</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
