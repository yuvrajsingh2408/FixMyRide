let ioInstance = null;

const init = (io) => {
  ioInstance = io;
};

const getIO = () => {
  return ioInstance;
};

const notifyUser = (userId, eventName, data) => {
  if (ioInstance) {
    ioInstance.to(userId.toString()).emit(eventName, data);
  }
};

module.exports = {
  init,
  getIO,
  notifyUser
};
