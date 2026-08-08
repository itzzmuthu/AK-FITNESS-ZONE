import { query } from '../config/db.js';

// Fallback in-memory state if DB table not available
let fallbackTransformations = [
  {
    id: 1,
    title: 'Real-Time Body Sculpting Transformation',
    member_name: 'Ramesh Kumar',
    weight_loss_kg: '18 kg Fat Loss',
    time_frame: '6 Months',
    description: 'Achieved dramatic waist reduction, belly fat loss, and core muscle toning with AK Fitness Zone imported bio-mechanical machinery & customized high-protein nutrition plan.',
    image_url: '/transformation-1.jpg',
    is_featured: true,
    created_at: new Date().toISOString()
  }
];

// @desc    Get all transformations
// @route   GET /api/transformations
// @access  Public
export const getAllTransformations = async (req, res) => {
  try {
    const result = await query('SELECT * FROM transformations ORDER BY created_at DESC');
    if (result.rows && result.rows.length > 0) {
      return res.status(200).json({ success: true, count: result.rows.length, data: result.rows });
    }
    return res.status(200).json({ success: true, count: fallbackTransformations.length, data: fallbackTransformations });
  } catch (error) {
    console.error('[Transformation API Error]:', error.message);
    return res.status(200).json({ success: true, count: fallbackTransformations.length, data: fallbackTransformations });
  }
};

// @desc    Create new transformation
// @route   POST /api/transformations
// @access  Private (ADMIN Only)
export const createTransformation = async (req, res) => {
  try {
    const { title, member_name, weight_loss_kg, time_frame, description, image_url, is_featured } = req.body;

    if (!title || !member_name || !image_url) {
      return res.status(400).json({ success: false, message: 'Title, member name, and image are required.' });
    }

    try {
      const result = await query(
        `INSERT INTO transformations (title, member_name, weight_loss_kg, time_frame, description, image_url, is_featured)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING *`,
        [
          title,
          member_name,
          weight_loss_kg || '15 kg',
          time_frame || '6 Months',
          description || '',
          image_url,
          is_featured !== undefined ? is_featured : true
        ]
      );
      return res.status(201).json({ success: true, message: 'Transformation created successfully!', data: result.rows[0] });
    } catch (dbErr) {
      const newEntry = {
        id: Date.now(),
        title,
        member_name,
        weight_loss_kg: weight_loss_kg || '15 kg',
        time_frame: time_frame || '6 Months',
        description: description || '',
        image_url,
        is_featured: is_featured !== undefined ? is_featured : true,
        created_at: new Date().toISOString()
      };
      fallbackTransformations.unshift(newEntry);
      return res.status(201).json({ success: true, message: 'Transformation added to system successfully!', data: newEntry });
    }
  } catch (error) {
    console.error('[Create Transformation Error]:', error.message);
    return res.status(500).json({ success: false, message: 'Server error creating transformation record.' });
  }
};

// @desc    Update transformation
// @route   PUT /api/transformations/:id
// @access  Private (ADMIN Only)
export const updateTransformation = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, member_name, weight_loss_kg, time_frame, description, image_url, is_featured } = req.body;

    try {
      const result = await query(
        `UPDATE transformations
         SET title = COALESCE($1, title),
             member_name = COALESCE($2, member_name),
             weight_loss_kg = COALESCE($3, weight_loss_kg),
             time_frame = COALESCE($4, time_frame),
             description = COALESCE($5, description),
             image_url = COALESCE($6, image_url),
             is_featured = COALESCE($7, is_featured)
         WHERE id = $8
         RETURNING *`,
        [title, member_name, weight_loss_kg, time_frame, description, image_url, is_featured, id]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ success: false, message: 'Transformation record not found.' });
      }

      return res.status(200).json({ success: true, message: 'Transformation updated successfully!', data: result.rows[0] });
    } catch (dbErr) {
      const idx = fallbackTransformations.findIndex(t => t.id == id);
      if (idx !== -1) {
        fallbackTransformations[idx] = {
          ...fallbackTransformations[idx],
          ...(title && { title }),
          ...(member_name && { member_name }),
          ...(weight_loss_kg && { weight_loss_kg }),
          ...(time_frame && { time_frame }),
          ...(description && { description }),
          ...(image_url && { image_url }),
          ...(is_featured !== undefined && { is_featured })
        };
        return res.status(200).json({ success: true, message: 'Transformation updated successfully!', data: fallbackTransformations[idx] });
      }
      return res.status(404).json({ success: false, message: 'Transformation record not found.' });
    }
  } catch (error) {
    console.error('[Update Transformation Error]:', error.message);
    return res.status(500).json({ success: false, message: 'Server error updating transformation record.' });
  }
};

// @desc    Delete transformation
// @route   DELETE /api/transformations/:id
// @access  Private (ADMIN Only)
export const deleteTransformation = async (req, res) => {
  try {
    const { id } = req.params;

    try {
      const result = await query('DELETE FROM transformations WHERE id = $1 RETURNING *', [id]);
      if (result.rows.length === 0) {
        return res.status(404).json({ success: false, message: 'Transformation record not found.' });
      }
      return res.status(200).json({ success: true, message: 'Transformation deleted successfully!' });
    } catch (dbErr) {
      fallbackTransformations = fallbackTransformations.filter(t => t.id != id);
      return res.status(200).json({ success: true, message: 'Transformation deleted successfully!' });
    }
  } catch (error) {
    console.error('[Delete Transformation Error]:', error.message);
    return res.status(500).json({ success: false, message: 'Server error deleting transformation record.' });
  }
};
