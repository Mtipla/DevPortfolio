import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from '../pages/Home'
import AboutPage from '../pages/About'
import ProjectsPage from '../pages/Projects'
import ResumePage from '../pages/Resume'
import Layout from '../components/Layouts/Layout'


export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route index  element={<HomePage />}  />
                    <Route path='/About' element={<AboutPage />} />
                    <Route path='/Projects' element={<ProjectsPage />} />
                    <Route path='/Resume' element={<ResumePage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}