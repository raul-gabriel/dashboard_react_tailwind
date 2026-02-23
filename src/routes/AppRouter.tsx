import { Routes, Route, Navigate } from 'react-router-dom'
import Login from '@/pages/Login'
import AdminLayout from '@/Layouts/AdminLayout'
import Usuarios from '@/pages/panel/Usuarios'
import Empresa from '@/pages/panel/Empresa'
import NotFound from '@/pages/NotFound'
import Home from '@/pages/panel/Home'


export default function AppRouter() {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Login />} />



            <Route path="/panel" element={<AdminLayout />}>
                <Route index element={<Navigate to="home" replace />} />
                <Route path="home" element={<Home />} />
                <Route path="usuarios" element={<Usuarios />} />
                <Route path="empresa" element={<Empresa />} />
            </Route>

            <Route path="*" element={<NotFound/>} />
        </Routes>
    )
}