import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PlannerForm = () => {
  const [title, setTitle] = useState('');
  const [subjects, setSubjects] = useState('');
  const [examDate, setExamDate] = useState('');
  const [dailyHours, setDailyHours] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    // Parse subjects string into array
    const subjectsArray = subjects.split(',').map(s => s.trim()).filter(s => s.length > 0);

    if (subjectsArray.length === 0) {
      setError('Please enter at least one subject');
      setLoading(false);
      return;
    }

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      const response = await fetch('http://localhost:5000/api/v1/plans', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title,
          subjects: subjectsArray,
          examDate,
          dailyHours: Number(dailyHours)
        })
      });

      const data = await response.json();

      if (response.ok) {
        navigate('/');
      } else {
        setError(data.error || 'Failed to generate plan');
      }
    } catch (err) {
      setError('Server error. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card">
        <h1 className="text-3xl font-bold text-primary-500 mb-6">Generate Study Plan</h1>
        
        {error && <div className="bg-red-500/20 border border-red-500 text-red-100 p-3 rounded mb-4">{error}</div>}
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-400 mb-1">Plan Title</label>
            <input
              type="text"
              className="input-field"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="e.g. Final Exams Prep"
            />
          </div>
          
          <div>
            <label className="block text-gray-400 mb-1">Subjects (comma separated)</label>
            <input
              type="text"
              className="input-field"
              value={subjects}
              onChange={(e) => setSubjects(e.target.value)}
              required
              placeholder="e.g. Math, Physics, Chemistry"
            />
            <p className="text-xs text-gray-500 mt-1">Separate each subject with a comma.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-gray-400 mb-1">Exam Date</label>
              <input
                type="date"
                className="input-field"
                value={examDate}
                onChange={(e) => setExamDate(e.target.value)}
                required
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
            <div>
              <label className="block text-gray-400 mb-1">Daily Study Hours</label>
              <input
                type="number"
                className="input-field"
                value={dailyHours}
                onChange={(e) => setDailyHours(e.target.value)}
                required
                min="1"
                max="24"
                placeholder="e.g. 4"
              />
            </div>
          </div>
          
          <button 
            type="submit" 
            className={`btn-primary w-full mt-6 py-3 text-lg ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
            disabled={loading}
          >
            {loading ? 'Generating AI Schedule...' : 'Generate Plan'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PlannerForm;
