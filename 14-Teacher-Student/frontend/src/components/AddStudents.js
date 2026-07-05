import React, { useState, useEffect } from 'react';
import { Upload, X, UserPlus } from 'lucide-react';
import axios from 'axios';

const AddStudent = () => {
  const initialFormState = {
    firstName: '',
    lastName: '',
    studentClass: '',
    division: '',
    rollNo: '',
  };

  const [formData, setFormData] = useState(initialFormState);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  
  const [classesList, setClassesList] = useState([]);
  const [availableDivisions, setAvailableDivisions] = useState([]);

  useEffect(() => {
    const fetchClassesAndDivisions = async () => {
      try {
        const response = await axios.get('http://localhost:5001/api/get-classes-with-divisions'); 
        setClassesList(response.data);
      } catch (err) {
        console.error("Error fetching classes with divisions:", err);
      }
    };

    fetchClassesAndDivisions();
  }, []);

  // 2. ക്ലാസ്സ് സെലക്ട് ചെയ്യുമ്പോൾ അതിനുള്ള ഡിവിഷനുകൾ ഫിൽട്ടർ ചെയ്യുക
  const handleClassChange = (e) => {
    const selectedClassName = e.target.value;
    
    setFormData({ 
      ...formData, 
      studentClass: selectedClassName,
      division: '' // ക്ലാസ്സ് മാറുമ്പോൾ പഴയ ഡിവിഷൻ സെലക്ഷൻ റീസെറ്റ് ചെയ്യുക
    });

    // സെലക്ട് ചെയ്ത ക്ലാസ്സ് ഒബ്ജക്റ്റ് കണ്ടെത്തുക
    const selectedClassObj = classesList.find(cls => cls.className === selectedClassName);
    
    if (selectedClassObj && selectedClassObj.assignedDivisions) {
      setAvailableDivisions(selectedClassObj.assignedDivisions);
    } else {
      setAvailableDivisions([]);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }
    setImage(null);
    setPreview(null);
  };

    const handleSubmit = async (e) => {
    e.preventDefault();
    
    
    const teacherId = localStorage.getItem("userId"); 

    const data = new FormData();
    data.append('firstName', formData.firstName);
    data.append('lastName', formData.lastName);
    data.append('studentClass', formData.studentClass);
    data.append('division', formData.division);
    data.append('rollNo', formData.rollNo);
    if (image) {
      data.append('studentPhoto', image);
    }
    if (teacherId) {
      data.append('addedBy', teacherId); // ടീച്ചറുടെ ID അയക്കുന്നു
    }

    try {
      await axios.post('http://localhost:5001/api/students/add', data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      alert('Student added successfully! ✨');
      setFormData(initialFormState);
      handleRemoveImage();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Error adding student');
    }
  };


  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <UserPlus size={20} />
          <h2 style={styles.headerTitle}>Register New Student</h2>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          
          {/* Photo Upload Section */}
          <div style={styles.photoContainer}>
            <label style={styles.uploadLabel}>
              <div style={styles.uploadBox}>
                {preview ? (
                  <img src={preview} alt="Preview" style={styles.previewImage} />
                ) : (
                  <div style={styles.uploadPlaceholder}>
                    <Upload size={24} color="#888" />
                    <span style={styles.uploadText}>Upload Photo</span>
                  </div>
                )}
              </div>
              <input type="file" style={{ display: 'none' }} onChange={handleImageChange} accept="image/*" />
              
              {preview && (
                <button 
                  type="button" 
                  onClick={(e) => {
                    e.preventDefault();
                    handleRemoveImage();
                  }}
                  style={styles.removeImageBtn}
                >
                  <X size={12} />
                </button>
              )}
            </label>
          </div>

          <InputGroup 
            label="First Name" 
            name="firstName" 
            value={formData.firstName} 
            onChange={handleInputChange} 
            placeholder="e.g. John" 
            required
          />
          
          <InputGroup 
            label="Last Name" 
            name="lastName" 
            value={formData.lastName} 
            onChange={handleInputChange} 
            placeholder="e.g. Doe" 
            required
          />
          
          {/* Class Select Dropdown */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Class</label>
            <select 
              name="studentClass"
              value={formData.studentClass}
              onChange={handleClassChange} 
              required
              style={styles.input}
            >
              <option value="">Select Class</option>
              {classesList.map((cls) => (
                <option key={cls._id} value={cls.className}>
                  {cls.className}
                </option>
              ))}
            </select>
          </div>

          {/* Division Select Dropdown */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Division</label>
            <select 
              name="division"
              value={formData.division}
              onChange={handleInputChange}
              required
              disabled={!formData.studentClass || availableDivisions.length === 0} 
              style={styles.input}
            >
              <option value="">
                {!formData.studentClass 
                  ? "Select Class First" 
                  : availableDivisions.length === 0 
                    ? "No division available" 
                    : "Select Division"}
              </option>
              {availableDivisions.map((div, index) => (
                <option key={index} value={div}>
                  {div}
                </option>
              ))}
            </select>
          </div>

          <InputGroup 
            label="Roll Number" 
            name="rollNo" 
            value={formData.rollNo} 
            onChange={handleInputChange} 
            placeholder="e.g. 101" 
            required
          />

          <div style={styles.buttonContainer}>
            <button type="submit" style={styles.submitButton}>
              Complete Registration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const InputGroup = ({ label, name, type = "text", value, onChange, placeholder, required = false }) => (
  <div style={styles.inputGroup}>
    <label htmlFor={name} style={styles.label}>{label}</label>
    <input 
      id={name}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      style={styles.input}
    />
  </div>
);

const styles = {
  container: { maxWidth: '600px', margin: '40px auto', fontFamily: 'system-ui, -apple-system, sans-serif', padding: '0 20px' },
  card: { backgroundColor: '#ffffff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)', border: '1px solid #e2e8f0', overflow: 'hidden' },
  header: { backgroundColor: '#0F172A', color: '#ffffff', padding: '20px 24px', display: 'flex', alignItems: 'center', gap: '10px' },
  headerTitle: { margin: 0, fontSize: '18px', fontWeight: '600' },
  form: { padding: '24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' },
  photoContainer: { gridColumn: '1 / -1', display: 'flex', justifyContent: 'center', marginBottom: '10px' },
  uploadLabel: { position: 'relative', cursor: 'pointer' },
  uploadBox: { width: '100px', height: '100px', backgroundColor: '#f8fafc', border: '2px dashed #cbd5e1', borderRadius: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  previewImage: { width: '100%', height: '100%', objectFit: 'cover' },
  uploadPlaceholder: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' },
  uploadText: { fontSize: '10px', color: '#64748b' },
  removeImageBtn: { position: 'absolute', top: '0px', right: '0px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 2px 4px rgba(0,0,0,0.15)' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { fontSize: '13px', fontWeight: '500', color: '#475569' },
  input: { backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '10px 14px', fontSize: '14px', outline: 'none', color: '#1e293b' },
  buttonContainer: { gridColumn: '1 / -1', paddingTop: '10px' },
  submitButton: { width: '100%', backgroundColor: '#0F172A', color: '#ffffff', border: 'none', borderRadius: '8px', padding: '14px', fontSize: '15px', fontWeight: '600', cursor: 'pointer' }
};

export default AddStudent;