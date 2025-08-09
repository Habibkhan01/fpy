import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import PropertiesPage from './pages/PropertiesPage';
import PropertyDetailsPage from './pages/PropertyDetailsPage';
import ContactPage from './pages/ContactPage';
import ListPropertyPage from './pages/ListPropertyPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="properties" element={<PropertiesPage />} />
          <Route path="property/:id" element={<PropertyDetailsPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="list-property" element={<ListPropertyPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;