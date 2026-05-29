import logo from './logo.svg';
import './App.css';
import Headder from './Componentes/Headder/Headder';
import Propaganda from './Componentes/Propaganda/Propaganda';
import Gender from './Componentes/Gender/Gender';
import Servicos from './Componentes/Serviços/Serviços';
import PropagandaDois from './Componentes/PropagandaDois/PropagandaDois';


function App() {
  return (
    <div className="App">
      <Headder />
      <Propaganda />
      <Gender />
      <Servicos />
      <PropagandaDois />
    </div>
  );
}

export default App;
