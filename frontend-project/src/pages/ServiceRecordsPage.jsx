import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { serviceRecordAPI, carAPI, packageAPI } from '../services/api';
import { Navigation } from '../components/Navigation';

export const ServiceRecordsPage = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: {
      plateNumber: '',
      packageNumber: '',
      serviceDate: '',
    },
  });

  const [records, setRecords] = useState([]);
  const [cars, setCars] = useState([]);
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [recordsRes, carsRes, packagesRes] = await Promise.all([
        serviceRecordAPI.getAll(),
        carAPI.getAll(),
        packageAPI.getAll(),
      ]);
      setRecords(recordsRes.data);
      setCars(carsRes.data);
      setPackages(packagesRes.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    try {
      setError('');
      setSuccess('');
      await serviceRecordAPI.create({
        plateNumber: data.plateNumber,
        packageNumber: parseInt(data.packageNumber),
        serviceDate: data.serviceDate,
      });
      setSuccess('Service record created successfully');
      reset();
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create service record');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return;

    try {
      await serviceRecordAPI.delete(id);
      setSuccess('Service record deleted successfully');
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete record');
    }
  };

  const getCarDriver = (plateNumber) => {
    const car = cars.find((c) => c.plateNumber === plateNumber);
    return car?.driverName || 'N/A';
  };

  const getPackageName = (packageNumber) => {
    const pkg = packages.find((p) => p.packageNumber === packageNumber);
    return pkg?.packageName || 'N/A';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          Service Records Management
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Create Service Record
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
                    Car (Plate Number)
                  </label>
                  <select
                    {...register('plateNumber', {
                      required: 'Car is required',
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select a car</option>
                    {cars.map((car) => (
                      <option key={car.plateNumber} value={car.plateNumber}>
                        {car.plateNumber} - {car.driverName}
                      </option>
                    ))}
                  </select>
                  {errors.plateNumber && (
                    <span className="text-red-500 text-sm">
                      {errors.plateNumber.message}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Package
                  </label>
                  <select
                    {...register('packageNumber', {
                      required: 'Package is required',
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select a package</option>
                    {packages.map((pkg) => (
                      <option
                        key={pkg.packageNumber}
                        value={pkg.packageNumber}
                      >
                        {pkg.packageName} - {pkg.packagePrice} RWF
                      </option>
                    ))}
                  </select>
                  {errors.packageNumber && (
                    <span className="text-red-500 text-sm">
                      {errors.packageNumber.message}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Service Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    {...register('serviceDate', {
                      required: 'Service date is required',
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {errors.serviceDate && (
                    <span className="text-red-500 text-sm">
                      {errors.serviceDate.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white font-medium py-2 rounded-lg hover:bg-blue-700 transition duration-200"
                >
                  Create Record
                </button>
              </form>
            </div>
          </div>

          {/* Records List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-800">
                  All Service Records ({records.length})
                </h2>
              </div>

              {loading ? (
                <div className="p-6 text-center text-gray-500">Loading...</div>
              ) : records.length === 0 ? (
                <div className="p-6 text-center text-gray-500">
                  No service records found. Create your first record!
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="px-6 py-3 text-left text-gray-700 font-medium">
                          Record #
                        </th>
                        <th className="px-6 py-3 text-left text-gray-700 font-medium">
                          Plate #
                        </th>
                        <th className="px-6 py-3 text-left text-gray-700 font-medium">
                          Driver
                        </th>
                        <th className="px-6 py-3 text-left text-gray-700 font-medium">
                          Package
                        </th>
                        <th className="px-6 py-3 text-left text-gray-700 font-medium">
                          Service Date
                        </th>
                        <th className="px-6 py-3 text-left text-gray-700 font-medium">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {records.map((record) => (
                        <tr
                          key={record.recordNumber}
                          className="border-b hover:bg-gray-50"
                        >
                          <td className="px-6 py-4 text-gray-900 font-medium">
                            #{record.recordNumber}
                          </td>
                          <td className="px-6 py-4 text-gray-700">
                            {record.plateNumber}
                          </td>
                          <td className="px-6 py-4 text-gray-700">
                            {getCarDriver(record.plateNumber)}
                          </td>
                          <td className="px-6 py-4 text-gray-700">
                            {getPackageName(record.packageNumber)}
                          </td>
                          <td className="px-6 py-4 text-gray-700">
                            {new Date(record.serviceDate).toLocaleString()}
                          </td>
                          <td className="px-6 py-4">
                            <button
                              onClick={() =>
                                handleDelete(record.recordNumber)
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
