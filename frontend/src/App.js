import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import DomainFilter from './pages/DomainFilter';
import HrefExtractor from './pages/HrefExtractor';
import HrefEditor from './pages/HrefEditor';
import ServerUnique from './pages/ServerUnique';
import SubdomainGenerator from './pages/SubdomainGenerator';
import SubdomainDomainGenerator from './pages/SubdomainDomainGenerator';
import SubdomainExtractor from './pages/SubdomainExtractor';
import ToolsPage from './pages/ToolsPage';
import CodeSnippets from './pages/CodeSnippets';
import YouTubeSearch from './pages/YouTubeSearch';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/domain-filter" element={<DomainFilter />} />
        <Route path="/href-extractor" element={<HrefExtractor />} />
        <Route path="/href-editor" element={<HrefEditor />} />
        <Route path="/server-unique" element={<ServerUnique />} />
        <Route path="/subdomain-generator" element={<SubdomainGenerator />} />
        <Route path="/subdomain-domain-generator" element={<SubdomainDomainGenerator />} />
        <Route path="/subdomain-extractor" element={<SubdomainExtractor />} />
        <Route path="/code-snippets" element={<CodeSnippets />} />
        <Route path="/ytb" element={<YouTubeSearch />} />
        <Route path="/:id?" element={<ToolsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
