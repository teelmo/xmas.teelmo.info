import '../styles/styles.css';

import Himmeli from './components/Himmeli.jsx';
import JokeCard from './components/JokeCard.jsx';
import Scene from './components/Scene.jsx';
import Sleighs from './components/Sleighs.jsx';
import Snowfall from './components/Snowfall.jsx';

const App = () => (
  <>
    <Scene />
    <Sleighs />
    <Snowfall />
    <div aria-hidden="true" className="ornaments">
      <Himmeli className="h1" delay={0} length={40} />
      <Himmeli className="h2" delay={1.4} length={90} />
      <Himmeli className="h3" delay={0.7} length={60} />
      <Himmeli className="h4" delay={2.1} length={30} />
    </div>
    <main className="page">
      <header className="hero">
        <p className="kicker">Terveisiä Korvatunturilta</p>
        <h1>Hyvää Joulua</h1>
        <p className="sub">Merry Christmas · Joulupukin vitsit</p>
      </header>
      <JokeCard />
    </main>
    <footer className="foot">Hyvää joulua ja onnellista uutta vuotta!</footer>
  </>
);

export default App;
