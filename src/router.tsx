import { createBrowserRouter } from "react-router-dom";
import Home from '@/pages/Home'
import App from '@/App'
import Settings from "@/pages/Settings";
import { CanvasPage } from '@/pages/CanvasPage'

export const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: 'settings',
                element: <Settings />
            },
            {
                path: 'canvas',
                element: <CanvasPage />
            }
        ]
    },
])