const UserCard = ({ user }) => {
  const companyName = typeof user.company === 'object' 
    ? user.company.name 
    : user.company || 'No company';

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <h2 className="text-xl font-semibold text-gray-800">{user.name}</h2>
      <p className="text-gray-600 mt-2">
        <span className="font-medium">Email:</span> {user.email}
      </p>
      <p className="text-gray-600">
        <span className="font-medium">Company:</span> {companyName}
      </p>
      {user.id < 0 && (
        <span className="inline-block mt-2 px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded">
          Newly Added
        </span>
      )}
    </div>
  );
};

export default UserCard;