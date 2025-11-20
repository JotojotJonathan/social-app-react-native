// utils/db.js - COMPLETE FIXED VERSION
import * as SQLite from 'expo-sqlite';

// Open database
const db = SQLite.openDatabaseSync('socialapp.db');

export const initDatabase = () => {
  try {
    db.execSync(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE NOT NULL,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        avatar TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        sender_id INTEGER NOT NULL,
        receiver_id INTEGER NOT NULL,
        message_text TEXT NOT NULL,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (sender_id) REFERENCES users (id),
        FOREIGN KEY (receiver_id) REFERENCES users (id)
      );
    `);
    console.log('Database initialized successfully');
    
    // Add demo users if they don't exist
    addDemoUsers();
  } catch (error) {
    console.log('Database error:', error);
  }
};

// Add demo users
const addDemoUsers = async () => {
  try {
    const demoUsers = [
      { email: 'jonathan@example.com', username: 'jonathan', password: 'password123', avatar: null },
      { email: 'smith@example.com', username: 'smith', password: 'password123', avatar: null },
      { email: 'ryan@example.com', username: 'ryan', password: 'password123', avatar: null }
    ];

    for (const user of demoUsers) {
      try {
        // Check if user already exists before inserting
        const existingUser = await db.getAllSync(
          'SELECT * FROM users WHERE email = ? OR username = ?',
          [user.email, user.username]
        );
        
        if (existingUser.length === 0) {
          await registerUser(user.email, user.username, user.password, user.avatar);
        }
      } catch (error) {
        // User already exists, skip
        console.log('Demo user already exists:', user.username);
      }
    }
  } catch (error) {
    console.log('Error adding demo users:', error);
  }
};

export const registerUser = async (email, username, password, avatar = null) => {
  try {
    // Check if user already exists
    const existingUser = await db.getAllSync(
      'SELECT * FROM users WHERE email = ? OR username = ?',
      [email, username]
    );

    if (existingUser.length > 0) {
      throw new Error('Email or username already exists');
    }

    // FIXED: Always set avatar to null for new registered users
    const result = db.runSync(
      'INSERT INTO users (email, username, password, avatar) VALUES (?, ?, ?, ?)',
      [email, username, password, null]
    );
    
    return {
      id: result.lastInsertRowId,
      email,
      username,
      avatar: null // Return null avatar for new users
    };
  } catch (error) {
    throw error;
  }
};

export const loginUser = async (emailOrUsername, password) => {
  try {
    const result = await db.getAllSync(
      'SELECT * FROM users WHERE (email = ? OR username = ?) AND password = ?',
      [emailOrUsername, emailOrUsername, password]
    );
    
    if (result.length > 0) {
      const user = result[0];
      return {
        id: user.id,
        email: user.email,
        username: user.username,
        avatar: user.avatar // This will be null for new users
      };
    } else {
      throw new Error('Invalid email/username or password');
    }
  } catch (error) {
    throw error;
  }
};

export const getAllUsers = async () => {
  try {
    const result = db.getAllSync(
      'SELECT id, username, email, avatar FROM users'
    );
    return result;
  } catch (error) {
    throw error;
  }
};

// FIXED: Update User Profile Function
export const updateUserProfile = async (userId, avatar) => {
  try {
    console.log('Updating profile picture for user:', userId, 'Avatar:', avatar);
    
    const result = db.runSync(
      'UPDATE users SET avatar = ? WHERE id = ?',
      [avatar, userId]
    );
    
    console.log('Update result:', result);
    
    if (result.changes > 0) {
      return { success: true, message: 'Profile updated successfully' };
    } else {
      throw new Error('User not found or no changes made');
    }
  } catch (error) {
    console.log('Database update error:', error);
    throw new Error('Failed to update profile picture: ' + error.message);
  }
};

export const getUserById = async (userId) => {
  try {
    const result = db.getAllSync(
      'SELECT * FROM users WHERE id = ?',
      [userId]
    );
    return result.length > 0 ? result[0] : null;
  } catch (error) {
    throw error;
  }
};

export const saveMessage = async (senderId, receiverId, messageText) => {
  try {
    const result = db.runSync(
      'INSERT INTO messages (sender_id, receiver_id, message_text) VALUES (?, ?, ?)',
      [senderId, receiverId, messageText]
    );
    return result;
  } catch (error) {
    throw error;
  }
};

export const getMessages = async (userId1, userId2) => {
  try {
    const result = db.getAllSync(
      `SELECT m.*, u.username as sender_name 
       FROM messages m 
       JOIN users u ON m.sender_id = u.id 
       WHERE (m.sender_id = ? AND m.receiver_id = ?) 
          OR (m.sender_id = ? AND m.receiver_id = ?) 
       ORDER BY m.timestamp ASC`,
      [userId1, userId2, userId2, userId1]
    );
    return result;
  } catch (error) {
    throw error;
  }
};

export const getConversations = async (userId) => {
  try {
    const result = db.getAllSync(
      `SELECT 
        u.id as user_id,
        u.username,
        u.avatar,
        m.message_text as last_message,
        m.timestamp
       FROM users u
       INNER JOIN (
         SELECT 
           CASE WHEN sender_id = ? THEN receiver_id ELSE sender_id END as other_user_id,
           MAX(timestamp) as max_timestamp
         FROM messages 
         WHERE sender_id = ? OR receiver_id = ?
         GROUP BY other_user_id
       ) recent ON u.id = recent.other_user_id
       INNER JOIN messages m ON m.timestamp = recent.max_timestamp
       ORDER BY m.timestamp DESC`,
      [userId, userId, userId]
    );
    return result;
  } catch (error) {
    throw error;
  }
};

// NEW: Function to check if user has profile picture
export const hasProfilePicture = async (userId) => {
  try {
    const result = db.getAllSync(
      'SELECT avatar FROM users WHERE id = ?',
      [userId]
    );
    
    if (result.length > 0) {
      const user = result[0];
      return user.avatar !== null && user.avatar !== '';
    }
    return false;
  } catch (error) {
    throw error;
  }
};

// NEW: Function to delete profile picture
export const deleteProfilePicture = async (userId) => {
  try {
    const result = db.runSync(
      'UPDATE users SET avatar = NULL WHERE id = ?',
      [userId]
    );
    
    if (result.changes > 0) {
      return { success: true, message: 'Profile picture removed successfully' };
    } else {
      throw new Error('User not found or no changes made');
    }
  } catch (error) {
    throw error;
  }
};

// NEW: Function to get user profile data
export const getUserProfile = async (userId) => {
  try {
    const result = db.getAllSync(
      'SELECT id, username, email, avatar, created_at FROM users WHERE id = ?',
      [userId]
    );
    return result.length > 0 ? result[0] : null;
  } catch (error) {
    throw error;
  }
};

// NEW: Function to update username
export const updateUsername = async (userId, newUsername) => {
  try {
    // Check if username already exists
    const existingUser = await db.getAllSync(
      'SELECT * FROM users WHERE username = ? AND id != ?',
      [newUsername, userId]
    );

    if (existingUser.length > 0) {
      throw new Error('Username already exists');
    }

    const result = db.runSync(
      'UPDATE users SET username = ? WHERE id = ?',
      [newUsername, userId]
    );
    
    if (result.changes > 0) {
      return { success: true, message: 'Username updated successfully' };
    } else {
      throw new Error('User not found or no changes made');
    }
  } catch (error) {
    throw error;
  }
};

// NEW: Function to update email
export const updateEmail = async (userId, newEmail) => {
  try {
    // Check if email already exists
    const existingUser = await db.getAllSync(
      'SELECT * FROM users WHERE email = ? AND id != ?',
      [newEmail, userId]
    );

    if (existingUser.length > 0) {
      throw new Error('Email already exists');
    }

    const result = db.runSync(
      'UPDATE users SET email = ? WHERE id = ?',
      [newEmail, userId]
    );
    
    if (result.changes > 0) {
      return { success: true, message: 'Email updated successfully' };
    } else {
      throw new Error('User not found or no changes made');
    }
  } catch (error) {
    throw error;
  }
};

// NEW: Function to change password
export const changePassword = async (userId, currentPassword, newPassword) => {
  try {
    // Verify current password first
    const user = await db.getAllSync(
      'SELECT * FROM users WHERE id = ? AND password = ?',
      [userId, currentPassword]
    );

    if (user.length === 0) {
      throw new Error('Current password is incorrect');
    }

    const result = db.runSync(
      'UPDATE users SET password = ? WHERE id = ?',
      [newPassword, userId]
    );
    
    if (result.changes > 0) {
      return { success: true, message: 'Password changed successfully' };
    } else {
      throw new Error('User not found or no changes made');
    }
  } catch (error) {
    throw error;
  }
};