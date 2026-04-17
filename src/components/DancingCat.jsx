import catSvg from '../assets/images/cat.svg';
import './DancingCat.css';

const DANCE_CLASSES = {
  bounce: 'dance-bounce',
  spin:   'dance-spin',
  shake:  'dance-shake',
  wave:   'dance-wave',
};

export default function DancingCat({ isPlaying, speed, danceStyle }) {
  const animationStyle = {
    animationPlayState: isPlaying ? 'running' : 'paused',
    animationDuration: `${2 / speed}s`,
  };

  return (
    <div className="cat-stage">
      <div className="music-notes" aria-hidden="true">
        {isPlaying && ['♪', '♫', '♩', '♬'].map((note, i) => (
          <span key={i} className={`note note-${i + 1}`}>{note}</span>
        ))}
      </div>
      <div className="shadow" style={{ opacity: isPlaying ? 1 : 0.4 }} />
      <img
        src={catSvg}
        alt="춤추는 고양이"
        className={`cat-image ${DANCE_CLASSES[danceStyle] ?? 'dance-bounce'}`}
        style={animationStyle}
      />
      {!isPlaying && <div className="paused-badge">⏸ 일시정지</div>}
    </div>
  );
}
