// App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext'; // Import tetap
import PrivateRoute from './components/PrivateRoute'; // atau ProtectedRoute

// Import halaman
import Beranda from './pages/Beranda';
import Login from './pages/Login';
import Daftar from './pages/Daftar';
import Profil from './pages/Profile';
import EditProfil from './pages/EditProfil';
import Kelas from './pages/Kelas';
import DetailKelas from './pages/DetailKelas';
import KelasSaya from './pages/KelasSaya';
import PesananSaya from './pages/PesananSaya';
import Checkout from './pages/Checkout';
import PembayaranBerhasil from './pages/PembayaranBerhasil';
import BelajarKelas from './pages/BelajarKelas';

import './App.css';

function App() {
  return (
    <AuthProvider> {/* Pastikan ini ada */}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Beranda />} />
          <Route path="/login" element={<Login />} />
          <Route path="/daftar" element={<Daftar />} />
          <Route path="/kelas" element={<Kelas />} />
          <Route path="/kelas/:id" element={<DetailKelas />} />
          
          <Route path="/profil" element={<PrivateRoute><Profil /></PrivateRoute>} />
          <Route path="/edit-profil" element={<PrivateRoute><EditProfil /></PrivateRoute>} />
          <Route path="/kelas-saya" element={<PrivateRoute><KelasSaya /></PrivateRoute>} />
          <Route path="/pesanan-saya" element={<PrivateRoute><PesananSaya /></PrivateRoute>} />
          <Route path="/checkout/:id" element={<PrivateRoute><Checkout /></PrivateRoute>} />
          <Route path="/pembayaran-berhasil" element={<PrivateRoute><PembayaranBerhasil /></PrivateRoute>} />
          <Route path="/belajar/:id" element={<PrivateRoute><BelajarKelas /></PrivateRoute>} />
          
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;