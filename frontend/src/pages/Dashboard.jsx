import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchPlans = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/v1/plans', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (response.status === 401) {
          localStorage.removeItem('token');
          navigate('/login');
          return;
        }

        const data = await response.json();
        setPlans(data.data || []);
      } catch (err) {
        console.error('Error fetching plans', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, [navigate]);

  const handleTaskToggle = async (planId, taskId, currentStatus) => {
    try {
      const token = localStorage.getItem('token');
      await fetch(`http://localhost:5000/api/v1/plans/${planId}/tasks/${taskId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ completed: !currentStatus })
      });

      // Update local state simply
      setPlans(plans.map(plan => {
        if (plan._id === planId) {
          const updatedSchedule = plan.schedule.map(day => {
            const updatedTasks = day.tasks.map(task => {
              if (task._id === taskId) {
                return { ...task, completed: !currentStatus };
              }
              return task;
            });
            return { ...day, tasks: updatedTasks };
          });
          return { ...plan, schedule: updatedSchedule };
        }
        return plan;
      }));
    } catch (error) {
      console.error('Error updating task', error);
    }
  };

  if (loading) return <div className="text-center mt-20 text-xl text-gray-400">Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">Your Study Plans</h1>
        <Link to="/planner/new" className="btn-primary">+ Generate New Plan</Link>
      </div>

      {plans.length === 0 ? (
        <div className="card text-center py-12">
          <h3 className="text-2xl text-gray-300 mb-4">No plans generated yet!</h3>
          <p className="text-gray-500 mb-6">Create your first AI-generated study schedule.</p>
          <Link to="/planner/new" className="btn-primary text-lg px-6 py-3">Get Started</Link>
        </div>
      ) : (
        <div className="space-y-8">
          {plans.map(plan => (
            <div key={plan._id} className="card">
              <div className="flex justify-between items-start mb-4 border-b border-gray-700 pb-4">
                <div>
                  <h2 className="text-2xl font-bold text-primary-500">{plan.title}</h2>
                  <p className="text-gray-400 text-sm mt-1">
                    Exam Date: {new Date(plan.examDate).toLocaleDateString()} | Daily Hours: {plan.dailyHours}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 max-w-[50%] justify-end">
                  {plan.subjects.map((sub, i) => (
                    <span key={i} className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-xs border border-gray-700">
                      {sub}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="space-y-4">
                {plan.schedule.map(day => (
                  <div key={day._id} className="bg-dark-bg p-4 rounded-lg border border-gray-800">
                    <h4 className="font-semibold text-lg text-gray-200 mb-3 border-b border-gray-700 pb-2">
                      Day {day.day} - {new Date(day.date).toLocaleDateString()}
                    </h4>
                    <div className="space-y-2">
                      {day.tasks.map(task => (
                        <div key={task._id} className="flex items-center gap-4 bg-dark-card p-3 rounded-md hover:bg-gray-800 transition">
                          <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => handleTaskToggle(plan._id, task._id, task.completed)}
                            className="w-5 h-5 accent-primary-500 cursor-pointer"
                          />
                          <div className={`flex-1 ${task.completed ? 'opacity-50 line-through text-gray-500' : 'text-gray-300'}`}>
                            <span className="font-medium text-white">{task.subject}</span>: {task.topic}
                          </div>
                          <span className="text-sm text-gray-400 bg-gray-900 px-2 py-1 rounded">
                            {task.durationMinutes} mins
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
