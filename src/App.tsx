import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import { Navigation } from './sections/Navigation';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Events } from './sections/Events';
import { Videos } from './sections/Videos';
import { Gallery } from './sections/Gallery';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';
import { Login } from './admin/Login';
import { AdminLayout } from './admin/AdminLayout';
import { Dashboard } from './admin/Dashboard';
import { EventsManager } from './admin/EventsManager';
import { VideosManager } from './admin/VideosManager';
import { GalleryManager } from './admin/GalleryManager';
import { ProtectedRoute } from './admin/ProtectedRoute';

function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Events />
        <Videos />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin" element={<Login />} />
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="events" element={<EventsManager />} />
            <Route path="videos" element={<VideosManager />} />
            <Route path="gallery" element={<GalleryManager />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
