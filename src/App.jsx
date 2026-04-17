import './styles/global.css';
import './App.css';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';

export default function App() {
  const { isPlaying, speed, danceStyle, toggle, changeSpeed, changeDanceStyle } = useAnimation();

  return (
    <main className="app">
      <h1 className="title">🐱 Dancing Cat</h1>
      <p className="subtitle">고양이와 함께 춤을!</p>
      <DancingCat isPlaying={isPlaying} speed={speed} danceStyle={danceStyle} />
      <AnimationControls
        isPlaying={isPlaying}
        speed={speed}
        danceStyle={danceStyle}
        onToggle={toggle}
        onSpeedChange={changeSpeed}
        onStyleChange={changeDanceStyle}
      />
    </main>
  );
}
