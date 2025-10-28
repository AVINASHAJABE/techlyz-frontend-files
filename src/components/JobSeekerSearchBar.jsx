
import { useState } from 'react';

const JobSeekerSearchBar = ({onSearch}) => {
   const [studentName, setStudentName] = useState('');
  
      const handleSearch = () => {
      
          onSearch({ studentName }); //Passing to Parent
      }
  
    return (
      <div className="search-bar-container">
          <div className="search-bar-wrapper">
            <div className="search-input-wrapper">
              <input
                type="text"
                className="search-input"
                placeholder="Student Name"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
              />
            </div>
            <button className="search-button" onClick={handleSearch}>Search</button>
          </div>
        </div>
    )
}

export default JobSeekerSearchBar