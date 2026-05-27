import { createContext, useState, useEffect } from 'react';

export const JobContext = createContext({
  jobs: [],
  addJob: () => {},
});

export const JobProvider = ({ children }) => {
  const [jobs, setJobs] = useState(() => {
    try {
      const storedJobs = localStorage.getItem('jobs');
      return storedJobs ? JSON.parse(storedJobs) : [];
    } catch (error) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('jobs', JSON.stringify(jobs));
  }, [jobs]);

  const addJob = (job) => {
    const newJob = {
      ...job,
      id: Date.now().toString(),
      postedAt: new Date().toISOString(),
    };
    setJobs((prevJobs) => [newJob, ...prevJobs]);
  };

  const deleteJob = (id) => {
    setJobs((prevJobs) => prevJobs.filter((job) => job.id !== id));
  };

  const updateJob = (updatedJob) => {
    setJobs((prevJobs) =>
      prevJobs.map((job) => (job.id === updatedJob.id ? { ...job, ...updatedJob } : job))
    );
  };

  return (
    <JobContext.Provider value={{ jobs, addJob, updateJob, deleteJob }}>
      {children}
    </JobContext.Provider>
  );
};
