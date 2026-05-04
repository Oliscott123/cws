import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { carAPI } from '../services/api';
import { Navigation } from '../components/Navigation';

export const CarsPage = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: {
      plateNumber: '',
      carType: '',
      carSize: '',
      driverName: '',
      phoneNumber: '',
    },
  });

  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      setLoading(true);
      const response = await carAPI.getAll();
      setCars(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch cars');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    try {
      setError('');
      setSuccess('');
      await carAPI.create(data);
      setSuccess('Car added successfully');
      reset();
      fetchCars();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add car');
    }
  };

  const handleDelete = async (plateNumber) => {
    if (!window.confirm('Are you sure you want to delete this car?')) return;

    try {
      await carAPI.delete(plateNumber);
      setSuccess('Car deleted successfully');
      fetchCars();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete car');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Cars Management</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Add New Car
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
                    Plate Number
                  </label>
                  <input
                    {...register('plateNumber', {
                      required: 'Plate number is required',
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., RW-123-ABC"
                  />
                  {errors.plateNumber && (
                    <span className="text-red-500 text-sm">
                      {errors.plateNumber.message}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Car Type
                  </label>
                  <input
                    {...register('carType', {
                      required: 'Car type is required',
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., Sedan"
                  />
                  {errors.carType && (
                    <span className="text-red-500 text-sm">
                      {errors.carType.message}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Car Size
                  </label>
                  <select
                    {...register('carSize', {
                      required: 'Car size is required',
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select size</option>
                    <option value="Small">Small</option>
                    <option value="Medium">Medium</option>
                    <option value="Large">Large</option>
                  </select>
                  {errors.carSize && (
                    <span className="text-red-500 text-sm">
                      {errors.carSize.message}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Driver Name
                  </label>
                  <input
                    {...register('driverName', {
                      required: 'Driver name is required',
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., John Doe"
                  />
                  {errors.driverName && (
                    <span className="text-red-500 text-sm">
                      {errors.driverName.message}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Phone Number
                  </label>
                  <input
                    {...register('phoneNumber', {
                      required: 'Phone number is required',
                      pattern: {
                        value: /^[\d\s\-\+\(\)]{6,}$/,
                        message: 'Enter a valid phone number',
                      },
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., +250 789 123 456"
                  />
                  {errors.phoneNumber && (
                    <span className="text-red-500 text-sm">
                      {errors.phoneNumber.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white font-medium py-2 rounded-lg hover:bg-blue-700 transition duration-200"
                >
                  Add Car
                </button>
              </form>
            </div>
          </div>

          {/* Cars List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-800">
                  All Cars ({cars.length})
                </h2>
              </div>

              {loading ? (
                <div className="p-6 text-center text-gray-500">Loading...</div>
              ) : cars.length === 0 ? (
                <div className="p-6 text-center text-gray-500">
                  No cars found. Add your first car!
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="px-6 py-3 text-left text-gray-700 font-medium">
                          Plate Number
                        </th>
                        <th className="px-6 py-3 text-left text-gray-700 font-medium">
                          Driver Name
                        </th>
                        <th className="px-6 py-3 text-left text-gray-700 font-medium">
                          Type
                        </th>
                        <th className="px-6 py-3 text-left text-gray-700 font-medium">
                          Size
                        </th>
                        <th className="px-6 py-3 text-left text-gray-700 font-medium">
                          Phone
                        </th>
                        <th className="px-6 py-3 text-left text-gray-700 font-medium">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {cars.map((car) => (
                        <tr
                          key={car.plateNumber}
                          className="border-b hover:bg-gray-50"
                        >
                          <td className="px-6 py-4 text-gray-900 font-medium">
                            {car.plateNumber}
                          </td>
                          <td className="px-6 py-4 text-gray-700">
                            {car.driverName}
                          </td>
                          <td className="px-6 py-4 text-gray-700">
                            {car.carType}
                          </td>
                          <td className="px-6 py-4 text-gray-700">
                            {car.carSize}
                          </td>
                          <td className="px-6 py-4 text-gray-700">
                            {car.phoneNumber}
                          </td>
                          <td className="px-6 py-4">
                            <button
                              onClick={() =>
                                handleDelete(car.plateNumber)
                              }
                              className="text-red-600 hover:text-red-800 font-medium"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
