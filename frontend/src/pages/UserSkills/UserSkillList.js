import React, { useState, useEffect } from 'react';
import { userSkillAPI, skillAPI } from '../../api/api';
import { FiPlus, FiTrash2, FiEdit } from 'react-icons/fi';
import Loading from '../../components/Common/Loading';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';

const UserSkillList = () => {
  const [userSkills, setUserSkills] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const { user } = useAuth();
  const [formData, setFormData] = useState({ 
    skillId: '', 
    proficiencyLevel: 'BEGINNER',
    yearsOfExperience: ''
  });

  useEffect(() => {
    if (user) {
      fetchUserSkills();
      fetchSkills();
    }
  }, [user]);

  const fetchUserSkills = async () => {
    try {
      const response = await userSkillAPI.getByUserId(user?.userId);
      if (response.success) {
        setUserSkills(response.data);
      }
    } catch (error) {
      toast.error('Failed to fetch user skills');
    } finally {
      setLoading(false);
    }
  };

  const fetchSkills = async () => {
    try {
      const response = await skillAPI.getAll();
      if (response.success) {
        setSkills(response.data);
      }
    } catch (error) {
      toast.error('Failed to fetch skills');
    }
  };

  const handleEdit = (userSkill) => {
    setEditingId(userSkill.userSkillId);
    setFormData({
      skillId: userSkill.skill?.skillId || '',
      proficiencyLevel: userSkill.proficiencyLevel || 'BEGINNER',
      yearsOfExperience: userSkill.yearsOfExperience || '',
    });
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ skillId: '', proficiencyLevel: 'BEGINNER', yearsOfExperience: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const submitData = {
        ...formData,
        userId: user.userId,
        skillId: parseInt(formData.skillId),
        yearsOfExperience: formData.yearsOfExperience ? parseFloat(formData.yearsOfExperience) : null,
      };

      if (editingId) {
        await userSkillAPI.update(editingId, submitData);
        toast.success('Skill updated successfully');
      } else {
        await userSkillAPI.create(submitData);
        toast.success('Skill added successfully');
      }
      handleCancel();
      fetchUserSkills();
    } catch (error) {
      toast.error('Failed to save skill');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to remove this skill?')) {
      try {
        await userSkillAPI.delete(id);
        toast.success('Skill removed successfully');
        fetchUserSkills();
      } catch (error) {
        toast.error('Failed to remove skill');
      }
    }
  };

  const getProficiencyColor = (level) => {
    const colors = {
      BEGINNER: '#3b82f6',
      INTERMEDIATE: '#10b981',
      ADVANCED: '#f59e0b',
      EXPERT: '#8b5cf6',
    };
    return colors[level] || '#64748b';
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>My Skills</h1>
        <button onClick={() => setShowForm(true)} className="btn btn-primary">
          <FiPlus /> Add Skill
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>
            {editingId ? 'Edit Skill' : 'Add Skill'}
          </h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Skill</label>
              <select
                className="form-input"
                value={formData.skillId}
                onChange={(e) => setFormData({ ...formData, skillId: e.target.value })}
                required
              >
                <option value="">Select Skill</option>
                {skills.map((skill) => (
                  <option key={skill.skillId} value={skill.skillId}>
                    {skill.skillName} ({skill.category})
                  </option>
                ))}
              </select>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Proficiency Level</label>
                <select
                  className="form-input"
                  value={formData.proficiencyLevel}
                  onChange={(e) => setFormData({ ...formData, proficiencyLevel: e.target.value })}
                  required
                >
                  <option value="BEGINNER">Beginner</option>
                  <option value="INTERMEDIATE">Intermediate</option>
                  <option value="ADVANCED">Advanced</option>
                  <option value="EXPERT">Expert</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Years of Experience</label>
                <input
                  type="number"
                  className="form-input"
                  value={formData.yearsOfExperience}
                  onChange={(e) => setFormData({ ...formData, yearsOfExperience: e.target.value })}
                  min="0"
                  step="0.5"
                  placeholder="e.g., 2.5"
                />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Update' : 'Add'} Skill
              </button>
              <button type="button" onClick={handleCancel} className="btn btn-outline">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div style={{ display: 'grid', gap: '1rem' }}>
        {userSkills.map((userSkill) => (
          <div key={userSkill.userSkillId} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ marginBottom: '0.5rem' }}>{userSkill.skill?.skillName}</h3>
                <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>
                  Category: {userSkill.skill?.category}
                </p>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.5rem' }}>
                  <span style={{
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    backgroundColor: `${getProficiencyColor(userSkill.proficiencyLevel)}20`,
                    color: getProficiencyColor(userSkill.proficiencyLevel),
                    fontSize: '0.875rem',
                    fontWeight: '500'
                  }}>
                    {userSkill.proficiencyLevel}
                  </span>
                  {userSkill.yearsOfExperience && (
                    <span style={{ color: '#64748b', fontSize: '0.875rem' }}>
                      {userSkill.yearsOfExperience} years experience
                    </span>
                  )}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button onClick={() => handleEdit(userSkill)} className="btn btn-outline">
                  <FiEdit />
                </button>
                <button onClick={() => handleDelete(userSkill.userSkillId)} className="btn btn-danger">
                  <FiTrash2 />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {userSkills.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
          No skills added yet. Add your first skill!
        </div>
      )}
    </div>
  );
};

export default UserSkillList;