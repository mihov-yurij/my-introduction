
import reactLogo from './assets/react.png'
import viteLogo from './assets/vite.png'
import heroImg from './assets/hero.png'
import './App.css'
import CarCalculator from './components/CarCalculator'

function App() {
  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          {/* <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" /> */}
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        
       <div className="calculator">
          <h2>Калькулятор</h2>
         <CarCalculator />
       </div>

       <div className="ticks"></div>

       <section id="features">
         <h2>Features</h2>
         <ul>
           <li>Instant Server Start</li>
           <li>Lightning Fast HMR</li>
           <li>Rich Features</li>
           <li>Optimized Build</li>
           <li>First-Class TypeScript Support</li>
           <li>Fully Typed APIs</li>
         </ul>
       </section>

       <div className="ticks"></div>

      <section id="learn">
        <h2>Learn More</h2>
        <p>
          To learn more about Vite, check out the
          <a href="https://vitejs.dev/guide/features.html" target="_blank">
            official documentation
          </a>.
        </p>    
            


      
         
        
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href=" " target="_blank">
                <img className="logo" src={reactLogo} alt="" width="40" height="30" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="" target="_blank">
                <img className="button-icon" src={viteLogo} alt="" width="40" height="30" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
      </section>
    </>
  )
}

export default App
