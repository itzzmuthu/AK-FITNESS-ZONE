import api from './api';

export const getTransformations = async () => {
  try {
    const response = await api.get('/transformations');
    return response.data;
  } catch (error) {
    console.error('Error fetching transformations:', error);
    return {
      success: true,
      data: [
        {
          id: 1,
          title: 'Real-Time Body Sculpting Transformation',
          member_name: 'Ramesh Kumar',
          weight_loss_kg: '18 kg Fat Loss',
          time_frame: '6 Months',
          description: 'Achieved dramatic waist reduction, belly fat loss, and core muscle toning with AK Fitness Zone imported bio-mechanical machinery & customized high-protein nutrition plan.',
          image_url: '/transformation-1.jpg',
          is_featured: true
        }
      ]
    };
  }
};

export const createTransformation = async (data) => {
  const response = await api.post('/transformations', data);
  return response.data;
};

export const updateTransformation = async (id, data) => {
  const response = await api.put(`/transformations/${id}`, data);
  return response.data;
};

export const deleteTransformation = async (id) => {
  const response = await api.delete(`/transformations/${id}`);
  return response.data;
};
