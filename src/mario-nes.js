import { LitElement, html, css } from "lit";
import "nes.css/css/nes.min.css";

export class MarioNes extends LitElement {
  static styles = css`
    :host {
      display: block;
      height: 100vh;
      font-family: "Press Start 2P", cursive;
      background: #5c94fc;
      overflow: hidden;
      position: relative;
    }

    .area-juego {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 100%;
      position: relative;
    }

    .cielo {
      flex: 1;
      background: url("https://i.pinimg.com/originals/50/55/93/5055939efe8deb6f7bee88eeeb1b5f67.jpg")
        repeat-x bottom;
      background-size: cover;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .marcador {
      background: #fff;
      border: 4px solid #000;
      border-radius: 6px;
      padding: 1rem 2rem;
      box-shadow: 4px 4px 0px #000;
      text-align: center;
    }

    .marcador-titulo {
      font-size: 1.2rem;
      margin-bottom: 0.5rem;
    }

    .marcador-puntos {
      font-size: 2rem;
      color: #777;
    }

    .suelo {
      height: 200px;
      background: url("https://img.freepik.com/vector-premium/fondo-textura-transparente-pared-ladrillo_677762-3.jpg") repeat-x bottom;
      background-size: contain;
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 1;
    }

    .objetos {
      position: absolute;
      bottom: 200px;
      left: 100px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .bloque {
      width: 40px;
      height: 40px;
      background: url("https://http2.mlstatic.com/D_692228-MLA74873537006_032024-O.jpg")
        no-repeat;
      background-size: cover;
      cursor: pointer;
      margin-bottom: 20px; 
      z-index: 3;
      transition: transform 0.1s;
    }

    .bloque:active {
      transform: translateY(-5px);
    }

    .mario {
      width: 70px;
      height: 90px;
      background: url("https://touch.ninosaur.com/coloring/files/art-original/mario-super-mario-bros.png?force=true")
        no-repeat;
      background-size: cover;
      z-index: 2;
    }
  `;

  static properties = {
    puntaje: { type: Number },
  };

  constructor() {
    super();
    this.puntaje = 0;
  }

  golpearBloque() {
    this.puntaje += 10;
  }

  render() {
    return html`
      <div class="area-juego">
        <div class="cielo">
          <div class="marcador">
            <div class="marcador-titulo nes-text is-primary">Puntaje</div>
            <div class="marcador-puntos nes-text is-disabled">
              ${this.puntaje}
            </div>
          </div>
        </div>

        <div class="suelo"></div>

        <div class="objetos">
          <div class="bloque" @click=${this.golpearBloque}></div>
          <div class="mario"></div>
        </div>
      </div>
    `;
  }
}

customElements.define("mario-nes", MarioNes);