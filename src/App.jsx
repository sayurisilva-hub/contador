import { useState, useEffect } from 'react';
import './App.css';

function App() {
  
  const [dataAlvo, setDataAlvo] = useState('2026-12-18T22:00:00');
  const [tempoRestante, setTempoRestante] = useState({
    dias: 0,
    horas: 0,
    minutos: 0,
    segundos: 0,
    finalizado: false,
  });

  useEffect(() => {
    const calcularTempo = () => {
      const agora = new Date().getTime();
      const destino = new Date(dataAlvo).getTime();
      const diferenca = destino - agora;

      if (diferenca <= 0 || isNaN(diferenca)) {
        setTempoRestante({ dias: 0, horas: 0, minutos: 0, segundos: 0, finalizado: true });
        return;
      }

      const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
      const horas = Math.floor((diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutos = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
      const segundos = Math.floor((diferenca % (1000 * 60)) / 1000);

      setTempoRestante({ dias, horas, minutos, segundos, finalizado: false });
    };

    calcularTempo();
    const intervalo = setInterval(calcularTempo, 1000);

    return () => clearInterval(intervalo);
  }, [dataAlvo]);

  const formatarNumero = (num) => String(num).padStart(2, '0');

  return (
    <div className="container">
      <div className="card-vidro">
        <span className="badge">🎓 Rumo à Formatura</span>
        <h1>Contagem Regressiva</h1>
        <p className="subtitulo">Tempo restante para o encerramento do semestre</p>

        {tempoRestante.finalizado ? (
          <div className="mensagem-final">
            <h2>🎉 Parabéns! O semestre chegou ao fim! 🎉</h2>
          </div>
        ) : (
          <div className="relogio-grid">
            <div className="bloco-tempo">
              <span className="numero">{formatarNumero(tempoRestante.dias)}</span>
              <span className="rotulo">Dias</span>
            </div>
            <div className="bloco-tempo">
              <span className="numero">{formatarNumero(tempoRestante.horas)}</span>
              <span className="rotulo">Horas</span>
            </div>
            <div className="bloco-tempo">
              <span className="numero">{formatarNumero(tempoRestante.minutos)}</span>
              <span className="rotulo">Minutos</span>
            </div>
            <div className="bloco-tempo destaque">
              <span className="numero">{formatarNumero(tempoRestante.segundos)}</span>
              <span className="rotulo">Segundos</span>
            </div>
          </div>
        )}

        <div className="ajuste-data">
          <label htmlFor="data-input">Ajustar data do fim do semestre:</label>
          <input
            id="data-input"
            type="datetime-local"
            value={dataAlvo}
            onChange={(e) => setDataAlvo(e.target.value)}
          />
        </div>

        <footer>
          Desenvolvido por <strong>Sayuri Nitatori Silva</strong>
        </footer>
      </div>
    </div>
  );
}

export default App;
