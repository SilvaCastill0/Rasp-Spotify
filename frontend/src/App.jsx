import "./App.css"
import { useEffect, useState } from "react";
import { SkipBack, Play, SkipForward, Pause } from "lucide-react";

function App() {
  const [data, setData] = useState(null);
  const [seekPosition, setSeekPosition] = useState(0);
  const [isSeeking, setIsSeeking] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      fetch("http://192.168.1.216:5000/now")
        .then(response => response.json())
        .then(data => {
          setData(data);
        });
    }, 1);

    return () => {
      clearInterval(interval);
    };
  }, []);


  function handlePlayPause() {
    if (data?.state === "playing") {
      fetch("http://192.168.1.216:5000/pause")
    } else {
      fetch("http://192.168.1.216:5000/resume");
    }
  }

  function handleNext() {
    fetch("http://192.168.1.216:5000/next")
  }

  function handlePrevious() {
    fetch("http://192.168.1.216:5000/prev")
  }
  
  function handleSeek() {
    fetch("http://192.168.1.216:5000/seek", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            position: seekPosition
        })
    });
  }

  
  return (
    <div className="pages">
      <div className="page">
        {data && (
          <div className="box">
            <div className="table">
              <div className="left">
                <img
                  className="cover-img"
                  src={data.cover.url}
                  alt="Album Cover"
                />
              </div>

              <div className="right">
                <div className="nest">
                  <span-track>{data.track}</span-track>
                </div>

                <div>
                  <span-artist>{data.artist}</span-artist>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>


      <div className="page controls">
        <div className="player-controls">
          <button onClick={handlePrevious}>
            <SkipBack size={40}/>
          </button>
          <button onClick={handlePlayPause}>
            {data?.state === "playing" ? (
              <Pause size={40}/>
            ) : ( 
              <Play size={40}/>
            )}
          </button>
          <button onClick={handleNext}>
            <SkipForward size={40}/>
          </button>
          
        </div>

        <div>
          <input
            type="range"
            min="0"
            max={data?.duration || 0}
            value={isSeeking ? seekPosition : data?.position || 0}
            onPointerDown={() => {
                setSeekPosition(data?.position || 0);
                setIsSeeking(true);
            }}
            onChange={(event) => setSeekPosition(Number(event.target.value))}
            onPointerUp={() => {
                handleSeek();
                setIsSeeking(false);
            }}
          />
        </div>

        <div>
          {/* <input
            type="range"
            min="0"
            max="100"
          /> */}
        </div>
      </div>

    </div>
  );
}

export default App;