// 用户认证相关工具函数

// 保存token到localStorage
export const setToken = (token) => {
  localStorage.setItem('aio_token', token);
};

// 获取token
export const getToken = () => {
  return localStorage.getItem('aio_token');
};

// 移除token
export const removeToken = () => {
  localStorage.removeItem('aio_token');
};

// 保存用户角色
export const setUserRole = (role) => {
  localStorage.setItem('aio_user_role', role);
};

// 获取用户角色
export const getUserRole = () => {
  return localStorage.getItem('aio_user_role');
};

// 保存用户信息
export const setUserInfo = (userInfo) => {
  localStorage.setItem('aio_user_info', JSON.stringify(userInfo));
};

// 获取用户信息
export const getUserInfo = () => {
  const userInfo = localStorage.getItem('aio_user_info');
  return userInfo ? JSON.parse(userInfo) : null;
};

// 更新用户信息
export const updateUserInfo = (newInfo) => {
  const currentInfo = getUserInfo() || {};
  setUserInfo({ ...currentInfo, ...newInfo });
};

// 清除所有用户数据
export const clearUserData = () => {
  localStorage.removeItem('aio_token');
  localStorage.removeItem('aio_user_role');
  localStorage.removeItem('aio_user_info');
};