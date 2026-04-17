import './AnimationControls.css';

const DANCE_STYLES = [
  { id: 'bounce', label: '🐾 바운스' },
  { id: 'spin',   label: '💫 스핀' },
  { id: 'shake',  label: '🎵 쉐이크' },
  { id: 'wave',   label: '🌊 웨이브' },
];

const SPEEDS = [
  { value: 0.5, label: '🐢 느리게' },
  { value: 1,   label: '😺 보통' },
  { value: 2,   label: '🐇 빠르게' },
];

export default function AnimationControls({ isPlaying, speed, danceStyle, onToggle, onSpeedChange, onStyleChange }) {
  return (
    <div className="controls">
      <button
        className={`btn-toggle ${isPlaying ? 'playing' : 'paused'}`}
        onClick={onToggle}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
      >
        {isPlaying ? '⏸ 멈추기' : '▶ 춤추기'}
      </button>

      <div className="control-group">
        <span className="control-label">댄스 스타일</span>
        <div className="btn-group">
          {DANCE_STYLES.map(({ id, label }) => (
            <button
              key={id}
              className={`btn-style ${danceStyle === id ? 'active' : ''}`}
              onClick={() => onStyleChange(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="control-group">
        <span className="control-label">속도</span>
        <div className="btn-group">
          {SPEEDS.map(({ value, label }) => (
            <button
              key={value}
              className={`btn-speed ${speed === value ? 'active' : ''}`}
              onClick={() => onSpeedChange(value)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
