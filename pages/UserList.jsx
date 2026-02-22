import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux'; 
import {
  fetchUsers,
  addUser,
  setSortConfig,
  selectAllUsers,
  selectUsersStatus,
  selectUsersError,
  selectSortConfig,
  selectProcessedUsers,
  clearError
} from '../src/store/userSlice';
import UserCard from '../components/UserCard';
import SearchBar from '../components/SearchBar';
import UserForm from '../components/UserForm';
import SortControls from '../components/SortControls';

const UserList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const users = useSelector(selectAllUsers);
  const status = useSelector(selectUsersStatus);
  const error = useSelector(selectUsersError);
  const sortConfig = useSelector(selectSortConfig);
  
  const processedUsers = useSelector((state) => 
    selectProcessedUsers(state, searchTerm)
  );

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchUsers());
    }
  }, [status, dispatch]);

  const handleAddUser = (newUser) => {
    dispatch(addUser(newUser));
  };

  const handleSortChange = (newSortConfig) => {
    dispatch(setSortConfig(newSortConfig));
  };

  const handleUserClick = (userId) => {
    navigate(`/user/${userId}`);
  };

  const handleRetry = () => {
    dispatch(clearError());
    dispatch(fetchUsers());
  };

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading users...</div>
      </div>
    );
  }

  if (status === 'failed') {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
        <div className="text-xl text-red-600 mb-4">Error: {error}</div>
        <button
          onClick={handleRetry}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold text-center py-8">
        User Management App
      </h1>
      
      <UserForm onAddUser={handleAddUser} />
      
      <SearchBar 
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />
      
      <div className="max-w-7xl mx-auto px-4 mb-4">
        <SortControls 
          sortBy={sortConfig.field}
          sortDirection={sortConfig.direction}
          onSortChange={handleSortChange}
        />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 mb-4">
        <p className="text-sm text-gray-600">
          Showing {processedUsers.length} {processedUsers.length === 1 ? 'user' : 'users'}
        </p>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 pb-8">
        {processedUsers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {processedUsers.map(user => (
              <div 
                key={user.id} 
                onClick={() => handleUserClick(user.id)}
                className="cursor-pointer transition-transform hover:scale-105"
              >
                <UserCard user={user} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No users found matching "{searchTerm}"
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserList;