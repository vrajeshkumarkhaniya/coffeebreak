import api from './api';

export const contactService = {
  submitContact: async (contactData) => {
    const res = await api.post('/contact', contactData);
    return res.data;
  },

  subscribeNewsletter: async (email) => {
    const res = await api.post('/newsletter', { email });
    return res.data;
  }
};
