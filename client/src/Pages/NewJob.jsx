import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/NewJob.css";
import { JobContext } from "../context/JobContext";

const initialFormData = {
  jobTitle: "",
  jobDescription: "",
  requirements: "",
  department: "",
  keySkills: [],
  industry: "",
  education: "",
  recruiterCompanyName: "",
  recruiterMobile: "",
  recruiterEmail: "",
  jobTags: [],
  jobType: "",
};

const NewJob = () => {
  const { addJob } = useContext(JobContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialFormData);

  const [skillInput, setSkillInput] = useState("");
  const [tagInput, setTagInput] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleAddSkill = () => {
    if (skillInput.trim() !== "") {
      setFormData((prevState) => ({
        ...prevState,
        keySkills: [...prevState.keySkills, skillInput.trim()],
      }));
      setSkillInput("");
    }
  };

  const handleRemoveSkill = (index) => {
    setFormData((prevState) => ({
      ...prevState,
      keySkills: prevState.keySkills.filter((_, i) => i !== index),
    }));
  };

  const handleAddTag = () => {
    if (tagInput.trim() !== "") {
      setFormData((prevState) => ({
        ...prevState,
        jobTags: [...prevState.jobTags, tagInput.trim()],
      }));
      setTagInput("");
    }
  };

  const handleRemoveTag = (index) => {
    setFormData((prevState) => ({
      ...prevState,
      jobTags: prevState.jobTags.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addJob(formData);
    setFormData(initialFormData);
    setSkillInput("");
    setTagInput("");
    navigate('/find');
  };

  return (
    <div className="newjob-container">
      <h1 className="newjob-title">Post a Job</h1>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="jobTitle">Job Title</label>
          <input
            type="text"
            id="jobTitle"
            name="jobTitle"
            placeholder="E.g. Frontend Developer"
            value={formData.jobTitle}
            onChange={handleInputChange}
            className="form-input"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="jobDescription">Job Description</label>
          <textarea
            id="jobDescription"
            name="jobDescription"
            placeholder="Describe the job role and responsibilities..."
            value={formData.jobDescription}
            onChange={handleInputChange}
            className="form-textarea form-textarea-large"
            rows="6"
            required
          ></textarea>
        </div>

        <div className="form-group">
          <label htmlFor="requirements">Requirements</label>
          <textarea
            id="requirements"
            name="requirements"
            placeholder="List the job requirements..."
            value={formData.requirements}
            onChange={handleInputChange}
            className="form-textarea form-textarea-large"
            rows="6"
            required
          ></textarea>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="department">Department</label>
            <input
              type="text"
              id="department"
              name="department"
              placeholder="E.g. Engineering, Marketing"
              value={formData.department}
              onChange={handleInputChange}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label htmlFor="industry">Industry</label>
            <input
              type="text"
              id="industry"
              name="industry"
              placeholder="E.g. Information Technology"
              value={formData.industry}
              onChange={handleInputChange}
              className="form-input"
            />
          </div>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="education">Education</label>
            <input
              type="text"
              id="education"
              name="education"
              placeholder="E.g. Bachelor's in Computer Science"
              value={formData.education}
              onChange={handleInputChange}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label htmlFor="jobType">Job Type</label>
            <select
              id="jobType"
              name="jobType"
              value={formData.jobType}
              onChange={handleInputChange}
              className="form-select"
            >
              <option value="">Select Job Type</option>
              <option value="Full Time">Full Time</option>
              <option value="Part Time">Part Time</option>
              <option value="Contract">Contract</option>
              <option value="Freelance">Freelance</option>
              <option value="Internship">Internship</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="keySkills">Key Skills</label>
          <div className="specialisms-input-container">
            <input
              type="text"
              id="keySkills"
              placeholder="Add a skill"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddSkill();
                }
              }}
              className="form-input"
            />
            <button
              type="button"
              onClick={handleAddSkill}
              className="add-specialism-btn"
            >
              Add
            </button>
          </div>
          <div className="specialisms-tags">
            {formData.keySkills.map((skill, index) => (
              <span key={index} className="specialism-tag">
                {skill}
                <button
                  type="button"
                  onClick={() => handleRemoveSkill(index)}
                  className="remove-tag-btn"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="jobTags">Job Tags</label>
          <div className="specialisms-input-container">
            <input
              type="text"
              id="jobTags"
              placeholder="Add a job tag"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddTag();
                }
              }}
              className="form-input"
            />
            <button
              type="button"
              onClick={handleAddTag}
              className="add-specialism-btn"
            >
              Add
            </button>
          </div>
          <div className="specialisms-tags">
            {formData.jobTags.map((tag, index) => (
              <span key={index} className="specialism-tag">
                {tag}
                <button
                  type="button"
                  onClick={() => handleRemoveTag(index)}
                  className="remove-tag-btn"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="form-section-title" style={{ marginTop: '30px', marginBottom: '15px', fontWeight: 'bold', fontSize: '1.2rem', color: '#3a3f5c' }}>
          Recruiter Details
        </div>
        
        <div className="form-group">
          <label htmlFor="recruiterCompanyName">Company Name</label>
          <input
            type="text"
            id="recruiterCompanyName"
            name="recruiterCompanyName"
            placeholder="Company Name"
            value={formData.recruiterCompanyName}
            onChange={handleInputChange}
            className="form-input"
          />
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="recruiterMobile">Mobile</label>
            <input
              type="tel"
              id="recruiterMobile"
              name="recruiterMobile"
              placeholder="Mobile Number"
              value={formData.recruiterMobile}
              onChange={handleInputChange}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label htmlFor="recruiterEmail">Email</label>
            <input
              type="email"
              id="recruiterEmail"
              name="recruiterEmail"
              placeholder="Email Address"
              value={formData.recruiterEmail}
              onChange={handleInputChange}
              className="form-input"
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-btn">
            Post Job
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewJob;
