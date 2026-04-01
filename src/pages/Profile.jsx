import { useState } from "react";
import PageHeader from "../Components/common/PageHeader";
import Card from "../Components/common/Card";
import Button from "../Components/common/Button";

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [notification, setNotification] = useState("");
  const [profile, setProfile] = useState({
    name: "Charles Hall",
    title: "Senior Crypto Trader",
    email: "charles.hall@cryptokit.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    bio: "Passionate crypto trader with 5+ years of experience in blockchain technology and digital assets.",
    avatar: "CH",
  });

  const [formData, setFormData] = useState(profile);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = () => {
    setProfile(formData);
    setIsEditing(false);
    setNotification("✅ Profile updated successfully!");
    setTimeout(() => setNotification(""), 3000);
  };

  const handleCancel = () => {
    setFormData(profile);
    setIsEditing(false);
  };

  return (
    <div className="p-6">
      <PageHeader title="Profile">
        <Button 
          className={isEditing ? "bg-slate-600 border-slate-600 hover:bg-slate-500" : "bg-blue-600 border-blue-600 hover:bg-blue-500"}
          onClick={() => isEditing ? handleCancel() : setIsEditing(true)}
        >
          {isEditing ? "Cancel" : "Edit Profile"}
        </Button>
      </PageHeader>

      {notification && (
        <div className="mb-4 p-3 rounded-lg bg-green-900 border border-green-600 text-green-200">
          {notification}
        </div>
      )}

      {!isEditing ? (
        // View Mode
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="md:col-span-1">
            <div className="text-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-3xl font-bold mx-auto mb-4 shadow-lg">
                {profile.avatar}
              </div>
              <h2 className="text-2xl font-bold">{profile.name}</h2>
              <p className="text-slate-400 mb-1">{profile.title}</p>
              <p className="text-slate-500 text-sm">{profile.location}</p>
            </div>
          </Card>

          <Card className="md:col-span-2">
            <h3 className="text-xl font-semibold mb-4">About</h3>
            <p className="text-slate-300 mb-6">{profile.bio}</p>

            <div className="space-y-4">
              <div>
                <p className="text-slate-400 text-sm">Email</p>
                <p className="text-white font-medium">{profile.email}</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm">Phone</p>
                <p className="text-white font-medium">{profile.phone}</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm">Location</p>
                <p className="text-white font-medium">{profile.location}</p>
              </div>
            </div>
          </Card>
        </div>
      ) : (
        // Edit Mode
        <Card>
          <h3 className="text-xl font-semibold mb-6">Edit Profile Information</h3>
          
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm text-slate-400 mb-2">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-400 mb-2">Title/Role</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-400 mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-400 mb-2">Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm text-slate-400 mb-2">Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm text-slate-400 mb-2">Bio</label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                rows="4"
                className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none resize-none"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-400 mb-2">Avatar Initials</label>
              <input
                type="text"
                name="avatar"
                value={formData.avatar}
                onChange={handleInputChange}
                maxLength="2"
                className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex gap-3 justify-end">
            <Button 
              className="bg-slate-600 border-slate-600 hover:bg-slate-500"
              onClick={handleCancel}
            >
              Cancel
            </Button>
            <Button 
              className="bg-green-600 border-green-600 hover:bg-green-500"
              onClick={handleSave}
            >
              Save Changes
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
};

export default Profile;