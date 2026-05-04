import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { reportAPI } from '../services/api';
import { Navigation } from '../components/Navigation';

export const ReportsPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      date: new Date().toISOString().split('T')[0],
    },
  });

  const [report, setReport] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasGeneratedReport, setHasGeneratedReport] = useState(false);

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      setError('');
      const response = await reportAPI.getDailyReport(data.date);
      setReport(response.data);
      setHasGeneratedReport(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate report');
    } finally {
      setLoading(false);
    }
  };

  const calculateTotal = () => {
    return report.reduce((total, item) => total + parseFloat(item.amountPaid || 0), 0);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Reports</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filter */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Daily Report
              </h2>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Select Date
                  </label>
                  <input
                    type="date"
                    {...register('date', {
                      required: 'Date is required',
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {errors.date && (
                    <span className="text-red-500 text-sm">
                      {errors.date.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 text-white font-medium py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition duration-200"
                >
                  {loading ? 'Generating...' : 'Generate Report'}
                </button>

                {hasGeneratedReport && (
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="w-full bg-green-600 text-white font-medium py-2 rounded-lg hover:bg-green-700 transition duration-200 print:hidden"
                  >
                    Print Report
                  </button>
                )}
              </form>
            </div>
          </div>

          {/* Report */}
          <div className="lg:col-span-3">
            {hasGeneratedReport ? (
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                  <h2 className="text-xl font-bold text-gray-800">
                    Daily Service Report
                  </h2>
                </div>

                {report.length === 0 ? (
                  <div className="p-6 text-center text-gray-500">
                    No data available for this date
                  </div>
                ) : (
                  <>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gray-50 border-b">
                          <tr>
                            <th className="px-6 py-3 text-left text-gray-700 font-medium">
                              Plate #
                            </th>
                            <th className="px-6 py-3 text-left text-gray-700 font-medium">
                              Driver
                            </th>
                            <th className="px-6 py-3 text-left text-gray-700 font-medium">
                              Service
                            </th>
                            <th className="px-6 py-3 text-left text-gray-700 font-medium">
                              Description
                            </th>
                            <th className="px-6 py-3 text-left text-gray-700 font-medium">
                              Amount
                            </th>
                            <th className="px-6 py-3 text-left text-gray-700 font-medium">
                              Date
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {report.map((item, index) => (
                            <tr
                              key={index}
                              className="border-b hover:bg-gray-50"
                            >
                              <td className="px-6 py-4 text-gray-900 font-medium">
                                {item.plateNumber}
                              </td>
                              <td className="px-6 py-4 text-gray-700">
                                {item.driverName}
                              </td>
                              <td className="px-6 py-4 text-gray-700">
                                {item.packageName}
                              </td>
                              <td className="px-6 py-4 text-gray-700">
                                {item.packageDescription}
                              </td>
                              <td className="px-6 py-4 text-gray-900 font-medium">
                                {parseFloat(
                                  item.amountPaid
                                ).toLocaleString()}{' '}
                                RWF
                              </td>
                              <td className="px-6 py-4 text-gray-700">
                                {new Date(
                                  item.paymentDate
                                ).toLocaleDateString()}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="bg-blue-50 border-t border-gray-200 px-6 py-4">
                      <div className="flex justify-end">
                        <div className="text-right">
                          <p className="text-gray-700 mb-2">
                            Total Transactions: {report.length}
                          </p>
                          <p className="text-2xl font-bold text-blue-600">
                            Total: {calculateTotal().toLocaleString()} RWF
                          </p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <p className="text-gray-500">
                  Select a date and click "Generate Report" to view daily
                  transactions
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
