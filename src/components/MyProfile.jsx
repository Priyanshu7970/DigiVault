const MyProfile = ({ user, documents, onShareDoc }) => (
  <div className="container mx-auto p-6 md:p-10 lg:p-12">
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Profile Information Section */}
      <div className="lg:col-span-1 bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center">
        <UserCircleIcon className="text-blue-500 w-20 h-20 mb-4" />
        <h2 className="text-3xl font-bold text-gray-800 mb-2">{user.name}</h2>
        <p className="text-gray-600 mb-6 font-mono text-sm break-all">
          {user.aadhaarId}
        </p>

        <div className="w-full text-left space-y-4">
          <div className="flex items-center text-gray-700">
            <EnvelopeIcon className="w-5 h-5 mr-3 text-blue-500" />
            <span>{user.email}</span>
          </div>
          <div className="flex items-center text-gray-700">
            <PhoneIcon className="w-5 h-5 mr-3 text-blue-500" />
            <span>{user.phone}</span>
          </div>
          <div className="flex items-center text-gray-700">
            <IdCardIcon className="w-5 h-5 mr-3 text-blue-500" />
            <span>{user.aadhaarId.split('-')[0]}...{user.aadhaarId.split('-')[3]}</span>
          </div>
        </div>
      </div>

      {/* Uploaded Documents Section */}
      <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-6 border-b pb-4">
          <h3 className="text-2xl font-bold text-gray-800">My Documents</h3>
          <span className="text-gray-500 font-semibold">
            ({documents.length} documents)
          </span>
        </div>
        
        {documents.length > 0 ? (
          <div className="space-y-4">
            {documents.map((doc, index) => (
              <ShareDoc
                key={doc.id}
                documentName={doc.name}
                documentLink={`https://digivault.app/${user.aadhaarId}/${doc.id}`}
                onShare={onShareDoc}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-48 text-center text-gray-500">
            <FileIcon className="w-10 h-10 mb-4" />
            <p>No documents have been uploaded yet.</p>
          </div>
        )}
      </div>
    </div>
  </div>
);
export default MyProfile;