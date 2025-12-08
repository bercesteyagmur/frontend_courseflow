import { useState } from 'react';
import { Search, Filter } from 'lucide-react';

export function ReportFilters({ onFilter }) {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [type, setType] = useState('');
  const [severity, setSeverity] = useState('');
  const [targetType, setTargetType] = useState('');

  const handleFilterChange = (field, value) => {
    const newFilters = {
      search,
      status,
      type,
      severity,
      targetType,
      [field]: value,
    };          

    // Update local state
    switch (field) {
      case 'search':
        setSearch(value);
        break;
      case 'status':
        setStatus(value);
        break;
      case 'type':
        setType(value);
        break;
      case 'severity':
        setSeverity(value);
        break;
      case 'targetType':
        setTargetType(value);
        break;
    }

    // Call parent filter handler
    onFilter(newFilters);
  };

  const handleReset = () => {
    setSearch('');
    setStatus('');
    setType('');
    setSeverity('');
    setTargetType('');
    onFilter({});
  };

  const hasActiveFilters = search || status || type || severity || targetType;

  return (
    <div className="filtersContainer">
      <div className="filtersHeader">
        <Filter />
        <h3>Filters</h3>
      </div>
      
      <div className="filtersGrid">
        {/* Search */}
        <div className="filterField wide">
          <label>Search</label>
          <div className="searchWrapper">
            <Search />
            <input
              type="text"
              value={search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              placeholder="Search by reporter or message..."
              className="searchInput"
            />
          </div>
        </div>

        {/* Status */}
        <div className="filterField">
          <label>Status</label>
          <select
            value={status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
            className="filterSelect"
          >
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="under_review">Under Review</option>
            <option value="resolved">Resolved</option>
            <option value="dismissed">Dismissed</option>
          </select>
        </div>

        {/* Type */}
        <div className="filterField">
          <label>Type</label>
          <select
            value={type}
            onChange={(e) => handleFilterChange('type', e.target.value)}
            className="filterSelect"
          >
            <option value="">All Types</option>
            <option value="harassment">Harassment</option>
            <option value="false_info">False Information</option>
            <option value="spam">Spam</option>
            <option value="inappropriate_content">Inappropriate Content</option>
            <option value="copyright">Copyright</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Severity */}
        <div className="filterField">
          <label>Severity</label>
          <select
            value={severity}
            onChange={(e) => handleFilterChange('severity', e.target.value)}
            className="filterSelect"
          >
            <option value="">All Severities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
        </div>
      </div>

      <div className="filtersGrid">
        {/* Target Type */}
        <div className="filterField">
          <label>Target Type</label>
          <select
            value={targetType}
            onChange={(e) => handleFilterChange('targetType', e.target.value)}
            className="filterSelect"
          >
            <option value="">All Targets</option>
            <option value="comment">Comment</option>
            <option value="lesson">Lesson</option>
            <option value="course">Course</option>
          </select>
        </div>

        {/* Reset Button */}
        {hasActiveFilters && (
          <div className="resetButtonWrapper">
            <button onClick={handleReset} className="resetButton">
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
