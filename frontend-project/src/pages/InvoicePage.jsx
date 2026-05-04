import { useState, useEffect } from 'react';
import { reportAPI, serviceRecordAPI } from '../services/api';
import { Navigation } from '../components/Navigation';

export const InvoicePage = () => {
  const [records, setRecords] = useState([]);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    try {
      setLoading(true);
      const response = await serviceRecordAPI.getAll();
      setRecords(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch records');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectRecord = async (recordNumber) => {
    try {
      setError('');
      setSelectedRecord(recordNumber);
      const response = await reportAPI.getInvoice(recordNumber);
      setInvoice(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch invoice');
      setSelectedRecord(null);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          Service Invoices
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Select Record */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Select Record
              </h2>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                  {error}
                </div>
              )}

              <div className="space-y-2 max-h-96 overflow-y-auto">
                {loading ? (
                  <div className="text-gray-500 text-center">Loading...</div>
                ) : records.length === 0 ? (
                  <div className="text-gray-500 text-center">
                    No records found
                  </div>
                ) : (
                  records.map((record) => (
                    <button
                      key={record.recordNumber}
                      onClick={() =>
                        handleSelectRecord(record.recordNumber)
                      }
                      className={`w-full text-left px-4 py-2 rounded-lg border-2 transition ${
                        selectedRecord === record.recordNumber
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="font-semibold text-gray-800">
                        #{record.recordNumber}
                      </div>
                      <div className="text-sm text-gray-600">
                        {record.plateNumber}
                      </div>
                      <div className="text-xs text-gray-500">
                        {new Date(
                          record.serviceDate
                        ).toLocaleDateString()}
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Invoice Display */}
          <div className="lg:col-span-2">
            {invoice ? (
              <div className="bg-white rounded-lg shadow-md p-8">
                {/* Invoice Header */}
                <div className="mb-8 border-b-2 border-gray-200 pb-6">
                  <h1 className="text-3xl font-bold text-blue-600 mb-2">
                    SmartPark
                  </h1>
                  <p className="text-gray-600">
                    Car Washing Sales Management System
                  </p>
                  <h2 className="text-2xl font-bold text-gray-800 mt-4">
                    INVOICE
                  </h2>
                </div>

                {/* Invoice Details */}
                <div className="grid grid-cols-2 gap-8 mb-8">
                  {/* Left Column */}
                  <div>
                    <h3 className="text-sm font-bold text-gray-700 mb-2">
                      CUSTOMER INFORMATION
                    </h3>
                    <div className="text-sm text-gray-700 space-y-1">
                      <p>
                        <span className="font-semibold">Name:</span>{' '}
                        {invoice.driverName}
                      </p>
                      <p>
                        <span className="font-semibold">Phone:</span>{' '}
                        {invoice.phoneNumber}
                      </p>
                      <p>
                        <span className="font-semibold">Car Plate:</span>{' '}
                        {invoice.plateNumber}
                      </p>
                      <p>
                        <span className="font-semibold">Car Type:</span>{' '}
                        {invoice.carType}
                      </p>
                      <p>
                        <span className="font-semibold">Car Size:</span>{' '}
                        {invoice.carSize}
                      </p>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div>
                    <h3 className="text-sm font-bold text-gray-700 mb-2">
                      INVOICE INFORMATION
                    </h3>
                    <div className="text-sm text-gray-700 space-y-1">
                      <p>
                        <span className="font-semibold">Invoice #:</span>{' '}
                        {invoice.invoiceNumber}
                      </p>
                      <p>
                        <span className="font-semibold">Service Date:</span>{' '}
                        {new Date(
                          invoice.serviceDate
                        ).toLocaleDateString()}
                      </p>
                      <p>
                        <span className="font-semibold">Payment Date:</span>{' '}
                        {new Date(
                          invoice.paymentDate
                        ).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Service Details */}
                <div className="mb-8 border-t-2 border-b-2 border-gray-200 py-4">
                  <h3 className="text-sm font-bold text-gray-700 mb-3">
                    SERVICE DESCRIPTION
                  </h3>
                  <div className="text-sm text-gray-700 space-y-2">
                    <div>
                      <span className="font-semibold">Package:</span>{' '}
                      {invoice.packageName}
                    </div>
                    <div>
                      <span className="font-semibold">Description:</span>{' '}
                      {invoice.packageDescription}
                    </div>
                  </div>
                </div>

                {/* Amount Summary */}
                <div className="mb-8 flex justify-end">
                  <div className="w-full md:w-1/2">
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-700">Package Price:</span>
                      <span className="text-gray-700">
                        {parseFloat(
                          invoice.packagePrice
                        ).toLocaleString()}{' '}
                        RWF
                      </span>
                    </div>
                    <div className="bg-blue-50 border-t-2 border-b-2 border-blue-600 py-3 px-4 flex justify-between font-bold text-lg">
                      <span>AMOUNT PAID:</span>
                      <span className="text-blue-600">
                        {parseFloat(
                          invoice.amountPaid
                        ).toLocaleString()}{' '}
                        RWF
                      </span>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="border-t-2 border-gray-200 pt-4 text-center text-xs text-gray-600">
                  <p>Thank you for using SmartPark!</p>
                  <p className="mt-1">
                    Visit us again for more car washing services
                  </p>
                </div>

                {/* Print Button */}
                <div className="mt-8 flex justify-center print:hidden">
                  <button
                    onClick={handlePrint}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-medium"
                  >
                    Print Invoice
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <p className="text-gray-500">
                  Select a service record to view its invoice
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
