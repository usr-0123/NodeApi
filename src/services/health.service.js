export const getStatus = () => {
  return {
    status: 'UP',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  };
};
