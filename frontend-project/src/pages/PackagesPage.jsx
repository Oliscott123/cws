import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { packageAPI } from '../services/api';
import { Navigation } from '../components/Navigation';

export const PackagesPage = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: {
      packageName: '',
      packageDescription: '',
      packagePrice: '',
    },
  });

  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      setLoading(true);
      const response = await packageAPI.getAll();
      setPackages(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch packages');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    try {
      setError('');
      setSuccess('');
      await packageAPI.create({
        packageName: data.packageName,
        packageDescription: data.packageDescription,
        packagePrice: parseFloat(data.packagePrice),
      });
      setSuccess('Package created successfully');
      reset();
      fetchPackages();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create package');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this package?')) return;

    try {
      await packageAPI.delete(id);
      setSuccess('Package deleted successfully');
      fetchPackages();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete package');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          Service Packages Management
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Create Package
              </h2>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                  {error}
                </div>
              )}

              {success && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4">
                  {success}
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Package Name
                  </label>
                  <input
                    {...register('packageName', {
                      required: 'Package name is required',
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., Basic Wash"
                  />
                  {errors.packageName && (
                    <span className="text-red-500 text-sm">
                      {errors.packageName.message}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Description
                  </label>
                  <textarea
                    {...register('packageDescription', {
                      required: 'Description is required',
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., Exterior hand wash"
                    rows="3"
                  />
                  {errors.packageDescription && (
                    <span className="text-red-500 text-sm">
                      {errors.packageDescription.message}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Price (RWF)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    {...register('packagePrice', {
                      required: 'Price is required',
                      min: { value: 0, message: 'Price must be positive' },
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., 5000"
                  />
                  {errors.packagePrice && (
                    <span className="text-red-500 text-sm">
                      {errors.packagePrice.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white font-medium py-2 rounded-lg hover:bg-blue-700 transition duration-200"
                >
                  Create Package
                </button>
              </form>
            </div>
          </div>

          {/* Packages List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-800">
                  All Packages ({packages.length})
                </h2>
              </div>

              {loading ? (
                <div className="p-6 text-center text-gray-500">Loading...</div>
              ) : packages.length === 0 ? (
                <div className="p-6 text-center text-gray-500">
                  No packages found. Create your first package!
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
                  {packages.map((pkg) => (
                    <div
                      key={pkg.packageNumber}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
                    >
                      <h3 className="text-lg font-bold text-gray-800">
                        {pkg.packageName}
                      </h3>
                      <p className="text-gray-600 text-sm mt-2">
                        {pkg.packageDescription}
                      </p>
                      <div className="flex justify-between items-center mt-4">
                        <span className="text-2xl font-bold text-blue-600">
                          {parseFloat(pkg.packagePrice).toLocaleString()} RWF
                        </span>
                        <button
                          onClick={() =>
                            handleDelete(pkg.packageNumber)
                          }
                          className="text-red-600 hover:text-red-800 font-medium"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
