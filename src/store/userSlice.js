import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchUsers = createAsyncThunk(
  'users/fetchUsers', 
  async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) {
      throw new Error('Failed to fetch users');
    }
    const data = await response.json();
    return data; 
  }
);

const initialState = {
  users: [],
  filteredUsers: [], 
  status: 'idle', 
  error: null,
  sortConfig: {
    field: 'name',
    direction: 'asc'
  }
};

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    addUser: (state, action) => {
      state.users.unshift(action.payload);
    },
    
    updateUser: (state, action) => {
      const { id, updatedUser } = action.payload;
      const index = state.users.findIndex(user => user.id === id);
      if (index !== -1) {
        state.users[index] = { ...state.users[index], ...updatedUser };
      }
    },
    
    deleteUser: (state, action) => {
      state.users = state.users.filter(user => user.id !== action.payload);
    },
    
    setSortConfig: (state, action) => {
      state.sortConfig = action.payload;
    },
    
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.users = action.payload;
        state.error = null;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  }
});

export const { addUser, updateUser, deleteUser, setSortConfig, clearError } = userSlice.actions;

export const selectAllUsers = (state) => state.users.users;
export const selectUsersStatus = (state) => state.users.status;
export const selectUsersError = (state) => state.users.error;
export const selectSortConfig = (state) => state.users.sortConfig;

export const selectProcessedUsers = (state, searchTerm) => {
  const users = state.users.users;
  const sortConfig = state.users.sortConfig;
  
  let processed = [...users];
  
  if (searchTerm?.trim()) {
    const lowercasedSearch = searchTerm.toLowerCase();
    processed = processed.filter(user => 
      user.name.toLowerCase().includes(lowercasedSearch) ||
      user.email.toLowerCase().includes(lowercasedSearch)
    );
  }
  
  const getCompanyName = (user) => {
    if (typeof user.company === 'object' && user.company !== null) {
      return user.company.name || '';
    }
    return user.company || '';
  };
  
  processed.sort((a, b) => {
    let aValue, bValue;
    
    switch (sortConfig.field) {
      case 'name':
        aValue = a.name.toLowerCase();
        bValue = b.name.toLowerCase();
        break;
      case 'email':
        aValue = a.email.toLowerCase();
        bValue = b.email.toLowerCase();
        break;
      case 'company':
        aValue = getCompanyName(a).toLowerCase();
        bValue = getCompanyName(b).toLowerCase();
        break;
      default:
        return 0;
    }
    
    if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });
  
  return processed;
};

export default userSlice.reducer;