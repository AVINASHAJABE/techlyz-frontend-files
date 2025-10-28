import React from 'react'
import { useState } from 'react';

const EmployerSearchBar = ({onSearch}) => {
    const [companyName, setCompanyName] = useState('');

    const handleSearch = () => {
        onSearch({ companyName }); //Passing to Parent
    }

  return (
    <div className="search-bar-container">
        <div className="search-bar-wrapper">
          <div className="search-input-wrapper">
            <input
              type="text"
              className="search-input"
              placeholder="Company Name"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
            />
          </div>
          <button className="search-button" onClick={handleSearch}>Search</button>
        </div>
      </div>
  )
}

export default EmployerSearchBar