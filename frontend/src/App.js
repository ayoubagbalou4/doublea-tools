import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import DomainFilter from './pages/DomainFilter';
import HrefExtractor from './pages/HrefExtractor';
import Home from './pages/Home';
import ServerUnique from './pages/ServerUnique';
import SubdomainGenerator from './pages/SubdomainGenerator';
import SubdomainDomainGenerator from './pages/SubdomainDomainGenerator';
import SubdomainExtractor from './pages/SubdomainExtractor';
import ToolsPage from './pages/ToolsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* <Route path="/" element={<Home />} /> */}
        <Route path="/domain-filter" element={<DomainFilter />} />
        <Route path="/href-extractor" element={<HrefExtractor />} />
        <Route path="/server-unique" element={<ServerUnique />} />
        <Route path="/subdomain-generator" element={<SubdomainGenerator />} />
        <Route path="/subdomain-domain-generator" element={<SubdomainDomainGenerator />} />
        <Route path="/subdomain-extractor" element={<SubdomainExtractor />} />
        <Route path="/" element={<ToolsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
