import React, { useState } from "react";
import "../styles/ManageJob.css";

const Applicants = () => {
  const [filterPeriod, setFilterPeriod] = useState("Last 6 Months");
  
  const [jobs, setJobs] = useState([
    {
      id: 1,
      title: "Software Engineer (Android), Libraries",
      segment: "Segment",
      location: "London, UK",
      applications: "3+",
      createdDate: "October 27, 2017",
      expiredDate: "April 25, 2011",
      status: "Active",
      icon: "⚙️",
      bgColor: "#3a3f5c",
    },
    {
      id: 2,
      title: "Recruiting Coordinator",
      segment: "Segment",
      location: "London, UK",
      applications: "3+",
      createdDate: "October 27, 2017",
      expiredDate: "April 25, 2011",
      status: "Active",
      icon: "😊",
      bgColor: "#5b4eff",
    },
    {
      id: 3,
      title: "Product Manager, Studio",
      segment: "Segment",
      location: "London, UK",
      applications: "3+",
      createdDate: "October 27, 2017",
      expiredDate: "April 25, 2011",
      status: "Active",
      icon: "in",
      bgColor: "#ff5a7e",
    },
    {
      id: 4,
      title: "Senior Product Designer",
      segment: "Segment",
      location: "London, UK",
      applications: "3+",
      createdDate: "October 27, 2017",
      expiredDate: "April 25, 2011",
      status: "Active",
      icon: "Up",
      bgColor: "#52c41a",
    },
  ]);

  const handleDeleteJob = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  const handleEditJob = (id) => {
    console.log("Edit job:", id);
    // Navigate to edit page or open edit modal
  };

  const handleViewJob = (id) => {
    console.log("View job:", id);
    // Navigate to job detail page
  };

  return (
    <div className="manage-job-container">
      <div className="manage-job-header">
        <h1 className="manage-job-title">All Applicants!</h1>
        <p className="manage-job-subtitle">Ready to jump back in?</p>
      </div>

      <div className="listings-section">
        <div className="listings-header">
          <h2 className="listings-title">My Job Listings</h2>
          <select
            value={filterPeriod}
            onChange={(e) => setFilterPeriod(e.target.value)}
            className="filter-dropdown"
          >
            <option value="Last 6 Months">Last 6 Months</option>
            <option value="Last 3 Months">Last 3 Months</option>
            <option value="Last Month">Last Month</option>
            <option value="Last Week">Last Week</option>
          </select>
        </div>

        <div className="listings-table-wrapper">
          <table className="listings-table">
            <thead>
              <tr className="table-header-row">
                <th className="col-title">Title</th>
                <th className="col-applications">Applications</th>
                <th className="col-created-expired">Created & Expired</th>
                <th className="col-status">Status</th>
                <th className="col-action">Action</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job.id} className="table-body-row">
                  <td className="col-title">
                    <div className="job-title-cell">
                      <div
                        className="job-icon"
                        style={{ backgroundColor: job.bgColor }}
                      >
                        {job.icon}
                      </div>
                      <div className="job-info">
                        <p className="job-title-text">{job.title}</p>
                        <div className="job-meta">
                          <span className="meta-item">
                            📋 {job.segment}
                          </span>
                          <span className="meta-item">
                            📍 {job.location}
                          </span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="col-applications">
                    <a href="#" className="applications-link">
                      {job.applications} Applied
                    </a>
                  </td>
                  <td className="col-created-expired">
                    <div className="date-cell">
                      <p className="created-date">{job.createdDate}</p>
                      <p className="expired-date">{job.expiredDate}</p>
                    </div>
                  </td>
                  <td className="col-status">
                    <span className={`status-badge status-${job.status.toLowerCase()}`}>
                      {job.status}
                    </span>
                  </td>
                  <td className="col-action">
                    <div className="action-buttons">
                      <button
                        className="action-btn view-btn"
                        title="View"
                        onClick={() => handleViewJob(job.id)}
                      >
                        👁️
                      </button>
                      <button
                        className="action-btn edit-btn"
                        title="Edit"
                        onClick={() => handleEditJob(job.id)}
                      >
                        ✏️
                      </button>
                      <button
                        className="action-btn delete-btn"
                        title="Delete"
                        onClick={() => handleDeleteJob(job.id)}
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Applicants;
