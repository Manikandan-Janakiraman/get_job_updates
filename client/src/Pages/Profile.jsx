import React, { useState } from 'react';
import '../styles/Profile.css';

const Profile = () => {
  const [formData, setFormData] = useState({
    companyName: 'Invisionn',
    email: 'ib.themes',
    phone: '0 123 456 7890',
    website: 'www.invision.com',
    estSince: '06.04.2020',
    teamSize: '50 - 100',
    searchAllowed: 'Yes',
    aboutCompany: 'Spent several years working on sheep on Wall Street. Had moderate success investing in Yugo\'s on Wall Street. Managed a small team buying and selling Pogo sticks for farmers.',
    facebook: 'www.facebook.com/Invision',
    twitter: '',
    linkedin: '',
    googlePlus: '',
    country: 'Australia',
    city: 'Melbourne',
    address: '329 Queensberry Street, North Melbourne VIC 3051, Australia.',
    latitude: 'Melbourne',
    longitude: 'Melbourne',
  });

  const [selectedCategories, setSelectedCategories] = useState(['Retail']);

  const teamSizes = ['10 - 50', '50 - 100', '100 - 500', '500+'];
  const searchOptions = ['Yes', 'No'];
  const availableCategories = [
    'Retail',
    'Technology',
    'Finance',
    'Healthcare',
    'Education',
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRemoveCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.filter((cat) => cat !== category)
    );
  };

  const handleAddCategory = (category) => {
    if (!selectedCategories.includes(category)) {
      setSelectedCategories((prev) => [...prev, category]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData, selectedCategories);
  };

  return (
    <div className="profile-container">
      <h1 className="profile-title">My Profile</h1>

      <form className="profile-form" onSubmit={handleSubmit}>
        {/* File Upload Sections */}
        <div className="upload-section">
          <div className="upload-box">
            <div className="upload-placeholder">
              <span className="upload-icon">↑</span>
              <p className="upload-label">Browse Logo</p>
            </div>
            <p className="upload-info">
              Max file size is 1MB, Minimum dimension: 330x300 And Suitable files are .jpg & .png
            </p>
          </div>
        </div>

        {/* Form Fields Grid */}
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Company name (optional)</label>
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter company name"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter email"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter phone"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Website</label>
            <input
              type="url"
              name="website"
              value={formData.website}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter website"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Est. Since</label>
            <input
              type="text"
              name="estSince"
              value={formData.estSince}
              onChange={handleInputChange}
              className="form-input"
              placeholder="DD.MM.YYYY"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Team Size</label>
            <select
              name="teamSize"
              value={formData.teamSize}
              onChange={handleInputChange}
              className="form-select"
            >
              {teamSizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Multiple Select boxes</label>
            <div className="tags-container">
              <div className="selected-tags">
                {selectedCategories.map((category) => (
                  <span key={category} className="tag">
                    {category}
                    <button
                      type="button"
                      className="tag-remove"
                      onClick={() => handleRemoveCategory(category)}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <select
                className="form-select"
                onChange={(e) => {
                  handleAddCategory(e.target.value);
                  e.target.value = '';
                }}
              >
                <option value="">Add category</option>
                {availableCategories
                  .filter((cat) => !selectedCategories.includes(cat))
                  .map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Allow In Search & Listing</label>
            <select
              name="searchAllowed"
              value={formData.searchAllowed}
              onChange={handleInputChange}
              className="form-select"
            >
              {searchOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* About Company Section */}
        <div className="profile-section">
          <h2 className="section-heading">About Company</h2>
          <div className="form-group">
            <textarea
              name="aboutCompany"
              value={formData.aboutCompany}
              onChange={handleInputChange}
              className="form-textarea"
              placeholder="Tell us about your company"
              rows="6"
            />
          </div>
          <div className="form-actions">
            <button type="button" className="submit-btn">
              Save
            </button>
          </div>
        </div>

        {/* Social Network Section */}
        <div className="profile-section">
          <h2 className="section-heading">Social Network</h2>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Facebook</label>
              <input
                type="text"
                name="facebook"
                value={formData.facebook}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Enter Facebook URL"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Twitter</label>
              <input
                type="text"
                name="twitter"
                value={formData.twitter}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Enter Twitter URL"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Linkedin</label>
              <input
                type="text"
                name="linkedin"
                value={formData.linkedin}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Enter LinkedIn URL"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Google Plus</label>
              <input
                type="text"
                name="googlePlus"
                value={formData.googlePlus}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Enter Google Plus URL"
              />
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="submit-btn">
              Save
            </button>
          </div>
        </div>

        {/* Contact Information Section */}
        <div className="profile-section">
          <h2 className="section-heading">Contact Information</h2>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Country</label>
              <select
                name="country"
                value={formData.country}
                onChange={handleInputChange}
                className="form-select"
              >
                <option>Australia</option>
                <option>USA</option>
                <option>Canada</option>
                <option>UK</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">City</label>
              <select
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                className="form-select"
              >
                <option>Melbourne</option>
                <option>Sydney</option>
                <option>Brisbane</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Complete Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter complete address"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Find On Map</label>
            <input
              type="text"
              value={formData.address}
              className="form-input"
              placeholder="Enter address"
              readOnly
            />
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Latitude</label>
              <input
                type="text"
                name="latitude"
                value={formData.latitude}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Enter latitude"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Longitude</label>
              <input
                type="text"
                name="longitude"
                value={formData.longitude}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Enter longitude"
              />
            </div>
          </div>

          <button type="button" className="search-location-btn">
            Search Location
          </button>
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-btn">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default Profile;
