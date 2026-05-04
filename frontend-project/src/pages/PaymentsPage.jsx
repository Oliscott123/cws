import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { paymentAPI, serviceRecordAPI, carAPI, packageAPI } from '../services/api';
import { Navigation } from '../components/Navigation';

export const PaymentsPage = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: {
      recordNumber: '',
      amountPaid: '',
      paymentDate: '',
    },
  });

  const [payments, setPayments] = useState([]);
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
      const [paymentsRes, recordsRes, carsRes, packagesRes] = await Promise.all([
        paymentAPI.getAll(),
        serviceRecordAPI.getAll(),
        carAPI.getAll(),
        packageAPI.getAll(),
      ]);
      setPayments(paymentsRes.data);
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
      await paymentAPI.create({
        recordNumber: parseInt(data.recordNumber),
        amountPaid: parseFloat(data.amountPaid),
        paymentDate: data.paymentDate,
      });
      setSuccess('Payment recorded successfully');
      reset();
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to record payment');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this payment?')) return;

    try {
      await paymentAPI.delete(id);
      setSuccess('Payment deleted successfully');
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete payment');
    }
  };

  const getRecordInfo = (recordNumber) => {
    const record = records.find((r) => r.recordNumber === recordNumber);
    if (!record) return { car: 'N/A', package: 'N/A', driver: 'N/A' };

    const car = cars.find((c) => c.plateNumber === record.plateNumber);
    const pkg = packages.find((p) => p.packageNumber === record.packageNumber);

    return {
      car: record.plateNumber,
      package: pkg?.packageName || 'N/A',
      driver: car?.driverName || 'N/A',
    };
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          Payments Management
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Record Payment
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
                    Service Record
                  </label>
                  <select
                    {...register('recordNumber', {
                      required: 'Service record is required',
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select a service record</option>
                    {records.map((record) => {
                      const car = cars.find(
                        (c) => c.plateNumber === record.plateNumber
                      );
                      return (
                        <option
                          key={record.recordNumber}
                          value={record.recordNumber}
                        >
                          #{record.recordNumber} - {record.plateNumber} (
                          {car?.driverName})
                        </option>
                      );
                    })}
                  </select>
                  {errors.recordNumber && (
                    <span className="text-red-500 text-sm">
                      {errors.recordNumber.message}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Amount Paid (RWF)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    {...register('amountPaid', {
                      required: 'Amount is required',
                      min: { value: 0, message: 'Amount must be positive' },
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., 5000"
                  />
                  {errors.amountPaid && (
                    <span className="text-red-500 text-sm">
                      {errors.amountPaid.message}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Payment Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    {...register('paymentDate', {
                      required: 'Payment date is required',
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {errors.paymentDate && (
                    <span className="text-red-500 text-sm">
                      {errors.paymentDate.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white font-medium py-2 rounded-lg hover:bg-blue-700 transition duration-200"
                >
                  Record Payment
                </button>
              </form>
            </div>
          </div>

          {/* Payments List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-800">
                  All Payments ({payments.length})
                </h2>
              </div>

              {loading ? (
                <div className="p-6 text-center text-gray-500">Loading...</div>
              ) : payments.length === 0 ? (
                <div className="p-6 text-center text-gray-500">
                  No payments found. Record your first payment!
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="px-6 py-3 text-left text-gray-700 font-medium">
                          Payment #
                        </th>
                        <th className="px-6 py-3 text-left text-gray-700 font-medium">
                          Record #
                        </th>
                        <th className="px-6 py-3 text-left text-gray-700 font-medium">
                          Amount
                        </th>
                        <th className="px-6 py-3 text-left text-gray-700 font-medium">
                          Date
                        </th>
                        <th className="px-6 py-3 text-left text-gray-700 font-medium">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {payments.map((payment) => (
                        <tr
                          key={payment.paymentNumber}
                          className="border-b hover:bg-gray-50"
                        >
                          <td className="px-6 py-4 text-gray-900 font-medium">
                            #{payment.paymentNumber}
                          </td>
                          <td className="px-6 py-4 text-gray-700">
                            #{payment.recordNumber}
                          </td>
                          <td className="px-6 py-4 text-gray-900 font-medium">
                            {parseFloat(payment.amountPaid).toLocaleString()}{' '}
                            RWF
                          </td>
                          <td className="px-6 py-4 text-gray-700">
                            {new Date(
                              payment.paymentDate
                            ).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4">
                            <button
                              onClick={() =>
                                handleDelete(payment.paymentNumber)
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
