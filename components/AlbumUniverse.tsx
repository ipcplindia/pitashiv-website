import { releases } from "../data/releases";

const trackList = [
  ["Mere Pita Bholenath Ji", "05:21"],
  ["Shambho Dayal", "04:48"],
  ["Kailash Ke Nivasi", "05:02"],
  ["Bhole Tere Charno Mein", "04:15"],
];

export function AlbumUniverse() {
  const album = releases[0];

  return (
    <section id="albums" className="album">
      <img src={album.thumbnail} alt="Mere Pita Bholenath Ji album artwork" />
      <div>
        <p className="eyebrow">Mere Pita Bholenath Ji</p>
        <h2>Album Universe</h2>
        <p>{album.description}</p>
        <div className="albumStats">
          <span>Tracks <b>11</b></span>
          <span>Duration <b>54:36</b></span>
          <span>Language <b>Hindi</b></span>
          <span>Genre <b>Shivayonic</b></span>
        </div>
        <a className="goldBtn" href={album.musicUrl} target="_blank" rel="noopener noreferrer">Enter Album Universe</a>
      </div>
      <ol>
        {trackList.map(([track, duration], index) => (
          <li key={track}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            {track}
            <small>{duration}</small>
          </li>
        ))}
      </ol>
    </section>
  );
}
