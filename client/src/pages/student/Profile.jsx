import React, { useState, useEffect } from "react";
import { useGetUserProfileQuery, useUpdateUserMutation, useUploadAvatarMutation } from "@/features/api/authApi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Camera, Loader2 } from "lucide-react";
import { toast } from "sonner";

const Profile = () => {
  const { data, isLoading, error, refetch } = useGetUserProfileQuery(undefined, {
    // Force a fresh fetch when the component mounts
    refetchOnMountOrArgChange: true,
  });
  const [updateUser, { isLoading: isUpdating }] = useUpdateUserMutation();
  
  // Add a timestamp to force avatar refresh
  const [avatarTimestamp, setAvatarTimestamp] = useState(Date.now());
  
  // Function to force avatar refresh
  const refreshAvatar = () => {
    setAvatarTimestamp(Date.now());
    refetch();
  };
  const [isAvatarHovered, setIsAvatarHovered] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: ""
  });

  useEffect(() => {
    if (data?.user) {
      setFormData({
        name: data.user.name || "",
        email: data.user.email || ""
      });
    }
  }, [data]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateUser(formData).unwrap();
      await refetch();
      toast.success("Profile updated successfully!");
    } catch (err) {
      console.error("Update failed", err);
      toast.error(err?.data?.message || "Failed to update profile");
    }
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Check if file is an image
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }
    
    setIsUploading(true);

    // Create a preview URL for immediate feedback
    const previewUrl = URL.createObjectURL(file);
    setAvatarPreview(previewUrl);

    const formData = new FormData();
    formData.append('profilePhoto', file);

    try {
      // Use the updateUser mutation to upload the new avatar
      const result = await updateUser(formData).unwrap();
      
      // Force refresh the avatar by updating the timestamp
      setAvatarTimestamp(Date.now());
      
      // Manually update the avatar URL in the Redux store
      if (result?.user?.avatar) {
        // Force a hard refresh to ensure all components get the new avatar
        window.location.reload();
      }
      
      toast.success("Profile picture updated successfully!");
      
    } catch (err) {
      console.error("Avatar upload failed:", err);
      toast.error(err.data?.message || "Failed to update profile picture");
      setAvatarPreview('');
    } finally {
      setIsUploading(false);
    }
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500">Error loading profile. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 dark:from-gray-900 dark:via-blue-900 dark:to-purple-900">
      <div className="container mx-auto py-8 px-4">
        <div className="flex flex-col md:flex-row gap-8">
        {/* Left Sidebar */}
        <div className="w-full md:w-1/4">
          <Card className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm shadow-xl">
            <CardHeader className="items-center">
              <div className="relative">
                <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-lg">
                  <Avatar 
                    className="w-full h-full"
                    onMouseEnter={() => setIsAvatarHovered(true)}
                    onMouseLeave={() => setIsAvatarHovered(false)}
                  >
                    <AvatarImage 
                      src={avatarPreview || (data?.user?.photoUrl ? `${data.user.photoUrl}?${avatarTimestamp}` : '')} 
                      className="object-cover w-full h-full"
                      onError={(e) => {
                        // Fallback to default if image fails to load
                        e.target.onerror = null;
                        e.target.src = '';
                      }}
                    />
                    <AvatarFallback className="w-full h-full flex items-center justify-center bg-gray-200 text-2xl font-semibold">
                      {data?.user?.name ? getInitials(data.user.name) : 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div 
                    className={`absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center transition-opacity duration-300 ${
                      isAvatarHovered ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {isUploading ? (
                      <Loader2 className="w-6 h-6 text-white animate-spin" />
                    ) : (
                      <>
                        <Camera className="w-6 h-6 text-white" />
                        <input
                          type="file"
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          accept="image/*"
                          onChange={handleAvatarChange}
                          disabled={isUploading}
                        />
                      </>
                    )}
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">{data?.user?.name}</h3>
                <p className="text-gray-500 dark:text-gray-400">{data?.user?.email}</p>
                {data?.user?.role && (
                  <div className="inline-block">
                    <span className="px-3 py-1 text-sm font-medium rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                      {data.user.role.charAt(0).toUpperCase() + data.user.role.slice(1)}
                    </span>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {/* Removed extra buttons */}
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <Card className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm shadow-xl">
            <CardHeader>
              <CardTitle>My Profile</CardTitle>
              <CardDescription>
                Manage your profile information to control, protect and secure your account
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="max-w-md"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      disabled
                      className="max-w-md"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <Button type="submit" disabled={isUpdating}>
                    {isUpdating ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Updating...
                      </>
                    ) : (
                      'Update Profile'
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  </div>
  );
};

export default Profile;
