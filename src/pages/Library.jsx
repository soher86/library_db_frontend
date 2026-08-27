

import { useState } from 'react';
import LibrariesTab from '../components/library/LibrariesTab';
import SectionsTab from '../components/library/SectionsTab';
import BooksTab from '../components/library/BooksTab';
import ShelvesTab from '../components/library/ShelvesTab';


export default function LibraryManagement() {
  const [activeTab, setActiveTab] = useState('libraries');
  
  

  return (
    <div className="container-fluid p-4">
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'libraries' ? 'active' : ''}`}
            onClick={() => setActiveTab('libraries')}
          >
            <i className="bi bi-building me-2"></i> المكتبات
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'sections' ? 'active' : ''}`}
            onClick={() => setActiveTab('sections')}
          >
            <i className="bi bi-grid-3x3-gap me-2"></i> الأقسام
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'shelves' ? 'active' : ''}`}
            onClick={() => setActiveTab('shelves')}
          >
            <i className="bi bi-layers me-2"></i> الرفوف
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'books' ? 'active' : ''}`}
            onClick={() => setActiveTab('books')}
          >
            <i className="bi bi-book me-2"></i> الكتب
          </button>
        </li>
      </ul>

     
      <div className="card p-3 shadow-sm">
        {activeTab === 'libraries' && <LibrariesTab />}
        {activeTab === 'sections' && <SectionsTab />}
        {activeTab === 'shelves' && <ShelvesTab />}
        {activeTab === 'books' && <BooksTab />}
      </div>
    </div>
  );
}