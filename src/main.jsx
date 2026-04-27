import { createRoot } from "react-dom/client";
import { BrowserRouter } from 'react-router-dom'
import { DirectionProvider } from './context/direction-provider'
import { FontProvider } from './context/font-provider'
import { LayoutProvider } from './context/layout-provider'
// Styles
import "./index.css";
import { Provider } from 'react-redux'
import { Store } from './store/Store'
import { ThemeProvider } from './context/theme-provider'
import { ThemeConfigProvider } from './context/theme-config-provider'
import { TooltipProvider } from './components/ui/tooltip'
import App from './App'
import { ToastContainer } from "react-toastify";

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <DirectionProvider>
      <TooltipProvider delayDuration={100}>
        <ThemeProvider>
          <ThemeConfigProvider>
            <FontProvider>
              <LayoutProvider>
                <Provider store={Store}>
                  <App />
                  <ToastContainer
                    position="top-right"
                    autoClose={3000}
                    hideProgressBar={false}
                    newestOnTop={false}
                    closeOnClick
                    rtl={false}
                    pauseOnFocusLoss
                    draggable
                    pauseOnHover
                  />
                </Provider>
              </LayoutProvider>
            </FontProvider>
          </ThemeConfigProvider>
        </ThemeProvider>
      </TooltipProvider>
    </DirectionProvider>
  </BrowserRouter>
)








