import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/ManageJob.css";
import { JobContext } from "../context/JobContext";

const initialFormData = {
  id: "",
  jobTitle: "",
  jobDescription: "",
  requirements: "",
  department: "",
  industry: "",
  education: "",
  recruiterCompanyName: "",
  recruiterMobile: "",
  recruiterEmail: "",
  jobType: "",
};

const ManageJob = ({ onAddNew }) => {
  const navigate = useNavigate();
  const { jobs, deleteJob, updateJob } = useContext(JobContext);
  const [filterPeriod, setFilterPeriod] = useState("Last 6 Months");
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [formData, setFormData] = useState(initialFormData);

  const handleViewJob = (id) => {
    navigate(`/subpage/${id}`);
  };

  const handleEditJob = (job) => {
    setSelectedJobId(job.id);
    setFormData({
      id: job.id,
      jobTitle: job.jobTitle || "",
      jobDescription: job.jobDescription || "",
      requirements: job.requirements || "",
      department: job.department || "",
      industry: job.industry || "",
      education: job.education || "",
      recruiterCompanyName: job.recruiterCompanyName || job.username || "",
      recruiterMobile: job.recruiterMobile || "",
      recruiterEmail: job.recruiterEmail || job.email || "",
      jobType: job.jobType || "",
    });
  };

  const handleDeleteJob = (id) => {
    if (window.confirm("Are you sure you want to delete this job?")) {
      deleteJob(id);
      if (selectedJobId === id) {
        setSelectedJobId(null);
        setFormData(initialFormData);
      }
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleCancelEdit = () => {
    setSelectedJobId(null);
    setFormData(initialFormData);
  };

  const handleUpdateJob = (e) => {
    e.preventDefault();
    if (!selectedJobId) return;

    updateJob({
      ...formData,
      id: selectedJobId,
      postedAt: new Date().toISOString(),
    });
    setSelectedJobId(null);
    setFormData(initialFormData);
  };

  const handleAddNew = () => {
    navigate('/newjob');
  };

  const displayedJobs = jobs;

  return (
    <div className="manage-job-container">
      <div className="manage-job-header">
        <h1 className="manage-job-title">Manage Jobs</h1>
        <p className="manage-job-subtitle">Update, delete or view job posts in the admin dashboard.</p>
      </div>

      <div className="manage-job-actions">
        <button className="primary-action-btn" type="button" onClick={handleAddNew}>
          + Add New Job
        </button>
      </div>

      {selectedJobId && (
        <section className="edit-job-section">
          <h2>Edit Job</h2>
          <form className="edit-job-form" onSubmit={handleUpdateJob}>
            <div className="edit-form-grid">
              <label>
                Job Title
                <input
                  type="text"
                  name="jobTitle"
                  value={formData.jobTitle}
                  onChange={handleFormChange}
                  className="form-input"
                />
              </label>
              <label>
                Department
                <input
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleFormChange}
                  className="form-input"
                />
              </label>
              <label>
                Industry
                <input
                  type="text"
                  name="industry"
                  value={formData.industry}
                  onChange={handleFormChange}
                  className="form-input"
                />
              </label>
              <label>
                Education
                <input
                  type="text"
                  name="education"
                  value={formData.education}
                  onChange={handleFormChange}
                  className="form-input"
                />
              </label>
              <label>
                Job Type
                <input
                  type="text"
                  name="jobType"
                  value={formData.jobType}
                  onChange={handleFormChange}
                  className="form-input"
                />
              </label>
              <label>
                Recruiter Company
                <input
                  type="text"
                  name="recruiterCompanyName"
                  value={formData.recruiterCompanyName}
                  onChange={handleFormChange}
                  className="form-input"
                />
              </label>
              <label>
                Recruiter Mobile
                <input
                  type="text"
                  name="recruiterMobile"
                  value={formData.recruiterMobile}
                  onChange={handleFormChange}
                  className="form-input"
                />
              </label>
              <label>
                Recruiter Email
                <input
                  type="email"
                  name="recruiterEmail"
                  value={formData.recruiterEmail}
                  onChange={handleFormChange}
                  className="form-input"
                />
              </label>
            </div>
            <label className="full-width-label">
              Job Description
              <textarea
                name="jobDescription"
                value={formData.jobDescription}
                onChange={handleFormChange}
                className="form-textarea"
                rows={4}
              />
            </label>
            <label className="full-width-label" style={{marginTop: '10px'}}>
              Requirements
              <textarea
                name="requirements"
                value={formData.requirements}
                onChange={handleFormChange}
                className="form-textarea"
                rows={4}
              />
            </label>
            <div className="form-actions">
              <button type="submit" className="primary-action-btn">
                Save Changes
              </button>
              <button type="button" className="secondary-action-btn" onClick={handleCancelEdit}>
                Cancel
              </button>
            </div>
          </form>
        </section>
      )}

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
                <th className="col-applications">Company</th>
                <th className="col-created-expired">Department</th>
                <th className="col-status">Industry</th>
                <th className="col-status">Updated</th>
                <th className="col-action">Action</th>
              </tr>
            </thead>
            <tbody>
              {displayedJobs.length === 0 ? (
                <tr className="table-body-row">
                  <td colSpan={6} style={{ textAlign: 'center', padding: '24px' }}>
                    No jobs posted yet.
                  </td>
                </tr>
              ) : (
                displayedJobs.map((job) => {
                  const company = job.recruiterCompanyName || job.username || 'Company';
                  const department = job.department || 'N/A';
                  const industry = job.industry || 'N/A';
                  const updatedDate = job.postedAt
                    ? new Date(job.postedAt).toLocaleDateString()
                    : 'N/A';
                  return (
                    <tr key={job.id} className="table-body-row">
                      <td className="col-title">
                        <div className="job-title-cell">
                          <div
                            className="job-icon"
                            style={{ backgroundColor: '#3a3f5c' }}
                          >
                            {company.charAt(0).toUpperCase()}
                          </div>
                          <div className="job-info">
                            <p className="job-title-text">{job.jobTitle || 'Untitled Job'}</p>
                            <div className="job-meta">
                              <span className="meta-item">{job.jobType || 'Job Type'}</span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="col-applications">{company}</td>
                      <td className="col-created-expired">{department}</td>
                      <td className="col-status">{industry}</td>
                      <td className="col-status">{updatedDate}</td>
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
                            onClick={() => handleEditJob(job)}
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
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageJob;
