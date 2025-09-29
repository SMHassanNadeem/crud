import { createRoot } from 'react-dom/client'
import './index.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from './App.jsx'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { BrowserRouter } from 'react-router-dom';
// import { GlobalFun} from './global-context.jsx'
const queryClient = new QueryClient();
createRoot(document.getElementById('root')).render(
    // <GlobalFun>
    <BrowserRouter>
        <QueryClientProvider client={queryClient}>
            <App/>
            <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
    </BrowserRouter>
    // </GlobalFun>
)